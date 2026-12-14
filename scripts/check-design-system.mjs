import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const frontend = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const manifest = JSON.parse(readFileSync(resolve(frontend, 'design-system-manifest.json'), 'utf8'))
const artifacts = [
  { file: 'src/styles/tokens.canonical.css', key: 'canonicalArtifactSha256', sourceHash: manifest.canonicalHash },
  { file: 'src/styles/brand-tbf.tokens.css', key: 'brandArtifactSha256' },
]
for (const entry of artifacts) {
  const artifact = readFileSync(resolve(frontend, entry.file))
  const sha256 = createHash('sha256').update(artifact).digest('hex')
  if (sha256 !== manifest[entry.key]) {
    console.error(`Design system local: ${entry.file} diverge do manifesto.`)
    process.exit(1)
  }
  if (entry.sourceHash) {
    const match = artifact.toString('utf8').match(/Hash:\s+sha256:([a-f0-9]{12})/)
    if (!match || match[1] !== entry.sourceHash) {
      console.error(`Design system local: hash canônico de ${entry.file} diverge.`)
      process.exit(1)
    }
  }
}
console.log('Design system local confere (canonical + tokens.json).')
