'use client'

// =============================================================================
// ZINE TEASER: a linha esmaecida no fim da grade da home. A linha INTEIRA é um
// link só para a zine, com o botão centralizado sobre ela. Ao entrar na tela,
// ganha a classe `in` e as imagens derivam em parallax horizontal curto (CSS).
// As matérias de fundo (children) são inertes: o link que vale é o da camada.
// =============================================================================

import { useEffect, useRef, useState } from 'react'
import { TbfLink as Link } from '@/components/TbfLink/TbfLink'
import styles from '@/views/HomeZine.module.css'

export function ZineTeaser({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`${styles.teaser} ${visible ? styles.in : ''}`}>
      <div className={styles.ghost} inert aria-hidden="true">
        {children}
      </div>
      <Link href={href} className={styles.hit}>
        <span className={`btn ${styles.fadeCta}`}>
          {label}
          <span className="btn__arrow" aria-hidden="true">→</span>
        </span>
      </Link>
    </div>
  )
}
