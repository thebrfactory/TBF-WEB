// Índice do portfólio do Felipe Tavares (Tavarístico). Uma página, dois
// idiomas: o cromo (rótulos, bio, contato) vem do dicionário; nomes de
// projeto, cliente e obra continuam em `_data.ts` sem tradução (ver
// src/content/i18n/pages/tavaristico.ts). Ver src/content/i18n/README.md.
//
// CREATOR PAGE 2.0 (redesign a partir do briefing "TAVARÍSTICO / CREATOR PAGE
// 2.0", CHANGES/TAVARÍSTICO.md, com 11 correções de leitura visual do
// fundador em 09/09/2026, em cima de prints). Ordem da página: capa quadrada
// dentro do container + avatar redondo e nome (sem eyebrow), A.K.A. e o
// lockup "represented by" (com o cargo), Selected Work hierárquico
// (VENTURES), Campaigns em formato de stories (CAMPAIGNS + StoryDeck),
// intro/statement, a galeria de trabalhos de publicidade que já existia,
// What I Build, Currently Exploring, About, Contato (fecha com o mesmo
// lockup) e a proposta de hospedagem em formato de "próxima leitura"
// (NextRead). O trabalho vem antes da declaração ("I build things"). O nav e
// o footer globais do site, que já envolvem toda página, não são tocados
// aqui: são cromo compartilhado, fora do escopo de arquivos desta leva.

import {
  IDENTITY,
  DISCIPLINES,
  WORKS,
  VENTURES,
  CAMPAIGNS,
  BUILD_PILLARS,
  EXPLORING,
  CAREER,
  EDUCATION,
  LANGUAGES,
} from '@/app/(en)/creators/tavaristico/_data'
import { Fragment } from 'react'
import { MasonryGallery } from '@/app/(en)/creators/tavaristico/MasonryGallery'
import styles from '@/app/(en)/creators/tavaristico/tavaristico.module.css'
import { tavaristico } from '@/content/i18n/pages/tavaristico'
import { RevealWrapper } from '@/components/RevealWrapper/RevealWrapper'
import { Ticker } from '@/components/Ticker/Ticker'
import { SocialIcons, type SocialLink } from '@/components/tavaristico/SocialIcons'
import { SelectedWork } from '@/components/tavaristico/SelectedWork'
import { Campaigns } from '@/components/tavaristico/Campaigns'
import { WhatIBuild } from '@/components/tavaristico/WhatIBuild'
import { RepresentedBy } from '@/components/tavaristico/RepresentedBy'
import { BasedInShadow } from '@/components/tavaristico/BasedInShadow'
import { localizedPath, type Lang } from '@/lib/i18n'
import Image from 'next/image'
import type { Venture } from '@/app/(en)/creators/tavaristico/_data'
import { StoryPlayer, type StoryGroup } from '@/components/StoryPlayer/StoryPlayer'

