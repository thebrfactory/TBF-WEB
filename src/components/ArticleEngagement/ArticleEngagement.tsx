'use client'

import { useCallback, useEffect, useState, type FormEvent } from 'react'
import type { Lang } from '@/lib/i18n'
import styles from './ArticleEngagement.module.css'

type Comment = { body: string; createdAt: string }
type Snapshot = { likeCount: number; commentCount: number; liked: boolean; comments: Comment[] }

const copy = {
  en: {
    title: 'Join the conversation', like: 'Like', liked: 'Liked', comments: 'Comments',
    placeholder: 'Write a comment', submit: 'Send comment', loading: 'Loading interactions…',
    unavailable: 'Interactions are temporarily unavailable.', saved: 'Comment sent for review.',
    failed: 'Your comment was not saved. Try again.', cooldown: 'Please wait a minute before commenting again.',
    note: 'No account needed. Comments appear after review.', empty: 'No approved comments yet.',
    likes: (n: number) => `${n} ${n === 1 ? 'like' : 'likes'}`,
  },
  pt: {
    title: 'Participe da conversa', like: 'Curtir', liked: 'Curtido', comments: 'Comentários',
    placeholder: 'Escreva um comentário', submit: 'Enviar comentário', loading: 'Carregando interações…',
    unavailable: 'Interações temporariamente indisponíveis.', saved: 'Comentário enviado para revisão.',
    failed: 'O comentário não foi salvo. Tente novamente.', cooldown: 'Aguarde um minuto para comentar novamente.',
    note: 'Sem cadastro. Comentários aparecem após revisão.', empty: 'Ainda não há comentários aprovados.',
    likes: (n: number) => `${n} ${n === 1 ? 'curtida' : 'curtidas'}`,
  },
}

export function ArticleEngagement({ slug, lang }: { slug: string; lang: Lang }) {
  const t = copy[lang]
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null)
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/article-interactions?slug=${encodeURIComponent(slug)}`, { cache: 'no-store' })
      if (!response.ok) { setSnapshot(null); return }
      setSnapshot(await response.json())
    } catch { setSnapshot(null) }
    finally { setLoading(false) }
  }, [slug])

  useEffect(() => { void refresh() }, [refresh])

  async function toggleLike() {
    if (!snapshot || pending) return
    setPending(true)
    setMessage('')
    try {
      const response = await fetch('/api/article-interactions', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, kind: 'like', liked: !snapshot.liked }),
      })
      if (!response.ok) { setMessage(t.unavailable); return }
      await refresh()
    } catch { setMessage(t.unavailable) } finally { setPending(false) }
  }

  async function submitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const form = event.currentTarget
    const data = new FormData(form)
    const body = String(data.get('comment') ?? '')
    setPending(true)
    setMessage('')
    try {
      const response = await fetch('/api/article-interactions', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, kind: 'comment', body }),
      })
      if (!response.ok) { setMessage(response.status === 503 ? t.unavailable : response.status === 429 ? t.cooldown : t.failed); return }
      form.reset()
      setMessage(t.saved)
    } catch { setMessage(t.unavailable) } finally { setPending(false) }
  }

  return (
    <section className={styles.engagement} aria-label={t.title}>
      <h2 className={styles.title}>{t.title}</h2>
      {!snapshot ? (
        <p className={styles.status} role="status">{loading ? t.loading : t.unavailable}</p>
      ) : (
        <>
          <div className={styles.actions}>
            <button className={styles.like} type="button" onClick={toggleLike} disabled={pending} aria-pressed={snapshot.liked}>
              <svg viewBox="0 0 24 24" aria-hidden="true" className={snapshot.liked ? styles.heartLiked : undefined}>
                <path d="M20.8 8.7c0 4.2-8.8 10.1-8.8 10.1S3.2 12.9 3.2 8.7A4.5 4.5 0 0 1 12 6.2a4.5 4.5 0 0 1 8.8 2.5Z" />
              </svg>
              <span>{snapshot.liked ? t.liked : t.like}</span>
            </button>
            <span className={styles.count}>{t.likes(snapshot.likeCount)}</span>
            <a className={styles.commentLink} href="#article-comment-form">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.4a7.8 7.8 0 0 1-8.2 7.3 9.5 9.5 0 0 1-3.8-.8L4 19l1.2-3.3A7 7 0 0 1 4 11.4a7.8 7.8 0 0 1 8-7.4 7.8 7.8 0 0 1 8 7.4Z" /></svg>
              <span>{t.comments} ({snapshot.commentCount})</span>
            </a>
          </div>
          <form id="article-comment-form" className={styles.form} onSubmit={submitComment}>
            <p className={styles.note}>{t.note}</p>
            <label className={styles.srOnly} htmlFor={`article-comment-${slug}`}>{t.placeholder}</label>
            <textarea id={`article-comment-${slug}`} name="comment" maxLength={1000} required rows={3} placeholder={t.placeholder} />
            <button type="submit" disabled={pending}>{t.submit}</button>
          </form>
          {message && <p className={styles.status} role="status">{message}</p>}
          <div className={styles.comments} aria-live="polite">
            {snapshot.comments.length ? snapshot.comments.map((comment) => (
              <p className={styles.comment} key={`${comment.createdAt}-${comment.body}`}>{comment.body}</p>
            )) : <p className={styles.status}>{t.empty}</p>}
          </div>
        </>
      )}
    </section>
  )
}
