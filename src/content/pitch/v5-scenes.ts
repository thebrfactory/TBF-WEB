// =============================================================================
// PITCH 4.0: CONTEÚDO NOVO E LISTA DE CENAS
// -----------------------------------------------------------------------------
// A 4.0 nasceu da 3.0 (pedido do fundador, CHANGES #01, 19/10/2026). O que não
// mudou continua em `v3-scenes.ts` e é importado de lá; aqui moram só as cenas
// que a 4.0 acrescenta (o fundador e a empresa) e o que cada vertical abre no
// layout padrão de stories. A 3.0 não é tocada.
//
// Todo fato do fundador vem de texto já publicado no repo:
//   about.ts (founder), tavaristico/_data.ts (IDENTITY, SPFW), v3-scenes.ts.
// Todo dado da empresa vem de `_SHARED/LEGAL-ACCOUNTING` e do `CLOSE.legal`.
// Nada inventado. Sem travessão nem en-dash.
// =============================================================================

import type { Bi } from './v3-scenes'

// ─── Cenas (rodada 23/10: deck enxuto, 8 telas) ─────────────────────────────
// Rodada 26/10 tarde: 07 telas viraram 06. A pergunta e a tese (antiga 04) foram
// para DENTRO da abertura (02), por toque. Ordem atual: 00 capa, 01 fundador,
// 02 abertura e tese (revelacao por clique), 03 referencia, 04 as quatro frentes
// (cada uma abre em tela cheia), 05 case, 06 parceiros e fecho.
// (Texto abaixo e da rodada 23/10, com a numeracao antiga.) Saiu a cena de mercado (o essencial foi
// para a 04), a cena "como cada vertical ganha" (virou papel de cada frente na 05)
// e a cena "o que construimos juntos" (os marcos foram para a 07).
// Sem captacao, sem valor, sem equity, sem numero de receita ou cliente.
// Rodada 04/12/2026: o fundador e a abertura viraram UMA cena (a 01, bio primeiro,
// um toque e entra a casa); a antiga 03 (pergunta e referencia) saiu. Quatro cenas.
export const SCENES_V5 = [
  { id: 'cena-00', pt: 'Cover', en: 'Cover', n: '00' },
  { id: 'cena-01', pt: 'The Founder', en: 'The Founder', n: '01' },
  { id: 'cena-02', pt: 'From Culture to Business', en: 'From Culture to Business', n: '02' },
  { id: 'cena-03', pt: 'Selected Case', en: 'Selected Case', n: '03' },
  { id: 'cena-04', pt: 'Partners and Close', en: 'Partners and Close', n: '04' },
] as const

export const TOTAL_V5 = '04'

// ─── Timer ───────────────────────────────────────────────────────────────────
export const TIMER_SECONDS = 10 * 60

// ─── Mosaico do fundador: tipos e atalhos ────────────────────────────────────
// Rodada 29/10 (CHANGES #01, itens 133 a 137): os quadros tipográficos `info` (SPFW N58,
// MANACÁ, LAUDA, BOAH, TIGER, ARQUILOUCURA, VERÃOZÃO, MEATS) saíram a pedido do fundador
// ("remove todos esses nomes"). O mosaico é só foto: o tipo perdeu a variante `info` e o
// atalho `info()` e o render dele foram embora com ela.
export type ReelTile = { src: string; ar: string }

const TV = '/images/creators/tavaristico'
const img = (path: string, w: number, h: number): ReelTile => ({
  src: `${TV}/${path}.webp`,
  ar: `${w} / ${h}`,
})

