import { promises as fs } from 'node:fs'
import path from 'node:path'

// Armazenamento em arquivo, SÓ para dev local sem credencial do Sanity.
// Em produção o route nunca chama isto: sem Sanity, responde 503 e a UI degrada.
const FILE = path.join(process.cwd(), '.local-data', 'article-interactions.json')

type Db = {
  likes: Record<string, string[]>
  comments: { slug: string; body: string; createdAt: string; visitor: string }[]
}

async function read(): Promise<Db> {
  try { return JSON.parse(await fs.readFile(FILE, 'utf8')) } catch { return { likes: {}, comments: [] } }
}
async function write(db: Db) {
  await fs.mkdir(path.dirname(FILE), { recursive: true })
  await fs.writeFile(FILE, JSON.stringify(db, null, 2))
}

export async function localView(slug: string, visitorHash: string) {
  const db = await read()
  const likes = db.likes[slug] ?? []
  const comments = db.comments.filter((c) => c.slug === slug).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  return {
    likeCount: likes.length,
    commentCount: comments.length,
    liked: likes.includes(visitorHash),
    comments: comments.slice(0, 50).map(({ body, createdAt }) => ({ body, createdAt })),
  }
}

export async function localSetLike(slug: string, visitorHash: string, liked: boolean) {
  const db = await read()
  const set = new Set(db.likes[slug] ?? [])
  if (liked) set.add(visitorHash); else set.delete(visitorHash)
  db.likes[slug] = [...set]
  await write(db)
}

export async function localAddComment(slug: string, visitorHash: string, body: string): Promise<'ok' | 'cooldown'> {
  const db = await read()
  const cutoff = Date.now() - 60_000
  if (db.comments.some((c) => c.slug === slug && c.visitor === visitorHash && Date.parse(c.createdAt) > cutoff)) return 'cooldown'
  db.comments.push({ slug, body, createdAt: new Date().toISOString(), visitor: visitorHash })
  await write(db)
  return 'ok'
}
