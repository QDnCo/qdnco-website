#!/usr/bin/env node
/* Build /services/real-estate-marketing-agency-<city>/ and /css/city.css.

   The look (menu, hero, cards, footer, styles) is read from the homepage by city-home-parts.mjs,
   so run this again after changing the homepage. The words come from content/cities/.
   Dates: PUBLISHED is fixed; change a page's date only when its content changes.

   Usage: node scripts/generate/make-city-pages.mjs [--check] */
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { CITY_PAGES } from '../../content/cities/index.mjs'
import { citySchema } from './city-schema.mjs'
import { showBlocks, showSection, splitBlocks, toSections } from './city-blocks.mjs'
import { homeFooter, homeLogos, homeMenu, homeProjects, homeStyles, homeVideos } from './city-home-parts.mjs'

const ROOT = path.resolve(import.meta.dirname, '../..')
const SITE_DIR = path.join(ROOT, 'site')
const SITE = 'https://qdnco.com'
const UPDATED = '2027-01-01'
const WHATSAPP = 'https://wa.me/918861179992?text=Hi%20QDnCo%2C%20I%20would%20like%20a%20marketing%20plan%20for%20my%20project.'
const PROJECTS = ['Indium Group', 'Brigade Granada', 'Kumar Platina', 'Nikoo Homes 9', 'Vaishnavi Life', 'Godrej Woodscapes']
const ADS = ['01', '02', '03', '04', '05', '06', '07', '08']

/** @param {string} file @returns {string} */
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8')
/** @param {string} text @returns {string} */
const tag = (text) => createHash('sha256').update(text).digest('hex').slice(0, 12)

/** @param {object} page @param {{ css: string, js: string }} versions @returns {string} */
function head(page, versions) {
  const url = `${SITE}/services/real-estate-marketing-agency-${page.slug}/`
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${page.title}</title>
<meta name="description" content="${page.desc}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
<meta name="theme-color" content="#0A0D12">
<meta property="og:type" content="website">
<meta property="og:title" content="${page.title}">
<meta property="og:description" content="${page.desc}">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="QDnCo">
<meta property="og:image" content="${SITE}/og/og-india.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}/og/og-india.jpg">
<link rel="icon" href="/favicon.ico?v=qd2" sizes="48x48"><link rel="icon" href="/favicon.svg?v=qd2" type="image/svg+xml"><link rel="icon" href="/icon-192.png?v=qd2" type="image/png" sizes="192x192"><link rel="apple-touch-icon" href="/apple-touch-icon.png?v=qd2"><link rel="manifest" href="/site.webmanifest">
<script>(function(){var t;try{t=localStorage.getItem('qd-theme')}catch(e){console.warn('[theme]',e)}document.documentElement.dataset.theme=t==='dark'?'dark':'light'})();</script>
<link rel="stylesheet" href="/css/home-base.css?v=2026-11-28-1"><link rel="stylesheet" href="/css/home-tw.css?v=2026-11-28-1"><link rel="stylesheet" href="/css/city.css?v=${versions.css}">
<script type="application/ld+json">${JSON.stringify(page.schema ?? citySchema(page, UPDATED))}</script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}</script><script defer src="/js/attribution.js?v=2026-12-17-1"></script><script defer src="/js/analytics.js?v=2026-12-17-1"></script><script defer src="/js/page-enquiry.js?v=2026-12-29-1"></script><script defer src="/js/city-page.js?v=${versions.js}"></script>`
}

/** @param {object} page @param {{ logos: string, heroVideo: string }} parts @returns {string} */
function hero(page, parts) {
  return `<section id="top" class="hero-light relative w-full overflow-hidden flex flex-col" style="background:#fff">