// ─── CENA 01: O FUNDADOR ─────────────────────────────────────────────────────
export const FOUNDER = {
  portrait: '/images/creators/tavaristico-portrait.webp',
  alt: 'Felipe Tavares, TAVARÍSTICO',
  name: 'Felipe Tavares',
  alias: 'TAVARÍSTICO',
  role: {
    pt: 'Creative Art Dev. Director',
    en: 'Creative Art Dev. Director',
  } as Bi,
  headline: {
    pt: ['Quem constrói a casa', 'vive a cultura.'],
    en: ['The one who builds the house', 'lives the culture.'],
  },
  // O PORTFÓLIO EM MOVIMENTO (20/10/2026, ampliado em 22/10/2026; 11 peças saíram na
  // aprovação de 26/10 noite): cinco colunas em esteira vertical. As imagens são as peças
  // ATUAIS do portfólio (capas e galerias de `creators/tavaristico/_data.ts`, incluindo as
  // capas novas de The Fashion Backstage, Tiger Capsule e Virtuosa) mais as peças de
  // campanha e de marca. `ar` é a proporção REAL do arquivo (nada é cortado).
  //
  // Rodada 29/10 (CHANGES #01, itens 133 a 137):
  //   133: os quadros de nome (`info`) saíram. O mosaico é só foto: 37.
  //   134 a 137: quatro fotos saíram do mosaico e continuam no portfólio. Cada uma foi
  //   confirmada contra o print dele (correlação de 0,91 a 0,98; o segundo colocado entre
  //   os 487 arquivos de `creators/tavaristico/` não passou de 0,36):
  //     134 behance/branded-content-boah/20 (mulher de conjunto branco no espelho)
  //     135 behance/grocery-store/04        (batom vinho no corredor de doces)
  //     136 martha-medeiros/garden-01       (duas modelos de rosa e branco no jardim)
  //     137 behance/max-vidros/09           (cartão de visita MAX VIDROS)
  //   As colunas foram REBALANCEADAS sem foto nova (cada foto precisa da aprovação dele):
  //   8, 7, 7, 8 e 7 fotos, com laços de altura parecida (menos de 1% de diferença a 1440
  //   e a 390), projeto repetido nunca colado e emenda do laço sem vizinho igual. No celular
  //   entram as duas primeiras colunas; no desktop, as cinco. A velocidade é a mesma em todas
  //   (px/s): a duração de cada coluna sai da altura do laço dela (`FounderReel`, no cliente).
  reel: [
    [
      img('o-18-years/cover', 1080, 1350),
      img('martha-medeiros/cover', 1600, 900),
      img('virtuosa/feed-01', 720, 900),
      img('behance/arquiloucura/01', 1400, 1000),
      img('hospitality/04-torcida', 1500, 2000),
      img('tiger-capsule/cover', 1400, 800),
      img('virtuosa/g1', 1440, 1440),
      img('behance/promomeats/01', 1350, 818),
    ],
    [
      img('hospitality/02-mural-oste', 1500, 2000),
      img('ventures/runway-untd', 1000, 1000),
      img('behance/bahia-em-cores-quentes/01', 2800, 1867),
      img('hospitality/14-piscina', 1209, 2000),
      img('behance/arquimeats-o-baile-de-mascaras/01', 1350, 818),
      img('behance/bahia-em-cores-quentes/05', 1867, 2800),
      img('fashion-backstage/04', 2000, 1125),
    ],
    [
      img('tiger-capsule/05', 1200, 686),
      img('stories/veraozao/07-01-copy-12', 1080, 1920),
      img('behance/black-boah/01', 1400, 800),
      img('hospitality/06-corredor', 1500, 1125),
      img('behance/festival-de-arte-e-gastronomia/05', 1080, 1350),
      img('hospitality/13-recepcao', 1500, 1000),
      img('o-18-years/k1-dezoitou', 1080, 1920),
    ],
    [
      img('virtuosa/pp-01', 2800, 1659),
      img('spfw-the-paradise/cover', 1080, 1080),
      img('virtuosa/feed-05', 720, 900),
      img('behance/charlotte/01', 1754, 1240),
      img('behance/crush-coins/01', 1350, 1080),
      img('ventures/veraozao', 1080, 1080),
      img('behance/capsula-brasilidade-boah/01', 1400, 800),
      img('hospitality/12-sax', 1500, 2000),
    ],
    [
      img('virtuosa/card-sonata', 1080, 1440),
      img('hospitality/03-parede-azul', 1500, 1125),
      img('tiger-capsule/03', 1200, 686),
      img('virtuosa/lauda-cat-02', 900, 1600),
      img('fashion-backstage/05', 2000, 1125),
      img('stories/veraozao/03-01', 1080, 1920),
      img('tiger-capsule/01', 1200, 686),
    ],
  ] as readonly (readonly ReelTile[])[],
  // 5.0: o momento da casa em tres linhas, cada uma num peso (bold, medium, light).
  moment: {
    label: '.TBF. moment:',
    lines: ['one person business & early-stage startup.', 'Looking for new partners.'],
  },
  // Facto de equipe, dito com honestidade (pedido 22/10/2026, item 6).
  team: {
    pt: 'Hoje a .TBF. é um fundador só, em estágio inicial. Por isso procura parceiros.',
    en: 'Today .TBF. is one founder, at an early stage. That is why it looks for partners.',
  } as Bi,
  // O que o fundador faz, na ordem em que a disciplina aparece no portfólio.
  // Fonte: `Discipline` em tavaristico/_data.ts.
  disciplines: [
    { pt: 'Direção de arte', en: 'Art direction' },
    { pt: 'Branding', en: 'Branding' },
    { pt: 'Campanha e conteúdo', en: 'Campaign and content' },
    { pt: 'Moda', en: 'Fashion' },
    { pt: 'Gráfico e motion', en: 'Graphic and motion' },
  ] as Bi[],
  // A jornada, em quatro passos. Cada linha existe em fonte publicada.
  // (Fora da tela desde 20/10/2026; o dado fica para voltar se pedirem.)
  journey: [
    {
      pt: 'Nascido em Salvador, Bahia, a capital do axé: solo sagrado e profano.',
      en: 'From Salvador, Bahia, the capital of axé: sacred and profane soil.',
    },
    {
      pt: 'Publicidade, design gráfico e conteúdo de marca. Hoje, Associate Creative Director e Art Director.',
      en: 'Advertising, graphic design and branded content. Today, Associate Creative Director and Art Director.',
    },
    {
      pt: 'Moda: Creative Director de Runway United Collective na São Paulo Fashion Week N58, em 2024.',
      en: 'Fashion: Creative Director of Runway United Collective at São Paulo Fashion Week N58, in 2024.',
    },
    {
      pt: 'Em 2025, a .TBF. inc, em São Paulo: marcas, produtos e negócios onde criatividade encontra tecnologia.',
      en: 'In 2025, .TBF. inc, in São Paulo: brands, products and businesses where creativity meets technology.',
    },
  ] as Bi[],
} as const

