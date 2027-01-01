/* Writes the US pages. Run: node scripts/generate/us/make-us.mjs   (add --check to fail when site/usa/ is out of date)
   Copy lives in content/us/, layout in this folder, styles in site/css/us.css, behavior in site/js/us.js. */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { renderPage } from './shell.mjs'
import { landingPage } from './landing.mjs'
import { tradePages } from './trade-pages.mjs'
import { workPage } from './work-page.mjs'
import { toolPages } from './tool-pages.mjs'

const SITE = join(dirname(fileURLToPath(import.meta.url)), '../../../site')

/** @returns {object[]} every US page, as input for renderPage */
export function pages() {
  return [landingPage(), ...tradePages(), ...toolPages(), workPage()]
}

/** @param {string} path site path ending in / @returns {string} file on disk */
function fileFor(path) {
  return join(SITE, path, 'index.html')
}

/** @param {boolean} check @returns {number} pages that were out of date */
function build(check) {
  let stale = 0
  for (const page of pages()) {
    const file = fileFor(page.path)
    const html = renderPage(page)
    if (existsSync(file) && readFileSync(file, 'utf8') === html) continue
    stale += 1
    if (check) { console.error(`out of date: ${page.path}`); continue }
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, html)
    console.log(`wrote ${page.path} (${(html.length / 1024).toFixed(1)} KB)`)
  }
  return stale
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes('--check')
  const stale = build(check)
  if (check && stale) process.exit(1)
  if (!stale) console.log('US pages are up to date')
}
