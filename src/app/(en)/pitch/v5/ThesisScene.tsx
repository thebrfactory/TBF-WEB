'use client'

// =============================================================================
// PITCH 5.0 · CENA 01: O FUNDADOR + WTF IS TBF? (rodada 04/12/2026: as antigas
// cenas 01 e 02 viraram uma). 5 telas, trocadas por toque (ou Enter e Espaco):
//   0 bio:       so o bloco do fundador (retrato, nome, papel, momento da casa)
//   1 capa:      .THE BRAZILIAN FACTORY. + a definicao da casa, a direita
//   2 Na pratica
//   3 Em essencia
//   4 Objetivo
// Da tela 1 em diante todo texto alinha a direita, na fonte da definicao
// (display, peso 100), como o fundador pediu.
// O rotulo pequeno e branco no canto superior esquerdo muda a cada tela. O
// fundo e o MESMO nas quatro (video escurecido por uma camada fixa), e depois do
// ultimo toque volta a capa. A pergunta, as duas perguntas e a cadeia (antiga
// tese desta cena) foram para a cena 03 (`QuestionPanel`, abaixo).
// Texto em portugues como o fundador escreveu (so o rotulo e a dica em ingles).
// Mobile-first, prefixo `.p5-th`.
// =============================================================================

import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { ACCENT, EASE, PAPER, PitchReveal, S } from '@/components/DeckShell/DeckShell'
import { ARGUMENT } from '@/content/pitch/v3-scenes'
import { OPENING } from '@/content/pitch/v5-scenes'

// bio + capa + os passos
const SCREENS = OPENING.steps.length + 2