// ─── CENA 04 (verticais): stories e avatar de cada uma ──────────────────────
// Chave = `name` do item em BUSINESS.portfolio (v3-scenes.ts).
//
// AVATAR: foto de perfil do Instagram de .TBF., RUC (@runwayunited) e TFD
// (@thefioredaily), as duas últimas em 150px, o teto servido pela web.
// TGF: foto de perfil oficial (TAV05, 00. TGF /PROFILE).
// Stories: vídeos tocam inteiros; o StoryPlayer espera o fim para avançar.
export interface VerticalStoryItem {
  src: string
  alt: string
  role: string
  /** Quadro em vídeo: `src` é o poster. Toca inteiro (o player espera o fim). */
  video?: { av1: string; h264: string; hasAudio?: boolean }
  /** Tempo do quadro em ms (só foto). */
  ms?: number
}

export interface VerticalStory {
  handle: string
  avatar: string
  avatarIsReal: boolean
  timeLabel?: string
  items: VerticalStoryItem[]
}

const SV = '/images/pitch/verticais/stories'
const VV = '/videos/pitch/verticais'
const clip = (name: string, alt: string, role: string, hasAudio = true): VerticalStoryItem => ({
  src: `${SV}/${name}.webp`,
  alt,
  role,
  video: { av1: `${VV}/${name}.av1.mp4`, h264: `${VV}/${name}.mp4`, hasAudio },
})

