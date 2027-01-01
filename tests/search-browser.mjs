import puppeteer from 'puppeteer-core'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
const root = path.resolve(process.argv[2] || 'release')
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
}
const server = createServer((req, res) => {
  let file = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
  if (file.endsWith('/')) file += 'index.html'
  file = path.resolve(root, '.' + file)
  if (
    !file.startsWith(root + '/') ||
    !fs.existsSync(file) ||
    fs.statSync(file).isDirectory()
  ) {
    res.writeHead(404)
    res.end()
    return
  }
  res.writeHead(200, {
    'Content-Type': mime[path.extname(file)] || 'application/octet-stream',
    'Cache-Control': 'no-store',
  })
  fs.createReadStream(file)
    .on('error', () => res.destroy())
    .pipe(res)
})
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
const base = 'http://127.0.0.1:' + server.address().port
let browser
try {
  browser = await puppeteer.launch({
    executablePath:
      process.env.CHROME_PATH ||
      (process.platform === 'darwin'
        ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
        : '/usr/bin/google-chrome'),
    headless: true,
    args: [
      '--disable-background-networking',
      '--disable-sync',
      '--no-first-run',
    ],
  })
  const worksheets = {
    '/answers/what-is-cpl-in-real-estate.html': '₹2,000',
    '/answers/what-is-a-good-site-visit-ratio.html': '₹6,250',
    '/guides/how-much-should-a-developer-spend.html': '₹4,50,000',
  }
  const targeting = {
    '/': 'Real Estate Marketing Agency In Bangalore',
    '/services/': 'Real estate digital marketing agency in India',
    '/services/real-estate-marketing-agency-bangalore/': 'Bangalore real estate marketing fees and launch plan',
    '/guides/real-estate-agency-retainer-vs-pay-per-visit.html': 'Should a Bangalore developer pay a retainer or pay per site visit?',
  }
  const paths = [
    '/',
    ...Object.keys(worksheets),
    '/dubai/',
    '/pricing/',
    '/about/',
    '/answers/',
    '/guides/',
    '/tools/real-estate-lead-cost-calculator.html?scenario=luxury-20#calc',
    '/data/india-dubai-buyer-acquisition-report.html',
    '/services/',
    '/services/real-estate-marketing-agency-bangalore/',
    '/guides/real-estate-agency-retainer-vs-pay-per-visit.html',
    '/dubai/indian-real-estate-performance-marketing-agency/',
    '/guides/cost-per-qualified-lead-real-estate.html',
    '/usa/electrician-marketing/',
    '/usa/',
    '/usa/tools/',
    '/usa/tools/google-ads-calculator/',
    '/usa/tools/marketing-budget-calculator/',
    '/usa/tools/cost-per-lead-calculator/',
    '/usa/tools/lsa-vs-google-ads-calculator/',
    '/tools/real-estate-lead-source-comparison.html',
    '/tools/marketing-cost-calculator.html',
    '/tools/real-estate-booking-forecast-calculator.html',
    '/answers/do-i-need-a-landing-page.html',
    '/dubai/trakheesi-permit-guide/',
  ]
  const issues = []
  for (const width of [390, 1440]) {
    const page = await browser.newPage()
    await page.setViewport({ width, height: 900 })
    await page.emulateMediaFeatures([
      { name: 'prefers-reduced-motion', value: 'reduce' },
    ])
    await page.setRequestInterception(true)
    let attempted = []
    page.on('request', (req) => {
      const u = req.url()
      if (
        u.startsWith(base) ||
        u.startsWith('data:') ||
        u.startsWith('blob:')
      ) {
        if (/\.mp4|\.m3u8/.test(u)) attempted.push(u)
        req.continue()
      } else {
        attempted.push(u)
        req.abort()
      }
    })
    page.on('pageerror', (e) =>
      issues.push(['exception', page.url(), e.message]),
    )
    page.on('response', (r) => {
      if (r.status() >= 400 && r.url().startsWith(base))
        issues.push(['missing', r.url()])
    })
    for (const p of paths) {
      attempted = []
      await page.goto(base + p, { waitUntil: 'load', timeout: 18000 })
      await new Promise((r) =>
        setTimeout(r, ['/', '/dubai/'].includes(p) ? 800 : 140),
      )
      if (targeting[p]) {
        const meta = await page.evaluate(() => ({
          heading: document.querySelector('h1').textContent.trim(),
          canonical: document.querySelector('link[rel=canonical]').href,
          title: document.title,
          share: document.querySelector('meta[property="og:title"]').content,
          intro: document.querySelector('.hero-sub')?.textContent,
          cta: !!document.querySelector('.hero-cta-primary'),
          links: Array.from(document.links, link => link.pathname),
          schemas: Array.from(document.querySelectorAll('script[type="application/ld+json"]'),
            el => JSON.parse(el.textContent)).length,
        }))
        assert.equal(meta.heading, targeting[p])
        assert.equal(meta.canonical, 'https://qdnco.com' + p)
        assert.equal(meta.title, meta.share)
        assert.ok(meta.schemas)
        if (p === '/') {
          assert.match(meta.intro, /qualified buyers/)
          assert.ok(meta.cta && meta.links.includes('/services/'))
          assert.ok(meta.links.includes('/services/real-estate-marketing-agency-bangalore/'))
        }
        if (p.startsWith('/guides/')) assert.ok(meta.links.includes('/downloads/retainer-vs-visit.csv'))
      }
      if (worksheets[p]) {
        const ok = await page.evaluate(expected => {
          const form = document.querySelector('[data-worksheet]')
          const result = form.querySelector('output')
          const link = form.querySelector('a')
          const inputs = form.querySelectorAll('input')
          if (form.hidden || !result.textContent.includes(expected) ||
              !decodeURIComponent(link.href).includes(expected.slice(1).replaceAll(',', ''))) return false
          const set = (i, value) => {
            inputs[i].value = value
            inputs[i].dispatchEvent(new Event('input', {bubbles:true}))
          }
          set(1, '')
          if (!link.hidden || link.hasAttribute('href')) return false
          set(1, 125)
          if (form.dataset.worksheet === 'budget') return result.textContent.includes('₹5,37,500')
          set(3, 126)
          if (!link.hidden) return false
          set(3, 0)
          set(2, 0)
          return result.textContent.includes('N/A') && !link.hidden && !/Infinity|NaN/.test(link.href)
        }, worksheets[p])
        assert.ok(ok, p)
      }
      const info = await page.evaluate(() => ({
        h: document.querySelectorAll('h1').length,
        w: document.documentElement.scrollWidth,
        first: window.QDAttribution?.context().first_landing,
        insights: !!document.querySelector('a[href="/dubai/insights/"]'),
        calc: document.querySelector('#o-cpql')?.textContent,
        form: !!window.QDLeadCapture,
        component: document.querySelector('img[alt="Adarsh Jee Pandey"]')
          ?.currentSrc,
      }))
      if (info.w > width + 1 || info.h !== 1 || info.first !== '/')
        issues.push([width, p, info])
      if (p === '/dubai/' && !info.insights)
        issues.push([width, 'missing Dubai links'])
      if (p.includes('scenario=')) {
        if (!info.calc.includes('5,000')) issues.push(['calculator', info.calc])
        const adjusted = await page.evaluate(() => {
          const q = document.querySelector('#qual')
          q.value = '10'
          q.dispatchEvent(new Event('input', { bubbles: true }))
          return document.querySelector('#o-cpql').textContent
        })
        if (!adjusted.includes('10,000')) issues.push(['adjusted', adjusted])
      }
      if (p === '/usa/tools/google-ads-calculator/') {
        const visible = () => page.$eval('[data-results]', el => !el.hidden)
        if (width === 390) {
          assert.equal(await visible(), false)
          await page.type('#est-name', 'Smoke Test')
          await page.type('#est-phone', '12')
          await page.click('[data-gate] button')
          assert.equal(await visible(), false, 'a short phone number must not open the estimate')
          await page.$eval('#est-phone', el => { el.value = '512 555 0123' })
          await page.click('[data-gate] button')
        } else {
          await page.evaluate(() => localStorage.setItem('qd_us_estimate_open', '1'))
          await page.reload({ waitUntil: 'load' })
        }
        assert.equal(await visible(), true)
        assert.match(await page.$eval('[data-out=paid]', el => el.textContent), /^15$/)
      }
      if (p === '/usa/tools/cost-per-lead-calculator/') {
        const perLead = await page.evaluate(() => {
          const leads = document.querySelector('[data-in=leads]')
          leads.value = '60'
          leads.dispatchEvent(new Event('input', { bubbles: true }))
          return document.querySelector('[data-out=perLead]').textContent
        })
        assert.equal(perLead, '$100')
      }
      if (p.includes('lead-source-comparison')) {
        const summary = () => page.$eval('#summary', el => el.textContent)
        assert.match(await summary(), /Source B costs ₹4,333.33 less/)
        const change = value => page.$eval('input[aria-label="Completed visits A"]', (el, v) => {
          el.value = v
          el.dispatchEvent(new Event('input', { bubbles:true }))
        }, value)
        await change(0)
        assert.match(await summary(), /at least one/)
        await change(31)
        assert.match(await summary(), /cannot exceed/)
        await change(20)
        assert.match(await summary(), /Source A costs ₹1,500.00 less/)
        await page.click('button[type=reset]')
        await page.waitForFunction(() => document.querySelector('#summary').textContent.includes('Source B'), { timeout: 2000 })
        assert.match(await summary(), /Source B costs ₹4,333.33 less/)
      }
      if (p === '/' || p === '/dubai/') {
        for (let step = 0; step < 2; step++) {
          const changed = await page.evaluate(async () => {
            const control = document.querySelector('button[aria-label^="Switch to "][aria-label$=" mode"]')
            if (!control) return false
            const before = document.documentElement.dataset.theme
            control.click()
            await new Promise((resolve) => setTimeout(resolve, 250))
            return document.documentElement.dataset.theme !== before &&
              document.querySelectorAll('h1').length === 1
          })
          if (!changed) issues.push([width, p, 'theme switch'])
        }
      }
      if (p === '/about/') {
        await page.evaluate(() =>
          document
            .querySelector('img[alt="Adarsh Jee Pandey"]')
            .scrollIntoView(),
        )
        await page.waitForFunction(() => {
          const image = document.querySelector('img[alt="Adarsh Jee Pandey"]')
          return image.complete && image.naturalWidth > 0
        }, {timeout: 8000})
        const portrait = await page.evaluate(
          () =>
            document.querySelector('img[alt="Adarsh Jee Pandey"]').currentSrc,
        )
        if (!portrait.endsWith('-card-320.webp'))
          issues.push([width, 'portrait', portrait])
      }
      if (
        ['/', '/dubai/'].includes(p) &&
        (!info.form || attempted.some((x) => /\.mp4|\.m3u8/.test(x)))
      )
        issues.push([
          'unexpected media or missing form',
          p,
          info.form,
          attempted.filter((x) => /mp4|m3u8/.test(x)),
        ])
      console.log(width, p, info.h, info.w)
    }
    await page.close()
  }
  console.log('issues', JSON.stringify(issues))
  assert.equal(issues.length, 0)
} finally {
  await browser?.close()
  server.close()
}
