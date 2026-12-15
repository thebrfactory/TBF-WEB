import { randomBytes } from 'node:crypto'
import { createClient } from '@sanity/client'
import { NextRequest, NextResponse } from 'next/server'
import {
  ARTICLE_VISITOR_COOKIE,
  articleCommentDocumentId,
  articleLikeDocumentId,
  isAllowedOrigin,
  isValidArticleSlug,
  normalizeComment,
  visitorDigest,
} from '@/lib/article-interactions'
import { materiaLocal } from '@/content/articles'
import { localAddComment, localSetLike, localView } from '@/lib/article-interactions-local'

// Dev local sem credencial do Sanity: arquivo em .local-data. Produção nunca usa.
const LOCAL_STORE = process.env.NODE_ENV !== 'production'

// Limite por IP (memória do processo): barra rajada mesmo sem cookie.
const hits = new Map<string, number[]>()
function rateLimited(request: NextRequest, key: string, max: number, windowMs: number) {
  const ip = (request.headers.get('x-forwarded-for') ?? 'local').split(',')[0].trim()
  const k = `${key}:${ip}`
  const now = Date.now()
  const list = (hits.get(k) ?? []).filter((t) => now - t < windowMs)
  if (list.length >= max) { hits.set(k, list); return true }
  list.push(now)
  hits.set(k, list)
  if (hits.size > 5000) hits.clear()
  return false
}
function tooManyLinks(text: string) { return (text.match(/https?:\/\/|www\./gi) ?? []).length > 2 }

export const dynamic = 'force-dynamic'

type InteractionView = {
  published: boolean
  likeCount: number
  commentCount: number
  liked: boolean
  comments: { body: string; createdAt: string }[]
}

function getSanityClient() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
  const token = process.env.ARTICLE_INTERACTIONS_TOKEN ?? process.env.SANITY_API_TOKEN
  if (!projectId || !token) return null
  return createClient({
    projectId,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
    apiVersion: '2026-05-31',
    useCdn: false,
    token,
  })
}

function serviceUnavailable() {
  return json({ error: 'unavailable' }, 503)
}

function json(payload: unknown, status = 200) {
  return NextResponse.json(payload, {
    status,
    headers: { 'Cache-Control': 'private, no-store', Vary: 'Cookie' },
  })
}

function originAllowed(request: NextRequest) {
  return isAllowedOrigin(
    request.headers.get('origin'),
    request.nextUrl.origin,
    process.env.NEXT_PUBLIC_SITE_URL,
  )
}

function visitorId(request: NextRequest) {
  const value = request.cookies.get(ARTICLE_VISITOR_COOKIE)?.value
  return value && /^[A-Za-z0-9_-]{43}$/.test(value) ? value : null
}

function attachVisitorCookie(response: NextResponse, id: string) {
  response.cookies.set(ARTICLE_VISITOR_COOKIE, id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
  })
  return response
}

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get('slug')
  if (!isValidArticleSlug(slug)) return json({ error: 'invalid-slug' }, 400)
  const client = getSanityClient()
  if (!client) {
    if (!LOCAL_STORE) return serviceUnavailable()
    if (!materiaLocal(slug)) return json({ error: 'not-found' }, 404)
    const lid = visitorId(request) ?? randomBytes(32).toString('base64url')
    const lres = json(await localView(slug, visitorDigest(lid)))
    return visitorId(request) ? lres : attachVisitorCookie(lres, lid)
  }

  const id = visitorId(request) ?? randomBytes(32).toString('base64url')
  const likeId = articleLikeDocumentId(slug, id)
  try {
    const view = await client.fetch<InteractionView>(
      `{
        "published": count(*[_type == "editorialPost" && slug.current == $slug && status == "published"]) > 0,
        "likeCount": count(*[_type == "articleInteraction" && kind == "like" && liked == true && articleSlug == $slug]),
        "commentCount": count(*[_type == "articleInteraction" && kind == "comment" && moderationStatus == "approved" && articleSlug == $slug]),
        "liked": coalesce(*[_type == "articleInteraction" && _id == $likeId][0].liked, false),
        "comments": *[_type == "articleInteraction" && kind == "comment" && moderationStatus == "approved" && articleSlug == $slug] | order(createdAt desc)[0...50] { body, createdAt }
      }`,
      { slug, likeId },
    )
    if (!view.published && !materiaLocal(slug)) return NextResponse.json({ error: 'not-found' }, { status: 404 })
    const response = json({ likeCount: view.likeCount, commentCount: view.commentCount, liked: view.liked, comments: view.comments })
    return visitorId(request) ? response : attachVisitorCookie(response, id)
  } catch {
    return serviceUnavailable()
  }
}

