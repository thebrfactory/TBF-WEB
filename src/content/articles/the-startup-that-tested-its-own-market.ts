// =============================================================================
// RASCUNHO: "THE STARTUP THAT TESTED ITS OWN MARKET" / "A STARTUP QUE TESTOU O PRÓPRIO MERCADO"
// Matéria sobre a CRIVO no formato DOPAMINE ARTICLE (motor scrolly), anatomia do
// LABEL ("the-label-that-learned-to-ask-itself.ts"). Criado em 14/12/2026.
// FORA DO src DE PROPÓSITO: outro executor pluga no site (import de './types',
// registro em PUBLICADAS, imagens em /public/images/editorial/). Nada aqui foi
// publicado. Ajustar o caminho do import ao mover.
//
// TÍTULO E SLUG SÃO PROPOSTA DO JORNALISTA (N2): [CONFERIR] com o fundador.
// Ângulo e justificativa: a CRIVO não "fracassou" nem "provou" nada. Provou onde
// a dor NÃO estava e deixou um sinal fraco de onde pode estar. O texto segue a
// lógica do LABEL: contexto explícito, números duros, contraponto honesto (o erro
// foi construir mais rápido que a amostra) e fecho com a pergunta que ficou aberta.
//
// PROCEDÊNCIA DOS NÚMEROS. Nenhum é estimativa. Todos saem do Relatório 04
// (R04, 17/11/2026) e do estudo de caso (CASO, 26/11/2026):
//   R04 = TBF SYSTEM/0. ESTUFA/CRIVO/encerramento/v2/overlens-mapa/pack/09-encerramento/
//         dados/R/encerramento/04-relatorio-e-feedback-incubacao.md
//   CASO = .../dados/R/encerramento/v2/relatorio/caso.md (IDs C/S/I entre colchetes)
//
//   45 dias (D1 16/09 a D45 30/10) ........... R04 §2, §5
//   17 dias entre prêmio (30/08) e kickoff ... R04 §2, §6.2
//   12 hipóteses: 3 caíram, 1 sinal, 8 não testadas ... R04 §4
//   5 entrevistas de 15 a 20 planejadas; 4 produtores de evento, 0 compradores ... R04 §3
//   3 de 3 entrevistas com dado contradisseram "achar fornecedor é dor 1 ou 2" ... R04 §4
//   51 commits até 16/10 para 5 entrevistas ... R04 §3. 60 commits, 26 páginas,
//     10 migrações, 11 dias com commit ... R04 §3
//   Equipe de 5 para 2; 7 a 9 h por semana declaradas ... R04 §1, §5
//   Pivô de público em 10/10 ... R04 §2, CASO C052
//   Pesquisa /compras: 4 completas; 3 de 4 "encontrar fornecedor"; 2 de 4 acima de
//     30 dias ... R04 §3, §4. 69 contatos viraram 4 conversas ... R04 §3
//   Convite: 5 de 14 aceitaram antes da vitrine do brinde, 1 de 20 depois ... R04 §3
//   Anúncio: R$ 100,00, 6.491 impressões, 286 aberturas, 0 respostas; página mudou
//     9 min depois; 229 de 282 visitas do Instagram saíram em menos de 5 s ... R04 §3
//   0 pagantes, 0 uso por gente de fora, receita zero ... R04 §4, §7
//   Encerramento em 30/10, 15 dias antes do D60 (14/11) ... R04 §2
//   Diagnóstico de entrada, Gestão 0 de 4 ... R04 §2
//
// LIMITES DE USO (R04 §7, §8):
//   - Autorização dos fundadores à Overlens cobre relatório e números agregados,
//     citando CRIVO e fundadores. NÃO inclui marca, código, ferramentas nem dado
//     pessoal. Este artigo usa só número agregado e nenhum dado pessoal.
//   - Não há prova de ENVIO do relatório ao Rafa (matriz C083). O texto diz só o
//     que está provado: relatório publicado na raiz do site em 17/11 (LEIA.md).
//   - Sem citação direta de Rafa: as falas dele vêm de transcrição automática com
//     atribuição por contexto (R04 §6). Se o fundador liberar, candidatas no fim.
//
// [CONFERIR] (resumo; cada um também aparece marcado onde pesa):
//   1. Título, slug, categoria e capa.
//   2. Citar "Overlens" e "o coordenador do programa" por nome/cargo.
//   3. Raquel Oliveira por nome: o texto diz "os dois fundadores", sem nomes.
//   4. Relatório 04 ainda está público? Em 26/11 a main remota foi reduzida a 4
//      páginas (LEIA.md MET22). A frase de abertura do capítulo O RELATÓRIO fala em
//      17/11, o que é fato, mas confirmar o estado atual antes de linkar.
//   5. Nome do hackathon e prêmio: o texto diz só "hackathon", sem nome.
//   6. Enquadramento "dois fundadores da .TBF.": R04 diz "outras frentes da nossa
//      empresa". Confirmar que a CRIVO pode ser creditada à .TBF. no zine.
//   7. Imagens: arte de /compras (00-marca.png) e cards do BUYER PACK, ver abaixo.
// =============================================================================

