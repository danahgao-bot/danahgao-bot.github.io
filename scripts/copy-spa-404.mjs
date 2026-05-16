/**
 * GitHub Pages serves 404.html for unknown paths. Duplicating index.html lets
 * React Router handle deep links and refresh on routes like /about.
 */
import { copyFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const index = join(root, 'docs', 'index.html')
const notFound = join(root, 'docs', '404.html')

if (!existsSync(index)) {
  console.error('copy-spa-404: docs/index.html not found. Run vite build first.')
  process.exit(1)
}
copyFileSync(index, notFound)
console.log('copy-spa-404: wrote docs/404.html')
