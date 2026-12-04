'use client'

// =============================================================================
// PITCH 5.0 CLIENT · working deck, 7 cenas + capa (rodada 23/10/2026)
// -----------------------------------------------------------------------------
// NASCEU CÓPIA DA 3.0 (pedido do fundador, CHANGES #01, 19/10/2026), pela mesma
// razão com que a 3.0 nasceu da 2.0: divergir sem tocar no deck que já foi
// apresentado. O casco (DeckShell) e o conteúdo da 3.0 (`v3-scenes.ts`) são
// reaproveitados; só o que é novo mora em `v5-scenes.ts`.
//
// O QUE A 4.0 ACRESCENTA
//   1. Cronômetro de 10 minutos no canto (`DeckTimer.tsx`).
//   2. cena-01: o fundador (jornada e o que faz), logo depois da capa.
//   3. cena-06: cada vertical ganha o anel de avatar e abre o StoryPlayer
//      (layout padrão de stories, `npm run check:stories`).
//   4. (22/10/2026 b) deck para PARCEIRO ESTRATEGICO: cena-05 mercado e mapa,
//      cena-07 como cada vertical ganha + roadmap, cena-09 o que construimos
//      juntos (no lugar da cena de CNPJ e regime), metricas no case VERAOZAO e
//      area de metricas da TFD (`TfdSheet.tsx`).
// As cenas 02 a 04 são as 01 a 03 da 3.0, renumeradas. Decisões de layout das
// cenas herdadas estão documentadas no `PitchV3Client.tsx`.
// Mobile-first. Prefixo de CSS novo: `.p5-*`.
// =============================================================================