export async function POST(request: NextRequest) {
  if (!originAllowed(request)) return json({ error: 'origin-not-allowed' }, 403)
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return json({ error: 'invalid-content-type' }, 415)
  }
  const contentLength = Number(request.headers.get('content-length') ?? 0)
  if (contentLength > 8192) return json({ error: 'payload-too-large' }, 413)
  const client = getSanityClient()
  if (!client && !LOCAL_STORE) return serviceUnavailable()
  if (rateLimited(request, 'any', 30, 60_000)) return json({ error: 'rate-limited' }, 429)

  let input: { slug?: unknown; kind?: unknown; liked?: unknown; body?: unknown }
  try {
    const reader = request.body?.getReader()
    if (!reader) return json({ error: 'invalid-json' }, 400)
    const chunks: Uint8Array[] = []
    let total = 0
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      total += value.byteLength
      if (total > 8192) {
        await reader.cancel()
        return json({ error: 'payload-too-large' }, 413)
      }
      chunks.push(value)
    }
    const bytes = new Uint8Array(total)
    let offset = 0
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength }
    const parsed: unknown = JSON.parse(new TextDecoder().decode(bytes))
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return json({ error: 'invalid-json' }, 400)
    input = parsed as typeof input
  } catch { return json({ error: 'invalid-json' }, 400) }
  if (!isValidArticleSlug(input.slug)) return json({ error: 'invalid-slug' }, 400)
  const slug = input.slug
  const visitor = visitorId(request)

  if (!client) {
    if (!materiaLocal(slug)) return json({ error: 'not-found' }, 404)
    const id = visitor ?? randomBytes(32).toString('base64url')
    const hash = visitorDigest(id)
    let response: NextResponse
    if (input.kind === 'like') {
      if (typeof input.liked !== 'boolean') return json({ error: 'invalid-like' }, 400)
      await localSetLike(slug, hash, input.liked)
      response = json({ liked: input.liked })
    } else if (input.kind === 'comment') {
      const body = normalizeComment(input.body)
      if (!body || tooManyLinks(body)) return json({ error: 'invalid-comment' }, 400)
      if (rateLimited(request, 'comment', 5, 10 * 60_000)) return json({ error: 'rate-limited' }, 429)
      if ((await localAddComment(slug, hash, body)) === 'cooldown') return json({ error: 'comment-cooldown' }, 429)
      response = json({ submitted: true, moderationStatus: 'approved' }, 201)
    } else return json({ error: 'invalid-kind' }, 400)
    return visitor ? response : attachVisitorCookie(response, id)
  }

  try {
    const published = await client.fetch<boolean>(
      `count(*[_type == "editorialPost" && slug.current == $slug && status == "published"]) > 0`,
      { slug },
    )
    if (!published && !materiaLocal(slug)) return json({ error: 'not-found' }, 404)

    if (input.kind === 'like') {
      if (typeof input.liked !== 'boolean') return json({ error: 'invalid-like' }, 400)
      const id = visitor ?? randomBytes(32).toString('base64url')
      const documentId = articleLikeDocumentId(slug, id)
      const hash = visitorDigest(id)
      await client.createIfNotExists({
        _id: documentId,
        _type: 'articleInteraction',
        articleSlug: slug,
        kind: 'like',
        liked: false,
        visitorHash: hash,
        moderationStatus: 'approved',
        createdAt: new Date().toISOString(),
      })
      await client.patch(documentId).set({ liked: input.liked }).commit()
      const response = json({ liked: input.liked })
      return visitor ? response : attachVisitorCookie(response, id)
    }

    if (input.kind === 'comment') {
      const body = normalizeComment(input.body)
      if (!body || tooManyLinks(body)) return json({ error: 'invalid-comment' }, 400)
      if (rateLimited(request, 'comment', 5, 10 * 60_000)) return json({ error: 'rate-limited' }, 429)
      const id = visitor ?? randomBytes(32).toString('base64url')
      const hash = visitorDigest(id)
      const recentComments = await client.fetch<number>(
        `count(*[_type == "articleInteraction" && kind == "comment" && articleSlug == $slug && visitorHash == $visitorHash && dateTime(createdAt) > dateTime($cutoff)])`,
        { slug, visitorHash: hash, cutoff: new Date(Date.now() - 60_000).toISOString() },
      )
      if (recentComments > 0) {
        const response = json({ error: 'comment-cooldown' }, 429)
        response.headers.set('Retry-After', '60')
        return visitor ? response : attachVisitorCookie(response, id)
      }
      await client.create({
        _id: articleCommentDocumentId(randomBytes(16).toString('hex')),
        _type: 'articleInteraction',
        articleSlug: slug,
        kind: 'comment',
        body,
        visitorHash: hash,
        moderationStatus: 'pending',
        createdAt: new Date().toISOString(),
      })
      const response = json({ submitted: true, moderationStatus: 'pending' }, 201)
      return visitor ? response : attachVisitorCookie(response, id)
    }
    return json({ error: 'invalid-kind' }, 400)
  } catch (error) {
    // Token de leitura sem permissão de escrita, schema ainda não publicado ou
    // falha do Content Lake: nunca afirmar que a interação foi salva.
    console.error('[article-interactions] Sanity mutation/query failed', error instanceof Error ? error.name : 'unknown')
    return serviceUnavailable()
  }
}
