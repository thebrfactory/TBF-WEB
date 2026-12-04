'use client'

// =============================================================================
// PITCH 5.0 · CENA 00: CAPA (CHANGES #01 PITCH: "ao invés da '.THE BRAZILIAN
// FACTORY.' eu quero apenas a logo '.TBF. inc.' com a descrição mais discreta").
// Mesma casca do hero da home (video, grain, grupo ancorado na base), mas o grupo
// agora leva so o lockup `.TBF. inc` e a assinatura da casa em corpo menor e
// opacidade baixa. Sem asset novo: as letras `.`, T, B, F e `.` saem do vetor do
// logotype (as mesmas curvas de `.THE BRAZILIAN FACTORY.`), reaproximadas, e
// `inc` e texto em caixa baixa. Assinatura lida do mesmo dicionario do rodape.
// =============================================================================

import { HeroVideo } from '@/components/HeroVideo/HeroVideo'
import { shell } from '@/content/i18n/shell'

// Cada letra do logotype, deslocada para ficar contigua. Origem: HomeHero.
const LETTERS: { d: string; dx: number }[] = [
  {
    d: 'M5.21,428.52c3.22,0,5.21,1.9,5.21,5.02s-2,5.02-5.21,5.02-5.21-1.9-5.21-5.02,2-5.02,5.21-5.02Z',
    dx: 0,
  },
  { d: 'M36.36,403.16v8.46h-8.84v26.15h-10.09v-26.15h-8.84v-8.46h27.78Z', dx: 3.82 },
  {
    d: 'M114.85,403.16h11.78c7.83,0,14.28,2.93,14.28,9.95,0,3.56-2.21,5.62-4.47,6.49,2.79.77,5.72,3.65,5.72,7.74,0,7.35-6.1,10.43-14.76,10.43h-12.55v-34.61ZM124.42,411.14v5.91h2.79c1.92,0,3.6-.72,3.6-2.93s-1.68-2.98-3.6-2.98h-2.79ZM124.42,423.4v6.39h3.51c1.92,0,3.85-.77,3.85-3.17s-1.92-3.22-3.85-3.22h-3.51Z',
    dx: -72.65,
  },
  { d: 'M379.23,403.16h21.97v8.46h-11.92v5.14h10.05v8.22h-10.05v12.79h-10.05v-34.61Z', dx: -308.93 },
  {
    d: 'M590.06,428.52c3.22,0,5.21,1.9,5.21,5.02s-2,5.02-5.21,5.02-5.21-1.9-5.21-5.02,2-5.02,5.21-5.02Z',
    dx: -490.55,
  },
]

export function V5Cover() {
  const deck = shell.en.footer.tagline

  return (
    <section
      className="hero hero--home"
      aria-label=".TBF. inc"
      style={{ width: '100vw' }}
    >
      <div className="hero__overlay-grain" aria-hidden="true" />
      <HeroVideo />

      <div className="hero-home__content p5-cover">
        <h1 className="p5-cover__logo" aria-label=".TBF. inc">
          <svg viewBox="0 400 106 40" role="img" aria-hidden="true" className="p5-cover__mark">
            {LETTERS.map((l) => (
              <path key={l.d} d={l.d} transform={`translate(${l.dx} 0)`} fill="#fff" />
            ))}
          </svg>
          <span className="p5-cover__inc" aria-hidden="true">
            inc
          </span>
        </h1>
        <p className="p5-cover__deck">
          {deck[0]}
          <br />
          {deck[1]}
          <br />
          {deck[2]}
        </p>
      </div>

      <style>{`
        .p5-cover { align-items: flex-start; }
        .p5-cover__logo {
          margin: 0;
          display: flex;
          align-items: flex-end;
          gap: 0.35em;
          font-size: clamp(2.6rem, 17vw, 5.5rem);
          line-height: 1;
        }
        .p5-cover__mark { height: 1em; width: auto; display: block; flex: none; }
        .p5-cover__inc {
          font-family: var(--tbf-font-family-display);
          font-weight: 300;
          font-size: 0.5em;
          line-height: 1;
          letter-spacing: -0.01em;
          color: #fff;
          padding-bottom: 0.06em;
        }
        .p5-cover__deck {
          width: 100%;
          margin: var(--tbf-space-4) 0 0;
          font-family: var(--tbf-font-family-ui);
          font-size: clamp(0.62rem, 2vw, 0.85rem);
          font-weight: 100;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.6);
        }
        @media (min-width: 768px) {
          .p5-cover__logo { font-size: clamp(4rem, 8vw, 7rem); }
        }
      `}</style>
    </section>
  )
}
