// =============================================================================
// HOMEPAGE — serve `/` (inglês) e `/pt` (português)
// Hero fullscreen (HomeHero, compartilhado com a capa do /pitch/v2) + Ticker +
// Editorial + Labels + Manifesto + Instagram
//
// Uma página, dois idiomas: o texto vem do dicionário e os links passam por
// localizedPath. Ver src/content/i18n/README.md.
// =============================================================================

import { Fragment } from 'react'
import { TbfLink as Link } from '@/components/TbfLink/TbfLink'
import { sanityFetch, HOMEPAGE_QUERY } from '@/lib/sanity'
import type { HomePageProps } from '@/types'
import { ArticleCard } from '@/components/ArticleCard/ArticleCard'
import { Ticker } from '@/components/Ticker/Ticker'
import { PhotoCarousel } from '@/components/PhotoCarousel/PhotoCarousel'
import { LoadingScreen } from '@/components/LoadingScreen/LoadingScreen'
import { HomeHero } from '@/components/HomeHero/HomeHero'
import { LocalArticleCard } from '@/components/ArticleCard/LocalArticleCard'
import { ZineTeaser } from '@/components/ZineTeaser/ZineTeaser'
import { MonogramDivider } from '@/components/MonogramDivider/MonogramDivider'
import { InstagramFloat } from '@/components/InstagramFloat/InstagramFloat'
import { LOCAIS } from '@/content/articles'
import { home } from '@/content/i18n/pages/home'
import serviceStyles from './HomeServices.module.css'
import zineStyles from './HomeZine.module.css'
import { localizedPath, type Lang } from '@/lib/i18n'
import { zineHref } from '@/lib/zine-url'
import type { CarouselArticle } from '@/components/PhotoCarousel/PhotoCarousel'

// NOME E LINK DE CADA FOTO DOS DOIS CARROSSÉIS (pedido do fundador).
// Cada foto tem, agora, nome e link próprios, 1 para 1, na mesma ordem do
// array `photos` de cada PhotoCarousel: não é mais um pool cíclico de
// matérias do CMS. `title` leva uma palavra por linha (quebra `\n`, aplicada
// no CSS via white-space: pre-line em .carousel-slide__title).
//
// Carrossel 01, fotos slide1/01..10.webp, nesta ordem exata. Conferido foto a
// foto contra os prints do fundador (image-25 a image-34): bateu 1 para 1,
// sem troca de ordem.
// 🔴 CONFERIDO NO INSTAGRAM EM 10/09/2026, e o resultado inverteu o diagnostico
// que a auditoria tinha feito. Havia dois links repetidos entre os carrosseis, e
// a suspeita era de copia e cola na SLIDE2. Abrindo os posts, o errado era o da
// SLIDE1:
//   . `DXaLo3CjgQm` e o post do PALCO NEON, que e a foto slide2/02. A slide1/02
//     e o GRUPO DE BONES, e agora aponta para `DPeM0mBDEPa`, o post certo dela.
//   . `DPpNWr7CXj0` (.BORN IN RUNWAY.) continua repetido de proposito: slide1/04
//     e slide2/04 sao a MESMA foto em recortes diferentes, entao o mesmo post nos
//     dois esta certo. Nao "consertar" isso: e duplicacao de FOTO, nao de link.
// Quem quiser mexer aqui de novo: abra o post antes, a foto decide.
const SLIDE1_ARTICLES: CarouselArticle[] = [
  { title: '.BRAZILIAN\nHIGH\nSUMMER.', href: 'https://www.instagram.com/p/DXKxoDVFdPs/' },
  { title: '.THE\nBRAZILIAN\nBACKSTAGE.', href: 'https://www.instagram.com/p/DPeM0mBDEPa/' },
  { title: '.THE\nBRAZILIAN\nLIFESTYLE.', href: 'https://www.instagram.com/p/DPbjzwgjbKM/' },
  { title: '.BRAZILIAN\nRUNWAY\nLIFESTYLE.', href: 'https://www.instagram.com/p/DPpNWr7CXj0/' },
  { title: '.THE\nFASHION\nMOOD.', href: 'https://www.instagram.com/p/DPUk0hvgn-6/' },
  { title: '.BRAZILIAN\nRUNWAY\nCULTURE.', href: 'https://www.instagram.com/p/Da5fZDlOfoj/' },
  { title: '.BRAZILIAN\nFASHION\nMAGAZINE.', href: 'https://www.instagram.com/p/DPUzB6BD3-9/' },
  { title: '.THE\nBRAZILIAN\nDEBUT.', href: 'https://www.instagram.com/p/DO1wm-kD93p/' },
  { title: '.WITH\nCULTURAL\nIMPACT.', href: 'https://www.instagram.com/p/DPKfbR6jmx_/' },
  { title: '.BRAZILIAN\nFASHION\nREEL.', href: 'https://www.instagram.com/p/DPXO1KyDjKL/' },
]

