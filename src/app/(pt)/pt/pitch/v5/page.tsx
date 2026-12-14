// =============================================================================
// /pt/pitch/v5. O mesmo deck 5.0 da rota em inglês.
// O material de trabalho mantém a língua original. A rota espelha o idioma do
// cromo e evita que o seletor PT|EN leve a um 404. Segue noindex.
// =============================================================================

import type { Metadata } from 'next'
import { PitchV5Client } from '@/app/(en)/pitch/v5/PitchV5Client'
import { languageAlternates } from '@/lib/i18n'
import { openGraphMeta } from '@/lib/og'

const TITLE = 'Pitch 5.0'
const DESCRIPTION = 'Deck de trabalho da .TBF. inc.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: false },
  alternates: languageAlternates('/pitch/v5'),
  openGraph: openGraphMeta({ title: TITLE, description: DESCRIPTION }),
}

export default function PitchV5PagePT() {
  return <PitchV5Client />
}