export function OpeningScene({ background, bio, cover }: { background: ReactNode; bio: ReactNode; cover: ReactNode }) {
  const [screen, setScreen] = useState(0)
  // O indicador mora no rodape da cena; com a cena seguinte na tela, a faixa acima
  // do letreiro ainda mostra o fim desta, e ele vazava la (QA 04/12/2026). So
  // aparece com a cena na tela.
  const sectionRef = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(true)
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.intersectionRatio >= 0.5), { threshold: [0, 0.5, 1] })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const advance = () => setScreen((n) => (n + 1) % SCREENS)
  // Blocos: 0 bio, 1 identidade, 2 a 4 os passos. Estado 0 mostra so a bio; do
  // estado n >= 1 em diante aparecem os blocos n-1 e n.
  const offset = Math.max(0, screen - 1)
  const isVisible = (i: number) => (screen === 0 ? i === 0 : i === offset || i === offset + 1)
  const pageBlocks = (s: number) => (s === 0 ? [0] : [s - 1, s])
  const block = (i: number) =>
    i === 0 ? (
      <div className="p5-th__blk">{bio}</div>
    ) : i === 1 ? (
      <div className="p5-th__blk p5-th__blk--tbf">{cover}</div>
    ) : (
      <p className="p5-th__blk p5-th__step">{OPENING.steps[i - 2].text}</p>
    )
  const label =
    screen === 0 ? OPENING.bioLabel : screen === 1 ? OPENING.coverLabel : OPENING.steps[screen - 2].label

  return (
    <section
      id="cena-01"
      ref={sectionRef}
      style={{ ...S, justifyContent: 'flex-end', padding: 0, background: '#000000' }}
      aria-label="The Founder and WTF is TBF?"
    >
      {background}
      <div className="p5-th__dim" aria-hidden="true" />

      <div className="p3-kicker-slot">
        <PitchReveal delay={0}>
          <p className="p3-kicker">
            <span className="p3-kicker__n">01</span>
            <span key={label} className="p5-th__label">
              {label}
            </span>
          </p>
        </PitchReveal>
      </div>

      {/* Rodada 04/12/2026 c: o TRILHO. Desktop: dois blocos lado a lado e o trilho
          anda um bloco para a esquerda a cada toque. Mobile: o par empilhado vira uma
          pagina, e a pagina inteira desliza para a esquerda. Mesmo centro vertical. */}
      <div className="p5-th__rail" aria-live="polite">
        <div className="p5-th__track" style={{ '--p5-off': offset } as CSSProperties}>
          {Array.from({ length: SCREENS }, (_, i) => (
            <div
              key={i}
              className={`p5-th__slot${isVisible(i) ? ' p5-th__slot--on' : ''}`}
              aria-hidden={!isVisible(i)}
              inert={!isVisible(i)}
            >
              {block(i)}
            </div>
          ))}
        </div>
      </div>

      <div className="p5-th__pages">
        {Array.from({ length: SCREENS }, (_, s) => (
          <div
            key={s}
            className={`p5-th__page p5-th__page--${s === screen ? 'on' : s < screen ? 'left' : 'right'}`}
            aria-hidden={s !== screen}
            inert={s !== screen}
          >
            {pageBlocks(s).map((i) => (
              <Fragment key={i}>{block(i)}</Fragment>
            ))}
          </div>
        ))}
      </div>

      <button
        type="button"
        className={`p5-th__hint${inView ? '' : ' p5-th__hint--off'}`}
        onClick={advance}
        aria-label="Tap to continue"
        tabIndex={inView ? 0 : -1}
      >
        <span className="p5-th__dots" aria-hidden="true">
          {Array.from({ length: SCREENS }, (_, i) => (
            <span key={i} className={`p5-th__dot${i <= screen ? ' p5-th__dot--on' : ''}`} />
          ))}
        </span>
        <span>{OPENING.hint}</span>
      </button>

      <style>{`
        .p5-th__dim {
          position: absolute;
          inset: 0;
          z-index: 0;
          background: rgba(0, 0, 0, ${OPENING.dim});
          pointer-events: none;
        }
        .p5-th__label {
          font-family: var(--tbf-font-family-printed);
          font-weight: 500;
          font-size: 0.82rem;
          letter-spacing: 0.1em;
          color: #ffffff;
          animation: p5-th-in 600ms ${EASE} both;
        }
        @keyframes p5-th-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
        /* O trilho e as paginas ocupam a area util (entre o rotulo e o rodape) e
           centram o conteudo na vertical: trocar de bloco nao muda a altura. A
           secao (S) corta o que passa das bordas. */
        .p5-th__rail,
        .p5-th__pages {
          position: absolute;
          inset: 0;
          z-index: 1;
          display: grid;
          /* Coluna travada na largura da cena: sem isso a coluna auto cresce ate o
             max-content do trilho (5 blocos) e o bloco da direita sai da tela. */
          grid-template-columns: minmax(0, 1fr);
          align-items: center;
          padding-top: var(--p3-kicker-reserve);
          padding-bottom: var(--p3-foot);
          overflow: hidden;
          pointer-events: none;
        }
        .p5-th__rail { display: none; }
        /* O respiro dos invólucros (inline no PitchV5Client) sai: quem da o recuo e o trilho. */
        .p5-th__blk > * { padding: 0 !important; }
        .p5-th__blk--tbf,
        .p5-th__step { text-align: right; }
        .p5-th__blk--tbf .p3-cover-wordmark { margin-left: auto; }
        /* Mais ar entre a identidade e a frase (pedido: ~0,5 a 0,75em a mais). */
        .p5-th__blk--tbf .p5-cover-headline { margin: 0.6em 0 0 auto; }
        .p5-th__blk p,
        .p5-th__blk h1,
        .p5-th__step { text-wrap: balance; }
        .p5-th__step {
          white-space: normal;
          margin: 0 0 0 auto;
          max-width: var(--p3-measure-wide);
          /* Mesma fonte da definicao da casa (.p3-cover-headline + .p5-cover-headline). */
          font-family: var(--tbf-font-family-display);
          font-weight: 100;
          font-size: clamp(1.25rem, 5.6vw, 2.6rem);
          line-height: 1.02;
          letter-spacing: -0.015em;
          color: ${PAPER};
        }
        /* Mobile: o par empilhado e uma pagina. A atual no centro, as ja vistas a
           esquerda, as proximas a direita; tudo anda para a esquerda. */
        .p5-th__page {
          grid-area: 1 / 1;
          display: flex;
          flex-direction: column;
          gap: clamp(1.75rem, 6vh, 3rem);
          padding-inline: var(--p3-pad-x);
          visibility: hidden;
          transform: translateX(100vw);
          transition: transform 600ms ${EASE}, visibility 0s linear 600ms;
        }
        .p5-th__page--left { transform: translateX(-100vw); }
        .p5-th__page--on {
          visibility: visible;
          transform: none;
          pointer-events: auto;
          transition: transform 600ms ${EASE}, visibility 0s linear 0s;
        }
        .p5-th__hint {
          position: absolute;
          z-index: 3;
          left: var(--p3-pad-x);
          bottom: calc(var(--p3-foot) - 1.15rem);
          margin: 0;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.5rem 0;
          background: none;
          border: 0;
          cursor: pointer;
          font-family: var(--tbf-font-family-printed);
          font-weight: 500;
          font-size: 0.6rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: ${ACCENT};
          -webkit-tap-highlight-color: transparent;
        }
        .p5-th__hint { transition: opacity 300ms ${EASE}, visibility 0s linear 0s; }
        .p5-th__hint--off { opacity: 0; visibility: hidden; transition: opacity 200ms ${EASE}, visibility 0s linear 200ms; }
        .p5-th__dots { display: inline-flex; gap: 0.25rem; }
        .p5-th__dot {
          width: 0.4rem;
          height: 0.4rem;
          border-radius: 50%;
          background: rgba(240, 237, 230, 0.2);
          transition: background 500ms ${EASE};
        }
        .p5-th__dot--on { background: ${ACCENT}; }
        @media (min-width: 768px) {
          .p5-th__pages { display: none; }
          .p5-th__rail { display: grid; }
          .p5-th__track {
            display: flex;
            /* A borda do texto cai no recuo do deck: o respiro do slot sai da margem. */
            margin-inline: calc(var(--p3-pad-x) - clamp(1rem, 2.5vw, 2.5rem));
            transform: translateX(calc(var(--p5-off) * -50%));
            transition: transform 600ms ${EASE};
          }
          .p5-th__slot {
            flex: 0 0 50%;
            min-width: 0;
            /* Cada bloco no centro vertical da linha, qualquer que seja a altura dele. */
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding-inline: clamp(1rem, 2.5vw, 2.5rem);
            opacity: 0;
            transition: opacity 500ms ${EASE};
          }
          .p5-th__slot--on { opacity: 1; pointer-events: auto; }
          /* Meia tela por bloco: no tamanho cheio a linha mais longa do fundador
             ("como resultado que acabam se tornando") nao cabia e a quebra fixa
             somava com a automatica. 2vw cabe a linha inteira na coluna. */
          .p5-th__step { white-space: pre-line; font-size: clamp(1.1rem, 2vw, 2.2rem); }
          .p5-th__blk p,
          .p5-th__blk h1,
          .p5-th__step { text-wrap: wrap; }
          .p5-th__label { font-size: 0.95rem; }
          .p5-th__hint { font-size: 0.68rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          .p5-th__track, .p5-th__slot, .p5-th__page, .p5-th__dot, .p5-th__label { transition: none; animation: none; }
        }
      `}</style>
    </section>
  )
}

