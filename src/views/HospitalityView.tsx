// Portfólio Where Brazil Stays. Uma view, dois idiomas.
// As rotas localizadas entregam esta composição e os textos do dicionário.

import Image from 'next/image'
import Link from 'next/link'
import { hospitality, SHOTS, HIGHLIGHTS, HIGHLIGHT_PROFILE } from '@/content/i18n/pages/hospitality'
import { GalleryScope } from '@/components/gallery'
import { StoryPlayer, MediaBelt } from '@/components/StoryPlayer/StoryPlayer'
import { localizedPath, type Lang } from '@/lib/i18n'
import styles from './HospitalityView.module.css'

const LIGHTBOX_LABELS = {
  en: { close: 'Close', prev: 'Previous photo', next: 'Next photo', dialog: 'Photo gallery' },
  pt: { close: 'Fechar', prev: 'Foto anterior', next: 'Próxima foto', dialog: 'Galeria de fotos' },
}

export default function HospitalityView({ lang }: { lang: Lang }) {
  const t = hospitality[lang]
  const path = (p: string) => localizedPath(p, lang)
  // Toda foto, do carrossel e da galeria, abre em tela cheia.
  const lightboxItems = SHOTS.map((s) => ({ src: s.src, alt: s.alt[lang], w: s.w, h: s.h }))

  return (
    <main className={styles.page}>
      {/* Reel de ponta a ponta, antes de qualquer texto. */}
      <div className="container">
        <Link href={path('/creators/tavaristico')} className={styles.crumb}>
          {t.crumb}
        </Link>
      </div>

      <GalleryScope items={lightboxItems} labels={LIGHTBOX_LABELS[lang]}>
        <MediaBelt
          className={styles.reel}
          items={SHOTS.map((shot) => ({
            src: shot.src,
            alt: shot.alt[lang],
            role: shot.role[lang],
          }))}
          label={t.reelLabel}
        />
      </GalleryScope>
      <p className={styles.reelLabel}>{t.reelLabel}</p>

      <div className="container">
        {/* ── Abertura ─────────────────────────────────────────────────── */}
        <header className={styles.hero}>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h1 className={styles.title}>{t.title}</h1>
          <p className={styles.deck}>{t.deck}</p>
          <p className={styles.thesis}>{t.thesis}</p>
          <p className={styles.thesisSub}>{t.thesisSub}</p>
        </header>

        {/* Quatro pontos de vista, ao lado dos destaques do perfil do hostel. */}
        <section className={styles.section} aria-labelledby="hosp-argument">
          <h2 id="hosp-argument" className={styles.sectionTitle}>
            {t.argumentTitle}
          </h2>
          <p className={styles.sectionDeck}>{t.listingDeck}</p>

          <div className={styles.argumentSplit}>
            <div className={styles.argumentGrid}>
              {t.argument.map((item) => (
                <div key={item.n} className={styles.argumentCard}>
                  <span className={styles.argumentN}>{item.n}</span>
                  <h3 className={styles.argumentTitle}>{item.title}</h3>
                  <p className={styles.argumentBody}>{item.body}</p>
                </div>
              ))}
            </div>

            <div className={styles.listingStory}>
              <StoryPlayer
                variant="inline"
                thumbs
                lang={lang}
                label={t.listingTitle}
                groups={[
                  {
                    id: 'destaques',
                    handle: HIGHLIGHT_PROFILE.handle,
                    avatarSrc: HIGHLIGHT_PROFILE.avatar,
                    items: HIGHLIGHTS.map((h) => ({
                      src: h.src,
                      alt: h.alt[lang],
                      role: h.role[lang],
                    })),
                  },
                ]}
              />
            </div>
          </div>
        </section>

        {/* Galeria: catorze fotos na ordem de chegada, espaço, gente e noite. `priority` só na primeira. */}
        <section className={styles.section} aria-labelledby="hosp-gallery">
          <h2 id="hosp-gallery" className={styles.sectionTitle}>
            {t.galleryTitle}
          </h2>
          <p className={styles.sectionDeck}>{t.galleryDeck}</p>

          {/* Sem legenda visível: a função de cada quadro fica no `alt`. */}
          <GalleryScope items={lightboxItems} labels={LIGHTBOX_LABELS[lang]}>
          <div className={styles.gallery}>
            {SHOTS.map((shot, i) => (
              <figure key={shot.src} className={styles.shot}>
                <Image
                  src={shot.src}
                  alt={shot.alt[lang]}
                  width={shot.w}
                  height={shot.h}
                  priority={i === 0}
                  // A primeira sangra a largura toda no desktop (ver o CSS);
                  // as demais ocupam metade a partir de 768px.
                  sizes={
                    i === 0
                      ? '(min-width: 1024px) 1100px, 100vw'
                      : '(min-width: 768px) 50vw, 100vw'
                  }
                  className={styles.shotImg}
                />
              </figure>
            ))}
          </div>
          </GalleryScope>
        </section>

        {/* ── Abordagem fotográfica ───────────────────────────────────────── */}
        <section className={styles.section} aria-labelledby="hosp-deliver">
          <h2 id="hosp-deliver" className={styles.sectionTitle}>
            {t.deliverableTitle}
          </h2>
          <ul className={styles.deliverList} role="list">
            {t.deliverables.map((d) => (
              <li key={d.title}>
                <h3 className={styles.deliverTitle}>{d.title}</h3>
                <p className={styles.deliverBody}>{d.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Fecho ────────────────────────────────────────────────────── */}
        <section className={styles.cta} aria-labelledby="hosp-cta">
          <h2 id="hosp-cta" className={styles.sectionTitle}>
            {t.ctaTitle}
          </h2>
          <p className={styles.sectionDeck}>{t.ctaBody}</p>
          <p className={styles.clientNote}>{t.clientNote}</p>
        </section>
      </div>
    </main>
  )
}
