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

import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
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
  const bioOn = screen === 0
  const coverOn = screen === 1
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

      <div className="p5-th__stack">
        <div className={`p5-th__cover${bioOn ? '' : ' p5-th__cover--off'}`} aria-hidden={!bioOn} inert={!bioOn}>
          {bio}
        </div>
        <div
          className={`p5-th__cover p5-th__cover--right${coverOn ? '' : ' p5-th__cover--off'}`}
          aria-hidden={!coverOn}
          inert={!coverOn}
        >
          {cover}
        </div>
      </div>

      <div className="p5-th__layer" aria-live="polite">
        {OPENING.steps.map((st, i) => (
          <p
            key={st.label}
            className={`p5-th__text${screen === i + 2 ? ' p5-th__text--on' : ''}`}
            aria-hidden={screen !== i + 2}
          >
            {st.text}
          </p>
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
        /* Bio e capa no mesmo lugar (grid 1/1): a troca nao mexe na altura da cena. */
        /* Rodada 04/12/2026 b: bio, capa e os tres passos na MESMA ancora, o centro
           vertical da area util (entre o rotulo e o rodape), igual a .p5-th__layer.
           Trocar de bloco nao muda a altura. So o respiro vertical dos invólucros sai
           (o da capa vem inline do PitchV5Client); o horizontal fica como estava. */
        .p5-th__stack {
          position: absolute;
          inset: 0;
          z-index: 1;
          display: grid;
          align-items: center;
          padding-top: var(--p3-kicker-reserve);
          padding-bottom: var(--p3-foot);
          pointer-events: none;
        }
        .p5-th__stack > .p5-th__cover { grid-area: 1 / 1; align-self: center; pointer-events: auto; }
        .p5-th__stack > .p5-th__cover > * { padding-top: 0 !important; padding-bottom: 0 !important; }
        .p5-th__stack > .p5-th__cover--off { pointer-events: none; }
        .p5-th__cover--right { text-align: right; }
        .p5-th__cover--right .p3-cover-wordmark { margin-left: auto; }
        .p5-th__cover--right .p5-cover-headline { margin-left: auto; margin-bottom: 0; }
        .p5-th__cover {
          position: relative;
          z-index: 1;
          transition: opacity 600ms ${EASE}, transform 700ms ${EASE}, visibility 0s linear 0s;
        }
        .p5-th__cover--off {
          opacity: 0;
          transform: translateY(-14px);
          visibility: hidden;
          transition: opacity 500ms ${EASE}, transform 600ms ${EASE}, visibility 0s linear 600ms;
        }
        .p5-th__layer {
          position: absolute;
          inset: 0;
          z-index: 2;
          display: grid;
          align-items: center;
          justify-items: end;
          padding-inline: var(--p3-pad-x);
          padding-top: var(--p3-kicker-reserve);
          padding-bottom: var(--p3-foot);
          pointer-events: none;
        }
        /* Mobile: as quebras fixas do texto somavam com a automatica e deixavam palavra
           sozinha no fim da linha. Abaixo de md, quebra natural equilibrada; do md para
           cima, as quebras do fundador (pre-line). Vale para todo bloco da cena. */
        .p5-th__text,
        .p5-th__stack p,
        .p5-th__stack h1 { text-wrap: balance; }
        .p5-th__text {
          white-space: normal;
          grid-area: 1 / 1;
          margin: 0;
          max-width: var(--p3-measure-wide);
          text-align: right;
          /* Mesma fonte da definicao da casa (.p3-cover-headline + .p5-cover-headline). */
          font-family: var(--tbf-font-family-display);
          font-weight: 100;
          font-size: clamp(1.25rem, 5.6vw, 2.6rem);
          line-height: 1.02;
          letter-spacing: -0.015em;
          color: ${PAPER};
          opacity: 0;
          transform: translateY(12px);
          filter: blur(5px);
          transition: opacity 600ms ${EASE}, transform 700ms ${EASE}, filter 600ms ${EASE};
        }
        .p5-th__text--on { opacity: 1; transform: none; filter: none; transition-delay: 150ms; }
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
          .p5-th__text { white-space: pre-line; }
          .p5-th__text,
          .p5-th__stack p,
          .p5-th__stack h1 { text-wrap: wrap; }
          .p5-th__label { font-size: 0.95rem; }
          .p5-th__hint { font-size: 0.68rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          .p5-th__text, .p5-th__dot, .p5-th__cover, .p5-th__label { transition: none; animation: none; }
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