export const VERTICAL_STORIES: Record<string, VerticalStory> = {
  '.THE BRAZILIAN FACTORY.': {
    handle: 'thebrfactory',
    avatar: '/brand/TBF-AVATAR.webp',
    avatarIsReal: true,
    items: [
      clip('tbf-01', 'The Brazilian Factory, abertura', 'The Brazilian Factory'),
      clip('tbf-02', 'The Brazilian Factory, digital', 'The Brazilian Factory'),
      clip('tbf-03', 'The Brazilian Factory, filme', 'The Brazilian Factory'),
    ],
  },
  '.RUNWAY UNTD COLLECTIVE.': {
    handle: 'runwayunited',
    avatar: '/images/pitch/verticais/ruc-avatar.webp',
    avatarIsReal: true,
    items: [
      clip('ruc-01', 'Runway Untd, peça 1', 'Runway Untd'),
      clip('ruc-02', 'Runway Untd, peça 2', 'Runway Untd'),
      clip('ruc-03', 'Runway Untd, peça 3', 'Runway Untd'),
      clip('ruc-04', 'Runway Untd, peça 4', 'Runway Untd'),
    ],
  },
  '.THE FIORE DAILY.': {
    handle: 'thefioredaily',
    avatar: '/images/pitch/verticais/tfd-avatar.webp',
    avatarIsReal: true,
    items: [
      { src: `${SV}/tfd-01.webp`, alt: 'The Fiore Daily, branding', role: 'The Fiore Daily' },
      clip('tfd-02', 'The Fiore Daily, filme', 'The Fiore Daily'),
      { src: `${SV}/tfd-04.webp`, alt: 'The Fiore Daily, WhatsApp', role: 'The Fiore Daily' },
    ],
  },
  '.THE GROWTH FACTORY.': {
    handle: 'The Growth Factory',
    avatar: '/images/pitch/verticais/tgf-avatar.webp',
    avatarIsReal: true,
    items: [{ src: `${SV}/tgf-01.webp`, alt: 'The Growth Factory', role: 'The Growth Factory' }],
  },
}

// ─── CENA 09: A EMPRESA ──────────────────────────────────────────────────────
// Fonte: `_SHARED/LEGAL-ACCOUNTING` (README, _sinteses/fiscal-societario.md,
// contabil/cadastro-contribuinte-mobiliario-sp.md). Razão social conforme
// `tbf-context.md`: `.TBF. inc`. O regime INOVA SIMPLES vai no texto `regimeText`
// (a linha de tabela do regime saiu para a cena caber em 390px sem tocar o passador).
export const COMPANY = {
  legalName: '.TBF. inc',
  // Rodada 04/12/2026: linha de destaque do fecho, como o fundador escreveu.
  tagline: 'BOOTSTRAP I.S. COMPANY',
  regime: 'INOVA SIMPLES',
  cnpj: '61.360.565/0001-74',
  address: 'Rua Pamplona 145, Jardim Paulista, São Paulo, SP, 01405-900',
  headline: {
    pt: ['Uma startup,', 'registrada como startup.'],
    en: ['A startup,', 'registered as a startup.'],
  },
  // Rodada 23/10: so o fato escrito nas fontes (LEGAL-ACCOUNTING e tbf-context):
  // a empresa e enquadrada no Inova Simples. Nenhuma vantagem concreta esta
  // escrita la, entao nenhuma e afirmada aqui (a linha de prioridade no INPI saiu).
  regimeText: {
    pt: 'Empresa enquadrada no Inova Simples (LC 167/2019)',
    en: 'Company registered under Inova Simples (Supplementary Law 167/2019)',
  } as Bi,
  rows: [
    { label: { pt: 'Razão social', en: 'Legal name' } as Bi, value: '.TBF. inc' },
    { label: { pt: 'CNPJ', en: 'CNPJ' } as Bi, value: '61.360.565/0001-74' },
    {
      label: { pt: 'Sede', en: 'Headquarters' } as Bi,
      value: 'Rua Pamplona 145, Jardim Paulista, São Paulo, SP, 01405-900',
    },
  ],
} as const

// =============================================================================
// RODADA 22/10/2026 b: DECK PARA PARCEIRO ESTRATEGICO
// A .TBF. hoje e um one person business em estagio inicial que busca parcerias.
// Nada de captacao, valor, equity, nem numero de receita ou de clientes.
// =============================================================================

