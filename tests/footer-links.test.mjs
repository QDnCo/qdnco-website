/* Every page that has a footer links QDnCo's own YouTube channel once in it. */
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const SITE = new URL('../site/', import.meta.url)
const YOUTUBE = 'href="https://www.youtube.com/@qdnco"'
const pages = readdirSync(SITE, { recursive: true }).filter((file) => file.endsWith('.html'))

test('every footer links the QDnCo YouTube channel', () => {
  const missing = pages.filter((file) => {
    const html = readFileSync(new URL(file, SITE), 'utf8')
    const footer = html.slice(html.lastIndexOf('<footer'))
    return html.includes('<footer') && footer.split(YOUTUBE).length !== 2
  })
  assert.deepEqual(missing, [])
})

test('the India and Dubai home pages show the link before and after their script runs', () => {
  for (const [page, script] of [['index.html', 'js/app-home.js'], ['dubai/index.html', 'js/app-dubai.js']]) {
    assert.ok(readFileSync(new URL(page, SITE), 'utf8').includes(YOUTUBE), page)
    assert.ok(readFileSync(new URL(script, SITE), 'utf8').includes('https://www.youtube.com/@qdnco'), script)
  }
})