// Carrossel 02, fotos slide2/01,02,03,04,05,06,09.webp, nesta ordem.
// 🔴 ORDEM CONFERIDA CONTRA OS PRINTS (image-35 a image-41): NÃO bateu com a
// ordem literal do pedido. Os prints mostram cada foto deslocada uma posição
// para frente, então slide2/09 é a mesma foto do primeiro print, não do
// último. A ordem abaixo segue o que os prints mostram: a foto decide, a
// lista não.
function slide2Articles(path: (p: string) => string): CarouselArticle[] {
  return [
    { title: '.THE\nBRAZILIAN\nAFTERPARTY.', href: 'https://www.instagram.com/p/DPUs4WKlG6n/' }, // 01
    { title: '.BRAZILIAN\nFASHION\nWEEK.', href: 'https://www.instagram.com/p/DXaLo3CjgQm/' }, // 02
    { title: '.THE\nLOST\nTAPE.', href: 'https://www.instagram.com/p/DX-b6Pbium6/' }, // 03
    { title: '.BRAZILIAN\nFASHION\nMAGAZINE.', href: 'https://www.instagram.com/p/DPpNWr7CXj0/' }, // 04
    { title: '.BRAZILIAN\nRUNWAY\nCULTURE.', href: 'https://www.instagram.com/p/DPbo2BBCaIB/' }, // 05
    { title: '.BRAZILIAN\nCOUNTRY\nSIDE.', href: path('/zine/brazilian-country-side') }, // 06, matéria interna
    { title: '.BRAZILIAN\nDEMO\nREEL.', href: 'https://www.instagram.com/p/DP-F299lK8V/' }, // 09
  ]
}

