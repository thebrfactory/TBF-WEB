import { createHash } from 'node:crypto'

export const ARTICLE_VISITOR_COOKIE = 'tbf_article_visitor'
export const MAX_COMMENT_LENGTH = 1000

export function isValidArticleSlug(value: unknown): value is string {
  return typeof value === 'string'
    && value.length <= 96
    && /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(value)
}

export function normalizeComment(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const text = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim()
  if (!text || text.length > MAX_COMMENT_LENGTH) return null
  return text
}

export function articleLikeDocumentId(slug: string, visitorId: string): string {
  const digest = createHash('sha256').update(`${slug}:${visitorId}`).digest('hex')
  return `articleInteractions.like.${digest}`
}

export function articleCommentDocumentId(randomId: string): string {
  if (!/^[a-f0-9]{32}$/.test(randomId)) throw new Error('Invalid comment id entropy')
  return `articleInteractions.comment.${randomId}`
}

export function visitorDigest(visitorId: string): string {
  return createHash('sha256').update(visitorId).digest('hex')
}

export function isAllowedOrigin(origin: string | null, requestOrigin: string, configuredSiteUrl?: string): boolean {
  if (!origin) return false
  try {
    const normalizedOrigin = new URL(origin).origin
    const allowed = new Set([requestOrigin])
    if (configuredSiteUrl) allowed.add(new URL(configuredSiteUrl).origin)
    return allowed.has(normalizedOrigin)
  } catch {
    return false
  }
}
