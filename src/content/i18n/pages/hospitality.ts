// Dicionário do portfólio Where Brazil Stays, com texto em inglês e português.
// SHOTS e HIGHLIGHTS contêm os arquivos, créditos, descrições e dimensões.

import type { Lang } from '@/lib/i18n'

const base = '/images/creators/tavaristico/hospitality'

export interface Shot {
  src: string
  /** Proporção nativa do arquivo. Evita salto de layout no carregamento. */
  w: number
  h: number
  /** Contexto desta foto na sequência do portfólio. */
  role: { en: string; pt: string }
  alt: { en: string; pt: string }
}

/** As catorze fotografias seguem a sequência de chegada, espaço, gente e noite. */
export const SHOTS: Shot[] = [
  {
    src: `${base}/13-recepcao.webp`,
    w: 2000,
    h: 1333,
    role: { en: 'Arrival', pt: 'Chegada' },
    alt: {
      en: 'The Ô de Casa front desk under a lit RECEPÇÃO sign, a staff member smiling behind it.',
      pt: 'A recepção do Ô de Casa sob o letreiro aceso RECEPÇÃO, com um atendente sorrindo atrás do balcão.',
    },
  },
  {
    src: `${base}/02-mural-oste.webp`,
    w: 1500,
    h: 2000,
    role: { en: 'The wall people photograph', pt: 'A parede que rende foto' },
    alt: {
      en: 'A guest walking past the orange Ô de Casa mural holding a drink.',
      pt: 'Uma hóspede passando pelo mural laranja do Ô de Casa com um drink na mão.',
    },
  },
  {
    src: `${base}/06-corredor.webp`,
    w: 2000,
    h: 1500,
    role: { en: 'Circulation', pt: 'Circulação' },
    alt: {
      en: 'The planted corridor of the hostel, a guest walking through with a backpack.',
      pt: 'O corredor com plantas do hostel, uma hóspede atravessando de mochila.',
    },
  },
  {
    src: `${base}/08-area-externa.webp`,
    w: 2000,
    h: 1333,
    role: { en: 'Common area, in use', pt: 'Área comum, em uso' },
    alt: {
      en: 'Guests seated in deck chairs in the outdoor area under an umbrella.',
      pt: 'Hóspedes sentados em cadeiras de praia na área externa, sob um guarda-sol.',
    },
  },
  {
    src: `${base}/11-deck-de-cima.webp`,
    w: 2000,
    h: 1500,
    role: { en: 'The floor plan, from above', pt: 'A planta, vista de cima' },
    alt: {
      en: 'The outdoor deck seen from above, coloured chairs and guests around a table.',
      pt: 'O deck externo visto de cima, cadeiras coloridas e hóspedes em volta de uma mesa.',
    },
  },
  {
    src: `${base}/05-rede.webp`,
    w: 1333,
    h: 2000,
    role: { en: 'What resting looks like here', pt: 'Como é descansar aqui' },
    alt: {
      en: 'A guest resting in a blue hammock strung under the plants.',
      pt: 'Uma hóspede descansando numa rede azul armada sob as plantas.',
    },
  },
  {
    src: `${base}/14-piscina.webp`,
    w: 1209,
    h: 2000,
    role: { en: 'The amenity, at night', pt: 'O diferencial, à noite' },
    alt: {
      en: 'The lit pool at night, a guest sitting on the painted edge.',
      pt: 'A piscina iluminada à noite, com uma hóspede sentada na borda pintada.',
    },
  },
  {
    src: `${base}/09-recepcao-retrato.webp`,
    w: 2000,
    h: 1500,
    role: { en: 'Who receives you', pt: 'Quem recebe' },
    alt: {
      en: 'A staff member in the hostel shirt against the orange fridge covered in photographs.',
      pt: 'Uma integrante da equipe com a camiseta do hostel diante da geladeira laranja coberta de fotos.',
    },
  },
  {
    src: `${base}/10-recepcao-retrato-2.webp`,
    w: 2000,
    h: 1500,
    role: { en: 'Who receives you', pt: 'Quem recebe' },
    alt: {
      en: 'The same staff member, second frame, the wall of guest photographs behind her.',
      pt: 'A mesma integrante da equipe, segundo quadro, com a parede de fotos de hóspedes atrás.',
    },
  },
  {
    src: `${base}/03-parede-azul.webp`,
    w: 2000,
    h: 1500,
    role: { en: 'The guest, at their best', pt: 'O hóspede, no melhor dele' },
    alt: {
      en: 'A guest posing against the blue wall in a Brasil shirt and sunglasses.',
      pt: 'Uma hóspede posando na parede azul, de camiseta Brasil e óculos escuros.',
    },
  },
  {
    src: `${base}/01-engradados.webp`,
    w: 1500,
    h: 2000,
    role: { en: 'The house has humour', pt: 'A casa tem humor' },
    alt: {
      en: 'A guest sitting on a stack of coloured beer crates in the storeroom.',
      pt: 'Uma hóspede sentada numa pilha de engradados coloridos no depósito.',
    },
  },
  {
    src: `${base}/04-torcida.webp`,
    w: 1500,
    h: 2000,
    role: { en: 'Why you book here and not next door', pt: 'Por que se reserva aqui e não ao lado' },
    alt: {
      en: 'Guests crowded together watching a match in Brazil shirts, under the painted XOXO wall.',
      pt: 'Hóspedes amontoados assistindo a um jogo, de camisa do Brasil, sob a parede pintada com XOXO.',
    },
  },
  {
    src: `${base}/12-sax.webp`,
    w: 1500,
    h: 2000,
    role: { en: 'Programming, not decoration', pt: 'Programação, não decoração' },
    alt: {
      en: 'A saxophone player performing live in red light over the DJ deck.',
      pt: 'Um saxofonista tocando ao vivo sob luz vermelha, em cima da mesa de DJ.',
    },
  },
  {
    src: `${base}/07-rua.webp`,
    w: 1333,
    h: 2000,
    role: { en: 'The neighbourhood is part of the room', pt: 'O bairro faz parte do quarto' },
    alt: {
      en: 'The street outside the hostel at night, people gathered under a bar umbrella.',
      pt: 'A rua na frente do hostel à noite, pessoas reunidas sob um guarda-sol de bar.',
    },
  },
]