import type { ManifestoArticle } from './types'

export const theStartupThatTestedItsOwnMarket: ManifestoArticle = {
  slug: 'the-startup-that-tested-its-own-market', // [CONFERIR]
  loaderTitle: { en: 'THE STARTUP THAT TESTED', pt: 'A STARTUP QUE TESTOU' },
  heroTitle: {
    en: 'THE STARTUP THAT TESTED ITS OWN MARKET.',
    pt: 'A STARTUP QUE TESTOU O PRÓPRIO MERCADO.',
  },
  heroSubtitle: {
    en: 'Forty-five days, twelve hypotheses, zero buyers. What CRIVO proved, and what it never got to ask.',
    pt: 'Quarenta e cinco dias, doze hipóteses, zero compradores. O que a CRIVO provou, e o que nunca chegou a perguntar.',
  },
  category: 'Coolhunting', // [CONFERIR] LABEL usa Coolhunting; este é mais "Field notes"
  publishedAt: '2026-12-14', // data do rascunho. [CONFERIR] na publicação
  deck: {
    en: 'We built a tool for people who organise events. Five interviews later, the pain was somewhere else. Then the clock ran out.',
    pt: 'A gente construiu uma ferramenta para quem organiza evento. Cinco entrevistas depois, a dor estava em outro lugar. Aí o relógio acabou.',
  },
  // CAPA PROPOSTA (não existe ainda): o próprio dado desenhado, como a capa do
  // LABEL. Doze marcas, uma por hipótese do mapa: 3 caíram, 1 sinal, 8 não
  // testadas. Gerar a partir de R04 §4. Arquivo a produzir: crivo-capa.webp.
  cover: {
    src: '/images/editorial/crivo/crivo-06-xadrez-em-espiral.webp', // foto ATON Praxis; capa de dados (12 marcas) segue proposta
    alt: {
      en: 'A white and a lime green chess piece inside a spiral of light.',
      pt: 'Uma peça de xadrez branca e uma verde-limão dentro de uma espiral de luz.',
    },
    credit: 'ATON Praxis / .TBF. inc',
  },

  blocks: [
    // ─── CAPÍTULO 0: O CONTEXTO. Quem, o quê, quando, com que ferramenta, por quê.
    {
      kind: 'pinned',
      kicker: { en: '30 OCTOBER 2026, DAY 45', pt: '30 DE OUTUBRO DE 2026, DIA 45' },
      text: {
        en: 'CRIVO had twelve hypotheses. Three fell. Eight were never tested.',
        pt: 'A CRIVO tinha doze hipóteses. Três caíram. Oito nunca foram testadas.',
      },
    },
    {
      kind: 'lines',
      lines: [
        { en: 'CRIVO was a product two .TBF. founders built in a hackathon on 29 and 30 August, then took into an incubation programme.', pt: 'A CRIVO foi um produto que dois fundadores da .TBF. construíram em um hackathon, em 29 e 30 de agosto, e levaram para um programa de incubação.' }, // [CONFERIR] enquadramento .TBF.
        { en: 'The first version checked event suppliers: every finding with its source, the score computed in code.', pt: 'A primeira versão verificava fornecedor de evento: cada achado com a fonte, a nota calculada em código.' },
        { en: 'The price in mind was twenty reais per list. A guess, with a simulated payment.', pt: 'O preço pensado era vinte reais por lista. Um palpite, com pagamento simulado.' },
      ],
    },
    {
      kind: 'lines',
      lines: [
        { en: 'The programme asked three questions of every team by day 60.', pt: 'O programa fazia três perguntas a cada time até o dia 60.' },
        { en: 'Should this business exist? Should these people build it? Should the programme step in?', pt: 'O negócio deveria existir? Essas pessoas deveriam construir? O programa deveria entrar?' },
        { en: 'We answered at day 45, fifteen days early, and on paper.', pt: 'Respondemos no dia 45, quinze dias antes, e por escrito.' },
      ],
      emphasize: [2],
    },
    {
      kind: 'lines',
      lines: [
        { en: 'The goal for the first cycle: fifteen to twenty interviews.', pt: 'A meta do primeiro ciclo: de quinze a vinte entrevistas.' },
        { en: 'What came back was five.', pt: 'O que voltou foram cinco.' },
      ],
      emphasize: [1],
    },
    {
      kind: 'stat',
      value: 5,
      formatted: { en: '5', pt: '5' },
      label: { en: 'interviews, four of them with event producers, none with a buyer', pt: 'entrevistas, quatro com produtores de evento, nenhuma com comprador' },
    },
    {
      kind: 'stat',
      value: 51,
      formatted: { en: '51', pt: '51' },
      label: { en: 'commits written by 16 October to get there', pt: 'commits escritos até 16 de outubro para chegar lá' },
    },
    {
      kind: 'fullbleed',
      text: {
        en: 'The tool moved faster than the sample.',
        pt: 'A ferramenta andou mais rápido que a amostra.',
      },
      theme: 'dark',
    },

    {
      kind: 'image',
      src: '/images/editorial/crivo/crivo-01-caderno-e-peao.webp',
      alt: {
        en: 'A hand-written notebook on a white desk, a lime green chess pawn beside it.',
        pt: 'Caderno escrito à mão sobre mesa branca, com um peão de xadrez verde-limão ao lado.',
      },
      caption: {
        en: 'Notes before the numbers.',
        pt: 'Anotações antes dos números.',
      },
      credit: 'ATON Praxis / .TBF. inc',
      variant: 'plate',
      width: 910,
      height: 1365,
    },

    // ─── CAPÍTULO 1: O PLANO. O que a gente achava que sabia.
    { kind: 'word', label: { en: 'THE PLAN', pt: 'O PLANO' }, theme: 'dark' },
    {
      kind: 'lines',
      lines: [
        { en: "The first diagnosis came on 17 September. Marks from zero to four, five axes.", pt: 'O primeiro diagnóstico saiu em 17 de setembro. Notas de zero a quatro, em cinco eixos.' },
        { en: 'Market 2. Technology 1. Capital 1. Entrepreneur 1. Management 0.', pt: 'Mercado 2. Tecnologia 1. Capital 1. Empreendedor 1. Gestão 0.' },
        { en: 'Management got a zero because we had no tool and no written agreement for deciding what to do when something went wrong.', pt: 'Gestão levou zero porque a gente não tinha ferramenta nem combinado escrito para decidir o que fazer quando algo desse errado.' },
      ],
      emphasize: [1],
    },
    {
      kind: 'lines',
      lines: [
        { en: 'The programme was explicit: changing the audience, or the entire product, was allowed.', pt: 'O programa foi explícito: mudar o público, ou o produto inteiro, era permitido.' },
        { en: 'Stopping was also a result.', pt: 'Parar também era um resultado.' },
        { en: 'We took the permission. We were slower to take the hint.', pt: 'A gente aceitou a permissão. Demorou mais para aceitar a dica.' },
      ],
    },

    {
      kind: 'image',
      src: '/images/editorial/crivo/crivo-02-post-its-mesa.webp',
      alt: {
        en: 'Green sticky notes spread over printed sheets, half in shadow.',
        pt: 'Post-its verdes espalhados sobre folhas impressas, metade na sombra.',
      },
      caption: {
        en: 'The plan, written on paper first.',
        pt: 'O plano, escrito primeiro no papel.',
      },
      credit: 'ATON Praxis / .TBF. inc',
      variant: 'plate',
      width: 1920,
      height: 1280,
    },

    // ─── CAPÍTULO 2: O CAMPO. O que a primeira pesquisa devolveu.
    { kind: 'word', label: { en: 'THE FIELD', pt: 'O CAMPO' }, theme: 'dark' },
    {
      kind: 'lines',
      lines: [
        { en: 'Between 1 and 6 October we interviewed five people.', pt: 'Entre 1 e 6 de outubro, entrevistamos cinco pessoas.' },
        { en: 'The script asked about the last event, never about the product. We cut "would you use it?" and "would you pay?".', pt: 'O roteiro perguntava do último evento, nunca do produto. Cortamos "você usaria?" e "você pagaria?".' },
        { en: 'That part we did right.', pt: 'Essa parte a gente fez certo.' },
      ],
    },
    {
      kind: 'negation',
      pairs: [
        [
          { en: 'The pain was not finding the supplier.', pt: 'A dor não era achar fornecedor.' },
          { en: 'It was approval, briefing, deadlines, budget, and the supplier who fails after being found.', pt: 'Era aprovação, briefing, prazo, verba e o fornecedor que falha depois de achado.' },
        ],
      ],
    },
    {
      kind: 'lines',
      lines: [
        { en: 'In the interviews that brought data, finding a reliable supplier fell as pain number one or two in three out of three.', pt: 'Nas entrevistas que trouxeram dado, achar fornecedor confiável caiu como dor número um ou dois em três de três.' },
        { en: 'So did time spent searching. Three out of three.', pt: 'O tempo de busca também. Três de três.' },
        { en: 'The sample was small and mostly not the right audience. The result is a direction, not a verdict.', pt: 'A amostra era pequena e quase toda fora do público certo. O resultado é uma direção, não um veredito.' },
      ],
      emphasize: [2],
    },

    {
      kind: 'image',
      src: '/images/editorial/crivo/crivo-03-post-its-luz.webp',
      alt: {
        en: 'Green sticky notes curling up from printed sheets in hard light.',
        pt: 'Post-its verdes se curvando sobre folhas impressas, sob luz dura.',
      },
      caption: {
        en: 'What the field sent back, note by note.',
        pt: 'O que o campo devolveu, nota por nota.',
      },
      credit: 'ATON Praxis / .TBF. inc',
      variant: 'plate',
      width: 1920,
      height: 1280,
    },

    // ─── CAPÍTULO 3: A VIRADA. O pivô.
    { kind: 'word', label: { en: 'THE PIVOT', pt: 'A VIRADA' }, theme: 'dark' },
    {
      kind: 'lines',
      lines: [
        { en: 'On 9 October the programme gave us a deadline: decide the audience by three o’clock the next day.', pt: 'Em 9 de outubro o programa deu um prazo: decidir o público até as três da tarde do dia seguinte.' },
        { en: 'We decided that same day, 10 October.', pt: 'A gente decidiu no mesmo dia, 10 de outubro.' },
        { en: 'From people who organise events to people who buy for companies.', pt: 'De quem organiza evento para quem compra para empresa.' },
      ],
      emphasize: [2],
    },
    {
      kind: 'mirror',
      beforeLabel: { en: 'BEFORE THE PIVOT', pt: 'ANTES DA VIRADA' },
      afterLabel: { en: 'AFTER IT', pt: 'DEPOIS DELA' },
      before: [
        { en: 'Event organisers.', pt: 'Quem organiza evento.' },
        { en: 'Five interviews, none with a buyer.', pt: 'Cinco entrevistas, nenhuma com comprador.' },
      ],
      after: [
        { en: 'Procurement at large companies.', pt: 'Compras de empresa grande.' },
        { en: 'Zero interviews with a buyer when we chose it.', pt: 'Zero entrevistas com comprador quando escolhemos.' },
      ],
    },
    {
      kind: 'lines',
      lines: [
        { en: 'We changed audience before talking to the new one. The reasoning was the pain seen from the supplier side, plus a founder thesis about who holds the budget.', pt: 'Trocamos de público antes de falar com o novo. O raciocínio foi a dor vista pelo lado do fornecedor, mais uma tese do fundador sobre quem tem a verba.' },
        { en: 'A thesis, not a finding.', pt: 'Tese, não achado.' },
      ],
      emphasize: [1],
    },

    {
      kind: 'image',
      src: '/images/editorial/crivo/crivo-04-pecas-em-giro.webp',
      alt: {
        en: 'Chess pieces in orange, blue and green seen from above over sticky notes, blurred by a spin.',
        pt: 'Peças de xadrez laranja, azul e verde vistas de cima sobre post-its, borradas por um giro.',
      },
      caption: {
        en: 'The pivot: same pieces, other board.',
        pt: 'A virada: as mesmas peças, outro tabuleiro.',
      },
      credit: 'ATON Praxis / .TBF. inc',
      variant: 'plate',
      width: 910,
      height: 1365,
    },

    // ─── CAPÍTULO 4: O TESTE. Pesquisa de Compras e anúncio.
    { kind: 'word', label: { en: 'THE TEST', pt: 'O TESTE' }, theme: 'dark' },
    {
      kind: 'lines',
      lines: [
        { en: 'We built a research page only for procurement and kept it open from 14 to 18 October.', pt: 'Montamos uma pesquisa só para Compras e a deixamos aberta de 14 a 18 de outubro.' },
        { en: 'Sixty-nine contacts on LinkedIn turned into four conversations.', pt: 'Sessenta e nove contatos no LinkedIn viraram quatro conversas.' },
        { en: 'Four complete answers. Three said the hardest stage was finding the supplier.', pt: 'Quatro respostas completas. Três disseram que a etapa mais difícil era encontrar o fornecedor.' },
      ],
    },
    {
      kind: 'stat',
      value: 4,
      formatted: { en: '4', pt: '4' },
      label: { en: 'complete answers from procurement, a convenience sample, drawn in by a gift', pt: 'respostas completas de Compras, amostra de conveniência, atraída por um brinde' },
    },
    {
      kind: 'image',
      src: '/images/editorial/crivo/00-marca.webp',
      alt: {
        en: 'CRIVO graphic with the question: is your procurement department already working with AI?',
        pt: 'Peça gráfica da CRIVO com a pergunta: o seu setor de compras já trabalha com IA?',
      },
      caption: {
        en: 'The question CRIVO put to procurement.', // [CONFERIR] se esta arte foi a veiculada
        pt: 'A pergunta que a CRIVO fazia ao setor de Compras.',
      },
      credit: '.TBF. inc',
      variant: 'plate',
      width: 1080,
      height: 1920,
    },
    {
      kind: 'lines',
      lines: [
        { en: 'Then the ad. A hundred reais, from 22 to 24 October.', pt: 'Depois o anúncio. Cem reais, de 22 a 24 de outubro.' },
        { en: 'The result is the cleanest line in the whole report, and the least useful.', pt: 'O resultado é a linha mais limpa do relatório inteiro, e a menos útil.' },
      ],
    },
    {
      kind: 'stat',
      value: 6491,
      formatted: { en: '6,491', pt: '6.491' },
      label: { en: 'impressions for R$ 100.00, and 286 opened pages', pt: 'impressões por R$ 100,00, e 286 páginas abertas' },
    },
    {
      kind: 'stat',
      value: 0,
      formatted: { en: '0', pt: '0' },
      label: { en: 'answers', pt: 'respostas' },
    },
    {
      kind: 'negation',
      pairs: [
        [
          { en: 'Zero is not a rejection of the product.', pt: 'Zero não é rejeição do produto.' },
          { en: 'The page changed nine minutes after the ad went live, and 229 of 282 Instagram visits left in under five seconds.', pt: 'A página mudou nove minutos depois de o anúncio entrar no ar, e 229 de 282 visitas do Instagram saíram em menos de cinco segundos.' },
        ],
      ],
    },
    {
      kind: 'lines',
      lines: [
        { en: 'The ad offered five free skills for an AI assistant, not CRIVO. It never tested the pain.', pt: 'O anúncio oferecia cinco skills grátis para um assistente de IA, não a CRIVO. Nunca testou a dor.' },
        { en: 'The reading marked for 23 October did not happen until the 30th.', pt: 'A leitura marcada para 23 de outubro só aconteceu no dia 30.' },
      ],
      emphasize: [0],
    },

    {
      kind: 'image',
      src: '/images/editorial/crivo/crivo-05-notebook-e-torre.webp',
      alt: {
        en: 'A laptop, a black tumbler and a small orange and blue rook on the desk.',
        pt: 'Notebook, copo preto e uma pequena torre laranja e azul sobre a mesa.',
      },
      caption: {
        en: 'The test ran on a desk like this one.',
        pt: 'O teste rodou numa mesa como esta.',
      },
      credit: 'ATON Praxis / .TBF. inc',
      variant: 'plate',
      width: 910,
      height: 1365,
    },

    // ─── CAPÍTULO 5: O ERRO. O contrapeso honesto, nosso.
    { kind: 'word', label: { en: 'THE ERROR', pt: 'O ERRO' }, theme: 'dark' },
    {
      kind: 'lines',
      lines: [
        { en: 'The programme asked, on 25 September, whether we needed all of that to hit the goal.', pt: 'O programa perguntou, em 25 de setembro, se a gente precisava de tudo aquilo para bater a meta.' },
        { en: 'We did not. We kept building.', pt: 'Não precisávamos. Seguimos construindo.' },
      ],
      emphasize: [1],
    },
    {
      kind: 'stat',
      value: 60,
      formatted: { en: '60', pt: '60' },
      label: { en: 'commits, 26 pages and 10 database migrations in 11 days, for 5 interviews', pt: 'commits, 26 páginas e 10 migrações de banco em 11 dias, para 5 entrevistas' },
    },
    {
      kind: 'lines',
      lines: [
        { en: 'The manual version of the service, the one that would have asked a real buyer to pay for a real quote, never ran.', pt: 'A versão manual do serviço, a que pediria a um comprador de verdade para pagar por uma cotação de verdade, nunca rodou.' },
        { en: 'The team went from five people to two, with seven to nine hours a week declared and other work running in parallel.', pt: 'O time foi de cinco pessoas para duas, com sete a nove horas por semana declaradas e outro trabalho em paralelo.' },
        { en: 'An empty field looks the same as a field nobody visited.', pt: 'Campo vazio é igual a campo que ninguém visitou.' },
      ],
      emphasize: [2],
    },

    {
      kind: 'image',
      src: '/images/editorial/crivo/crivo-07-notebook-camadas.webp',
      alt: {
        en: 'Double exposure of a laptop and a rook, the screen layered over the keyboard.',
        pt: 'Dupla exposição de um notebook e uma torre, com a tela sobreposta ao teclado.',
      },
      caption: {
        en: 'The tool and the sample, on top of each other.',
        pt: 'A ferramenta e a amostra, uma sobre a outra.',
      },
      credit: 'ATON Praxis / .TBF. inc',
      variant: 'plate',
      width: 910,
      height: 1365,
    },

    // ─── CAPÍTULO 6: O RELATÓRIO. O que foi escrito ao programa. SEM citação do
    //     coordenador (transcrição automática, atribuição por contexto: [CONFERIR]).
    { kind: 'word', label: { en: 'THE REPORT', pt: 'O RELATÓRIO' }, theme: 'dark' },
    {
      kind: 'lines',
      lines: [
        { en: 'On 17 November the two founders wrote a report on the incubation, and published it at the root of the site.', pt: 'Em 17 de novembro os dois fundadores escreveram um relatório da incubação e o publicaram na raiz do site.' }, // [CONFERIR] estado atual da página (LEIA.md MET22)
        { en: 'Eight sections. Goals against deliveries. What fell, what showed a signal, what was never tested.', pt: 'Oito seções. Metas contra entregas. O que caiu, o que deu sinal, o que nunca foi testado.' },
        { en: 'And feedback to the programme itself, written the way we wished we had been given ours.', pt: 'E o feedback ao próprio programa, escrito do jeito que a gente queria ter recebido o nosso.' },
      ],
    },
    {
      kind: 'mirror',
      beforeLabel: { en: 'WHAT WORKED', pt: 'O QUE FUNCIONOU' },
      afterLabel: { en: 'WHAT COULD BE BETTER', pt: 'O QUE PODE MELHORAR' },
      before: [
        { en: 'A diagnosis that was right about us.', pt: 'Um diagnóstico que acertou sobre nós.' },
        { en: 'Permission to pivot or stop.', pt: 'Permissão para pivotar ou parar.' },
        { en: 'The only deadline with a time on it, which produced the only same-day decision.', pt: 'O único prazo com hora marcada, que gerou a única decisão no mesmo dia.' },
      ],
      after: [
        { en: 'A goal whose weight changed between meetings.', pt: 'Uma meta cujo peso mudou entre as reuniões.' },
        { en: 'A 30-minute check-in that ran from 1h21 to 1h37.', pt: 'Um alinhamento de 30 minutos que durou de 1h21 a 1h37.' },
        { en: 'Seventeen days between the prize and the kickoff.', pt: 'Dezessete dias entre o prêmio e o kickoff.' },
      ],
    },
    {
      kind: 'lines',
      lines: [
        { en: 'The founders also authorised the programme to use the report and the aggregate numbers in its teaching and incubation, citing CRIVO and them as the source.', pt: 'Os fundadores também autorizaram o programa a usar o relatório e os números agregados em ensino e incubação, citando a CRIVO e eles como fonte.' }, // [CONFERIR] nomear Overlens
        { en: 'Brand, code, tools and personal data stayed out.', pt: 'Marca, código, ferramentas e dado pessoal ficaram de fora.' },
      ],
    },

    // ─── CAPÍTULO 7: O QUE FICOU. Fecho com o número duro e a pergunta aberta.
    { kind: 'word', label: { en: 'WHAT IS LEFT', pt: 'O QUE FICOU' }, theme: 'dark' },
    {
      kind: 'fullbleed',
      text: {
        en: 'CRIVO did not prove the business exists, or that it does not.',
        pt: 'A CRIVO não provou que o negócio existe, nem que não existe.',
      },
      theme: 'light',
    },
    {
      kind: 'lines',
      lines: [
        { en: 'It proved where the pain is not: with the people who organise events.', pt: 'Provou onde a dor não está: com quem organiza evento.' },
        { en: 'It left a weak signal of where it may be: with the people who buy for companies.', pt: 'Deixou um sinal fraco de onde ela pode estar: com quem compra para empresa.' },
        { en: 'Nobody has paid. Nobody outside the team has used it.', pt: 'Ninguém pagou. Ninguém de fora do time usou.' },
      ],
      emphasize: [2],
    },
    {
      kind: 'lines',
      lines: [
        { en: 'Closing was a decision by consensus on day 45. Two reasons, together: the audience did not close, and the hours were not there.', pt: 'Encerrar foi decisão por consenso no dia 45. Dois motivos, juntos: o público não fechou, e as horas não estavam lá.' },
        { en: 'Deciding would have taken about fifteen conversations with buyers and a first offer.', pt: 'Decidir pediria cerca de quinze conversas com compradores e uma primeira oferta.' },
      ],
    },
    {
      kind: 'closing',
      text: {
        en: 'Four people answered. Three said finding the supplier is the hardest part. Whether that is a pain someone would pay for is the question CRIVO closed without asking.',
        pt: 'Quatro pessoas responderam. Três disseram que achar o fornecedor é a parte mais difícil. Se isso é uma dor pela qual alguém pagaria é a pergunta que a CRIVO fechou sem fazer.',
      },
    },
  ],
}

// =============================================================================
// IMAGENS REAIS EXISTENTES (todas sob o pacote da CRIVO; copiar para
// frontend/public/images/editorial/ como .webp ao plugar; direitos: material
// próprio da CRIVO, [CONFERIR] licença para o zine):
//   BASE = TBF SYSTEM/0. ESTUFA/CRIVO/encerramento/v2/overlens-mapa/pack/07-produto/dados/V/CRIATIVOS/CRIVO_GRAFICOS/
//   BASE + 00-marca.png ............ marca CRIVO + pergunta "O seu setor de compras já trabalha com IA?" (1080x1920, fundo transparente/branco). Usada no bloco image.
//   BASE + 06-card-01-completo.png . card "Você cola 3 propostas." (BUYER PACK, skill para Claude). Candidata a segundo image/pair.
//   BASE + 07-buyer-pack.png ....... arte do BUYER PACK.
//   BASE + 10-fim.png .............. arte de encerramento (não conferida visualmente).
//   BASE + elementos-3x/card-01.png ... card-05.png ... cards em alta.
// Capa: não existe imagem pronta. Gerar a capa de dados (12 marcas) a partir de R04 §4.
// =============================================================================