import { MetaPitchEvent } from '@/components/Analytics/MetaEvent'
import { Fragment, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { TbfLink as Link } from '@/components/TbfLink/TbfLink'
import { PressLogosCarousel } from '../v1/PressLogosCarousel'
import { HeroVideo } from '@/components/HeroVideo/HeroVideo'
import { V5Cover } from './V5Cover'
import { Ticker } from '@/components/Ticker/Ticker'
import { TbfWordmark } from '../v3/TbfWordmark'
import { DeckTimer } from './DeckTimer'
import { StoryPlayer } from '@/components/StoryPlayer/StoryPlayer'
// O anel abre o StoryPlayer, o layout padrao de stories da .TBF. (regra 4: apontar, nao copiar).
import { StoryRing } from '@/components/tavaristico/StoryRing'
import { COVER, REFERENCE, CASE } from '@/content/pitch/v3-scenes'
import { SCENES_V5, TOTAL_V5, FOUNDER, VERAOZAO_METRICS, VERAOZAO_REEL, OPENING, CASE_V5 } from '@/content/pitch/v5-scenes'
import { OpeningScene, QuestionPanel } from './ThesisScene'
import { FrontsScene } from './FrontsScene'
import { CloseScene } from './CloseScene'
// ─── O casco do formato mora fora deste arquivo ──────────────────────────────
// EXTRAÍDO em 2026-08-18 para `src/components/DeckShell/DeckShell.tsx`: as
// constantes, a camada de tradução, a animação de entrada, a régua `?grid=1`, o
// passador, o kicker ancorado, o numeral e a geometria de uma cena por tela
// saíram daqui inteiros, junto com o bloco de CSS. Nada mudou de comportamento;
// o que mudou é que a proposta em `/proposta/castelo` usa o MESMO casco em vez
// de uma cópia. O porquê de cada decisão de layout continua documentado lá.
//
// O deck do pitch segue dono do seu conteúdo: as cenas, o cartão de portfólio e
// tudo que fala da .TBF. continuam neste arquivo.
import {
  ACCENT,
  EASE,
  PAPER,
  DeckNav,
  DeckStyles,
  GridRuler,
  Kicker,
  PitchReveal,
  S,
} from '@/components/DeckShell/DeckShell'

const EDITORIAL_VIDEO = {
  desktop: { av1: '/videos/editorial-desktop.av1.mp4', h264: '/videos/editorial-desktop.mp4' },
  mobile: { av1: '/videos/editorial-mobile.av1.mp4', h264: '/videos/editorial-mobile.mp4' },
}

// ─── Mosaico do fundador (cena-01): esteira vertical, MESMA velocidade em todas ─
// Rodada 29/10 (CHANGES #01, itens 133 a 137). Pedido: "deixe todas essas peças na
// mesma velocidade". Velocidade em px/s é altura do laço ÷ duração; com a duração igual
// e laços de alturas diferentes, cada coluna andava num ritmo (61 a 78 px/s no desktop).
// Agora a duração de CADA coluna sai da altura do laço dela: `--p5-dur` = laço ÷
// REEL_PX_PER_S, medida no navegador porque o laço depende da largura da coluna, que muda
// com a tela. Sentido de cada coluna e defasagem entre elas ficam no CSS (`--p5-phase`).
//
// O laço é UMA cópia da lista. O trilho leva REEL_COPIES cópias e anda de 0 a uma cópia
// (-100% / REEL_COPIES), então a volta fecha sem emenda. O vão aparece quando a janela da
// coluna passa de (REEL_COPIES - 1) laços; com 3 cópias a janela pode ter até 2 laços.
// Medido: ela ocupa 18% de um laço no celular (390x664), 40% no desktop (1440x900) e 113%
// num tablet em pé (768x1024), onde duas cópias já abririam vão no fim do laço.
// Sem a medição (antes de montar) vale o 24s do CSS, igual para todas.
const REEL_PX_PER_S = 68
const REEL_COPIES = 3

function FounderReel() {
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return
    const tune = () => {
      grid.querySelectorAll<HTMLElement>('.p5-reel__track').forEach((track) => {
        const height = parseFloat(getComputedStyle(track).height)
        // Coluna escondida no celular (display: none) não tem altura: fica no 24s do CSS
        // e é medida quando a grade mudar de largura e ela aparecer.
        if (!height) return
        track.style.setProperty('--p5-dur', `${(height / REEL_COPIES / REEL_PX_PER_S).toFixed(3)}s`)
      })
    }
    tune()
    const ro = new ResizeObserver(tune)
    ro.observe(grid)
    return () => ro.disconnect()
  }, [])

  return (
    <div className="p5-reel" aria-hidden="true">
      <div className="p5-reel__grid" ref={gridRef}>
        {FOUNDER.reel.map((col, ci) => (
          <div key={ci} className={`p5-reel__col p5-reel__col--${ci}`}>
            <div className="p5-reel__track" style={{ '--p5-copies': REEL_COPIES } as React.CSSProperties}>
              {Array.from({ length: REEL_COPIES }, (_, copy) => (
                <Fragment key={copy}>
                  {col.map((t, i) => (
                    <div key={t.src} className="p5-reel__tile" style={{ aspectRatio: t.ar }}>
                      <Image
                        src={t.src}
                        alt=""
                        fill
                        sizes="(max-width: 767px) 38vw, 20vw"
                        quality={90}
                        className="p5-reel__img"
                        loading={copy === 0 && i < 4 ? 'eager' : 'lazy'}
                      />
                    </div>
                  ))}
                </Fragment>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Cartão de portfólio expansível (cena-05) ────────────────────────────────
// Cada propriedade mostra nome + papel na primeira leitura. Por que e formas
// só aparecem na expansão: hover no desktop, toque no mobile.
//
// Estado em React, não CSS puro: `:hover` sozinho não é confiável em toque
// (alguns navegadores mobile mantêm o estado de hover depois do dedo sair, ou
// nunca o disparam). Com `onMouseEnter`/`onClick` o desktop abre no hover e
// segue o link no clique (já aberto, `open` é `true`, o clique não é mais
// interceptado); o mobile abre no primeiro toque e segue o link no segundo.
//
// O painel expandido é absolute + overflow-y:auto DENTRO do próprio cartão
// (nunca por cima de outro, nunca fora da seção): a regra "um movimento, uma
// tela" não permite que a expansão empurre a cena para fora da janela.
// PAINEL DO CASE: alterna as fotos sozinho, tipo um gif (pedido do fundador
// 2026-08-12: "está ilegível, preciso que tenha uma proporção maior e fique
// alternando entre fotos"). O filme de lançamento é a PRIMEIRA moldura e toca em
// laço; depois dele o painel cruza as nove fotos do arco, uma a cada 2,4s.
// Sem biblioteca: dois nós sobrepostos e opacidade, que é o que uma troca de
// imagem precisa. Respeita prefers-reduced-motion (ver o CSS no fim do arquivo).
// O PLAYER DE STORIES E A ESTEIRA SAIRAM DAQUI (2026-08-14). Os dois viraram
// `src/components/StoryPlayer/StoryPlayer.tsx`, compartilhados com a proposta de
// hospedagem em /creators/tavaristico/hospitality, o fundador pediu "a mesma
// lógica do layout 05" lá, e duas cópias significaria que o próximo ajuste de
// ritmo ou de contraste só chegaria numa das duas (regra 4: apontar, não copiar).
// O porquê de cada detalhe do player mora no cabeçalho daquele arquivo.

// Sequência do case (cena-05, rodada 26/10/2026): as peças da campanha trocam
// em CORTE SECO, como no visualizador de stories do portfólio (pedido do
// fundador: "cortes secos igual esse"). Troca instantânea de quadro: sem
// crossfade, sem zoom, sem transição CSS. Todas as imagens ficam montadas e
// carregadas; só a visibilidade muda. Com prefers-reduced-motion, fica na primeira.
const CASE_CUT_MS = 2400
function CaseFilm() {
  const frames = CASE.media
  const [i, setI] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setI((n) => (n + 1) % frames.length), CASE_CUT_MS)
    return () => window.clearInterval(t)
  }, [frames.length])
  // Rodada 29/10 (CHANGES #01, itens 139 e 140): o quadro 9:16 devolve só o
  // próprio quadro. A coluna do filme (`.p5-case__media`) passou para a cena,
  // porque quem manda na largura dele é a grade, não o conteúdo.
  return (
    <div className="p5-case__video" role="img" aria-label={VERAOZAO_REEL.alt.pt}>
      {frames.map((m, idx) => (
        <Image
          key={m.src}
          src={m.src}
          alt=""
          fill
          sizes="(max-width: 767px) 54vw, 30vw"
          quality={85}
          priority={idx < 2}
          className="p5-case__frame"
          style={{ visibility: idx === i ? 'visible' : 'hidden' }}
        />
      ))}
    </div>
  )
}

// ─── Página ──────────────────────────────────────────────────────────────────

/**
 * 5.0: sem proposta enderecada. O fecho usa sempre `PARTNERSHIP_OPEN` (a cena aberta).
 * O pitch overlens nao existe nesta versao.
 */
export function PitchV5Client() {
  const [caseStoryOpen, setCaseStoryOpen] = useState(false)
  const caseStoryLabel = 'VERÃOZÃO campaign pieces'
  return (
    <div className="p3-deck">
      <MetaPitchEvent />
      <DeckNav scenes={SCENES_V5} total={TOTAL_V5} />
      <DeckTimer />
      <GridRuler />

      {/* ── CENA 00 · CAPA ────────────────────────────────────────────────────
             A CAPA DE ANTES, DE VOLTA (pedido do fundador 2026-08-12), lida como
             PAGINA 00: o hero da home mais o tabloide em movimento. Ela nao
             recebe kicker nem numeral porque nao e uma cena de argumento, e o
             passador mostra 00 nela. E a unica secao do deck sem a geometria S:
             o hero ja se mede em tela cheia e o Ticker corre logo abaixo. */}
      <section id="cena-00" aria-label="Cover" style={{ scrollSnapAlign: 'start' }}>
        <V5Cover />
      </section>

      {/* LETREIRO EM TODAS AS CENAS (pedido do fundador #03, #01 CHANGES
          2026-08-14: "preciso que o letreiro motion esteja em TODAS as páginas
          assim como na v2").

          Ele já estava aqui e já era `position: sticky`, o que não funcionava
          era o LUGAR. Ele nascia DENTRO da `section#cena-00`, e um elemento
          sticky só gruda enquanto o pai dele está na tela: passada a capa, o
          letreiro ia embora junto com ela e as sete cenas seguintes rodavam sem
          ele. É exatamente por isso que na 2.0 ele é filho direto do deck, e é
          para lá que ele volta.

          Não mexer na altura: `--p3-band` já contava com o letreiro pinado no
          topo (é dela que saem o encaixe e a altura de cada cena), então a
          geometria do deck não muda, ela só passa a valer de verdade. */}
      <Ticker />

      {/* ── CENA 01 · O FUNDADOR (novo na 4.0) ─────────────────────────────────
             Primeira cena depois da capa: quem está por trás. Só fato já
             publicado (ver `v5-scenes.ts`). O retrato é o mesmo de
             /creators/tavaristico, em círculo como os retratos do deck. */}
      <section id="cena-01" style={{ ...S, background: '#000000' }} aria-label="The Founder">
        <Kicker n="01" pt="The Founder" en="" />

        <PitchReveal delay={100} slot="head">
          <h2 className="p3-h2 p3-h2--md p5-founder__title">
            {FOUNDER.headline.en[0]} {FOUNDER.headline.en[1]}
          </h2>
        </PitchReveal>

        <div className="p5-founder">
          <PitchReveal delay={200}>
            <div className="p5-founder__info">
              <div className="p5-founder__id">
                <Image
                  src={FOUNDER.portrait}
                  alt={FOUNDER.alt}
                  width={400}
                  height={400}
                  sizes="(max-width: 767px) 18vw, 8vw"
                  className="p5-founder__img"
                />
                <div>
                  <p className="p5-founder__name" style={{ color: PAPER }}>
                    {FOUNDER.name}
                  </p>
                  <p className="p5-founder__alias" style={{ color: ACCENT }}>
                    {FOUNDER.alias}
                  </p>
                  <p className="p3-item-desc">{FOUNDER.role.en}</p>
                </div>
              </div>
              {/* O momento da casa: rotulo em bold, a linha do meio em medium, a ultima em light. */}
              <p className="p5-founder__moment">
                <span className="p5-founder__m-label">{FOUNDER.moment.label}</span>
                <span className="p5-founder__m-mid">{FOUNDER.moment.lines[0]}</span>
                <span className="p5-founder__m-light">{FOUNDER.moment.lines[1]}</span>
              </p>
              <ul className="p5-founder__disc">
                {FOUNDER.disciplines.map((d) => (
                  <li key={d.en} className="p5-founder__chip">
                    {d.en}
                  </li>
                ))}
              </ul>
            </div>
          </PitchReveal>

          {/* O PORTFÓLIO EM MOVIMENTO (ver `FounderReel`, acima). Decorativo (aria-hidden). */}
          <PitchReveal delay={320} style={{ minHeight: 0, height: '100%' }}>
            <FounderReel />
          </PitchReveal>
        </div>
      </section>

      {/* ── CENA 02 · ABERTURA ────────────────────────────────────────────────────
             As duas telas antigas (o hero da home + a Abertura) viraram uma:
             o vídeo editorial dá a presença, o letreiro do fundador dá a
             frase, e Culture™ mora aqui, onde o direcionamento pede que
             esteja. A cena não usa mais o HomeHero, e o Ticker sai do deck. */}
      {/* Rodada 26/10 tarde: a pergunta e a tese (antiga cena 04) moram aqui,
             como camada sobre o mesmo video, por toque. `ThesisScene.tsx`. */}
      <OpeningScene
        background={
          <>
            <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
              <HeroVideo sources={EDITORIAL_VIDEO} poster="/images/editorial-feature.webp" opacity={0.35} />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(to bottom, transparent 0%, transparent 58%, rgba(0,0,0,0.72) 100%)',
                }}
              />
            </div>

          </>
        }
        cover={
          <div
            style={{
              position: 'relative',
              zIndex: 1,
              padding: 'clamp(2rem, 6vw, 5rem)',
              paddingBottom: 'clamp(5.75rem, 8vw, 7rem)',
            }}
          >
            {/* 5.0: sairam o carimbo CONFIDENTIAL, o Culture(TM) com a linha de origem e a
                headline SP BASED. No lugar, a definicao da casa, como o fundador escreveu.
                O rotulo "WTF is TBF?" mora no canto superior esquerdo (OpeningScene). */}
            <PitchReveal delay={200}>
              <h1 className="p3-cover-headline p5-cover-headline">{OPENING.coverText}</h1>
            </PitchReveal>

            <PitchReveal delay={330}>
              <TbfWordmark className="p3-cover-wordmark" />
            </PitchReveal>

            <PitchReveal delay={450}>
              <p className="p3-body" style={{ maxWidth: 'var(--p3-measure)' }}>
                {COVER.body}
              </p>
            </PitchReveal>
          </div>
        }
      />

      {/* ── CENA 03 · CAMPO DE REFERÊNCIA ───────────────────────────────────── */}
      <section
        id="cena-03"
        style={{
          ...S,
          // O trilho de logos é sangrado: o respiro lateral vive no cabeçalho da
          // seção, não na seção, senão o carrossel deixa de correr de ponta a ponta.
          paddingInline: 0,
          background: '#000000',
          position: 'relative',
        }}
        aria-label="Question and Reference Field"
      >
        {/* 5.0: a pergunta e a cadeia (imagens 5 e 6) ficam na mesma pagina, em cima do
            campo de referencia, em portugues. Sem camada, sem toque. */}
        <Kicker n="03" pt="Valor Cultural" en="" />
        <QuestionPanel />

        {/* O kicker traz o próprio recuo lateral (`.p3-kicker-slot`), então
            esta cena não precisa mais do invólucro que devolvia a margem
            que a seção sangrada tirou. */}
        <Kicker n="03" pt="Campo de Referência" en="" />

        <PitchReveal delay={100} slot="head" style={{ paddingInline: 'clamp(1.25rem, 5vw, 6rem)' }}>
          <h2 className="p3-h2 p3-h2--md p3-refs-headline">
            {REFERENCE.headline.pt[0]}
            <br />
            <span style={{ color: ACCENT }}>{REFERENCE.headline.pt[1]}</span>
          </h2>
        </PitchReveal>

        {/* O TRILHO VAI PARA O MEIO DA CENA (#02, #01 CHANGES 2026-08-14:
            "coloque esse carrossel no meio do slide, acima dele: apenas o
            título"). A cena ancora no topo (é a regra do deck, ver `S`), então
            tudo nascia grudado em cima e sobrava um terço de tela preta embaixo
           , foi o "layout mal distribuído" que ele viu.

            `margin-block: auto` num filho de coluna flex reparte o espaço livre
            IGUALMENTE acima e abaixo dele: o trilho passa a flutuar no centro do
            que sobra entre o título e a ponte, e a cena se distribui sozinha em
            qualquer altura de janela. É uma propriedade, não uma altura chutada,
            e por isso não precisa ser remedida a cada viewport. */}
        <div className="p3-refs-rail">
          <PressLogosCarousel spacing="wide" />
        </div>

        {/* ── As DUAS personalidades de referência ─────────────────────────────
               Selecionadas pelo fundador em CHANGES/PERSONALITIES (prefixo
               SELECTED no arquivo). Licença livre, crédito e origem registrados
               no _CREDITOS.md daquela pasta. O retrato é 1:1 na origem, então o
               quadro nunca deforma.

               UM EM CADA EXTREMIDADE, LIGADOS POR PONTOS (pedido #04). A fila
               virou uma PONTE: Warhol numa ponta, Oswald na outra, e entre eles
               a mesma linha pontilhada que corre embaixo de HOME no menu. É a
               cena inteira dizendo, sem escrever, o que a frase de baixo depois
               escreve, "campos diferentes, a mesma capacidade".

               Por que a linha é um elemento à parta e não uma borda de um dos
               dois: ela precisa nascer no centro e crescer para os dois lados
               quando a cena entra (ver `.p3-refs-bridge__line`), e borda de
               figura não faz isso sem empurrar o retrato de lugar. */}
        <div className="p3-refs-people">
          <div className="p3-refs-bridge">
            {REFERENCE.people.map((person, i) => (
              <Fragment key={person.name}>
                {/* A linha entra entre os dois, e só entre os dois. */}
                {i > 0 && (
                  <PitchReveal delay={340}>
                    <span className="p3-refs-bridge__line" aria-hidden="true" />
                  </PitchReveal>
                )}
                <PitchReveal delay={200 + i * 90}>
                  <figure className="p3-person">
                    <Image
                      src={person.src}
                      alt={person.name}
                      width={1200}
                      height={1200}
                      className="p3-person__img"
                      sizes="(max-width: 767px) 30vw, 14vw"
                    />
                    {/* SÓ O NOME. O papel de cada um já é dito pela frase que
                        fecha o bloco; aqui basta o rosto e o nome. */}
                    <figcaption>
                      <p className="p3-person__name">{person.name}</p>
                    </figcaption>
                  </figure>
                </PitchReveal>
              </Fragment>
            ))}
          </div>

          {/* A frase fecha o bloco, não abre: entra depois dos cinco rostos,
              como conclusão do que a pessoa acabou de ver. Por isso o delay é
              o maior da seção. */}
          <PitchReveal delay={650}>
            <p className="p3-assert p3-refs-people__lead">
              {REFERENCE.close.pt}
            </p>
          </PitchReveal>
        </div>
      </section>

      {/* ── CENA 04 · DA CULTURA AO NEGOCIO (rodada 23/10/2026) ──────────────────
             As quatro frentes empilhadas; cada uma abre em tela cheia.
             Fundiu as antigas cenas 06 e 07. `FrontsScene.tsx`. */}
      <FrontsScene />

      {/* ── CENA 05 · CASE SELECIONADO ───────────────────────────────────────────
             Mídia protagonista, texto mínimo. O filme vertical dá a atmosfera;
             as nove imagens correm em faixa horizontal, respeitando o arco
             narrativo do array (atmosfera → no ar), sem empurrar a cena para
             fora da tela: o scroll é da faixa, não da cena. ────────────────── */}
      <section id="cena-05" style={{ ...S, background: '#000000' }} aria-label="Selected Case">
        <Kicker n="05" pt="Case" en="" />

        {/* O TÍTULO SAIU DE CIMA DA CENA e foi para o lado do story (pedido do
            fundador 2026-08-14: "verãozão + nome do cliente do lado direito do
            story"). O motivo é geometria: o story é 9/16 e a cena tem altura de
            uma tela. Com o logotipo ocupando uma faixa horizontal em cima, a
            altura que sobrava para o quadro era metade da que existe. Movido
            para a coluna da direita, ele passa a dividir a LARGURA com o quadro
            em vez de disputar altura, e o story cresce até o rodapé da cena.

            A identidade é a da campanha, não a palavra digitada na tipografia da
            casa: a campanha tem letra própria e é ela que roda no Instagram do
            cliente. O `alt` carrega o texto, então o título da cena continua
            existindo para leitor de tela e para o sumário da página. */}
        {/* 20/10/2026 (pedido do fundador): o filme da campanha é o protagonista,
            grande; o resto cai para título curto, uma frase e o anel de stories.
            O parágrafo longo (CASE.body) e a tradução do corpo saíram da tela; o
            texto segue em v3-scenes.ts. O filme é vertical e entra como veio. */}
        {/* RODADA 29/10 (CHANGES #01, itens 139 e 140): "acho que pode melhorar
            esse layout". A grade agora é travada pela ALTURA DO FILME. O filme
            ocupa a caixa útil da cena inteira (do kicker ao respiro do passador)
            e a coluna de texto nasce e termina nas mesmas duas linhas dele:
            identidade, título e anel de stories em cima; os três números em
            cartões iguais embaixo, esticados até a borda direita; a fonte fecha
            a base. Antes o texto boiava no meio e um terço da tela ficava vazio.

            Ordem de leitura = ordem do DOM = hierarquia pedida: filme, logos,
            título, anel, números, fonte. No celular a ordem é a mesma (filme à
            esquerda, texto ao lado, números embaixo). Não empilha: o story é
            9:16 e em 350px de largura um filme empilhado teria ~125px. */}
        <div className="p5-case">
          <div className="p5-case__media">
            <PitchReveal delay={100}>
              <div className="p5-case__film">
                <CaseFilm />
                {/* O icone de stories mora DENTRO do quadro, no canto, como no layout de stories. */}
                <div className="p5-case__ring">
                  <StoryRing
                    cover="/images/pitch/veraozao/o-avatar.webp"
                    alt="Ô De Casa"
                    size={44}
                    ariaLabel={`Open ${caseStoryLabel}`}
                    onClick={() => setCaseStoryOpen(true)}
                  />
                </div>
              </div>
            </PitchReveal>
          </div>

          <div className="p5-case__copy">
            <PitchReveal delay={180}>
              <div className="p5-case__brand">
                {/* 5.0: a identidade do hostel (colorida) vem ANTES do VERÃOZÃO. */}
                <Image
                  src={CASE_V5.clientLogoColor}
                  alt={CASE.client}
                  width={1249}
                  height={420}
                  className="p5-case__client"
                />
                <p className="p5-case__line">{CASE_V5.line}</p>
                <h2 className="p3-h2 p3-case-title">
                  <Image
                    src={CASE.wordmark}
                    alt={CASE.headline}
                    width={900}
                    height={591}
                    priority
                    className="p5-case__wordmark"
                  />
                </h2>
              </div>
            </PitchReveal>
          </div>

          {/* 22/10/2026 b: números confirmados pelo fundador em 25/09/2026 (conta
              @odecasahostel). Três de seis; cada um com o seu período. Fonte em
              `VERAOZAO_METRICS` (v5-scenes.ts). Rodada 29/10 (CHANGES #01, itens
              139 e 140): os três cartões têm largura e altura iguais (três
              colunas iguais, uma linha que estica) e a fonte saiu da grade dos
              cartões para fechar a base da coluna, alinhada à base do filme. */}
          <div className="p5-case__stats">
            <PitchReveal delay={420}>
              <div className="p5-case__metrics">
                {VERAOZAO_METRICS.map((m) => (
                  <div key={m.value} className="p5-case__metric">
                    <span className="p5-case__mval">{m.value}</span>
                    <span className="p5-case__mtxt">
                      <span className="p5-case__mlab">
                        {m.label.pt}
                      </span>
                      <span className="p5-case__mper">{m.period.pt}</span>
                    </span>
                  </div>
                ))}
              </div>
            </PitchReveal>
          </div>

          {caseStoryOpen ? (
            <StoryPlayer
              groups={[
                {
                  id: 'veraozao',
                  handle: 'Ô De Casa',
                  avatarSrc: '/images/pitch/veraozao/o-avatar.webp',
                  timeLabel: 'fev 2026',
                  items: CASE.media.map((m) => ({
                    src: m.src,
                    alt: m.alt.pt,
                    role: m.role.pt,
                  })),
                },
              ]}
              label={caseStoryLabel}
              onClose={() => setCaseStoryOpen(false)}
            />
          ) : null}
        </div>
      </section>

      {/* ── CENA 07 · PARCEIROS, MARCOS E FECHO (rodada 23/10/2026) ─────────────
             Fundiu a antiga 09 (o que construimos juntos) no fecho, no layout
             da cena 06 do pitch v3. `CloseScene.tsx`. */}
      <CloseScene />

      <style>{`
        /* ─── 4.0: timer, fundador, anel das verticais, empresa (mobile-first) ─ */
        .p5-timer {
          position: fixed;
          left: clamp(0.75rem, 3vw, 2rem);
          bottom: clamp(0.9rem, 2vh, 1.4rem);
          z-index: 40;
          margin: 0;
          padding: 0.6rem 0.75rem;
          margin-left: -0.75rem;
          margin-bottom: -0.6rem;
          background: none;
          border: 0;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          opacity: 0.5;
          font-family: var(--tbf-font-family-printed);
          font-weight: 500;
          font-size: clamp(0.8rem, 2.4vw, 0.95rem);
          letter-spacing: 0.08em;
          font-variant-numeric: tabular-nums;
          color: ${PAPER};
          transition: opacity 200ms ease, color 200ms ease;
        }
        .p5-timer:hover { opacity: 0.85; }
        .p5-timer--paused { opacity: 0.95; color: ${ACCENT}; }
        /* Sombra de minuto: borda da tela, sem capturar clique, some sozinha. */
        .p5-flash {
          position: fixed;
          inset: 0;
          z-index: 45;
          pointer-events: none;
          box-shadow: inset 0 0 clamp(2.5rem, 9vw, 6rem) clamp(0.25rem, 1vw, 0.9rem) var(--p5-flash);
          opacity: 0;
          animation: p5-flash 1.6s ease-out 1 both;
        }
        @keyframes p5-flash {
          0% { opacity: 0; }
          18% { opacity: 1; }
          100% { opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .p5-flash { animation-duration: 0.01s; }
        }
        .p3-kicker__en:empty { display: none; }
        .p5-q-layer {
          position: absolute;
          inset: 0;
          z-index: 6;
          display: flex;
          flex-direction: column;
          padding-top: calc(var(--p3-kicker-reserve) - 0.5rem);
          padding-bottom: var(--p3-foot);
          background: #000000;
          opacity: 0;
          visibility: hidden;
          transition: opacity 500ms ${EASE}, visibility 0s linear 500ms;
        }
        .p5-q-layer--on { opacity: 1; visibility: visible; transition: opacity 600ms ${EASE}, visibility 0s linear 0s; }
        .p5-q-layer__body { flex: 1 1 auto; min-height: 0; overflow: hidden; }
        .p5-q-hint { z-index: 7; }
        #cena-03 .p3-refs-people { padding-bottom: 1.6rem; }
        .p5-cover-headline {
          font-size: clamp(1.25rem, 5.6vw, 2.6rem);
          max-width: 24ch;
        }

        /* ─── Passador como no v2 (20/10/2026): número + setas soltas, sem
           círculo de fundo. A pílula escura do casco fica; só o botão perde
           fundo e contorno. O toque continua com 2,2rem de alvo. */
        .p3-deck .p3-nav__btn {
          border: 0;
          background: transparent;
          border-radius: 0;
          width: 2.2rem;
          height: 2.2rem;
        }
        .p3-deck .p3-nav__btn:hover:not(:disabled) {
          background: transparent;
          color: ${ACCENT};
        }

        /* ─── Cena 01: o fundador + portfólio em movimento (22/10/2026 b) ────── */
        /* Mosaico maior que antes: sangra até as bordas laterais da tela e desce
           por cima do respiro de rodapé (o passador flutua por cima). As bordas
           não têm corte duro: duas máscaras de transparência (lateral e vertical)
           fazem o quadro sumir no preto, como sombra que se dissolve. */
        .p5-founder {
          position: relative;
          z-index: 1;
          flex: 1 1 auto;
          min-height: 0;
          display: grid;
          grid-template-columns: 1fr;
          grid-template-rows: auto minmax(0, 1fr);
          gap: clamp(0.4rem, 1.2vh, 1rem);
          margin-top: var(--p3-gap-sm);
          margin-inline: calc(var(--p3-pad-x) * -1);
          /* Rodada 26/10: o mosaico NAO desce mais por baixo do rodape. A caixa
             termina onde o conteudo termina, então as máscaras ficam simétricas
             e o conjunto fica centrado na área dele (antes parecia torto). */
          margin-bottom: 0;
        }
        .p5-founder__info {
          padding-inline: var(--p3-pad-x);
        }
        .p5-founder__id {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .p3-deck h2.p5-founder__title { font-size: clamp(1.05rem, 4vw, 1.3rem); }
        .p5-founder__img {
          width: clamp(2.6rem, min(12vw, 7.5vh), 5.4rem);
          height: auto;
          aspect-ratio: 1 / 1;
          object-fit: cover;
          flex: none;
          border-radius: var(--tbf-radius-full);
          box-shadow: 0 0 0 2px #000000, 0 0 0 3px rgba(240, 237, 230, 0.28);
        }
        .p5-founder__name {
          margin: 0;
          font-family: var(--tbf-font-family-display);
          font-weight: 800;
          font-size: clamp(0.8rem, min(2.6vw, 2.3vh), 1.1rem);
          line-height: 1.1;
        }
        .p5-founder__alias {
          margin: 0.05rem 0 0.15rem;
          font-family: var(--tbf-font-family-display);
          font-weight: 800;
          font-size: clamp(0.6rem, min(1.9vw, 1.8vh), 0.78rem);
          letter-spacing: 0.06em;
        }
        .p5-founder__moment {
          margin: 0.7rem 0 0;
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
          font-family: var(--tbf-font-family-display);
          font-size: 0.82rem;
          line-height: 1.22;
          color: ${PAPER};
        }
        .p5-founder__m-label { font-weight: 800; color: ${ACCENT}; }
        .p5-founder__m-mid { font-weight: 500; }
        .p5-founder__m-light { font-weight: 300; }
        .p5-founder__disc {
          list-style: none;
          margin: 0.75rem 0 0;
          padding: 0;
          display: flex;
          flex-wrap: wrap;
          gap: 0.3rem;
        }
        .p5-founder__chip {
          padding: 0.22rem 0.55rem;
          border-radius: var(--tbf-radius-full);
          background: #050505;
          font-family: var(--tbf-font-family-printed);
          font-weight: 500;
          font-size: 0.58rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: rgba(240, 237, 230, 0.82);
        }

        /* Rodada 23/10: bordas SEM corte seco. UMA máscara com quatro rampas
           longas e suaves (esquerda, direita, topo, base) intersectadas, então o
           mosaico se dissolve no preto em todos os lados, como sombra. */
        .p5-reel {
          height: calc(100% + 0.6rem);
          margin-top: -0.6rem;
          overflow: hidden;
          --p5-fade-x: linear-gradient(to right, transparent 0, rgba(0,0,0,0.25) 6%, rgba(0,0,0,0.7) 13%, #000 24%, #000 76%, rgba(0,0,0,0.7) 87%, rgba(0,0,0,0.25) 94%, transparent 100%);
          --p5-fade-y: linear-gradient(to bottom, transparent 0, rgba(0,0,0,0.25) 7%, rgba(0,0,0,0.7) 15%, #000 28%, #000 70%, rgba(0,0,0,0.6) 84%, rgba(0,0,0,0.2) 93%, transparent 100%);
          -webkit-mask-image: var(--p5-fade-x), var(--p5-fade-y);
          mask-image: var(--p5-fade-x), var(--p5-fade-y);
          -webkit-mask-composite: source-in;
          mask-composite: intersect;
        }
        .p5-reel__grid {
          height: 100%;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.5rem;
          padding-inline: 0.5rem;
        }
        .p5-reel__col {
          min-width: 0;
          overflow: hidden;
        }
        .p5-reel__col--2,
        .p5-reel__col--3,
        .p5-reel__col--4 {
          display: none;
        }
        .p5-reel__track {
          display: flex;
          flex-direction: column;
          /* Rodada 29/10 (CHANGES #01, itens 133 a 137): a duração NÃO é fixa por coluna.
             A variável --p5-dur (altura do laço ÷ velocidade) vem do FounderReel, coluna a
             coluna, então todas andam em px/s iguais mesmo com laços de alturas diferentes.
             O 24s é só o ponto de partida antes da medição. O atraso é uma FRAÇÃO da
             duração (--p5-phase): a defasagem entre colunas sobrevive à troca de duração. */
          animation: p5-reel var(--p5-dur, 24s) linear infinite;
          animation-delay: calc(var(--p5-dur, 24s) * var(--p5-phase, 0) * -1);
          will-change: transform;
        }
        /* Sentidos como estavam: pares sobem, ímpares descem. Fases = os atrasos antigos
           sobre as durações antigas (9/28, 14/26, 5/30, 11/27). */
        .p5-reel__col--1 .p5-reel__track { --p5-phase: 0.32; animation-direction: reverse; }
        .p5-reel__col--2 .p5-reel__track { --p5-phase: 0.54; }
        .p5-reel__col--3 .p5-reel__track { --p5-phase: 0.17; animation-direction: reverse; }
        .p5-reel__col--4 .p5-reel__track { --p5-phase: 0.41; }
        .p5-reel__tile {
          position: relative;
          flex: none;
          width: 100%;
          margin-bottom: 0.5rem;
          border-radius: var(--tbf-radius-card);
          overflow: hidden;
          background: #050505;
        }
        .p5-reel__img {
          object-fit: cover;
        }
        /* O trilho leva --p5-copies cópias da lista (posta pelo FounderReel) e anda de 0
           a UMA cópia: -100% é a altura de todas, então divide pelo número delas. */
        @keyframes p5-reel {
          from { transform: translateY(0); }
          to { transform: translateY(calc(-100% / var(--p5-copies, 3))); }
        }
        @media (prefers-reduced-motion: reduce) {
          .p5-reel__track { animation: none; }
        }

        /* ─── Cena 05: o filme manda na grade (20/10/2026; números 22/10/2026 b;
           recomposta na rodada 29/10, CHANGES #01, itens 139 e 140) ──────────
           A GRADE SAI DA ALTURA DO FILME, não do conteúdo. A variável --p4c-h é a
           caixa útil da cena: o mesmo cálculo do objeto S do casco (janela, menos
           a faixa pinada do topo, o reservado do kicker e o respiro do passador).
           A largura do filme é escrita em número (9:16 dessa altura no desktop,
           uma fração da largura no celular) e não mais "auto" + aspect-ratio:
           a coluna "auto" dependia da altura da linha, que dependia da coluna,
           e o Safari do iPhone fechava esse ciclo em ZERO (o filme sumia no
           celular; medido no WebKit 390x844). Com a largura declarada não há
           ciclo para resolver.

           Celular: filme à esquerda, identidade, título e anel ao lado (topo e
           base alinhados ao filme), três cartões iguais embaixo e a fonte.
           Desktop (900+ em paisagem): filme na altura útil inteira; a coluna da direita
           nasce e termina nas mesmas duas linhas dele, e os cartões esticam até
           a borda direita. */
        .p5-case {
          --p4c-h: calc(100dvh - var(--p3-band) - var(--p3-kicker-reserve) - var(--p3-foot));
          /* Respiro entre a faixa do filme e a fileira dos números. */
          --p4c-rg: calc(var(--p3-gap-lg) * 1.35);
          /* O que a fileira dos números pede abaixo do filme: cartões, fonte e respiro. */
          --p4c-rows: calc(6.6rem + var(--p4c-rg));
          --p4c-vw: min(
            calc((var(--p4c-h) - var(--p4c-rows)) * 9 / 16),
            calc((100vw - 2 * var(--p3-pad-x)) * 0.55)
          );
          position: relative;
          z-index: 1;
          flex: 1 1 auto;
          min-height: 0;
          display: grid;
          grid-template-columns: var(--p4c-vw) minmax(0, 1fr);
          grid-template-rows: auto auto;
          align-content: start;
          column-gap: var(--p3-gap);
          row-gap: var(--p4c-rg);
        }
        .p5-case__media {
          grid-column: 1;
          grid-row: 1;
          min-width: 0;
        }
        .p5-case__film { position: relative; }
        .p5-case__ring {
          position: absolute;
          top: 0.55rem;
          left: 0.55rem;
          z-index: 2;
        }
        .p5-case__video {
          position: relative;
          width: 100%;
          aspect-ratio: 9 / 16;
          overflow: hidden;
          border-radius: var(--tbf-radius-card);
          background: #000000;
        }
        .p5-case__frame { object-fit: cover; }
        .p5-case__copy {
          grid-column: 2;
          grid-row: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: flex-start;
          gap: var(--p3-gap);
        }
        .p5-case__brand {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: var(--p3-gap);
        }
        .p5-case__brand .p3-case-title {
          margin: 0;
        }
        /* O PNG do letreiro traz um halo largo em volta da palavra: a caixa mede
           900x591 e a letra sólida fica no meio, com 54% da largura e 30% da
           altura. Dimensionar pela caixa deixa a letra boiando longe do topo do
           filme e da borda do texto. A variável --p4c-core é a largura da LETRA:
           a imagem nasce 1,844x maior e as margens negativas devolvem o halo ao
           vazio, de modo que a caixa de layout é a própria letra. O brilho
           continua desenhado por fora da caixa, e é isso que alinha o logo ao
           filme (medido em 1440x900: topo da letra a 1px do topo do filme).
           pointer-events: none porque a caixa transparente passa por cima do
           título e não pode roubar seleção de texto. */
        .p5-case__wordmark {
          --p4c-core: 4.4rem;
          display: block;
          width: calc(var(--p4c-core) * 1.844);
          max-width: none;
          height: auto;
          margin: calc(var(--p4c-core) * -0.42);
          pointer-events: none;
        }
        .p5-case__client {
          display: block;
          width: 6.4rem;
          height: auto;
        }
        .p5-case__line {
          margin: 0;
          font-family: var(--tbf-font-family-display);
          font-weight: 700;
          font-size: 0.84rem;
          line-height: 1.2;
          letter-spacing: -0.01em;
          color: ${PAPER};
          text-wrap: balance;
        }
        .p5-case__line .p3-en {
          margin-top: 0.3rem;
          font-size: 0.68rem;
          line-height: 1.2;
          font-weight: 300;
        }
        .p5-case__stories {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: var(--tbf-space-2);
        }
        /* Na coluna estreita do celular o rótulo precisa caber em UMA linha ao
           lado do anel de 56px: gap curto e tracking de 0.06em. */
        .p5-case__stories .p3-label {
          color: rgba(240, 237, 230, 0.72);
          letter-spacing: 0.06em;
        }
        /* Os três números: UMA fileira de cartões de largura e altura iguais
           (três colunas 1fr, linha 1fr), com o número no alto e o texto na
           base de cada cartão. A fonte fecha a base da coluna. */
        .p5-case__stats {
          grid-column: 1 / -1;
          grid-row: 2;
          min-width: 0;
          min-height: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          gap: var(--p3-gap-sm);
        }
        .p5-case__stats > .pitch-reveal:first-child {
          flex: 0 0 auto;
          display: flex;
        }
        .p5-case__metrics {
          width: 100%;
          flex: 0 0 auto;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          grid-auto-rows: 1fr;
          gap: var(--tbf-space-2);
        }
        .p5-case__metric {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 0.25rem;
          min-width: 0;
          padding: 0.45rem 0.5rem;
          background: #050505;
          border-radius: var(--tbf-radius-card);
        }
        .p5-case__mval {
          font-family: var(--tbf-font-family-display);
          font-weight: 800;
          font-size: clamp(0.95rem, 4.6vw, 1.3rem);
          line-height: 1;
          letter-spacing: -0.04em;
          color: ${ACCENT};
        }
        .p5-case__mtxt {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }
        .p5-case__mlab {
          font-family: var(--tbf-font-family-body);
          font-weight: 350;
          font-size: 0.64rem;
          line-height: 1.15;
          color: rgba(240, 237, 230, 0.9);
        }
        .p5-case__mlab .p3-en { font-size: 0.58rem; line-height: 1.15; }
        .p5-case__mper {
          font-family: var(--tbf-font-family-printed);
          font-weight: 500;
          font-size: 0.58rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: rgba(240, 237, 230, 0.5);
        }
        .p5-case__msrc {
          margin: 0;
          font-family: var(--tbf-font-family-printed);
          font-weight: 400;
          font-size: 0.6rem;
          line-height: 1.3;
          letter-spacing: 0.04em;
          color: rgba(240, 237, 230, 0.5);
        }

        /* Tablet: a mesma grade do celular, com a tipografia e os cartões maiores. */
        @media (min-width: 768px) {
          .p5-case { --p4c-rows: calc(6.2rem + var(--p4c-rg)); }
          .p5-case__wordmark { --p4c-core: clamp(6.5rem, 14vw, 9.5rem); }
          .p5-case__client { width: clamp(7.5rem, 16vw, 10.5rem); }
          .p5-case__line { font-size: clamp(1.25rem, 3.8vw, 2.1rem); }
          .p5-case__line .p3-en { font-size: clamp(0.86rem, 1.9vw, 1.1rem); }
          .p5-case__stories .p3-label { font-size: 0.74rem; letter-spacing: 0.1em; }
          .p5-case__metrics { gap: var(--tbf-space-3); }
          .p5-case__metric { padding: var(--tbf-space-2) var(--tbf-space-3); }
          .p5-case__mval { font-size: clamp(1.4rem, 3.2vw, 1.9rem); }
          .p5-case__mlab { font-size: 0.8rem; }
          .p5-case__mlab .p3-en { font-size: 0.7rem; }
          .p5-case__mper { font-size: 0.65rem; }
          .p5-case__msrc { font-size: 0.68rem; }
        }

        /* Desktop (900+ em paisagem; retrato fica na grade do tablet): filme na
           altura útil inteira (9:16 dela, com teto de 32% da
           largura) e a coluna de texto nas mesmas duas linhas dele. A altura da
           grade é a do filme, então a base da fonte cai na base do filme mesmo
           numa janela alta e estreita. Rodada 29/10 (CHANGES #01, itens 139 e
           140): tudo que tem ALTURA aqui é fração da altura do filme (--p4c-u é
           1% dela) e não da janela, então a coluna de texto cabe nas mesmas duas
           linhas dele em 1920x1080, 1440x900 e 1366x768: o conjunto encolhe na
           mesma proporção do filme. Os termos em vw só seguram a LARGURA (número
           grande dentro do cartão, título em duas linhas). */
        @media (min-width: 900px) and (orientation: landscape) {
          .p5-case {
            --p4c-vw: min(calc(var(--p4c-h) * 9 / 16), 32vw);
            --p4c-u: calc(var(--p4c-vw) * 0.017778);
            flex: none;
            height: calc(var(--p4c-vw) * 16 / 9);
            grid-template-rows: auto minmax(0, 1fr);
            column-gap: clamp(2rem, 4.5vw, 5rem);
            row-gap: calc(var(--p4c-u) * 5.5);
          }
          .p5-case__media { grid-row: 1 / span 2; }
          .p5-case__copy { justify-content: flex-start; gap: calc(var(--p4c-u) * 5.5); }
          .p5-case__brand { flex-direction: column; align-items: flex-start; gap: calc(var(--p4c-u) * 4); }
          .p5-case__wordmark { --p4c-core: min(calc(var(--p4c-u) * 26), 11vw); }
          .p5-case__client { width: min(calc(var(--p4c-u) * 28), 12vw); }
          .p5-case__line {
            max-width: 30em;
            font-size: min(calc(var(--p4c-u) * 9), 3.4vw);
            line-height: 1.06;
            letter-spacing: -0.03em;
          }
          .p5-case__line .p3-en {
            margin-top: 0.55em;
            font-size: max(0.9rem, min(calc(var(--p4c-u) * 3.4), 1.45vw));
            line-height: 1.25;
          }
          .p5-case__stories { gap: var(--tbf-space-4); }
          .p5-case__stories .p3-label { font-size: clamp(0.72rem, 0.9vw, 0.9rem); }
          .p5-case__stats { grid-column: 2; }
          .p5-case__metrics { gap: calc(var(--p4c-u) * 2.4); }
          .p5-case__metric { padding: calc(var(--p4c-u) * 2.6); }
          .p5-case__mval { font-size: min(calc(var(--p4c-u) * 6.5), 2.6vw); }
          .p5-case__mtxt { gap: calc(var(--p4c-u) * 0.9); }
          .p5-case__mlab { font-size: max(0.85rem, calc(var(--p4c-u) * 2.3)); }
          .p5-case__mlab .p3-en { font-size: max(0.66rem, calc(var(--p4c-u) * 2.25)); }
          .p5-case__mper { font-size: max(0.68rem, calc(var(--p4c-u) * 1.6)); }
          .p5-case__msrc { font-size: max(0.62rem, calc(var(--p4c-u) * 1.85)); }
        }

        @media (min-width: 768px) {
          .p5-founder {
            margin-top: var(--p3-gap);
            margin-inline: 0;
            grid-template-columns: minmax(15rem, 0.8fr) 2.4fr;
            grid-template-rows: minmax(0, 1fr);
            align-items: start;
            gap: clamp(1.25rem, 3vw, 3rem);
          }
          .p5-founder__info { padding-inline: 0; }
          .p5-founder__moment { font-size: clamp(0.95rem, 1.5vw, 1.25rem); margin-top: 1.1rem; }
          .p3-deck h2.p5-founder__title { font-size: clamp(1.4rem, min(4.4vw, 4.4vh), 2.3rem); }
          .p5-founder__disc { margin-top: 1.4rem; gap: 0.4rem; }
          .p5-founder__chip { padding: 0.3rem 0.7rem; font-size: 0.68rem; }
          /* Rodada 26/10 tarde: cinco colunas e o mosaico sobe 3.25rem (~52px). */
          .p5-reel { height: calc(100% + 3.25rem); margin-top: -3.25rem; }
          .p5-reel__grid {
            align-content: center;
            grid-template-columns: repeat(5, minmax(0, 1fr));
            gap: 0.8rem;
            padding-inline: 0.8rem;
          }
          .p5-reel__col--2,
          .p5-reel__col--3,
          .p5-reel__col--4 { display: block; }
          .p5-reel__tile { margin-bottom: 0.8rem; }
          /* Rodada 29/10 (CHANGES #01, itens 139 e 140): as regras do case
             saíram daqui e moram juntas, em Cena 05, mais acima. */
        }
      `}</style>

      {/* ── Design system do deck + layout responsivo (mobile-first) ─────────── */}
      <DeckStyles />
    </div>
  )
}
