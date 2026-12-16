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
    title: 'A few projects at a time, made by hand for your brand',
    cta: 'Tell us your project',
    statNote: 'Source: Instagram Insights, Jan to Feb 2026',
    cards: [
      { title: 'Campaign', body: 'A good idea travels on its own. VERÃOZÃO: 408,992 views in 30 days for Ô de Casa.', cta: 'Commission your campaign', href: '/agency' },
      { title: 'Positioning', body: 'A place in culture only your brand can hold, tailored to it. With a reason to stay.', cta: 'Claim your place', href: '/consulting' },
      { title: 'Narrative', body: 'One story, from manifesto to caption, written by hand. Your brand stops speaking in several voices.', cta: 'Tell your story', href: '/agency' },
      { title: 'Content platform', body: 'Content the audience comes looking for, edited with a curator’s eye. Your brand stops interrupting and becomes a destination.', cta: 'Build your platform', href: '/publishing' },
      { title: 'Cultural research', body: 'Get to the trend before the competition. A hand-made street-level reading, not a report that sits in a drawer.', cta: 'Request the reading', href: '/consulting' },
      { title: 'Proprietary project', body: 'Something that is yours and outlasts the campaign: original IP, new business, built to order.', cta: 'Start yours', href: '/labels' },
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
    // Citação de 1922, em português: o original fica em cima, a tradução EN embaixo, nos dois idiomas do site.
    quote:
      '“São Paulo é já a cidade que pede romancistas e poetas. Que impõe pasmosos problemas humanos e agita, no seu tumulto discreto, egoísta e inteligente, as profundas revoluções criadoras de imortalidades.”',
    gloss:
      '“São Paulo is already the city that calls for novelists and poets. That imposes astonishing human problems and stirs, in its discreet, selfish and intelligent tumult, the profound revolutions that breed immortality.”',
    credit: 'Oswald de Andrade, do grupo modernista, 1922, São Paulo, SP.',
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
    title: 'Poucos projetos por vez, feitos à mão para a sua marca',
    cta: 'Conte seu projeto',
    statNote: 'Fonte: Instagram Insights, jan a fev 2026',
    cards: [
      { title: 'Campanha', body: 'Ideia boa circula sozinha. VERÃOZÃO: 408.992 visualizações em 30 dias para o Ô de Casa.', cta: 'Encomende sua campanha', href: '/agency' },
      { title: 'Posicionamento', body: 'Um lugar na cultura que só a sua marca pode ter, desenhado sob medida. Com motivo para ficar.', cta: 'Defina seu lugar', href: '/consulting' },
      { title: 'Narrativa', body: 'Uma história, do manifesto à legenda, escrita à mão. Sua marca para de falar em várias vozes.', cta: 'Conte sua história', href: '/agency' },
      { title: 'Plataforma de conteúdo', body: 'Conteúdo que o público procura, editado com olhar de curadoria. Sua marca deixa de interromper e vira destino.', cta: 'Crie sua plataforma', href: '/publishing' },
      { title: 'Pesquisa cultural', body: 'Chegue à tendência antes da concorrência. Leitura de rua feita à mão, não relatório de gaveta.', cta: 'Peça a leitura', href: '/consulting' },
      { title: 'Projeto proprietário', body: 'Algo que é seu e dura mais que a campanha: IP original, negócio novo, feito por encomenda.', cta: 'Monte o seu', href: '/labels' },
    ],
  },

  mockCards: [
    { category: 'Editorial', title: 'E a cultura de moda brasileira, como fica?', date: '01 Jun. 2026', ratio: '3/4' },
    { category: 'Coolhunting', title: 'AFTERPARTY: o sentimento por trás das festas brasileiras', date: '28 Mai. 2026', ratio: '1/1' },
    { category: 'Fashion Film', title: 'ATO I: o backstage de uma passarela brasileira', date: '20 Mai. 2026', ratio: '4/3' },
  ],

  saoPaulo: {
    srHeading: 'São Paulo, cidade-manifesto',
    quote:
      '“São Paulo é já a cidade que pede romancistas e poetas. Que impõe pasmosos problemas humanos e agita, no seu tumulto discreto, egoísta e inteligente, as profundas revoluções criadoras de imortalidades.”',
    gloss:
      '“São Paulo is already the city that calls for novelists and poets. That imposes astonishing human problems and stirs, in its discreet, selfish and intelligent tumult, the profound revolutions that breed immortality.”',
    credit: 'Oswald de Andrade, do grupo modernista, 1922, São Paulo, SP.',
  },

  manifesto: {
    eyebrow: 'Manifesto',
    quote: ['A cultura é', 'matéria-prima.', 'O Brasil é', 'o código-fonte.'],
    line: 'Cultura nunca faltou ao Brasil. Faltou máquina.',
    cta: 'MANIFESTO',
  },
}

export const home: Record<Lang, typeof en> = { en, pt }