// ─── CENA 05: MERCADO E POSICAO ──────────────────────────────────────────────
// Dois dados, ambos conferidos na fonte em 22/10/2026:
//   Firjan, Mapeamento da Industria Criativa 2025 (dados de 2023, RAIS/MTE):
//     3,59% do PIB (R$ 393,3 bi) e 1,26 milhao de profissionais.
//     https://www.firjan.com.br/noticias/mapeamento-da-industria-criativa-2025-8AE4828D96AAF437019783E8CFE02F31-00.htm
//   Goldman Sachs Research, 2023: economia de criadores de US$ 250 bi para
//     US$ 480 bi em 2027 (PROJECAO, nao dado medido).
//     https://www.goldmansachs.com/insights/articles/the-creator-economy-could-approach-half-a-trillion-dollars-by-2027
export const MARKET = {
  headline: {
    pt: ['O Brasil exporta cultura.', 'Não exporta propriedade.'],
    en: ['Brazil exports culture.', 'It does not export property.'],
  },
  stats: [
    {
      value: '3,59%',
      label: {
        pt: 'do PIB brasileiro vem da indústria criativa',
        en: 'of Brazil’s GDP comes from the creative industry',
      } as Bi,
      source: { pt: 'Firjan, dados de 2023', en: 'Firjan, 2023 data' } as Bi,
    },
    {
      value: 'US$ 480 bi',
      label: {
        pt: 'projeção para a economia global de criadores em 2027',
        en: 'projection for the global creator economy in 2027',
      } as Bi,
      source: { pt: 'Goldman Sachs Research, 2023', en: 'Goldman Sachs Research, 2023' } as Bi,
    },
  ],
  mapTitle: {
    pt: 'No Brasil, quem é dono da propriedade e chega ao mundo?',
    en: 'In Brazil, who owns the property and reaches the world?',
  } as Bi,
  // Eixo vertical: agencia (embaixo) a dona de IP (em cima). Horizontal: local a global.
  // Pontos genericos (tipos de player), nunca nome de concorrente. So a .TBF. ocupa
  // o canto dona de IP + global.
  axes: {
    local: { pt: 'Local', en: 'Local' } as Bi,
    global: { pt: 'Global', en: 'Global' } as Bi,
    ip: { pt: 'Dona de IP', en: 'IP owner' } as Bi,
    agency: { pt: 'Agência', en: 'Agency' } as Bi,
  },
  quadrants: {
    ipLocal: { pt: 'Marcas e coletivos culturais regionais', en: 'Regional cultural brands and collectives' } as Bi,
    agencyLocal: { pt: 'Agências e produtoras locais', en: 'Local agencies and production houses' } as Bi,
    agencyGlobal: { pt: 'Redes globais de agências', en: 'Global agency networks' } as Bi,
  },
  sources: {
    pt: 'Fontes: Firjan, Mapeamento da Indústria Criativa 2025 (dados de 2023); Goldman Sachs Research, 2023 (projeção).',
    en: 'Sources: Firjan, Creative Industry Mapping 2025 (2023 data); Goldman Sachs Research, 2023 (projection).',
  } as Bi,
}

// ─── CENA 07: COMO CADA VERTICAL GANHA + ROADMAP ─────────────────────────────
// Sem valores em R$. A ordem das linhas e a ordem do roadmap. O papel de cada
// uma vem de `tbf-context.md` (BUs) e de `oferta-producao-conteudo.md`.
//
// Rodada 29/10 (CHANGES #01, item 138): `headline`, `lead` e `building` SAIRAM da
// cena 04 (o bloco abaixo das quatro frentes foi removido a pedido do fundador) e
// `rows[].earns` deixou de aparecer na linha: agora so e o lead do popup. Os tres
// campos ficam aqui porque a `ModelScene` de `NewScenes.tsx` (cena antiga, que
// nenhum deck monta) ainda os le; apague os tres junto com ela.
// Numero do modal de uma frente (cena 02).
export type FrontStat = { value: string; label: string }

