/* The page around the text on city pages and "best agencies" pages: head, menu, hero with the
   enquiry form, questions, related reading, closing panel and footer. The look comes from the
   homepage (city-home-parts.mjs), so rebuild both page types after changing the homepage:
     node scripts/generate/make-city-pages.mjs && node scripts/generate/make-best-lists.mjs */
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { homeFooter, homeLogos, homeMenu, homeStyles, homeVideos } from './city-home-parts.mjs'

const ROOT = path.resolve(import.meta.dirname, '../..')
const SITE_DIR = path.join(ROOT, 'site')
export const SITE = 'https://qdnco.com'
const WHATSAPP = 'https://wa.me/918861179992?text=Hi%20QDnCo%2C%20I%20would%20like%20a%20marketing%20plan%20for%20my%20project.'
/** @type {[string, string][]} the company's own social and review profiles, as in the other pages' footers */
const PROFILES = [
  ['LinkedIn', 'https://www.linkedin.com/company/qd-co/'], ['Instagram', 'https://www.instagram.com/qdnco.official/'],
  ['Facebook', 'https://www.facebook.com/qdnco'], ['YouTube', 'https://www.youtube.com/@qdnco'], ['Google reviews', 'https://share.google/FodoeqQ5BsOYxikAz'],
  ['Clutch', 'https://clutch.co/profile/qdnco'], ['GoodFirms', 'https://www.goodfirms.co/company/qdnco'],
  ['DesignRush', 'https://www.designrush.com/agency/profile/qdnco'], ['Trustpilot', 'https://www.trustpilot.com/review/qdnco.com'],
]

/** @typedef {{ css: string, js: string }} Versions */
/** @typedef {{ menu: string, logos: string, footer: string, heroVideo: string, wallVideo: string }} Parts */
/** @typedef {{ title: string, desc: string, url: string, type: string, image: string }} Meta */
/** @typedef {{ eyebrow: string, h1: string, sub: string, second: [string, string] }} Hero */

/** @param {string} file @returns {string} */
export const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8')
/** @param {string} text @returns {string} */
const tag = (text) => createHash('sha256').update(text).digest('hex').slice(0, 12)

/** Everything both page types take from the homepage. @returns {{ home: string, css: string, versions: Versions, parts: Parts }} */
export function homeShell() {
  const home = read('site/index.html')
  const videos = homeVideos(read('site/js/app-home.js'))
  const css = `/* Built by scripts/generate/make-city-pages.mjs from the homepage's styles and scripts/generate/city-page.css. Do not edit. */\n${homeStyles(home)}\n${read('scripts/generate/city-page.css')}`
  return {
    home, css,
    versions: { css: tag(css), js: tag(read('site/js/city-page.js')) },
    parts: { menu: homeMenu(home), logos: homeLogos(home), footer: homeFooter(home), heroVideo: videos.hero, wallVideo: videos.wall },
  }
}

/** @param {Meta} meta @param {object} schema @param {Versions} versions @returns {string} */
function head(meta, schema, versions) {
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${meta.title}</title>
<meta name="description" content="${meta.desc}">
<link rel="canonical" href="${meta.url}">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
<meta name="theme-color" content="#0A0D12">
<meta property="og:type" content="${meta.type}">
<meta property="og:title" content="${meta.title}">
<meta property="og:description" content="${meta.desc}">
<meta property="og:url" content="${meta.url}">
<meta property="og:site_name" content="QDnCo">
<meta property="og:image" content="${meta.image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${meta.image}">
<link rel="icon" href="/favicon.ico?v=qd2" sizes="48x48"><link rel="icon" href="/favicon.svg?v=qd2" type="image/svg+xml"><link rel="icon" href="/icon-192.png?v=qd2" type="image/png" sizes="192x192"><link rel="apple-touch-icon" href="/apple-touch-icon.png?v=qd2"><link rel="manifest" href="/site.webmanifest">
<script>(function(){var t;try{t=localStorage.getItem('qd-theme')}catch(e){console.warn('[theme]',e)}document.documentElement.dataset.theme=t==='dark'?'dark':'light'})();</script>
<link rel="stylesheet" href="/css/home-base.css?v=2026-11-28-1"><link rel="stylesheet" href="/css/home-tw.css?v=2026-11-28-1"><link rel="stylesheet" href="/css/city.css?v=${versions.css}">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}</script><script defer src="/js/attribution.js?v=2026-12-17-1"></script><script defer src="/js/analytics.js?v=2026-12-17-1"></script><script defer src="/js/page-enquiry.js?v=2026-12-29-1"></script><script defer src="/js/city-page.js?v=${versions.js}"></script>`
}

/** Long headlines get smaller type, so the button stays on the first screen. @param {string} h1 @returns {string} */
const headlineSize = (h1) => (h1.length > 75 ? ' is-long is-longest' : h1.length > 55 ? ' is-long' : '')

/** @param {Hero} text @param {Parts} parts @returns {string} */
export function hero(text, parts) {
  const [href, label] = text.second
  return `<section id="top" class="hero-light relative w-full overflow-hidden flex flex-col" style="background:#fff">