// Seleção de quadros do perfil social do Ô de Casa, mantidos na sequência original.

const destaques = '/images/creators/tavaristico/hospitality/destaques'

export interface Highlight {
  src: string
  role: { en: string; pt: string }
  alt: { en: string; pt: string }
}

export const HIGHLIGHTS: Highlight[] = [
  { src: `${destaques}/01-play.webp`, role: { en: 'What there is to do', pt: 'O que tem para fazer' }, alt: { en: 'Highlight cover reading PLAY over the hostel mural.', pt: 'Capa de destaque com a palavra PLAY sobre o mural do hostel.' } },
  { src: `${destaques}/02-piscina.webp`, role: { en: 'The heated pool', pt: 'A piscina aquecida' }, alt: { en: 'A guest in the heated pool, seen from behind.', pt: 'Uma hóspede na piscina aquecida, vista de costas.' } },
  { src: `${destaques}/03-rede.webp`, role: { en: 'The hammocks', pt: 'As redes' }, alt: { en: 'A blue hammock strung among the plants.', pt: 'Uma rede azul armada entre as plantas.' } },
  { src: `${destaques}/04-sleep.webp`, role: { en: 'Where you sleep', pt: 'Onde se dorme' }, alt: { en: 'Highlight cover reading SLEEP over a yellow room.', pt: 'Capa de destaque com a palavra SLEEP sobre um quarto amarelo.' } },
  { src: `${destaques}/05-dorms.webp`, role: { en: 'Dorms', pt: 'Dorms' }, alt: { en: 'A shared dorm with bunk beds.', pt: 'Um quarto compartilhado com beliches.' } },
  { src: `${destaques}/06-pods.webp`, role: { en: 'Pods', pt: 'Pods' }, alt: { en: 'The capsule pods with individual curtains.', pt: 'As cápsulas individuais com cortina.' } },
  { src: `${destaques}/07-suites.webp`, role: { en: 'Suites', pt: 'Suítes' }, alt: { en: 'A private suite with artwork on the wall.', pt: 'Uma suíte privativa com arte na parede.' } },
  { src: `${destaques}/08-lofts.webp`, role: { en: 'Lofts', pt: 'Lofts' }, alt: { en: 'A loft room seen from the doorway.', pt: 'Um loft visto da porta.' } },
  { src: `${destaques}/09-estudios.webp`, role: { en: 'Studios', pt: 'Estúdios' }, alt: { en: 'A studio with a double bed and yellow wall.', pt: 'Um estúdio com cama de casal e parede amarela.' } },
  { src: `${destaques}/10-eat-drink.webp`, role: { en: 'The kitchen', pt: 'A cozinha' }, alt: { en: 'A sandwich being made, highlight cover reading SANDUBAS.', pt: 'Um sanduíche sendo montado, capa de destaque com a palavra SANDUBAS.' } },
  { src: `${destaques}/11-cafe.webp`, role: { en: 'Breakfast', pt: 'O café da manhã' }, alt: { en: 'Breakfast served, highlight cover reading CAFÉ DA MANHÃ.', pt: 'Café da manhã servido, capa de destaque com a chamada CAFÉ DA MANHÃ.' } },
  { src: `${destaques}/12-awards.webp`, role: { en: 'What others say', pt: 'O que dizem' }, alt: { en: 'Highlight with awards and review scores for the hostel.', pt: 'Destaque com prêmios e notas de avaliação do hostel.' } },
  { src: `${destaques}/13-explore.webp`, role: { en: 'The city starts here', pt: 'A cidade começa aqui' }, alt: { en: 'Highlight cover reading EXPLORE over the lit hostel sign at night.', pt: 'Capa de destaque com a palavra EXPLORE sobre o letreiro do hostel à noite.' } },
]