export const MODEL = {
  headline: {
    pt: ['Quatro frentes.', 'Uma por vez.'],
    en: ['Four fronts.', 'One at a time.'],
  },
  lead: {
    pt: 'Sabemos que são quatro frentes. Fazemos uma por vez, e é isso que escala.',
    en: 'We know there are four fronts. We do one at a time, and that is what scales.',
  } as Bi,
  rows: [
    {
      name: '.RUNWAY UNTD COLLECTIVE.',
      // Rodada 3 (04/12/2026): era 'Colaborações e ativações com marcas de moda.'
      earns: {
        pt: 'Primeira label. laboratório de moda, cultura e comunidade.',
        en: 'First label. a laboratory for fashion, culture and community.',
      } as Bi,
      // No modal: sem a linha de papel embaixo do nome e sem o cartao "Por que existe".
      showRole: false,
      showWhy: false,
      showForms: true,
      stats: [] as FrontStat[],
      tag: { pt: 'Credibilidade', en: 'Credibility' } as Bi,
      tone: 'next' as const,
    },
    {
      name: '.THE BRAZILIAN FACTORY.',
      // Rodada 3 (04/12/2026): era 'Plano mensal de conteúdo e projetos criativos.'
      earns: {
        pt: 'Ponta do iceberg.',
        en: 'Tip of the iceberg.',
      } as Bi,
      showRole: false,
      showWhy: true,
      showForms: true,
      stats: [] as FrontStat[],
      tag: { pt: 'Caixa hoje', en: 'Cash today' } as Bi,
      tone: 'cash' as const,
    },
    {
      name: '.THE FIORE DAILY.',
      earns: {
        pt: 'Mídia própria que vira produto próprio.',
        en: 'Owned media that becomes an owned product.',
      } as Bi,
      showRole: true,
      showWhy: true,
      // Rodada 4 (04/12/2026): no modal, o cartao "Como se desenha" sai e entram
      // tres numeros da audiencia, no estilo das metricas do case.
      showForms: false,
      stats: [
        { value: '15,5K', label: 'Instagram' },
        { value: '120K', label: 'Facebook' },
        { value: '100+', label: 'e-mail' },
      ] as FrontStat[],
      tag: { pt: 'A aposta', en: 'The bet' } as Bi,
      tone: 'bet' as const,
    },
    {
      name: '.THE GROWTH FACTORY.',
      earns: {
        pt: 'Fee de crescimento: estratégia, conteúdo e ads.',
        en: 'Growth fee: strategy, content and ads.',
      } as Bi,
      showRole: true,
      showWhy: true,
      showForms: true,
      stats: [] as FrontStat[],
      tag: { pt: 'Próximo motor', en: 'Next engine' } as Bi,
      tone: 'next' as const,
    },
  ],
  building: {
    pt: 'Em construção: CRIVO, BRANDSYSTEM e o produto da TFD.',
    en: 'Under construction: CRIVO, BRANDSYSTEM and the TFD product.',
  } as Bi,
}

// ─── CENA 08: CASE VERAOZAO, METRICAS ────────────────────────────────────────
// Fonte: TBF SYSTEM/operacao/veraozao/metricas-media-package-20260925.tsv,
// conta @odecasahostel, confirmadas pelo fundador em 25/09/2026.
//   408.992 visualizacoes e 31,9% nao seguidores: 28 jan a 26 fev 2026 (30 dias).
//   8.874 toques em links externos (+28,3%): 1 a 24 fev 2026.
// Fora do card, por escolha: 20.886 contas alcancadas (+46,8%), 10.351 visitas ao
// perfil (+24,6%) e as 15 festas do "maior carnaval da historia da casa".
export const VERAOZAO_METRICS = [
  {
    value: '408.992',
    label: { pt: 'visualizações em 30 dias', en: 'views in 30 days' } as Bi,
    period: { pt: '28 jan a 26 fev 2026', en: 'Jan 28 to Feb 26, 2026' } as Bi,
  },
  {
    value: '31,9%',
    label: { pt: 'de quem viu não seguia a conta', en: 'of viewers were not followers' } as Bi,
    period: { pt: '28 jan a 26 fev 2026', en: 'Jan 28 to Feb 26, 2026' } as Bi,
  },
  {
    value: '+28,3%',
    label: { pt: 'toques em links externos (8.874)', en: 'taps on external links (8,874)' } as Bi,
    period: { pt: '1 a 24 fev 2026', en: 'Feb 1 to 24, 2026' } as Bi,
  },
]
export const VERAOZAO_SOURCE: Bi = {
  pt: 'Instagram @odecasahostel, painel profissional, 2026.',
  en: 'Instagram @odecasahostel, professional dashboard, 2026.',
}

// ─── CASE TFD: AREA DE METRICAS (abre ao clicar na linha da TFD) ─────────────
// Rodada 29/10 (CHANGES #01, item 138): os numeros do Instagram saíram daqui e
// viraram o GRAFICO de `TfdSheet.tsx`, lido de PRINTS do Media Package, com os
// pontos e a fonte de cada um em `v4-fronts.ts` (`TFD_FOLLOWERS`, `TFD_VIEWS`,
// `TFD_PROFILE`). O resumo de julho (192 mil, 77%, 15 mil) esta nessa serie, agora
// com o arquivo de origem; "14 mil+ seguidores e 220+ posts" (tbf-context.md, junho)
// foi trocado pelo print do perfil de 02/06/2026 (14,7 mil seguidores, 268 posts),
// que e fonte melhor. Fica aqui o que nao e metrica do Instagram:
//   31/05/2026: melfiore.com em producao com lista de espera
//     (`2. MELFIORE/_DOCS/SITE-OFICIAL/BRIEFING.md`).
export const TFD_METRICS = {
  title: { pt: 'Métricas', en: 'Metrics' } as Bi,
  live: {
    period: { pt: 'Desde 31 de maio de 2026', en: 'Since May 31, 2026' } as Bi,
    label: {
      pt: 'melfiore.com no ar, com lista de espera ativa',
      en: 'melfiore.com live, with an active waitlist',
    } as Bi,
    source: { pt: 'melfiore.com', en: 'melfiore.com' } as Bi,
  },
}