<video data-src="${parts.heroVideo}" loop muted playsinline aria-hidden="true" class="absolute inset-0 w-full h-full object-cover z-0" style="pointer-events:none"></video>
<div aria-hidden="true" class="absolute inset-0 z-[1] pointer-events-none" style="background:radial-gradient(ellipse 100% 80% at 50% 55%,rgba(255,255,255,.72) 0%,rgba(255,255,255,.46) 45%,rgba(255,255,255,.08) 82%)"></div>
<div class="relative z-10 flex h-full min-h-0 flex-col"><div class="hero-light-copy flex-1 min-h-0 flex flex-col justify-end px-5 sm:px-8 md:px-12" style="padding-top:var(--chrome-clear);padding-bottom:1.25rem"><p class="hero-eyebrow">For ${page.city} property developers</p><h1 class="font-semibold uppercase hero-light-h1" style="color:#000">${page.h1 ?? `Real estate marketing agency in ${page.city}`}</h1><p class="hero-sub">We run digital marketing for ${page.city} real estate projects. See which campaigns bring qualified buyers to site visits, week by week.</p><div class="hero-ctas"><a href="#contact" class="hero-cta hero-cta-primary">Get my free plan<span aria-hidden="true">↗</span></a><a href="#work" class="hero-cta hero-cta-secondary">See the work<span aria-hidden="true">→</span></a></div></div>
<div class="city-form cta-band" id="contact"><p class="city-form-title">Get a free marketing plan</p><p class="city-form-sub">For your ${page.city} project. No commitment.</p><a href="/#contact">Get my free plan</a><a href="${WHATSAPP}" target="_blank" rel="noopener">Chat on WhatsApp</a></div>
<div class="hero-brands relative shrink-0"><p class="city-logos-note">Developers whose projects are in our portfolio, mostly in Bangalore</p><div class="relative w-full overflow-hidden py-1"><div class="clients-track flex w-max items-center">${parts.logos}<div class="contents" aria-hidden="true" inert>${parts.logos.replace(/alt="[^"]*"/g, 'alt=""')}</div></div></div></div></div>
</section>`
}

/** @param {object} page @param {object[]} lead @returns {string} */
function intro(page, lead) {
  const stats = page.facts.map(([value, label]) => `<div class="city-stat"><b>${value}</b><span>${label}</span></div>`).join('')
  const jump = page.jump.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')
  return `<section class="city-sec city-intro" aria-label="Summary"><div class="qd-svc-inner"><nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/services/">Services</a><span>/</span>${page.crumb ?? `Real estate marketing in ${page.city}`}</nav><p class="city-answer">${page.answer}</p><div class="city-stats">${stats}</div>${jump ? `<nav class="city-jump" aria-label="On this page">${jump}</nav>` : ''}${showBlocks(lead)}<p class="updated">Last updated ${page.updated ?? UPDATED}</p></div></section>`
}

/** The homepage's project cards and ad creatives, under the page's own account of its work.
 * @param {string} projects @returns {string} */
function workExtras(projects) {
  const ads = ADS.map((n) => `<li><img src="/adreel/ad-${n}.webp" alt="" loading="lazy" decoding="async" width="620" height="1102"></li>`).join('')
  return `<ul class="city-rail qd-proj" aria-label="Selected projects" tabindex="0">${projects}</ul><p class="srcline">Selected from our portfolio across client and agency work. Logos identify the developer and do not imply a direct appointment. *Cost per form lead is for one named campaign and period; each case study has the details.</p><ul class="city-ads" aria-label="Selected ad creatives" tabindex="0">${ads}</ul>`
}

/** @param {object} page @returns {string} */
function closing(page) {
  const faqs = page.faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')
  const related = page.related.map(([href, label, note]) => `<li><a class="qd-res-card" href="${href}">${label}<small>${note}</small></a></li>`).join('')
  const cta = page.cta ?? { heading: `Marketing a project in ${page.city}?`, text: 'Tell us the area, the price band and what has not worked so far. The first call and the plan are free.' }
  const after = page.afterRelated ? showBlocks(splitBlocks(page.afterRelated)) : ''
  return `<section id="faq" class="city-sec"><div class="qd-svc-inner"><header class="city-head"><h2 class="hero-heading qd-process-title">${page.faqHeading ?? `Questions ${page.city} developers ask`}</h2></header><div class="city-faq">${faqs}</div></div></section>
<section class="city-sec"><div class="qd-svc-inner"><header class="city-head"><h2 class="hero-heading qd-process-title">Related reading</h2></header><ul class="city-related" data-n="${page.related.length}">${related}</ul>${after}</div></section>
<section class="qd-cta relative px-4 sm:px-7 md:px-10" aria-labelledby="cta-heading"><div class="qd-cta-panel"><div><h2 id="cta-heading">${cta.heading}<em>Get a free marketing plan.</em></h2><p>${cta.text}</p><ul class="qd-cta-ticks"><li>No commitment</li><li>Ad accounts stay in your name</li></ul></div><div class="qd-cta-actions"><a class="hero-cta hero-cta-primary" href="#contact">Get my free plan<span aria-hidden="true">↗</span></a><a class="hero-cta qd-cta-wa" href="${WHATSAPP}" target="_blank" rel="noopener">Chat on WhatsApp</a><a class="qd-cta-tel" href="tel:+918861179992">or call +91 88611 79992</a></div></div></section>`
}

