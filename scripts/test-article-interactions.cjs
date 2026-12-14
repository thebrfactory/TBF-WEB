const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const ts = require('typescript')

const source = fs.readFileSync(path.join(__dirname, '../src/lib/article-interactions.ts'), 'utf8')
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText
const loaded = { exports: {} }
vm.runInNewContext(js, { module: loaded, exports: loaded.exports, require, URL })
const { articleCommentDocumentId, articleLikeDocumentId, isAllowedOrigin, isValidArticleSlug, normalizeComment, visitorDigest } = loaded.exports
const routeSource = fs.readFileSync(path.join(__dirname, '../src/app/api/article-interactions/route.ts'), 'utf8')

assert.equal(isValidArticleSlug('a-real-article-2026'), true)
assert.equal(isValidArticleSlug('../admin'), false)
assert.equal(isValidArticleSlug('x'.repeat(97)), false)
assert.equal(normalizeComment(' um comentário 123 '), 'um comentário 123')
assert.equal(normalizeComment('linhas\u0000 limpas'), 'linhas limpas')
assert.equal(normalizeComment(' \n '), null)
assert.equal(normalizeComment('x'.repeat(1001)), null)
assert.equal(isAllowedOrigin('https://site.example', 'https://site.example'), true)
assert.equal(isAllowedOrigin('https://attacker.example', 'https://site.example'), false)
assert.equal(isAllowedOrigin(null, 'https://site.example'), false)

const firstLike = articleLikeDocumentId('article', 'anonymous-cookie-id')
assert.equal(firstLike, articleLikeDocumentId('article', 'anonymous-cookie-id'))
assert.match(firstLike, /^articleInteractions\.like\.[a-f0-9]{64}$/)
assert.notEqual(firstLike, articleLikeDocumentId('other-article', 'anonymous-cookie-id'))
assert.equal(visitorDigest('anonymous-cookie-id').length, 64)
const commentId = articleCommentDocumentId('0123456789abcdef0123456789abcdef')
assert.match(commentId, /^articleInteractions\.comment\.[a-f0-9]{32}$/)
assert.throws(() => articleCommentDocumentId('not-random'))
const publicCommentsQuery = routeSource.match(/"comments": ([^\n]+)/)?.[1] ?? ''
assert.match(publicCommentsQuery, /moderationStatus == "approved"/)
assert.match(publicCommentsQuery, /\{ body, createdAt \}/)
assert.doesNotMatch(publicCommentsQuery, /visitorHash/)

// Store fake: deterministic IDs enforce one like record and explicit false
// removes a like without ever incrementing a count on retry.
const store = new Map()
function setLike(slug, visitor, liked) {
  const id = articleLikeDocumentId(slug, visitor)
  store.set(id, { slug, kind: 'like', liked })
  return id
}
setLike('article', 'browser-a', true)
setLike('article', 'browser-a', true)
assert.equal(store.size, 1)
setLike('article', 'browser-a', false)
assert.equal([...store.values()].filter((like) => like.liked).length, 0)

console.log('article interactions: 21 assertions passed')
