import { createHash } from 'node:crypto'
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const frontend = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const workspace = resolve(frontend, '../..')
const designSystem = resolve(workspace, '_SHARED/DESIGN-SYSTEM')
function run(command, args) {
  const result = spawnSync(command, args, { cwd: workspace, stdio: 'inherit' })
  if (result.status !== 0) process.exit(result.status ?? 1)
}

run('node', [resolve(designSystem, 'sync/sync.mjs'), '--only=TBF.COM'])
run('python3', [resolve(designSystem, 'sync/build.py')])

const canonicalPath = resolve(frontend, 'src/styles/tokens.canonical.css')
const brandSource = resolve(designSystem, 'dist/brand-tbf.tokens.css')
const brandPath = resolve(frontend, 'src/styles/brand-tbf.tokens.css')
copyFileSync(brandSource, brandPath)

const canonical = readFileSync(canonicalPath)
const brand = readFileSync(brandPath)
const sourceJson = readFileSync(resolve(designSystem, 'tokens/tokens.json'))
const hash = (buffer) => createHash('sha256').update(buffer).digest('hex')
const sourceHash = canonical.toString('utf8').match(/Hash:\s+sha256:([a-f0-9]{12})/)?.[1]
if (!sourceHash) throw new Error('O derivado canonical não tem hash de fonte.')

writeFileSync(resolve(frontend, 'design-system-manifest.json'), `${JSON.stringify({
  updateCommand: 'node scripts/update-design-system.mjs',
  canonicalHash: sourceHash,
  canonicalArtifactSha256: hash(canonical),
  tokensJsonSha256: hash(sourceJson),
  brandArtifactSha256: hash(brand),
}, null, 2)}\n`)
console.log('Tokens TBF.COM gerados e manifesto local atualizado.')