// ─── CENA 09: O QUE CONSTRUIMOS JUNTOS ───────────────────────────────────────
// Tres marcos com retorno para o PARCEIRO, datados em trimestres de 2027.
// 🔴 As METAS sao PROPOSTAS para calibrar com o parceiro, nao resultado. A
// referencia do alcance e o VERAOZAO (408.992 visualizacoes em 30 dias).
export const TOGETHER = {
  headline: {
    pt: ['O que construímos', 'juntos.'],
    en: ['What we build', 'together.'],
  },
  milestones: [
    {
      when: '1T 2027',
      whenEn: 'Q1 2027',
      kind: { pt: 'Conteúdo entregue', en: 'Content delivered' } as Bi,
      goal: {
        pt: 'Temporada piloto: 12 peças autorais no ar.',
        en: 'Pilot season: 12 original pieces live.',
      } as Bi,
      back: {
        pt: 'Retorno: a marca do parceiro dentro da cultura.',
        en: 'Return: the partner’s brand inside the culture.',
      } as Bi,
    },
    {
      when: '2T 2027',
      whenEn: 'Q2 2027',
      kind: { pt: 'Alcance', en: 'Reach' } as Bi,
      goal: {
        pt: '1 milhão de visualizações no trimestre.',
        en: '1 million views in the quarter.',
      } as Bi,
      back: {
        pt: 'Retorno: público novo, fora da base dele.',
        en: 'Return: a new audience, outside its base.',
      } as Bi,
    },
    {
      when: '3T 2027',
      whenEn: 'Q3 2027',
      kind: { pt: 'Produto lançado', en: 'Product launched' } as Bi,
      goal: {
        pt: '1 produto ou propriedade da parceria lançado.',
        en: '1 product or property from the partnership launched.',
      } as Bi,
      back: {
        pt: 'Retorno: uma propriedade desenhada com ele.',
        en: 'Return: a property designed with it.',
      } as Bi,
    },
  ],
  note: {
    pt: 'Metas propostas, para calibrar com o parceiro.',
    en: 'Proposed targets, to calibrate with the partner.',
  } as Bi,
  ask: {
    pt: 'Buscamos um parceiro estratégico com estrutura e escala, para construir propriedades culturais junto com a .TBF.',
    en: 'We seek a strategic partner with structure and scale, to build cultural properties together with .TBF.',
  } as Bi,
}


// =============================================================================
// RODADA 23/10/2026: CENA 04 (revelacao por clique), CENA 06 (video do case)
// =============================================================================

// Video vertical dinamico do VERAOZAO: os quatro stories de 18/02 (01, 03, 04,
// 05, 1080x1920, texto ja gravado) em sequencia com zoom lento e transicoes.
// Gerado com ffmpeg a partir de `TAV05/.../stories-oasis-fevereiro/18.02`.
export const VERAOZAO_REEL = {
  src: '/images/pitch/veraozao-reel/veraozao-reel.mp4',
  poster: '/images/pitch/veraozao-reel/veraozao-reel-poster.webp',
  alt: { pt: 'Quatro stories da campanha VERÃOZÃO em sequência', en: 'Four VERÃOZÃO campaign stories in sequence' } as Bi,
}

