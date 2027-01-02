/* Head, header, footer and enquiry form shared by every /usa/ page. */

export const ORIGIN = 'https://qdnco.com'
export const EMAIL = 'support@qdnco.com'
const YOUTUBE = 'https://www.youtube.com/@qdnco'
const ASSET_VERSION = '2027-01-02-1'
const LEAD_VERSION = '2026-12-29-1'

const NAV = [
  ['/usa/#services', 'Services'], ['/usa/#trades', 'Trades'], ['/usa/#pricing', 'Pricing'],
  ['/usa/tools/', 'Calculators'], ['/usa/work/', 'Work'], ['/usa/#faq', 'FAQ'],
]
const TRADE_LINKS = [
  ['/usa/pest-control-marketing/', 'Pest control'], ['/usa/electrician-marketing/', 'Electrical'],
  ['/usa/#trades', 'Plumbing and HVAC'], ['/usa/#trades', 'Roofing'],
  ['/usa/real-estate-developer-marketing/', 'Real estate developers'],
]
const SERVICE_LINKS = [
  ['/usa/#services', 'What we run'], ['/usa/#pricing', 'What $5,000 covers'],
  ['/usa/#sheet', 'The weekly lead sheet'], ['/usa/#faq', 'FAQ'],
]
const TOOL_LINKS = [
  ['/usa/tools/google-ads-calculator/', 'Google Ads calculator'], ['/usa/tools/marketing-budget-calculator/', 'Marketing budget'],
  ['/usa/tools/cost-per-lead-calculator/', 'Cost per lead'], ['/usa/tools/lsa-vs-google-ads-calculator/', 'LSA vs Google Ads'],
]
const COMPANY_LINKS = [
  ['/usa/work/', 'Our work'], ['/about/', 'About the team'], ['/legal/privacy.html', 'Privacy'],
  ['/legal/terms.html', 'Terms'], ['/legal/disclaimer.html', 'Disclaimer'],
]
const PUBLISHED = '2026-12-12'
const TOOLS_PUBLISHED = '2027-01-01'
/* The day the words or numbers on each page last really changed. */
const UPDATED = {
  '/usa/': '2027-01-01',
  '/usa/pest-control-marketing/': '2026-12-17',
  '/usa/electrician-marketing/': '2026-12-17',
  '/usa/real-estate-developer-marketing/': '2027-01-01',
  '/usa/work/': '2026-12-17',
  '/usa/tools/': '2027-01-01',
  '/usa/tools/google-ads-calculator/': '2027-01-01',
  '/usa/tools/marketing-budget-calculator/': '2027-01-01',
  '/usa/tools/cost-per-lead-calculator/': '2027-01-01',
  '/usa/tools/lsa-vs-google-ads-calculator/': '2027-01-01',
}

const SHARE_IMAGE = { src: '/og/og-us.jpg', alt: 'A street in the USA with an electrician’s van, and the line: See every lead, what it cost, and whether it was any good.' }

/** @param {unknown} value @returns {string} */
export function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/** @param {string} isoDate @returns {string} such as December 12, 2026 */
function longDate(isoDate) {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' })
}

/** @param {string} path @returns {{datePublished:string, dateModified:string}} */
export function datesFor(path) {
  if (!UPDATED[path]) throw new Error(`shell.mjs: add ${path} to UPDATED`)
  return { datePublished: path.startsWith('/usa/tools/') ? TOOLS_PUBLISHED : PUBLISHED, dateModified: UPDATED[path] }
}

/** @param {object} graph @returns {string} */
function jsonLd(graph) {
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`
}

/** @param {{title:string, description:string, path:string, schema:object[], ogType?:string}} page @returns {string} */
function head(page) {
  const url = ORIGIN + page.path
  const image = page.image ?? SHARE_IMAGE
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
<meta name="theme-color" content="#ffffff">
<meta property="og:type" content="${page.ogType ?? 'website'}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="QDnCo">
<meta property="og:locale" content="en_US">
<meta property="og:image" content="${ORIGIN}${image.src}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(image.alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${ORIGIN}${image.src}">
<link rel="icon" href="/favicon.ico?v=qd2" sizes="48x48"><link rel="icon" href="/favicon.svg?v=qd2" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png?v=qd2"><link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="alternate" type="text/plain" title="QDnCo summary for AI assistants" href="/llms.txt">
<link rel="stylesheet" href="/css/us.css?v=${ASSET_VERSION}">
${jsonLd(page.schema)}
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}</script><script defer src="/js/attribution.js?v=1871c3573dd4"></script><script defer src="/js/analytics.js?v=1871c3573dd4"></script>`
}

/** @param {[string,string][]} links @returns {string} */
function linkList(links) {
  return `<ul>${links.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul>`
}