// ─── CENA 03: a pergunta e a cadeia (imagens 5 e 6 do pedido) ────────────────
// Cabecalho "How is cultural value created?", as duas perguntas em cartoes e a
// cadeia Cultural Capital, Narrative Capital, Intellectual Property, Media +
// Business. So ingles (foco da 5.0). Mora na cena 03, primeira tela; um toque no
// indicador da cena leva ao campo de referencia.
export function QuestionPanel() {
  const chain = ARGUMENT.thesis.chain
  return (
    <div className="p5-q">
      <h2 className="p3-h2 p3-h2--md">
        {ARGUMENT.question.headline.pt[0]}
        <br />
        <span style={{ color: ACCENT }}>{ARGUMENT.question.headline.pt[1]}</span>
      </h2>
      <div className="p5-q__cards">
        {ARGUMENT.question.items.map((it) => (
          <p key={it.pt} className="p5-q__card">
            {it.pt}
          </p>
        ))}
      </div>
      <div className="p3-chain p5-q__chain">
        {chain.map((c, i) => (
          <Fragment key={c.pt}>
            <div className="p3-chain__node">
              <span className="p3-chain__n">0{i + 1}</span>
              <p className="p3-chain__title" style={{ color: i === chain.length - 1 ? ACCENT : PAPER, whiteSpace: 'pre-line' }}>
                {c.pt}
              </p>
            </div>
            {i < chain.length - 1 && (
              <span className="p3-chain__arrow" aria-hidden="true">
                &#8594;
              </span>
            )}
          </Fragment>
        ))}
      </div>
      <style>{`
        .p5-q {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          gap: var(--p3-gap);
          padding-inline: var(--p3-pad-x);
        }
        .p5-q__cards { display: grid; grid-template-columns: 1fr; gap: 0.55rem; }
        .p5-q__card {
          margin: 0;
          padding: 0.75rem 0.85rem;
          background: #050505;
          border-top: 2px solid ${ACCENT};
          border-radius: var(--tbf-radius-card);
          font-family: var(--tbf-font-family-display);
          font-weight: 700;
          font-size: 0.95rem;
          line-height: 1.2;
          color: ${PAPER};
        }
        @media (min-width: 768px) {
          .p5-q__cards { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.9rem; max-width: 60rem; }
          .p5-q__card { font-size: 1.25rem; padding: 1rem 1.2rem; }
        }
      `}</style>
    </div>
  )
}
