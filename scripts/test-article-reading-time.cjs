const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const ts = require('typescript')

const source = fs.readFileSync(path.join(__dirname, '../src/lib/article-reading-time.ts'), 'utf8')
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText
const loaded = { exports: {} }
vm.runInNewContext(js, { module: loaded, exports: loaded.exports, require })
const { estimateReadingMinutes, manifestoBodyText, portableTextBodyText } = loaded.exports

assert.equal(estimateReadingMinutes(''), 1)
assert.equal(estimateReadingMinutes('Olá mundo 2026'), 1)
assert.equal(estimateReadingMinutes("D'água é bonita"), 1)
assert.equal(estimateReadingMinutes(Array(200).fill('palavra').join(' ')), 1)
assert.equal(estimateReadingMinutes(Array(201).fill('palavra').join(' ')), 2)
assert.equal(estimateReadingMinutes(Array(200).fill('Olá').join(' ')), 1)
assert.equal(estimateReadingMinutes(Array(201).fill('coração').join(' ')), 2)
assert.equal(estimateReadingMinutes([...Array(198).fill('leitura'), 'Olá', 'mundo', '2026'].join(' ')), 2)

const local = {
  blocks: [
    { kind: 'lines', lines: [{ en: 'A short sentence.', pt: 'Uma frase curta.' }] },
    { kind: 'image', alt: { en: 'alt only', pt: 'texto alternativo' }, caption: { en: 'Visible caption', pt: 'Legenda visível' }, credit: 'Photographer name' },
    { kind: 'pair', items: [{ alt: { en: 'hidden alt', pt: 'alt oculto' }, credit: 'Hidden credit' }, { alt: { en: '', pt: '' }, credit: 'Hidden' }] },
  ],
}
assert.equal(manifestoBodyText(local, 'pt'), 'Uma frase curta. Legenda visível')
assert.equal(manifestoBodyText(local, 'en'), 'A short sentence. Visible caption')

const sanityBody = [
  { _type: 'block', children: [{ text: 'English body' }, { text: 'only' }] },
  { _type: 'image', children: [{ text: 'must not count' }] },
]
assert.equal(portableTextBodyText(sanityBody), 'English body only')
console.log('article reading-time: 12 assertions passed')