export default async function HomeView({ lang }: { lang: Lang }) {
  const t = home[lang]
  const path = (p: string) => localizedPath(p, lang)

  let data: HomePageProps = {
    featuredPost: undefined,
    latestPosts: [],
    siteSettings: {
      _id: 'default',
      _type: 'siteSettings',
      siteTitle: '.THE BRAZILIAN FACTORY.',
      collectiveApplicationOpen: false,
    },
  }

  try {
    const fetched = await sanityFetch<HomePageProps>(HOMEPAGE_QUERY)
    if (fetched) data = fetched
  } catch {
    // Static fallback — non-blocking
  }

  // Nome e link de cada foto do carrossel 02 (item 17 é matéria interna, e por
  // isso depende de `path`, com idioma).
  const carousel2Articles = slide2Articles(path)

  // Vitrine da home = só matéria com capa. O critério é o MESMO que o
  // <ArticleCard /> usa para decidir se desenha a foto ou o bloco chapado
  // (`post.heroImage`), de propósito: se um dia ele mudar de campo, este filtro
  // tem que mudar junto, e a única forma de garantir isso é os dois lerem a
  // mesma coisa. Se a featured não tem capa, ela não é promovida a featured nem
  // rebaixada a standard — ela simplesmente não entra.
  const featuredWithCover = data.featuredPost?.heroImage ? data.featuredPost : undefined
  const postsWithCover = data.latestPosts.filter((p) => p.heroImage)
  // Quando o Sanity nao devolve NENHUMA materia com capa, quem desenha a grade
  // e a lista LOCAL (as materias que vivem no repo). Isso esta escrito la
  // embaixo, no JSX, com esta mesma condicao.
  const usandoLocais = !featuredWithCover && postsWithCover.length === 0

  // Quantos cards a grade vai realmente desenhar. Quando e UM, a grade
  // multi-coluna precisa saber (ver `.editorial-grid--solo` em components.css):
  // sem isso, o card unico fica do tamanho de um terco da tela.
  //
  // 🔴 A CONTA OLHAVA SO O SANITY, e por isso mentia. Com o Sanity vazio ela
  // dava 1 (o `|| 1` do fallback), a grade entrava em `--solo`, e as TRES
  // materias locais empilhavam numa coluna de 66% de largura, com o resto da
  // tela vazio. Foi o que o fundador viu em 10/09/2026 e leu como "muito espaco
  // sobrando": nao era falta do layout Pinterest, era o Pinterest DESLIGADO por
  // uma contagem que nao contava quem estava na tela. A conta agora conta quem
  // e desenhado, que e a unica versao dela que nao volta a mentir.
  const homeCardCount = usandoLocais
    ? LOCAIS.length
    : (featuredWithCover ? 1 : 0) + postsWithCover.length

  // GRADE EM BLOCOS DE TRÊS (15/12/2026). Cada bloco tem 3 cards; o último
  // bloco termina no card de sombra. Com N matérias: linhas = N/3 (de 1 a 3),
  // slots = 3 por linha, os (slots - 1) primeiros são cards e a matéria do
  // slot final vira o fundo esmaecido do card de acesso à zine.
  const itens: { key: string; node: React.ReactNode }[] = usandoLocais
    ? LOCAIS.map((a, i) => ({
        key: a.slug,
        node: (
          <LocalArticleCard key={a.slug} article={a} lang={lang} variant={i === 0 ? 'featured' : 'standard'} />
        ),
      }))
    : [
        ...(featuredWithCover
          ? [{ key: featuredWithCover._id, node: <ArticleCard key={featuredWithCover._id} post={featuredWithCover} variant="featured" /> }]
          : []),
        ...postsWithCover.map((post) => ({
          key: post._id,
          node: <ArticleCard key={post._id} post={post} variant="standard" />,
        })),
      ]
  // Grade: 6 cards completos e a linha-teaser esmaecida com as matérias
  // seguintes, sem repetir nenhuma. Faltou para fechar a linha: ela mostra
  // menos cards, nunca duplicados.
  const blocos = itens.slice(0, 6)
  const teaser = itens.slice(6, 9)

  return (
    <>
      <LoadingScreen />

      {/* Bolha flutuante do Instagram, pedido do fundador no bloco "AJUSTES
          NA HOMEPAGE": so aqui, nunca no layout global. */}
      <InstagramFloat />

      {/* ─── HERO — LOGOTYPE CENTRALIZADO ────────────────────────────────────── */}
      <HomeHero />

      {/* ─── TICKER ──────────────────────────────────────────────────────────── */}
      <Ticker />

      {/* ─── PHOTO CAROUSEL ──────────────────────────────────────────────────────
             Acima do trilho, o respiro é este paddingTop: nasce centrado entre
             o letreiro e o trilho, em vez de colado nele. Gestalt, pedido do
             fundador 2026-07-31 (a medida caiu à metade em 2026-07-31, mesma
             sessão). Mexeu neste respiro? Confira o de baixo também. */}
      <div style={{ background: '#000000', paddingTop: 'var(--tbf-home-carousel-gap)' }}>
        <PhotoCarousel articles={SLIDE1_ARTICLES} fallbackLabel={t.magazine.cta} />
      </div>

      {/* ─── GLIFO ENTRE CARROSSEL E MATÉRIAS ────────────────────────────────────
             Layout ficava sobrecarregado com o carrossel colado na grade
             (pedido do fundador 2026-09-16). O respiro do proprio glifo
             (paddingBlock) ja separa as duas secoes, igual acima e abaixo:
             sem classe extra de margem, que criava vao grande demais somado
             ao paddingTop da grade logo depois (pedido do fundador
             2026-09-16, correcao no mesmo dia). */}
      <MonogramDivider />

      {/* ─── EDITORIAL GRID ──────────────────────────────────────────────────────
             O rótulo "MAGAZINE" saiu (pedido do fundador 2026-07-31): as capas
             já dizem o que a seção é, e ele era a única coisa entre o carrossel
             e os cards, o que desequilibrava o respiro de baixo. O nome da
             seção segue existindo para leitor de tela no aria-label. */}
      <section
        aria-label={t.magazine.sectionLabel}
        style={{
          paddingTop: 'var(--tbf-home-carousel-gap)',
          paddingBottom: 'var(--tbf-space-10)',
        }}
      >
        <div className="editorial-grid editorial-grid--blocks container">
          {blocos.map((item) => (
            <Fragment key={item.key}>{item.node}</Fragment>
          ))}

          {/* A LINHA SEGUINTE é a porta para o resto da zine: três matérias
              esmaecidas e UM link só, sobre a linha inteira, com o botão ao
              centro. As matérias de fundo são inertes (sem foco, sem leitor). */}
          {teaser.length > 0 && (
          <ZineTeaser href={zineHref(undefined, lang)} label={t.magazine.more}>
            {teaser.map((item, i) => (
              <div key={`${item.key}-t${i}`} className={zineStyles.ghostCell}>
                {item.node}
              </div>
            ))}
          </ZineTeaser>
          )}
        </div>
      </section>

      {/* ─── MONOGRAM DIVIDER ─────────────────────────────────────────────────── */}
      <MonogramDivider />

      {/* ─── SÃO PAULO MANIFESTO QUOTE ──────────────────────────────────────── */}
      <section
        className={`container ${zineStyles.sp}`}
        aria-labelledby="sp-quote-heading"
      >
        {/* Enxuta (15/12/2026): só o idioma da página, sem a tradução embaixo. */}
        <blockquote className={`manifesto-fragment ${zineStyles.spQuote}`}>
          <span id="sp-quote-heading" style={{ display: 'none' }}>{t.saoPaulo.srHeading}</span>
          {t.saoPaulo.quote}
          <span className={zineStyles.spGloss} lang="en">{t.saoPaulo.gloss}</span>
        </blockquote>
        <cite className={zineStyles.spCite}>{t.saoPaulo.credit}</cite>
      </section>

      {/* ─── CAROUSEL 02 — acima do manifesto ──────────────────────────────── */}
      <PhotoCarousel
        articles={carousel2Articles}
        fallbackLabel={t.magazine.cta}
        photos={[
          '/images/slide2/01.webp','/images/slide2/02.webp','/images/slide2/03.webp',
          '/images/slide2/04.webp','/images/slide2/05.webp','/images/slide2/06.webp',
          '/images/slide2/09.webp',
        ]}
      />

      {/* ─── MANIFESTO + SERVIÇOS DA CASA ───────────────────────────────────────
             Pedido do fundador 15/12/2026: os serviços saíram de baixo do hero e
             vieram para o lado do manifesto. Mobile empilha (manifesto primeiro),
             desktop em duas colunas: manifesto à esquerda, serviços à direita. */}
      <section
        className={`container ${serviceStyles.pair}`}
        aria-labelledby="manifesto-fragment-heading"
      >
        <div className={serviceStyles.manifesto}>
          <p className={serviceStyles.eyebrow} id="manifesto-fragment-heading">
            {t.manifesto.eyebrow}
          </p>

          <blockquote className={`manifesto-fragment ${serviceStyles.quote}`}>
            {t.manifesto.quote[0]} {t.manifesto.quote[1]}<br />{t.manifesto.quote[2]} {t.manifesto.quote[3]}
          </blockquote>

          <p className={`manifesto-fragment ${serviceStyles.line}`}>{t.manifesto.line}</p>

          <Link href={path('/manifesto')} className="btn btn--primary">
            {t.manifesto.cta}
            <span className="btn__arrow" aria-hidden="true">→</span>
          </Link>
        </div>

        <div className={serviceStyles.services} aria-labelledby="services-heading">
          <h2 id="services-heading" className={serviceStyles.heading}>{t.services.title}</h2>
          <ul className={serviceStyles.rail}>
            {t.services.cards.map((card, i) => {
              // O número de 30 dias ganha destaque tipográfico; o resto do texto fica como veio.
              const m = card.body.match(/^(.*?)(\d{3}[.,]\d{3})(.*)$/)
              return (
                <li key={card.title} className={serviceStyles.item}>
                  <Link href={path('/contact-us')} className={serviceStyles.card}>
                    <span className={serviceStyles.num} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <span className={serviceStyles.text}>
                      <span className={serviceStyles.title}>{card.title}</span>
                      <span className={serviceStyles.body}>
                        {m ? (<>{m[1]}<strong className={serviceStyles.stat}>{m[2]}</strong>{m[3]}</>) : card.body}
                      </span>
                      {m && <span className={serviceStyles.note}>{t.services.statNote}</span>}
                      <span className={serviceStyles.cardCta}>
                        {card.cta}
                        <span className={serviceStyles.arrow} aria-hidden="true">→</span>
                      </span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
          <Link href={path('/contact-us')} className={`btn btn--primary ${serviceStyles.generalCta}`}>
            {t.services.cta}
            <span className="btn__arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  )
}
