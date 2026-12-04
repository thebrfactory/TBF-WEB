// =============================================================================
// /pitch/v5 · WORKING DECK 5.0
// Espelho da 4.0 (CHANGES #01 PITCH): sem o pitch overlens, timer com sombra de
// minuto e pausa, uma lingua so (foco em ingles) e ajustes cena a cena. A 4.0
// segue intacta. `noindex` como as outras versoes; `/pitch*` ja esta barrado no
// robots e fora do sitemap. Sem `alternates` de idioma: nao existe /pt/pitch/v5.
// =============================================================================

import type { Metadata } from 'next'
import { PitchV5Client } from './PitchV5Client'
import { openGraphMeta } from '@/lib/og'

const TITLE = 'Pitch 5.0'
const DESCRIPTION = '.TBF. inc working deck.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: false },
  openGraph: openGraphMeta({ title: TITLE, description: DESCRIPTION }),
}

export default function PitchV5Page() {
  return <PitchV5Client />
}
