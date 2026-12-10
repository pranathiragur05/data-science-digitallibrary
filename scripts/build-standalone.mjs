/**
 * Turns the built site in dist/ into a single self-contained HTML file that
 * opens by double-click (file://) without any server.
 *
 * Usage: vite build && node scripts/build-standalone.mjs
 */
import { readFileSync, writeFileSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const outFile = join(root, 'Pranathi-Digital-Library.html')

const resolveAsset = (url) => join(dist, url.replace(/^\.?\//, ''))

let html = readFileSync(join(dist, 'index.html'), 'utf8')
let inlined = 0

// The source entry forwards github.io visitors to this file. That forward must
// not travel into the single-file copy, or the page would reload itself.
html = html.replace(
  /[ \t]*<!-- github-pages-redirect:[^>]*-->\n[ \t]*<script>[\s\S]*?<\/script>\n/,
  '',
)

html = html.replace(
  /<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g,
  (_match, href) => {
    const css = readFileSync(resolveAsset(href), 'utf8').replace(
      /<\/style/gi,
      '<\\/style',
    )
    inlined += 1
    return `<style>\n${css}\n</style>`
  },
)

html = html.replace(
  /<script\b[^>]*type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g,
  (_match, src) => {
    const js = readFileSync(resolveAsset(src), 'utf8').replace(
      /<\/script/gi,
      '<\\/script',
    )
    inlined += 1
    return `<script type="module">\n${js}\n</script>`
  },
)

const leftover = html.match(/(?:src|href)="\.?\/assets\/[^"]+"/g)
if (leftover) {
  console.warn('Warning: assets still referenced externally:', leftover)
}

writeFileSync(outFile, html, 'utf8')

const kb = (statSync(outFile).size / 1024).toFixed(0)
console.log(`Wrote ${outFile}`)
console.log(`Inlined ${inlined} asset(s), ${kb} kB total.`)
