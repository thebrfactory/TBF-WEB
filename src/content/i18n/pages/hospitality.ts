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
    title: 'Where Brazil Stays: Ô de Casa Hostel, São Paulo · Tavarístico',
    description:
      'Where Brazil Stays: a photographic portfolio of Ô de Casa Hostel, the São Paulo party hostel where the backpacker route changes crew. By Tavarístico.',
  },
  eyebrow: 'Creators · Tavarístico · Portfolio',
  crumb: '← Portfolio',
  title: 'Where Brazil Stays',
  deck:
    'The route runs through the bar. Ô de Casa is the party hostel in São Paulo where the trip changes crew, and the first client of .TBF. An orange mural at the door, a hammock in the plants, a sax over the DJ deck, a room in Brazil shirts for the match.',
  thesis: 'Brazil, told by the people staying in it.',
  thesisSub: 'A portrait of Ô de Casa Hostel, São Paulo.',

  argumentTitle: 'Who did you meet?',
  argument: [
    {
      n: '01',
      title: 'The party is the reception',
      body: '60.9% of travellers made their first friend of the trip at the bar or common room, says Hostelworld (2026). At Ô de Casa, the party is designed for that.',
    },
    {
      n: '02',
      title: 'Solo, with an audience',
      body: 'On Hostelworld, 59.3% of solo travellers are women. The party is an invitation between equals, not a club flyer.',
    },
    {
      n: '03',
      title: 'The night ends in a group chat',
      body: 'You meet in person and make plans on WhatsApp. The orange mural at the door is where the photos start.',
    },
    {
      n: '04',
      title: 'Chance has a schedule',
      body: 'Live sax, the match in Brazil shirts, a city tour, a night out. The house introduces people to people.',
    },
  ],

  reelLabel: 'Ô de Casa Hostel, São Paulo. Fourteen frames, none of them a bed.',

  listingTitle: 'Who was there',
  listingDeck:
    'Details, people and the common room. What a photo of a bed never shows.',
  listingRole: 'In the sequence',

  galleryTitle: 'Ô de Casa Hostel, São Paulo',
  galleryDeck:
    'Fourteen photographs of the entrance, rooms, shared spaces, guests, staff and the street outside.',
  roleLabel: 'In the sequence',

  deliverableTitle: 'How we shot it',
  deliverables: [
    {
      title: 'The house, in use',
      body: 'Common rooms, small details and the people who set the tone.',
    },
    {
      title: 'Day and night',
      body: 'Arrival, the pool after dark, the street outside, staff and guests in frame.',
    },
    {
      title: 'A meeting point',
      body: 'A sequence that treats the hostel as a place to meet, beyond its rooms.',
    },
    {
      title: 'Fourteen frames',
      body: 'The gallery follows arriving, moving through the house and staying.',
    },
  ],

  ctaTitle: 'Ô de Casa Hostel',
  ctaBody:
    'São Paulo, Brazil. Best hostel in Brazil at the Hoscars, 2024 and 2025. 9.7 from 5,022 reviews on Hostelworld (checked 15 Dec 2026). 2nd among the hostels of South America by country, Hoscars 2026. Sources: Hostelworld and Hoscars 2026; pontospravoar.com (2025); digitalnomadhub.com (2024); Catraca Livre (03/2025).',
  ctaButton: 'See the portfolio',
  ctaMail: 'tavaristico@thebrfactory.com',
  clientNote: 'Photographs: Ô de Casa Hostel, São Paulo. Client of .TBF. inc.',
}

const pt: typeof en = {
  meta: {
    title: 'Where Brazil Stays: Ô de Casa Hostel, São Paulo · Tavarístico',
    description:
      'Where Brazil Stays: portfólio fotográfico do Ô de Casa Hostel, o party hostel de São Paulo onde a rota mochileira troca de turma. Por Tavarístico.',
  },
  eyebrow: 'Creators · Tavarístico · Portfolio',
  crumb: '← Portfólio',
  title: 'Where Brazil Stays',
  deck:
    'A rota passa pelo bar. O Ô de Casa é o party hostel de São Paulo onde a viagem troca de turma, e o primeiro cliente da .TBF. Mural laranja na porta, rede entre as plantas, sax em cima da mesa de DJ, sala de camisa do Brasil no jogo.',
  thesis: 'O Brasil, contado por quem está hospedado nele.',
  thesisSub: 'Um retrato do Ô de Casa Hostel, em São Paulo.',

  argumentTitle: 'Quem você conheceu?',
  argument: [
    {
      n: '01',
      title: 'A festa é a recepção',
      body: '60,9% dos viajantes fizeram o primeiro amigo da viagem no bar ou na sala comum, segundo o Hostelworld (2026). No Ô de Casa, a festa é desenhada para isso.',
    },
    {
      n: '02',
      title: 'Sozinha, com plateia',
      body: 'No Hostelworld, 59,3% de quem viaja só é mulher. A festa é convite entre iguais, não cartaz de balada.',
    },
    {
      n: '03',
      title: 'A noite acaba no grupo',
      body: 'Conhece ao vivo, combina no WhatsApp. O mural laranja na porta é onde as fotos começam.',
    },
    {
      n: '04',
      title: 'O acaso tem agenda',
      body: 'Sax ao vivo, jogo de camisa do Brasil, rolê pela cidade, saída à noite. A casa apresenta gente a gente.',
    },
  ],

  reelLabel: 'Ô de Casa Hostel, São Paulo. Catorze quadros, nenhum deles uma cama.',

  listingTitle: 'Quem estava ali',
  listingDeck:
    'Detalhes, gente e sala comum. O que a foto de uma cama não mostra.',
  listingRole: 'Na sequência',

  galleryTitle: 'Ô de Casa Hostel, São Paulo',
  galleryDeck:
    'Catorze fotografias da entrada, dos quartos, dos espaços compartilhados, dos hóspedes, da equipe e da rua.',
  roleLabel: 'Na sequência',

  deliverableTitle: 'Como a gente fotografou',
  deliverables: [
    {
      title: 'A casa em uso',
      body: 'Áreas comuns, pequenos detalhes e as pessoas que dão o tom.',
    },
    {
      title: 'Dia e noite',
      body: 'A chegada, a piscina depois que escurece, a rua em frente, equipe e hóspedes no quadro.',
    },
    {
      title: 'Ponto de encontro',
      body: 'Uma sequência que trata o hostel como lugar de se encontrar, além dos quartos.',
    },
    {
      title: 'Catorze quadros',
      body: 'A galeria segue a chegada, o trânsito pela casa e o ficar.',
    },
  ],

  ctaTitle: 'Ô de Casa Hostel',
  ctaBody:
    'São Paulo, Brasil. Melhor hostel do Brasil no Hoscar, 2024 e 2025. Nota 9,7 em 5.022 avaliações no Hostelworld (consulta em 15/12/2026). 2º entre os hostels da América do Sul por país, Hoscar 2026. Fontes: Hostelworld e Hoscar 2026; pontospravoar.com (2025); digitalnomadhub.com (2024); Catraca Livre (03/2025).',
  ctaButton: 'Ver o portfólio',
  ctaMail: 'tavaristico@thebrfactory.com',
  clientNote: 'Fotografias: Ô de Casa Hostel, São Paulo. Cliente da .TBF. inc.',
}

export const hospitality: Record<Lang, typeof en> = { en, pt }