/** @param {object} page @param {object} parts @param {{ css: string, js: string }} versions @returns {string} */
function render(page, parts, versions) {
  const { lead, sections } = toSections(page.body)
  const services = page.servicesId ?? 'services'
  for (const id of [services, 'work', 'pricing', 'process']) {
    if (!sections.some((s) => s.id === id)) throw new Error(`make-city-pages: ${page.slug} has no section with id="${id}", which the menu links to`)
  }
  const main = sections.map((s) => showSection(s, s.id === 'work' ? workExtras(parts.projects) : '')).join('\n')
  return `<!doctype html>
<html lang="en" data-theme="light">
<head>
${head(page, versions)}
</head>
<body class="city">
<a class="city-skip" href="#main">Skip to content</a>
<div class="city-wall" aria-hidden="true"><video data-src="${parts.wallVideo}" loop muted playsinline></video></div>
${parts.menu.replaceAll('href="#services"', `href="#${services}"`)}
<main class="city-main" id="main">
${hero(page, parts)}
${intro(page, lead)}
${main}
${closing(page)}
</main>
<footer class="city-foot">${parts.footer}${profileRow()}</footer>
</body>
</html>
`
}

/** @returns {Map<string, string>} path under site/ -> content */
function buildAll() {
  const home = read('site/index.html')
  const videos = homeVideos(read('site/js/app-home.js'))
  const css = `/* Built by scripts/generate/make-city-pages.mjs from the homepage's styles and scripts/generate/city-page.css. Do not edit. */\n${homeStyles(home)}\n${read('scripts/generate/city-page.css')}`
  const versions = { css: tag(css), js: tag(read('site/js/city-page.js')) }
  const parts = { menu: homeMenu(home), logos: homeLogos(home), projects: homeProjects(home, PROJECTS), footer: homeFooter(home), heroVideo: videos.hero, wallVideo: videos.wall }
  const files = new Map([['css/city.css', css]])
  for (const page of CITY_PAGES) files.set(`services/real-estate-marketing-agency-${page.slug}/index.html`, render(page, parts, versions))
  return files
}

/** @type {[string, string][]} the company's own social and review profiles, as in the other pages' footers */
const PROFILES = [
  ['LinkedIn', 'https://www.linkedin.com/company/qd-co/'], ['Instagram', 'https://www.instagram.com/qdnco.official/'],
  ['Facebook', 'https://www.facebook.com/qdnco'], ['Google reviews', 'https://share.google/FodoeqQ5BsOYxikAz'],
  ['Clutch', 'https://clutch.co/profile/qdnco'], ['GoodFirms', 'https://www.goodfirms.co/company/qdnco'],
  ['DesignRush', 'https://www.designrush.com/agency/profile/qdnco'], ['Trustpilot', 'https://www.trustpilot.com/review/qdnco.com'],
]

/** @returns {string} */
function profileRow() {
  const links = PROFILES.map(([name, url]) => `<a href="${url}" rel="me noopener">${name}</a>`).join('')
  return `<nav class="city-profiles" aria-label="QDnCo social and review profiles">${links}</nav>`
}

function main() {
  const checking = process.argv.includes('--check')
  const files = buildAll()
  for (const [name, text] of files) {
    const file = path.join(SITE_DIR, name)
    if (!checking) {
      fs.mkdirSync(path.dirname(file), { recursive: true })
      fs.writeFileSync(file, text)
    } else if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== text) {
      throw new Error(`site/${name} is out of date. Run: node scripts/generate/make-city-pages.mjs`)
    }
  }
  console.log(`${CITY_PAGES.length} city pages ${checking ? 'up to date' : 'written'}`)
}

main()