// Dado de mercado que migrou da antiga cena 05 para o ultimo passo da cena 04.
// Fonte e conferencia em `MARKET` acima (Firjan, dados de 2023).
export const THESIS_MARKET = {
  stat: MARKET.stats[0],
  tbf: {
    label: { pt: 'Dona de IP, alcance global', en: 'IP owner, global reach' } as Bi,
    line: { pt: 'Propriedade brasileira, alcance global.', en: 'Brazilian property, global reach.' } as Bi,
    others: {
      pt: 'Agências e produtoras locais, redes globais de agências, coletivos regionais: nenhuma ocupa esse canto.',
      en: 'Local agencies and production houses, global agency networks, regional collectives: none occupies this corner.',
    } as Bi,
  },
  source: {
    pt: 'Fonte: Firjan, Mapeamento da Indústria Criativa 2025 (dados de 2023).',
    en: 'Source: Firjan, Creative Industry Mapping 2025 (2023 data).',
  } as Bi,
}

// ─── 5.0 · CENA 02: WTF IS TBF? (CHANGES #01 PITCH, bloco "pitch 4.0 -> ...") ─
// Textos como o fundador escreveu (portugues). Rotulo e dica em ingles.
export const OPENING = {
  coverLabel: 'WTF is TBF?',
  coverText: 'uma empresa de desenvolvimento de propriedades intelectuais e negócios culturais.',
  // Rotulo da primeira tela (so a bio do fundador), antes do toque.
  bioLabel: 'The Founder',
  hint: 'TAP TO CONTINUE',
  // Escurecimento unico, o mesmo nas quatro telas da cena.
  dim: 0.55,
  steps: [
    {
      label: 'Na prática:',
      text: 'Identificamos movimentações culturais/comerciais no mercado.\nE desenvolvemos propriedades intelectuais\ncomo resultado que acabam se tornando\nmarcas, produtos, experiências e negócios.',
    },
    { label: 'Em essência:', text: 'Transforma cultura em IP\ne IP em cultura.' },
    // Rodada 3 (04/12/2026): o bloco "Objetivo:" saiu. Texto antigo:
    //     {
    //       label: 'Objetivo:',
    //       text: 'transformar o potencial cultural\ne criativo brasileiro em propriedades intelectuais\ne ativos econômicos capazes de gerar valor no mercado.',
    //     },
  ],
}

// ─── 5.0 · CENA 05: o case, versao da 5.0 ────────────────────────────────────
// Frase unica em portugues (pedido: "so essa frase, sem ingles"). A identidade do
// hostel entra COLORIDA (logo_principal do manual da marca, com o azul escuro
// clareado para ler sobre o preto) e vem ANTES do wordmark da campanha.
export const CASE_V5 = {
  line: 'quando a temporada de verão passa a ser um lifestyle.',
  clientLogoColor: '/images/pitch/v5/odecasa-logo-color.webp',
}

// ─── Rodada 04/12/2026 · CENA 03: as pecas da campanha, como vieram ─────────
// 9:16, uma por quadro, texto ja no arquivo (TAV05, VERAOZAO 26/01. PECAS/PITCH).
// Ordem: as duas capas, depois 01 a 06 com as variantes.
export const VERAOZAO_STORIES = [
  '/images/pitch/v5/verao/capa1.webp',
  '/images/pitch/v5/verao/capa4.webp',
  '/images/pitch/v5/verao/01.webp',
  '/images/pitch/v5/verao/01-2.webp',
  '/images/pitch/v5/verao/01-3.webp',
  '/images/pitch/v5/verao/02.webp',
  '/images/pitch/v5/verao/02-2.webp',
  '/images/pitch/v5/verao/02-3.webp',
  '/images/pitch/v5/verao/02-4.webp',
  '/images/pitch/v5/verao/03.webp',
  '/images/pitch/v5/verao/03-2.webp',
  '/images/pitch/v5/verao/03-3.webp',
  '/images/pitch/v5/verao/03-4.webp',
  '/images/pitch/v5/verao/04.webp',
  '/images/pitch/v5/verao/04-2.webp',
  '/images/pitch/v5/verao/04-3.webp',
  '/images/pitch/v5/verao/05.webp',
  '/images/pitch/v5/verao/05-2.webp',
  '/images/pitch/v5/verao/06.webp',
] as const

// ─── Rodada 3 (04/12/2026) · CENA 04: o fecho ───────────────────────────────
// Titulo unico e centralizado; QUEM PROCURAMOS vira um texto so, com a quebra do
// fundador. O resto da cena segue de PARTNERSHIP_OPEN (v3-scenes.ts).
export const CLOSE_V5 = {
  title: 'LOOKING FOR NEW PARTNERS.',
  seek: 'empresas já consolidadas\ndentro da indústria criativa.',
}
