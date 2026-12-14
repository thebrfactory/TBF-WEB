import type { ManifestoArticle, ManifestoBlock, Lang } from '@/content/articles/types'
import type { SanityPortableText } from '@/types'

const WORDS_PER_MINUTE = 200
const WORD_PATTERN = /[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu

function wordCount(text: string): number {
  return text.match(WORD_PATTERN)?.length ?? 0
}

function localized(block: { en: string; pt: string }, lang: Lang): string {
  return block[lang]
}

/** Conta texto efetivamente legível no corpo local. Alt, créditos e nomes de
 * arquivo ficam fora; legendas entram porque aparecem junto às imagens. */
export function manifestoBodyText(article: ManifestoArticle, lang: Lang): string {
  const pieces: string[] = []
  const add = (value?: string) => { if (value) pieces.push(value) }

  for (const block of article.blocks) {
    collectManifestoBlock(block, lang, add)
  }
  return pieces.join(' ')
}

function collectManifestoBlock(block: ManifestoBlock, lang: Lang, add: (value?: string) => void): void {
  switch (block.kind) {
    case 'lines': block.lines.forEach((line) => add(localized(line, lang))); break
    case 'word': add(localized(block.label, lang)); break
    case 'pinned': add(localized(block.kicker ?? { en: '', pt: '' }, lang)); add(localized(block.text, lang)); break
    case 'fullbleed': case 'closing': add(localized(block.text, lang)); break
    case 'mirror':
      add(localized(block.beforeLabel ?? { en: '', pt: '' }, lang));
      block.before.forEach((line) => add(localized(line, lang)));
      add(localized(block.afterLabel ?? { en: '', pt: '' }, lang));
      block.after.forEach((line) => add(localized(line, lang)));
      break
    case 'raw': add(localized(block.fixed, lang)); block.items.forEach((line) => add(localized(line, lang))); break
    case 'negation': block.pairs.forEach((pair) => pair.forEach((line) => add(localized(line, lang)))); break
    case 'stickers': block.fragments.forEach((line) => add(localized(line, lang))); break
    case 'stat': add(localized(block.prefix ?? { en: '', pt: '' }, lang)); add(localized(block.formatted, lang)); add(localized(block.label, lang)); break
    case 'image': add(block.caption ? localized(block.caption, lang) : undefined); break
    case 'pair': block.items.forEach((item) => add(item.caption ? localized(item.caption, lang) : undefined)); break
    case 'divider': break
  }
}

export function portableTextBodyText(body: SanityPortableText | undefined): string {
  if (!Array.isArray(body)) return ''
  return body
    .filter((block) => block._type === 'block')
    .flatMap((block) => block.children.map((child) => child.text))
    .join(' ')
}

export function estimateReadingMinutes(text: string): number {
  return Math.max(1, Math.ceil(wordCount(text) / WORDS_PER_MINUTE))
}
