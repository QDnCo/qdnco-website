import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { pages } from '../scripts/generate/us/make-us.mjs'
import { renderPage } from '../scripts/generate/us/shell.mjs'
import { calculate } from '../scripts/generate/us/calculator.mjs'
import { BENCHMARKS, MONTHLY_FEE } from '../content/us/benchmarks.mjs'
import { US_CASES } from '../content/us/work.mjs'
import { TRADES } from '../content/us/trades.mjs'

const SITE = fileURLToPath(new URL('../site', import.meta.url))
const read = (path) => readFileSync(join(SITE, path), 'utf8')
const built = pages().map((page) => ({ ...page, html: renderPage(page) }))

/** @param {string} html @returns {string} text a visitor can read */
function visibleText(html) {
  return html.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')
}

test('site/us matches the generator', () => {
  for (const page of built) assert.equal(read(join(page.path, 'index.html')), page.html, `${page.path} is stale: run node scripts/generate/us/make-us.mjs`)
})

test('every US page has one h1, a fitting title and description, and a canonical to itself', () => {
  for (const { path, title, description, html } of built) {
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path)
    assert.ok(title.length <= 60, `${path} title is ${title.length}`)
    assert.ok(description.length >= 110 && description.length <= 160, `${path} description is ${description.length}`)
    assert.ok(html.includes(`<link rel="canonical" href="https://qdnco.com${path}">`), path)
    assert.ok(html.startsWith('<!doctype html>\n<html lang="en-US">'), path)
  }
  assert.equal(new Set(built.map(({ title }) => title)).size, built.length)
  assert.equal(new Set(built.map(({ description }) => description)).size, built.length)
})

test('structured data parses and claims no US address, rating or review', () => {
  for (const { path, html } of built) {
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]))
    assert.equal(blocks.length, 1, path)
    const json = JSON.stringify(blocks)
    assert.doesNotMatch(json, /AggregateRating|"Review"|LocalBusiness|telephone/, path)
    if (json.includes('PostalAddress')) assert.match(json, /"addressCountry":"IN"/)
  }
})

test('internal links and their anchors exist', () => {
  for (const { path, html } of built) {
    for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"]*|#[^"]*)"/g)) {
      const [target, anchor] = href.split('#')
      const file = (target.split('?')[0] || path)
      const onDisk = join(SITE, file.endsWith('/') ? `${file}index.html` : file)
      assert.ok(existsSync(onDisk), `${path} links to missing ${href}`)
      if (anchor) assert.ok(readFileSync(onDisk, 'utf8').includes(`id="${anchor}"`), `${path} links to missing anchor ${href}`)
    }
  }
})

test('US visitors can reach India and are never pointed at Dubai', () => {
  for (const { path, html } of built) {
    assert.match(html, /<a href="\/" data-region="in"/, path)
    assert.doesNotMatch(html, /<a [^>]*href="[^"]*dubai/i, path)
    assert.doesNotMatch(visibleText(html), /dubai/i, path)
  }
})

test('sample sheets are labeled, and nothing unfinished is published', () => {
  for (const { path, html } of built) {
    const sheets = (html.match(/Weekly lead sheet:/g) || []).length
    assert.equal((html.match(/Sample, not client data/g) || []).length, sheets, path)
    assert.doesNotMatch(html, /TODO|undefined|NaN|\[object/, path)
  }
})

test('a US case study cannot be published without its evidence label and dates', () => {
  for (const item of US_CASES) {
    assert.match(item.label, /^(Observed|Client-reported|Owner-reported)$/)
    assert.match(item.period, /20\d\d/)
    assert.ok(item.results.length > 0)
  }
})

test('the browser calculator gives the same answers as the server-rendered one', () => {
  const source = read('js/us.js').match(/function calculate\(cpl, spend, good, booked, fee\) \{[\s\S]*?\n {2}\}/)[0]
  const inBrowser = new Function(`${source}; return calculate`)()
  for (const { search, lsa } of Object.values(BENCHMARKS)) {
    for (const { cpl } of [search, lsa]) {
      const input = { cpl, spend: 10000, good: 60, booked: 30 }
      assert.deepEqual(inBrowser(cpl, input.spend, input.good, input.booked, MONTHLY_FEE), calculate(input))
    }
  }
})

test('a half-fee example adds up by hand', () => {
  const out = calculate({ cpl: 100, spend: 5000, good: 50, booked: 40, fee: 5000 })
  assert.deepEqual(out, { leads: 50, perGoodLead: 400, jobs: 10, perJob: 1000, feeShare: 0.5 })
})

test('picking a trade never matches the calculator’s own trade list', () => {
  const css = read('css/us.css')
  for (const { id } of TRADES) assert.ok(css.includes(`body:has([name=trade-pick][value=${id}]:checked) .t-${id}`), id)
})

test('hidden parts stay hidden, whatever display their class sets', () => {
  assert.match(read('css/us.css'), /\[hidden\]\{display:none!important\}/)
})

test('share images exist', () => {
  for (const { path, html } of built) assert.ok(existsSync(join(SITE, html.match(/property="og:image" content="https:\/\/qdnco\.com([^"]+)"/)[1])), path)
})

test('no page puts $5,000 next to a service that costs extra', () => {
  for (const { path, description } of built) {
    if (/\$5,000/.test(description)) assert.match(description, /priced separately|cost extra/, path)
  }
})

test('the form offers every trade the hero does, by the same name', () => {
  const { html } = built.find(({ path }) => path === '/us/')
  const form = html.slice(html.indexOf('id="f-trade"'))
  for (const { label } of TRADES) assert.ok(form.includes(`<option>${label}</option>`), label)
})

test('the form cannot be sent before its script is ready', () => {
  for (const { path, html } of built) assert.match(html, /<button class="btn btn-main" type="submit" disabled>/, path)
  assert.match(read('js/us.js'), /button\.disabled = false/)
})
