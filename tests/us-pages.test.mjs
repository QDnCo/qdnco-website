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
import { TOOL_RATES } from '../content/us/tool-rates.mjs'
import { TOOLS } from '../content/us/tools.mjs'
import { ENGINE } from '../scripts/generate/us/tool-parts.mjs'

const SITE = fileURLToPath(new URL('../site', import.meta.url))
const read = (path) => readFileSync(join(SITE, path), 'utf8')
const built = pages().map((page) => ({ ...page, html: renderPage(page) }))

/** @param {string} html @returns {string} text a visitor can read */
function visibleText(html) {
  return html.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')
}

test('site/usa matches the generator', () => {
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

test('no US page or llms file offers LinkedIn ads', () => {
  for (const { path, html } of built) assert.doesNotMatch(html, /linkedin/i, path)
  for (const file of ['llms.txt', 'llms-full.txt']) assert.doesNotMatch(read(file).split('\n').filter((line) => line.includes('QDnCo US')).join('\n'), /linkedin/i, file)
})

test('US pages write the country as USA', () => {
  for (const { path, title, description, html } of built) {
    for (const text of [title, description, visibleText(html)]) assert.doesNotMatch(text, /\bUS\b(?!-)/, path)
    assert.doesNotMatch(html.replace(/en[-_]US/g, ''), /\bUS\b/, path)
  }
})

test('the old /us/ addresses redirect to /usa/, and nothing links to them', () => {
  assert.ok(!existsSync(join(SITE, 'us')))
  const rules = read('.htaccess')
  assert.ok(rules.includes('RewriteRule ^us/?(?:index\\.html)?$ https://qdnco.com/usa/ [R=301,L]'))
  assert.ok(rules.includes('RewriteRule ^us/([a-z-]+)/?(?:index\\.html)?$ https://qdnco.com/usa/$1/ [R=301,L]'))
  const shared = ['index.html', 'dubai/index.html', 'about/index.html', 'pricing/index.html', 'llms.txt', 'llms-full.txt', 'robots.txt', 'sitemap.xml', 'js/app-home.js', 'js/analytics.js'].map(read)
  for (const text of [...shared, ...built.map(({ html }) => html)]) assert.doesNotMatch(text, /(?:qdnco\.com|["'( ])\/us\//)
})

test('the form offers every trade the hero does, by the same name', () => {
  const { html } = built.find(({ path }) => path === '/usa/')
  const form = html.slice(html.indexOf('id="f-trade"'))
  for (const { label } of TRADES) assert.ok(form.includes(`<option>${label}</option>`), label)
})

test('the form cannot be sent before its script is ready', () => {
  for (const { path, html } of built) assert.match(html, /<button class="btn btn-main" type="submit" disabled>/, path)
  assert.match(read('js/us.js'), /button\.disabled = false/)
})

test('every US page shows the same date people and machines read, and links llms.txt', () => {
  for (const { path, html } of built) {
    const shown = html.match(/Page updated <time datetime="(\d{4}-\d{2}-\d{2})">[A-Z][a-z]+ \d{1,2}, \d{4}<\/time>/)
    assert.ok(shown, path)
    assert.ok(html.includes(`"dateModified":"${shown[1]}"`), path)
    assert.ok(html.includes('type="text/plain" title="QDnCo summary for AI assistants" href="/llms.txt"'), path)
  }
})

test('the schema price is the price on the page, and only on services the retainer covers', () => {
  const landing = built.find(({ path }) => path === '/usa/')
  const [, json] = landing.html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  const priced = JSON.parse(json)['@graph'].filter((node) => node.offers)
  assert.deepEqual(priced.map((node) => node.serviceType), ['Google Ads', 'Google Local Services Ads (LSA)', 'Meta ads'])
  for (const { offers } of priced) assert.equal(offers.priceSpecification.minPrice, MONTHLY_FEE)
  assert.ok(visibleText(landing.html).includes('$5,000'))
})

test('robots.txt blocks nobody, names the AI search crawlers and matches the generator copy', () => {
  const robots = read('robots.txt')
  assert.doesNotMatch(robots, /^Disallow: \S/m)
  for (const agent of ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'Bingbot', 'meta-webindexer']) assert.ok(robots.includes(`User-agent: ${agent}\nAllow: /`), agent)
  assert.match(robots, /^Sitemap: https:\/\/qdnco\.com\/sitemap\.xml$/m)
  assert.equal(robots, readFileSync(join(SITE, '../public/robots.txt'), 'utf8'))
})

test('sitemap and llms.txt list every US page', () => {
  for (const { path } of built) {
    assert.ok(read('sitemap.xml').includes(`<loc>https://qdnco.com${path}</loc>`), path)
    assert.ok(read('llms.txt').includes(`https://qdnco.com${path}`), path)
    assert.ok(read('llms-full.txt').includes(`https://qdnco.com${path}`), path)
  }
})

const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} is not ${expected}`)
const EASY_RATES = { search: { cpl: 100, book: 50, job: 1000 }, lsa: { cpl: 50, book: 40, job: 500 }, close: 50 }

test('the ad budget estimate adds up by hand', () => {
  const out = ENGINE.estimate({ search: 4000, lsa: 1000, close: 50, jobSearch: 1000, jobLsa: 500, fee: 5000 }, EASY_RATES)
  near(out.leads, 60); near(out.booked, 28); near(out.paid, 14)
  near(out.perPaid, 10000 / 14); near(out.revenue, 10000 + 2000); near(out.perDollar, 1.2)
})

test('the budget calculator is the estimate run backward', () => {
  const plan = ENGINE.budget({ jobs: 10, source: 'search', close: 50, jobSearch: 1000, jobLsa: 500, fee: 5000 }, EASY_RATES)
  near(plan.leads, 40); near(plan.spend, 4000); near(plan.share, 0.9)
  near(ENGINE.estimate({ search: plan.spend, lsa: 0, close: 50, jobSearch: 0, jobLsa: 0, fee: 0 }, EASY_RATES).paid, 10)
  near(ENGINE.budget({ jobs: 10, source: 'both', close: 50, jobSearch: 0, jobLsa: 0, fee: 0 }, EASY_RATES).spend, 2000 + 1250)
})

test('calculators show a dash instead of dividing by zero', () => {
  assert.equal(ENGINE.estimate({ search: 0, lsa: 0, close: 50, jobSearch: 1000, jobLsa: 500, fee: 5000 }, EASY_RATES).perPaid, null)
  assert.deepEqual(ENGINE.sourceCosts({ spend: 500, leads: 5, booked: 0, paid: 0 }), { perLead: 100, perBooked: null, perPaid: null })
  assert.equal(ENGINE.leadCost({ spend: 100, fee: 0, leads: 0, good: 0, jobs: 0, profit: 0 }).breakEven, null)
})

test('calculators and the lead price list use the same published prices', () => {
  for (const [trade, { search, lsa }] of Object.entries(BENCHMARKS)) {
    assert.equal(TOOL_RATES[trade].search.cpl, search.cpl)
    assert.equal(TOOL_RATES[trade].lsa.cpl, lsa.cpl)
  }
  assert.equal(TOOL_RATES.pest.search.job, null, 'we found no pest control job value')
})

test('calculator booking rates and job values match the research file', () => {
  const rows = JSON.parse(readFileSync(new URL('../docs/research/us/benchmarks.json', import.meta.url), 'utf8'))
  const published = (trade, channel, metric) => rows.find((row) => row.trade === trade && row.channel === channel && row.metric === metric)?.value
  assert.equal(TOOL_RATES.pest.search.book, published('hvac_plumbing', 'google_search', 'book_rate_nonbranded'))
  assert.equal(TOOL_RATES.roofing.search.book, published('roofing', 'google_search', 'book_rate_nonbranded'))
  for (const trade of ['electrical', 'plumbing', 'hvac', 'roofing']) {
    const { search, lsa } = TOOL_RATES[trade]
    assert.equal(lsa.book, published(trade, 'google_lsa', 'book_rate'), trade)
    assert.equal(search.job, published(trade, 'google_search', 'avg_ticket'), trade)
    const lsaJob = published(trade, 'google_lsa', 'avg_ticket')
    assert.ok(lsaJob, `${trade}: Local Services job value missing from the research file`)
    // Roofing has only a 6-company sample, so the page says so and leaves the box empty.
    if (trade === 'roofing') {
      assert.equal(lsa.job, null)
      assert.ok(TOOL_RATES.roofing.note.includes(`$${lsaJob.toLocaleString('en-US')} across 6 companies`))
    } else assert.equal(lsa.job, lsaJob, trade)
  }
  for (const trade of ['electrical', 'plumbing', 'hvac']) assert.equal(TOOL_RATES[trade].search.book, published(trade, 'google_search', 'book_rate_nonbranded'), trade)
  assert.equal(TOOL_RATES.pest.lsa.book, published('all_trades', 'google_lsa', 'book_rate'))
})

test('revenue is left out when a source brings jobs but has no job value', () => {
  assert.equal(ENGINE.estimate({ search: 1000, lsa: 1000, close: 50, jobSearch: 1000, jobLsa: 0, fee: 0 }, EASY_RATES).revenue, null)
  near(ENGINE.estimate({ search: 4000, lsa: 0, close: 50, jobSearch: 1000, jobLsa: 0, fee: 0 }, EASY_RATES).revenue, 10000)
})

test('the ad budget estimate asks for name and phone, and its results are not in the HTML', () => {
  const pagesWithEstimate = built.filter(({ html }) => html.includes('data-us-tool="estimate"'))
  assert.deepEqual(pagesWithEstimate.map(({ path }) => path).sort(), ['/usa/', '/usa/tools/google-ads-calculator/'])
  for (const { path, html } of pagesWithEstimate) {
    assert.match(html, /<form class="calc-gate" data-gate/, path)
    const results = html.slice(html.indexOf('<div data-results'), html.indexOf('data-gate-status'))
    assert.match(results, /^<div data-results tabindex="-1" hidden>/, path)
    assert.doesNotMatch(results.replace(/<dt>[^<]*<\/dt>/g, '').replace(/<p class="small">[^<]*<\/p>/g, ''), />[^<]*\d[^<]*</, path)
  }
})

test('every calculator has its own page, is linked from the hub and loads its scripts after us.js', () => {
  const hub = built.find(({ path }) => path === '/usa/tools/')
  for (const { id, path } of TOOLS) {
    const { html } = built.find((page) => page.path === path)
    assert.ok(hub.html.includes(`href="${path}"`), path)
    assert.ok(html.includes(`data-us-tool="${id}"`), path)
    assert.ok(html.indexOf('/js/us.js?') < html.indexOf('/js/us-tools/engine.js?') && html.indexOf('/js/us-tools/engine.js?') < html.indexOf('/js/us-tools/widget.js?'), path)
    assert.ok(html.includes('"@type":"WebApplication"'), path)
  }
})