<video data-src="${parts.heroVideo}" loop muted playsinline aria-hidden="true" class="absolute inset-0 w-full h-full object-cover z-0" style="pointer-events:none"></video>
<div aria-hidden="true" class="absolute inset-0 z-[1] pointer-events-none" style="background:radial-gradient(ellipse 100% 80% at 50% 55%,rgba(255,255,255,.72) 0%,rgba(255,255,255,.46) 45%,rgba(255,255,255,.08) 82%)"></div>
<div class="relative z-10 flex h-full min-h-0 flex-col"><div class="hero-light-copy flex-1 min-h-0 flex flex-col justify-end px-5 sm:px-8 md:px-12" style="padding-top:var(--chrome-clear);padding-bottom:1.25rem"><p class="hero-eyebrow">${text.eyebrow}</p><h1 class="font-semibold uppercase hero-light-h1${headlineSize(text.h1)}" style="color:#000">${text.h1}</h1><p class="hero-sub">${text.sub}</p><div class="hero-ctas"><a href="#contact" class="hero-cta hero-cta-primary">Get my free plan<span aria-hidden="true">↗</span></a><a href="${href}" class="hero-cta hero-cta-secondary">${label}<span aria-hidden="true">→</span></a></div></div>
<div class="hero-brands relative shrink-0"><p class="city-logos-note">Developers whose projects are in our portfolio, mostly in Bangalore</p><div class="relative w-full overflow-hidden py-1"><div class="clients-track flex w-max items-center">${parts.logos}<div class="contents" aria-hidden="true" inert>${parts.logos.replace(/alt="[^"]*"/g, 'alt=""')}</div></div></div></div></div>
</section>`
}

/** The first section under the hero: the answer, with the enquiry form beside it. The form stays out of the hero,
 * so the hero looks like the homepage's. On phones the order is answer, form, then the rest.
 * @param {{ label: string, answer: string, formSub: string, rest: string, below?: string }} text @returns {string} */
export function opening({ label, answer, formSub, rest, below = '' }) {
  const form = `<div class="city-form cta-band" id="contact"><p class="city-form-title">Get a free marketing plan</p><p class="city-form-sub">${formSub}</p><a href="/#contact">Get my free plan</a><a href="${WHATSAPP}" target="_blank" rel="noopener">Chat on WhatsApp</a></div>`
  return `<section class="city-sec city-intro" ${label}><div class="qd-svc-inner"><div class="city-open"><div class="city-open-answer">${answer}</div>${form}<div class="city-open-rest">${rest}</div></div>${below}</div></section>`
}

/** @param {string} heading @param {[string, string][]} faqs @returns {string} */
export function questions(heading, faqs) {
  const items = faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')
  return `<section id="faq" class="city-sec"><div class="qd-svc-inner"><header class="city-head"><h2 class="hero-heading qd-process-title">${heading}</h2></header><div class="city-faq">${items}</div></div></section>`
}

/** @param {[string, string, string][]} related @param {string} [after] @returns {string} */
export function relatedReading(related, after = '') {
  const items = related.map(([href, label, note]) => `<li><a class="qd-res-card" href="${href}">${label}<small>${note}</small></a></li>`).join('')
  return `<section class="city-sec"><div class="qd-svc-inner"><header class="city-head"><h2 class="hero-heading qd-process-title">Related reading</h2></header><ul class="city-related" data-n="${related.length}">${items}</ul>${after}</div></section>`
}

/** @param {string} heading @param {string} text @returns {string} */
export function ctaPanel(heading, text) {
  return `<section class="qd-cta relative px-4 sm:px-7 md:px-10" aria-labelledby="cta-heading"><div class="qd-cta-panel"><div><h2 id="cta-heading">${heading}<em>Get a free marketing plan.</em></h2><p>${text}</p><ul class="qd-cta-ticks"><li>No commitment</li><li>Ad accounts stay in your name</li></ul></div><div class="qd-cta-actions"><a class="hero-cta hero-cta-primary" href="#contact">Get my free plan<span aria-hidden="true">↗</span></a><a class="hero-cta qd-cta-wa" href="${WHATSAPP}" target="_blank" rel="noopener">Chat on WhatsApp</a><a class="qd-cta-tel" href="tel:+918861179992">or call +91 88611 79992</a></div></div></section>`
}

/** @returns {string} */
function profileRow() {
  const links = PROFILES.map(([name, url]) => `<a href="${url}" rel="me noopener">${name}</a>`).join('')
  return `<nav class="city-profiles" aria-label="QDnCo social and review profiles">${links}</nav>`
}

/** @param {{ lang: string, meta: Meta, schema: object, versions: Versions, parts: Parts, menu: string, main: string }} page @returns {string} */
export function htmlPage(page) {
  return `<!doctype html>
<html lang="${page.lang}" data-theme="light">
<head>
${head(page.meta, page.schema, page.versions)}
</head>
<body class="city">
<a class="city-skip" href="#main">Skip to content</a>
<div class="city-wall" aria-hidden="true"><video data-src="${page.parts.wallVideo}" loop muted playsinline></video></div>
${page.menu}
<main class="city-main" id="main">
${page.main}
</main>
<footer class="city-foot">${page.parts.footer}${profileRow()}</footer>
</body>
</html>
`
}

/** Writes the files, or with --check fails on the first one that is out of date.
 * @param {Map<string, string>} files path under site/ -> content @param {string} script @returns {number} */
export function writeOrCheck(files, script) {
  for (const [name, text] of files) {
    const file = path.join(SITE_DIR, name)
    if (!process.argv.includes('--check')) {
      fs.mkdirSync(path.dirname(file), { recursive: true })
      fs.writeFileSync(file, text)
    } else if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== text) {
      throw new Error(`site/${name} is out of date. Run: node ${script}`)
    }
  }
  return files.size
}