/** @returns {string} */
function header() {
  return `<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="in">
<a class="logo" href="/usa/" aria-label="QDnCo USA home"><img src="/brands/qdco.png" width="432" height="89" alt="QDnCo"></a>
<nav class="wide" aria-label="Main">${linkList(NAV)}</nav>
<a class="btn btn-main" href="#plan">Get a plan</a>
<details class="menu"><summary aria-label="Menu"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path class="bars" d="M4 7h16M4 12h16M4 17h16"/><path class="x" d="M6 6l12 12M18 6L6 18"/></svg></summary><nav aria-label="Mobile">${linkList(NAV)}</nav></details>
</div></header>`
}

/** @param {string} path @returns {string} */
function footer(path) {
  const { dateModified } = datesFor(path)
  return `<footer class="foot night"><div class="in">
<div class="cols">
<div class="plain"><img src="/brands/qdco.png" width="144" height="30" alt="QDnCo" loading="lazy"><p>Paid ads, local search and websites for service businesses in the USA. Run from Bengaluru, India.</p><p><a href="mailto:${EMAIL}">${EMAIL}</a></p><p><a href="${YOUTUBE}" rel="me noopener">QDnCo on YouTube</a></p></div>
<div><h2>Trades</h2>${linkList(TRADE_LINKS)}</div>
<div><h2>Services</h2>${linkList(SERVICE_LINKS)}</div>
<div><h2>Calculators</h2>${linkList(TOOL_LINKS)}</div>
<div><h2>Company</h2>${linkList(COMPANY_LINKS)}</div>
</div>
<div class="end"><span>© 2026 QDnCo. Results vary by market, budget and follow-up. Page updated <time datetime="${dateModified}">${longDate(dateModified)}</time>.</span><a href="/" data-region="in" hreflang="en-IN">QDnCo India</a></div>
</div></footer>`
}

const SPEND_BANDS = ['Under $3,000', '$3,000 to $10,000', '$10,000 to $25,000', '$25,000 to $50,000', 'Over $50,000', 'Not running ads yet']

/** @param {{id:string,label:string}[]} trades @param {string} [selected] trade id @returns {string} */
export function leadForm(trades, selected = '') {
  const tradeOptions = trades.map((trade) => `<option${trade.id === selected ? ' selected' : ''}>${trade.label}</option>`).join('')
  const spendOptions = SPEND_BANDS.map((band) => `<option>${band}</option>`).join('')
  const field = (id, label, control, full = false) => `<div${full ? ' class="full"' : ''}><label for="f-${id}">${label}</label>${control}<p class="err" id="e-${id}"></p></div>`
  const input = (id, type, autocomplete, required = true) => `<input id="f-${id}" name="${id}" type="${type}" autocomplete="${autocomplete}" maxlength="90" aria-describedby="e-${id}"${required ? ' required' : ''}>`
  return `<form class="form" id="lead-form" novalidate>
${field('name', 'Your name', input('name', 'text', 'name'))}
${field('company', 'Business name', input('company', 'text', 'organization'))}
${field('email', 'Work email', input('email', 'email', 'email'))}
${field('phone', 'Phone', input('phone', 'tel', 'tel'))}
${field('trade', 'Trade', `<select id="f-trade" name="trade" aria-describedby="e-trade" required><option value="">Choose one</option>${tradeOptions}<option>Another service business</option></select>`)}
${field('city', 'City and state you serve', input('city', 'text', 'address-level2'))}
${field('spend', 'Monthly ad spend today', `<select id="f-spend" name="spend" aria-describedby="e-spend" required><option value="">Choose one</option>${spendOptions}</select>`, true)}
<div class="full"><button class="btn btn-main" type="submit" disabled>Get my written plan</button><p class="small" style="margin-top:12px">We use these details to email or call you about your plan. <a href="/legal/privacy.html">Privacy</a></p><p class="err" id="form-status" role="status" aria-live="polite"></p></div>
</form>
<div id="lead-done" hidden tabindex="-1"><h3>We have your details.</h3><p style="margin-top:8px">Within 24 hours we’ll email your plan and price, and a time for a call to go through them. If you need to add anything, write to <a href="mailto:${EMAIL}">${EMAIL}</a>.</p></div>
<noscript><p>This form needs JavaScript. Email us at <a href="mailto:${EMAIL}">${EMAIL}</a> and we’ll reply.</p></noscript>`
}

/**
 * @param {{title:string, description:string, path:string, schema:object[], body:string, ogType?:string, scripts?:string[]}} page
 * @returns {string} full HTML document
 */
export function renderPage(page) {
  return `<!doctype html>
<html lang="en-US">
<head>
${head(page)}
</head>
<body>
${header()}
<main id="main">
${page.body}
</main>
${footer(page.path)}
<script defer src="/js/lead-capture.js?v=${LEAD_VERSION}"></script>
<script defer src="/js/us-select.js?v=${ASSET_VERSION}"></script>
<script defer src="/js/us.js?v=${ASSET_VERSION}"></script>${(page.scripts ?? []).map((src) => `\n<script defer src="${src}"></script>`).join('')}
</body>
</html>
`
}