/** Foto de perfil do @odecasahostel, e o handle que assina o quadro. */
export const HIGHLIGHT_PROFILE = {
  handle: 'Ô',
  avatar: '/images/creators/tavaristico/hospitality/o-avatar.webp',
}

const en = {
  meta: {
    title: 'Where Brazil Stays: Make Brazil impossible to ignore · Tavarístico',
    description:
      'Where Brazil Stays: Make Brazil impossible to ignore. A photographic portfolio of Ô de Casa Hostel in São Paulo, by Tavarístico.',
  },
  eyebrow: 'Creators · Tavarístico · Portfolio',
  crumb: '← Portfolio',
  title: 'Where Brazil Stays: Make Brazil impossible to ignore',
  deck:
    'Ô de Casa is a hostel in São Paulo and the first client of .TBF. A mural at the door, plants in the hallway, a hammock, a sax over the DJ deck, a room in Brazil shirts for the match. This is the house, and this is why people stay.',
  thesis: 'Make Brazil impossible to ignore, one house at a time.',
  thesisSub: 'A photographic portrait of Ô de Casa Hostel, São Paulo.',

  argumentTitle: 'A hostel told through the people who stay there',
  argument: [
    {
      n: '01',
      title: 'The first photo decides',
      body: 'The entrance mural, reception and shared spaces introduce the hostel before the rooms.',
    },
    {
      n: '02',
      title: 'People in the frame',
      body: 'Guests appear in the pool, lounge and outdoor areas throughout the photographs.',
    },
    {
      n: '03',
      title: 'Night counts as a room',
      body: 'The lit pool and the street outside show the hostel after dark.',
    },
    {
      n: '04',
      title: 'The neighbourhood is part of the room',
      body: 'The night street outside the hostel extends the portrait into its neighbourhood.',
    },
  ],

  reelLabel: 'Ô de Casa Hostel, São Paulo. Fourteen frames, none of them a bed.',

  listingTitle: 'Ô de Casa, in moments',
  listingDeck:
    'A closer look at the details, people and shared spaces that make Ô de Casa what it is.',
  listingRole: 'In the sequence',

  galleryTitle: 'Ô de Casa Hostel, São Paulo',
  galleryDeck:
    'Fourteen photographs of the entrance, rooms, shared spaces, guests, staff and the street outside.',
  roleLabel: 'In the sequence',

  deliverableTitle: 'The photographic approach',
  deliverables: [
    {
      title: 'The place, as it is lived',
      body: 'Shared spaces, small details and the people who give the hostel its character.',
    },
    {
      title: 'Day and night',
      body: 'The pool after dark, arrival, common areas, staff and guests in the frame.',
    },
    {
      title: 'A lived in portrait',
      body: 'A sequence that presents the hostel as a place and a meeting point, beyond its rooms.',
    },
    {
      title: 'Fourteen frames',
      body: 'The gallery follows the experience of arriving, moving through the house and staying there.',
    },
  ],

  ctaTitle: 'Ô de Casa Hostel',
  ctaBody: 'São Paulo, Brazil',
  ctaButton: 'View the portfolio',
  ctaMail: 'tavaristico@thebrfactory.com',
  clientNote: 'Photographs: Ô de Casa Hostel, São Paulo. Client of .TBF. inc.',
}

