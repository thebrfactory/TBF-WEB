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
    note: 'No account needed.', empty: 'No comments yet.',
    likes: (n: number) => `${n} ${n === 1 ? 'like' : 'likes'}`,
  },
  pt: {
    title: 'Participe da conversa', like: 'Curtir', liked: 'Curtido', comments: 'Comentários',
    placeholder: 'Escreva um comentário', submit: 'Enviar comentário', loading: 'Carregando interações…',
    unavailable: 'Interações temporariamente indisponíveis.', saved: 'Comentário enviado para revisão.',
    failed: 'O comentário não foi salvo. Tente novamente.', cooldown: 'Aguarde um minuto para comentar novamente.',
    note: 'Sem cadastro.', empty: 'Ainda não há comentários.',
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
      const res = await response.json().catch(() => ({}))
      form.reset()
      setMessage(res.moderationStatus === 'approved' ? '' : t.saved)
      if (res.moderationStatus === 'approved') await refresh()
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
              <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}>
                {snapshot.liked
                  ? <path fill="currentColor" d="M17.075 1.987a5.852 5.852 0 0 0-5.07 2.66l-.008.012-.01-.014a5.878 5.878 0 0 0-5.062-2.658A6.719 6.719 0 0 0 .5 9.122c0 3.61 2.55 5.827 5.015 7.97.283.246.569.494.853.747l1.027.918a44.998 44.998 0 0 0 3.518 3.018 2 2 0 0 0 2.174 0 45.263 45.263 0 0 0 3.626-3.115l.922-.824c.293-.26.59-.519.885-.774 2.334-2.025 4.98-4.32 4.98-7.94a6.719 6.719 0 0 0-6.425-7.135Z" />
                  : <path fill="currentColor" d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938m0-2a6.04 6.04 0 0 0-4.797 2.127 6.052 6.052 0 0 0-4.787-2.127A6.985 6.985 0 0 0 .5 9.122c0 3.61 2.55 5.827 5.015 7.97.283.246.569.494.853.747l1.027.918a44.998 44.998 0 0 0 3.518 3.018 2 2 0 0 0 2.174 0 45.263 45.263 0 0 0 3.626-3.115l.922-.824c.293-.26.59-.519.885-.774 2.334-2.025 4.98-4.32 4.98-7.94a6.985 6.985 0 0 0-6.708-7.218Z" />}
              </svg>
              <span>{snapshot.liked ? t.liked : t.like}</span>
            </button>
            <span className={styles.count}>{t.likes(snapshot.likeCount)}</span>
            <a className={styles.commentLink} href="#article-comment-form">
              <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}><path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" /></svg>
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
