'use client'

// =============================================================================
// PITCH 5.0 · CENA 02: WTF IS TBF? (pedido do fundador, CHANGES #01 PITCH)
// A cena tem 4 telas, trocadas por toque (ou Enter e Espaco no indicador):
//   0 capa:      "WTF is TBF?" + a definicao da casa
//   1 Na pratica
//   2 Em essencia
//   3 Objetivo
// O rotulo pequeno e branco no canto superior esquerdo muda a cada tela. O
// fundo e o MESMO nas quatro (video escurecido por uma camada fixa), e depois do
// ultimo toque volta a capa. A pergunta, as duas perguntas e a cadeia (antiga
// tese desta cena) foram para a cena 03 (`QuestionPanel`, abaixo).
// Texto em portugues como o fundador escreveu (so o rotulo e a dica em ingles).
// Mobile-first, prefixo `.p5-th`.
// =============================================================================

import { Fragment, useState, type ReactNode } from 'react'
import { ACCENT, EASE, PAPER, PitchReveal, S } from '@/components/DeckShell/DeckShell'
import { ARGUMENT } from '@/content/pitch/v3-scenes'
import { OPENING } from '@/content/pitch/v5-scenes'

const SCREENS = OPENING.steps.length + 1

export function OpeningScene({ background, cover }: { background: ReactNode; cover: ReactNode }) {
  const [screen, setScreen] = useState(0)
  const advance = () => setScreen((n) => (n + 1) % SCREENS)
  const open = screen > 0
  const label = screen === 0 ? OPENING.coverLabel : OPENING.steps[screen - 1].label

  return (
    <section
      id="cena-02"
      style={{ ...S, justifyContent: 'flex-end', padding: 0, background: '#000000' }}
      aria-label="WTF is TBF?"
    >
      {background}
      <div className="p5-th__dim" aria-hidden="true" />

      <div className="p3-kicker-slot">
        <PitchReveal delay={0}>
          <p className="p3-kicker">
            <span className="p3-kicker__n">02</span>
            <span key={label} className="p5-th__label">
              {label}
            </span>
          </p>
        </PitchReveal>
      </div>

      <div className={`p5-th__cover${open ? ' p5-th__cover--off' : ''}`} aria-hidden={open} inert={open}>
        {cover}
      </div>

      <div className="p5-th__layer" aria-live="polite">
        {OPENING.steps.map((st, i) => (
          <p
            key={st.label}
            className={`p5-th__text${screen === i + 1 ? ' p5-th__text--on' : ''}`}
            aria-hidden={screen !== i + 1}
          >
            {st.text}
          </p>
        ))}
      </div>

      <button type="button" className="p5-th__hint" onClick={advance} aria-label="Tap to continue">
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
          padding-inline: var(--p3-pad-x);
          padding-top: var(--p3-kicker-reserve);
          padding-bottom: var(--p3-foot);
          pointer-events: none;
        }
        .p5-th__text {
          white-space: pre-line;
          grid-area: 1 / 1;
          margin: 0;
          max-width: var(--p3-measure-wide);
          font-family: var(--tbf-font-family-display);
          font-weight: 800;
          font-size: clamp(1.3rem, 6.4vw, 2.6rem);
          line-height: 1.12;
          letter-spacing: -0.03em;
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