export default function TavaristicoView({ lang }: { lang: Lang }) {
  const t = tavaristico[lang]
  const vz = t.index.veraozao
  // Peças reais da campanha, 9:16 com o texto já gravado no arquivo.
  const veraozao: StoryGroup[] = [{
    id: 'veraozao',
    handle: vz.title,
    avatarSrc: '/images/pitch/veraozao/o-avatar.webp',
    items: [
      'capa1', 'capa4', '01', '02', '03', '04', '05', '06',
    ].map((file, i) => ({
      src: `/images/pitch/v5/verao/${file}.webp`,
      alt: `${vz.alt}, ${vz.roles[i].toLowerCase()}`,
      role: `${vz.title} · ${vz.roles[i]}`,
    })),
  }]

  // Mesma estrutura das outras linhas de Selected Work: primeiro item do array.
  const veraozaoVenture: Venture = {
    index: 'veraozao',
    name: vz.title,
    category: ['CAMPAIGN', 'KEY VISUALS', 'STORIES'],
    description: vz.description,
    weight: 'primary',
    cover: '/images/pitch/veraozao/o-avatar.webp',
    coverAlt: vz.title,
    frames: veraozao[0].items.map(({ src, alt, role }) => ({ src, alt, role })),
  }
  const veraozaoContent = (
      <div className={styles.veraozao} role="group" aria-labelledby="veraozao-title">
      <div className={styles.veraozaoText}>
        <span className={styles.label}>{vz.label}</span>
        <h2 id="veraozao-title" className={styles.veraozaoTitle}>{vz.title}</h2>
        <p className={styles.veraozaoLine}>{vz.line}</p>
        <p className={styles.veraozaoDescription}>{vz.description}</p>
        <dl className={styles.veraozaoMetrics}>
          {vz.metrics.map((m) => (
            <div key={m.value} className={styles.veraozaoMetric}>
              <dt>{m.value}</dt>
              <dd>{m.label}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.veraozaoSource}>{vz.source}</p>
      </div>
      <div className={styles.veraozaoPlayer}>
        <StoryPlayer variant="inline" thumbs lang={lang} label={vz.title} groups={veraozao} />
      </div>
    </div>
  )

  const socialLinks: SocialLink[] = [
    { key: 'instagram', href: IDENTITY.socials.instagram, label: t.index.instagramLabel },
    { key: 'linkedin', href: IDENTITY.socials.linkedin, label: t.index.linkedinLabel },
    { key: 'email', href: 'mailto:tavaristico@thebrfactory.com', label: t.index.emailLabel },
    { key: 'github', href: IDENTITY.socials.github, label: t.index.githubLabel },
  ]

  // Mesma alternância do letreiro de cidades do rodapé (Footer.tsx): termos
  // alternam medium e book, sem separador (o respiro separa). Pedido 14/10/2026.
  const explorerSegments = EXPLORING.map((label, i) => ({
    text: label,
    weight: (i % 2 === 0 ? 'medium' : 'book') as 'medium' | 'book',
  }))

  return (
    <main className={styles.page}>
      <BasedInShadow text={`${t.index.locationCity} ${t.index.locationOrigin}`} />
      {/* HERO, parte 07 do briefing + correção 09/09/2026: sem eyebrow, avatar
          redondo na mesma linha do nome (também no mobile, gesto de perfil de
          Instagram), sobreposto à borda inferior da capa, localização em duas
          linhas. Correção 09/09/2026, item 1: a capa entrou para DENTRO do
          container (não sangra mais até a borda da tela), quadrada, vídeo
          inteiro visível. */}
      <header className={`${styles.hero} container`}>
        {/* CAPA: o vídeo é quadrado de origem (900x900). object-fit: contain
            garante que ele aparece inteiro, sem corte (ver comentário em
            tavaristico.module.css .heroCover). Poster de fallback e quadro
            único sob prefers-reduced-motion continuam. */}
        {/* CAPA: o vídeo é quadrado de origem (900x900), aparece inteiro.
            Correção 09/09/2026 (rodada 2): o bloco avatar + nome + A.K.A.
            passou para DENTRO do quadrado, sobre um degradê preto que sobe da
            base. É o degradê que dá a perspectiva e garante a leitura do
            texto sobre qualquer quadro do vídeo. */}
        <div className={styles.heroCover}>
          <video
            className={styles.heroCoverMedia}
            poster="/images/creators/tavaristico-cover-poster.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          >
            <source src="/videos/tavaristico-cover.mp4" type="video/mp4" />
          </video>
          <div className={styles.heroCoverFade} />

          <div className={styles.heroTop}>
            {/* Avatar redondo com anel branco: separa a foto do vídeo atrás.
                Prioridade alta, é o LCP do mobile. */}
            <div className={styles.heroAvatar}>
              <Image
                src="/images/creators/tavaristico-portrait.webp"
                alt={IDENTITY.name}
                fill
                priority
                sizes="96px"
              />
            </div>
            <div className={styles.heroIdentity}>
              <h1 className={styles.heroName}>{IDENTITY.name}</h1>
              <p className={styles.heroAlias}>
                A.K.A. {IDENTITY.alias}
              </p>
            </div>
          </div>
        </div>

        {/* COLUNA DE TEXTO. No desktop ela ocupa a outra metade da tela, ao
            lado do quadrado (pedido do fundador). No mobile continua
            empilhada embaixo da capa. */}
        <div className={styles.heroBody}>
          {/* Correção 10/09/2026 (rodada 7): a coluna virou DOIS grupos. Em
              cima a entrada no contraste da referência que ele mandou (bold
              caixa alta + thin minúsculo embaixo); embaixo o lockup
              "represented by" colado na linha de localização, que era onde
              ele queria ver o cargo. */}
          <div className={styles.heroBodyMiddle}>
            <div>
              <p className={styles.heroHeadline}>{t.index.heroHeadline.map((line, i) => (
                  <Fragment key={line}>
                    {i > 0 && <br />}
                    {line}
                  </Fragment>
                ))}</p>
              <p className={styles.heroStatement}>{t.index.heroStatement.map((line, i) => (
                  <Fragment key={line}>
                    {i > 0 && <br />}
                    {line}
                  </Fragment>
                ))}</p>
            </div>

            <div className={styles.heroCredit}>
              <RepresentedBy lang={lang} withRole />
            </div>
          </div>

          <SocialIcons links={socialLinks} className={styles.heroSocial} />
        </div>
      </header>

      {/* SELECTED WORK, partes 10 e 11: peças editoriais com hierarquia, não
          grade uniforme. Correção 09/09/2026: o trabalho vem antes da
          declaração ("I build things"). 15/12/2026: a campanha VERÃOZÃO é o
          PRIMEIRO item daqui (pedido do fundador), com peso de campanha.
          Mobile empilha, desktop abre duas colunas. */}
      <section className={`${styles.selectedWork} container`} id="selected-work">
        <span className={styles.label}>{t.index.selectedWorkLabel}</span>
        <SelectedWork ventures={[veraozaoVenture, ...VENTURES]} lang={lang} extras={{ veraozao: veraozaoContent }} />
      </section>

      {/* CAMPAIGNS, partes 12, 13 e 14: lógica de stories navegável, sobre
          material real (Ô: 18 Years). Correção 09/09/2026, item 6: o convite
          entra no próprio título, em itálico e no peso mais fino da família,
          e sai do componente (inviteLabel=""). */}
      <RevealWrapper as="section" className={`${styles.campaignsSection} container`} variant="card">
        <span className={styles.label}>
          {t.index.campaignsLabel} <em className={styles.labelEm}>{t.index.campaignsParenthetical}</em>
        </span>
        <Campaigns
          campaigns={CAMPAIGNS}
          lang={lang}
          label={t.index.campaignsLabel}
          caseLabel={t.index.campaignsCaseLabel}
          inviteLabel=""
        />
      </RevealWrapper>

      {/* INTRO / STATEMENT, parte 09: curto, sem manifesto. */}
      <RevealWrapper as="section" className={`${styles.intro} container`} variant="headline">
        <p className={styles.introHeadline}>{t.index.introHeadline}</p>
        <p className={styles.introStatement}>{t.index.introStatement}</p>
      </RevealWrapper>

      {/* GALERIA: o corpo de trabalho de publicidade e direção de arte, prova
          do território que a Selected Work já apresentou acima. */}
      <section className={`${styles.worksSection} container`} id="work">
        <span className={styles.label}>{t.index.workLabel}</span>
        <MasonryGallery
          works={WORKS}
          disciplines={DISCIPLINES}
          extraAfter={5}
          extraCard={{
            href: localizedPath('/creators/tavaristico/hospitality', lang),
            image: '/images/creators/tavaristico/hospitality/01-engradados.webp',
            ratio: '3 / 4',
            position: '50% 30%',
            title: t.index.hospitalityLabel,
            meta: t.index.hospitalityKicker,
          }}
        />
      </section>

      {/* WHAT I BUILD, parte 15: sistema visual, não lista de skills. */}
      <RevealWrapper as="section" className={`${styles.whatIBuildSection} container`} variant="card">
        <span className={styles.label}>{t.index.whatIBuildLabel}</span>
        <WhatIBuild pillars={BUILD_PILLARS} lang={lang} />
      </RevealWrapper>

      {/* CURRENTLY EXPLORING, parte 17: movimento horizontal, reaproveitando
          o letreiro que já existe no site. Correção 09/09/2026, item 9: vem
          ANTES de About agora. */}
      <section className={styles.exploring} aria-label={t.index.exploringLabel}>
        <span className={`${styles.label} container`}>{t.index.exploringLabel}</span>
        <Ticker text={explorerSegments} sticky={false} className={styles.exploringTicker} />
      </section>

      {/* ABOUT, parte 16: curto. Correção 09/09/2026, item 8: a frase de
          localização saiu (mora só no hero agora, .heroLocation). */}
      {/* Correção 10/09/2026 (rodada 8): a carreira entra AO LADO do About,
          pedido dele. As dez posições vêm do LinkedIn (ver CAREER em _data.ts,
          que carrega a procedência). No mobile a coluna desce para baixo do
          texto, que é a ordem de leitura certa: primeiro quem ele é, depois
          por onde passou. */}
      <section className={`${styles.about} container`} id="about">
        <div className={styles.aboutText}>
          <span className={styles.label}>{t.index.aboutLabel}</span>
          <p className={styles.aboutHeadline}>{t.index.aboutHeadline}</p>
          <p className={styles.aboutBody}>{t.index.aboutBody}</p>
        </div>

        <div className={styles.career}>
          <span className={styles.label}>{t.index.careerLabel}</span>
          <ul className={styles.careerList}>
            {CAREER.map((job) => (
              <li key={`${job.org}-${job.role}`} className={styles.careerItem}>
                {/* O ponto e decoracao da linha do tempo: quem le por leitor de
                    tela ja tem periodo, cargo e empresa em texto. */}
                <span className={styles.careerDot} aria-hidden="true" />
                <span className={styles.careerPeriod}>
                  {lang === 'pt' ? job.periodPT : job.periodEN}
                </span>
                <span className={styles.careerRole}>{job.role}</span>
                <span className={styles.careerOrg}>
                  {job.org}
                  {job.city ? <span className={styles.careerCity}>{job.city}</span> : null}
                </span>
              </li>
            ))}
          </ul>

          {/* FORMACAO e IDIOMAS (rodada 22/10/2026, fonte: curriculo do
              fundador): mesma linha do tempo da carreira, abaixo dela. */}
          <div className={styles.careerBlock}>
            <span className={styles.label}>{t.index.educationLabel}</span>
            <ul className={styles.careerList}>
              {EDUCATION.map((ed) => (
                <li key={ed.titleEN} className={styles.careerItem}>
                  <span className={styles.careerDot} aria-hidden="true" />
                  <span className={styles.careerPeriod}>{lang === 'pt' ? ed.periodPT : ed.periodEN}</span>
                  <span className={styles.careerRole}>{lang === 'pt' ? ed.titlePT : ed.titleEN}</span>
                  <span className={styles.careerOrg}>
                    {ed.org}
                    <span className={styles.careerCity}>{ed.city}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.careerBlock}>
            <span className={styles.label}>{t.index.languagesLabel}</span>
            <ul className={styles.careerList}>
              {LANGUAGES.map((l) => (
                <li key={l.labelEN} className={styles.careerItem}>
                  <span className={styles.careerDot} aria-hidden="true" />
                  <span className={styles.careerRole}>{lang === 'pt' ? l.labelPT : l.labelEN}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CONTATO / FECHAMENTO, parte 18 no nível da página: o footer global
          do site continua fora deste arquivo. Correção 09/09/2026, item 10:
          o lockup RepresentedBy (selo redondo) fecha a seção, no lugar do
          texto solto de antes. */}
      <section className={`${styles.contact} container`} id="contact">
        <span className={styles.label}>{t.index.contactLabel}</span>
        <p className={styles.contactName}>{t.index.contactHeadline}</p>
        <SocialIcons links={socialLinks} className={styles.contactSocial} />
        <div className={styles.contactRepresented}>
          <RepresentedBy lang={lang} />
        </div>
      </section>
    </main>
  )
}
