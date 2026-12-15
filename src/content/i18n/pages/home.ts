// =============================================================================
// Dicionário da HOME. Convenções: ../README.md
// =============================================================================

import type { Lang } from '@/lib/i18n'

const en = {
  meta: {
    title: '.THE BRAZILIAN FACTORY.',
    description:
      'Culture™ Crafted in São Paulo. Consumed Worldwide. A Brazilian label. Editorial · Labels · Collective.',
    ogDescription: 'Culture™ Crafted in São Paulo. Consumed Worldwide.',
  },

  magazine: {
    sectionLabel: 'Zine',
    cta: 'Zine',
    more: 'Explore the zine',
  },

  services: {
    label: 'What we do',
    title: 'Services of the house',
    cards: [
      { title: 'Campaign', body: 'Ideas built to travel: concept, direction and production for brands that want cultural reach.', href: '/agency' },
      { title: 'Positioning', body: 'Where the brand stands in culture, and why it matters there.', href: '/consulting' },
      { title: 'Narrative', body: 'The story that holds every piece together, from manifesto to caption.', href: '/agency' },
      { title: 'Content platform', body: 'Editorial, video and formats that turn a brand into a place people return to.', href: '/publishing' },
      { title: 'Cultural research', body: 'Reading Brazilian culture before it becomes a trend.', href: '/consulting' },
      { title: 'Proprietary project', body: 'Original IP and new businesses born from culture.', href: '/labels' },
    ],
  },

  // Capas de exemplo, exibidas só enquanto o CMS não tem matéria publicada.
  mockCards: [
    { category: 'Editorial', title: 'What about the Brazilian fashion culture?', date: '01 Jun. 2026', ratio: '3/4' },
    { category: 'Coolhunting', title: 'AFTERPARTY: the feeling behind Brazilian parties', date: '28 Mai. 2026', ratio: '1/1' },
    { category: 'Fashion Film', title: 'ACT I: feeling a Brazilian runway backstage', date: '20 Mai. 2026', ratio: '4/3' },
  ],

  saoPaulo: {
    srHeading: 'São Paulo, cidade-manifesto',
    // A citação de Oswald é de 1922 e em português: ela NÃO se traduz, nem no
    // site em inglês. O que muda entre os idiomas é o que vem abaixo dela.
    gloss:
      '“São Paulo is already the city that calls for novelists and poets. That imposes astonishing human problems and stirs, in its discreet, selfish and intelligent tumult, the profound revolutions that breed immortality.”',
    credit: ['Oswald de Andrade,', 'do grupo modernista,', '1922,', 'São Paulo, SP.'] as [string, string, string, string],
  },

  manifesto: {
    eyebrow: 'Manifesto',
    quote: ['Culture is', 'raw material.', 'Brazil is', 'the source code.'] as [string, string, string, string],
    line: 'Brazil never lacked culture. It lacked machines.',
    cta: 'MANIFESTO',
  },
}

const pt: typeof en = {
  meta: {
    title: '.THE BRAZILIAN FACTORY.',
    description:
      'Culture™ feita em São Paulo. Consumida no mundo inteiro. Uma label brasileira. Zine · Labels · Collective.',
    ogDescription: 'Culture™ feita em São Paulo. Consumida no mundo inteiro.',
  },

  magazine: {
    sectionLabel: 'Zine',
    cta: 'Zine',
    more: 'Conheça a zine',
  },

  services: {
    label: 'O que fazemos',
    title: 'Serviços da casa',
    cards: [
      { title: 'Campanha', body: 'Ideias feitas para circular: conceito, direção e produção para marcas que querem alcance cultural.', href: '/agency' },
      { title: 'Posicionamento', body: 'Onde a marca está na cultura e por que isso importa lá.', href: '/consulting' },
      { title: 'Narrativa', body: 'A história que costura cada peça, do manifesto à legenda.', href: '/agency' },
      { title: 'Plataforma de conteúdo', body: 'Editorial, vídeo e formatos que fazem da marca um lugar para voltar.', href: '/publishing' },
      { title: 'Pesquisa cultural', body: 'Ler a cultura brasileira antes de virar tendência.', href: '/consulting' },
      { title: 'Projeto proprietário', body: 'IP original e negócios novos que nascem da cultura.', href: '/labels' },
    ],
  },

  mockCards: [
    { category: 'Editorial', title: 'E a cultura de moda brasileira, como fica?', date: '01 Jun. 2026', ratio: '3/4' },
    { category: 'Coolhunting', title: 'AFTERPARTY: o sentimento por trás das festas brasileiras', date: '28 Mai. 2026', ratio: '1/1' },
    { category: 'Fashion Film', title: 'ATO I: o backstage de uma passarela brasileira', date: '20 Mai. 2026', ratio: '4/3' },
  ],

  saoPaulo: {
    srHeading: 'São Paulo, cidade-manifesto',
    // Em português a citação já está no original: repetir seria redundância.
    // A linha vira o contexto que o leitor brasileiro não tem por padrão.
    gloss: 'Escrito quando a cidade ainda não sabia que estava inventando o modernismo brasileiro.',
    credit: ['Oswald de Andrade,', 'do grupo modernista,', '1922,', 'São Paulo, SP.'],
  },

  manifesto: {
    eyebrow: 'Manifesto',
    quote: ['A cultura é', 'matéria-prima.', 'O Brasil é', 'o código-fonte.'],
    line: 'Cultura nunca faltou ao Brasil. Faltou máquina.',
    cta: 'MANIFESTO',
  },
}

export const home: Record<Lang, typeof en> = { en, pt }
