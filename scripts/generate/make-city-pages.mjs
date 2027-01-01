#!/usr/bin/env node
/* Build /services/real-estate-marketing-agency-<city>/ from content/cities/.

   The shell (head, styles, header, footer) is taken from the live Chennai page, so a
   city page always matches the rest of the site. FAQ schema comes from the same text
   the reader sees. Dates: PUBLISHED is fixed; change UPDATED only when the content does.

   Usage: node scripts/generate/make-city-pages.mjs [--check] */
import fs from 'node:fs'
import path from 'node:path'
import { CITY_PAGES } from '../../content/cities/index.mjs'

const ROOT = path.resolve(import.meta.dirname, '../..')
const SERVICES = path.join(ROOT, 'site/services')
const SHELL_FILE = path.join(SERVICES, 'real-estate-marketing-agency-chennai/index.html')
const SITE = 'https://qdnco.com'
const PUBLISHED = '2027-01-01'
const UPDATED = '2027-01-01'
const WHATSAPP = 'https://wa.me/918861179992?text=Hi%20QDnCo%2C%20I%20would%20like%20a%20marketing%20plan%20for%20my%20project.'
const SOURCE_NOTE_STYLE = '<style id="city-page">.srcline{font-size:.88rem;line-height:1.55;color:rgba(var(--ink-rgb),.72)}.tablewrap td{vertical-align:top}</style>\n'

/** @param {string} text @param {string} from @param {string} to @returns {string} */
function replaceOnce(text, from, to) {
  if (text.split(from).length !== 2) throw new Error(`make-city-pages: expected exactly one "${from.slice(0, 60)}" in the shell`)
  return text.replace(from, () => to)
}

/** @param {string} html @returns {string} */
const plain = (html) => html.replace(/<[^>]+>/g, '')

/** @param {{ slug: string }} page @returns {string} */
const urlOf = (page) => `${SITE}/services/real-estate-marketing-agency-${page.slug}/`

/** @param {object} page @param {object} organization @returns {string} */
function jsonLd(page, organization) {
  const url = urlOf(page)
  const name = `Real estate marketing agency in ${page.city}`
  const graph = [
    organization,
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: page.title, description: page.desc, inLanguage: 'en-IN', datePublished: PUBLISHED, dateModified: UPDATED, isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${url}#service` }, publisher: { '@id': `${SITE}/#organization` } },
    { '@type': 'Service', '@id': `${url}#service`, name, description: page.desc, serviceType: 'Real estate marketing (Meta and Google ads) for developers', url, provider: { '@id': `${SITE}/#organization` }, areaServed: page.places.map((place) => ({ '@type': 'City', name: place })), audience: { '@type': 'BusinessAudience', audienceType: 'Real estate developers' }, offers: [{ '@type': 'Offer', name: 'Facebook, Instagram and Google ads for developers and mandate firms', priceCurrency: 'INR', priceSpecification: { '@type': 'UnitPriceSpecification', minPrice: '75000', maxPrice: '125000', priceCurrency: 'INR', unitText: 'per month by number of campaigns, excluding tax', valueAddedTaxIncluded: false }, url: `${SITE}/pricing/` }] },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}/services/` },
      { '@type': 'ListItem', position: 3, name: `Real estate marketing in ${page.city}` },
    ] },
    { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: page.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) },
  ]
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
}

/** Notes to ourselves (TODO comments) stay in content/cities/, not in the public page. @param {{ body: string }} page @returns {string} */
const publicBody = (page) => page.body.replace(/<!--[\s\S]*?-->\n?/g, '')

/** @param {object} page @returns {string} */
function content(page) {
  const facts = page.facts.map(([value, label]) => `<div class="keyfact"><b>${value}</b><span>${label}</span></div>`).join('')
  const jump = page.jump.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')
  const faqs = page.faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')
  const related = page.related.map(([href, label, note]) => `<li><a href="${href}">${label}<small>${note}</small></a></li>`).join('')
  return `<nav class="crumbs" aria-label="Breadcrumb"><a href="../../">Home</a><span>/</span><a href="../">Services</a><span>/</span>Real estate marketing in ${page.city}</nav><p class="eyebrow">Service · Real estate marketing · ${page.city}</p><h1>Real estate marketing agency in ${page.city}</h1><p class="updated">Last updated ${UPDATED}</p><div class="answer"><p>${page.answer}</p></div><div class="keyfacts">${facts}</div>
<nav class="jump" aria-label="On this page">${jump}</nav>
${publicBody(page)}
<h2 id="faq">Questions ${page.city} developers ask</h2><div class="faq">${faqs}</div>
<div class="related"><h2>Related reading</h2><ul>${related}</ul></div>  <div class="cta-band">
    <h2>Marketing a project in ${page.city}?</h2>
    <p>Tell us the area, the price band and what has not worked so far. The first call and the plan are free.</p>
    <a href="../../#contact">Get my free plan &nearr;</a> <a href="${WHATSAPP}" target="_blank" rel="noopener">Chat on WhatsApp</a>
  </div>
    `
}

/** @param {object} page @param {string} shell @returns {string} */
function render(page, shell) {
  const shellLd = shell.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  const shellTitle = shell.match(/<title>([^<]+)<\/title>/)?.[1]
  const shellDesc = shell.match(/<meta name="description" content="([^"]+)"/)?.[1]
  if (!shellLd || !shellTitle || !shellDesc) throw new Error('make-city-pages: shell page is missing its title, description or schema')
  const organization = JSON.parse(shellLd[1])['@graph'].find((node) => node['@type'] === 'Organization')
  let html = replaceOnce(shell, shellLd[1], jsonLd(page, organization))
  html = html.replaceAll(shellTitle, page.title).replaceAll(shellDesc, page.desc)
  html = html.replaceAll(`${SITE}/services/real-estate-marketing-agency-chennai/`, urlOf(page))
  const start = html.indexOf('<nav class="crumbs"')
  const end = html.indexOf('<footer class="foot">')
  if (start < 0 || end < start) throw new Error('make-city-pages: cannot find the content area in the shell')
  html = html.slice(0, start) + content(page) + html.slice(end)
  return replaceOnce(html, '</head>', `${SOURCE_NOTE_STYLE}</head>`)
}

function main() {
  const shell = fs.readFileSync(SHELL_FILE, 'utf8')
  const checking = process.argv.includes('--check')
  for (const page of CITY_PAGES) {
    const file = path.join(SERVICES, `real-estate-marketing-agency-${page.slug}`, 'index.html')
    const html = render(page, shell)
    if (checking) {
      if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== html) throw new Error(`${path.relative(ROOT, file)} is out of date. Run: node scripts/generate/make-city-pages.mjs`)
      continue
    }
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, html)
  }
  console.log(`${CITY_PAGES.length} city pages ${checking ? 'up to date' : 'written'}`)
}

main()