const pt: typeof en = {
  meta: {
    title: 'Where Brazil Stays: Make Brazil impossible to ignore · Tavarístico',
    description:
      'Where Brazil Stays: Make Brazil impossible to ignore. Portfólio fotográfico do Ô de Casa Hostel, em São Paulo, por Tavarístico.',
  },
  eyebrow: 'Creators · Tavarístico · Portfolio',
  crumb: '← Portfólio',
  title: 'Where Brazil Stays: Make Brazil impossible to ignore',
  deck:
    'O Ô de Casa é um hostel em São Paulo e o primeiro cliente da .TBF. Um mural na porta, plantas no corredor, uma rede, um sax em cima da mesa de DJ, uma sala de camisa do Brasil para o jogo. Esta é a casa, e é por isso que o povo fica.',
  thesis: 'Tornar o Brasil impossível de ignorar, uma casa de cada vez.',
  thesisSub: 'Um retrato fotográfico do Ô de Casa Hostel, em São Paulo.',

  argumentTitle: 'Um hostel contado por quem se hospeda nele',
  argument: [
    {
      n: '01',
      title: 'A primeira foto decide',
      body: 'O mural da entrada, a recepção e os espaços compartilhados apresentam o hostel antes dos quartos.',
    },
    {
      n: '02',
      title: 'Gente dentro do quadro',
      body: 'Hóspedes aparecem na piscina, na sala e nas áreas externas ao longo das fotografias.',
    },
    {
      n: '03',
      title: 'A noite conta como cômodo',
      body: 'A piscina iluminada e a rua em frente mostram o hostel depois que escurece.',
    },
    {
      n: '04',
      title: 'O bairro faz parte do quarto',
      body: 'A rua à noite estende o retrato do hostel para o bairro ao redor.',
    },
  ],

  reelLabel: 'Ô de Casa Hostel, São Paulo. Catorze quadros, nenhum deles uma cama.',

  listingTitle: 'Ô de Casa, em momentos',
  listingDeck:
    'Um olhar mais próximo para os detalhes, as pessoas e os espaços compartilhados que fazem o Ô de Casa ser o que é.',
  listingRole: 'Na sequência',

  galleryTitle: 'Ô de Casa Hostel, São Paulo',
  galleryDeck:
    'Catorze fotografias da entrada, dos quartos, dos espaços compartilhados, dos hóspedes, da equipe e da rua.',
  roleLabel: 'Na sequência',

  deliverableTitle: 'O olhar fotográfico',
  deliverables: [
    {
      title: 'O lugar como ele é vivido',
      body: 'Espaços compartilhados, pequenos detalhes e as pessoas que dão personalidade ao hostel.',
    },
    {
      title: 'Dia e noite',
      body: 'A piscina depois que escurece, a chegada, áreas comuns, equipe e hóspedes no quadro.',
    },
    {
      title: 'Um retrato vivido',
      body: 'Uma sequência que apresenta o hostel como lugar e ponto de encontro, além dos quartos.',
    },
    {
      title: 'Catorze quadros',
      body: 'A galeria percorre a chegada, o movimento pela casa e a experiência de ficar ali.',
    },
  ],

  ctaTitle: 'Ô de Casa Hostel',
  ctaBody: 'São Paulo, Brasil',
  ctaButton: 'Ver portfólio',
  ctaMail: 'tavaristico@thebrfactory.com',
  clientNote: 'Fotografias: Ô de Casa Hostel, São Paulo. Cliente da .TBF. inc.',
}

export const hospitality: Record<Lang, typeof en> = { en, pt }
