/* The homepage parts every city page reuses: its styles, menu, hero video, developer logos,
   project cards and footer links. They are read from site/index.html each time, so a city page
   looks like the homepage because it is made of the homepage. */
import { closingIndex } from './city-blocks.mjs'

const STYLE_IDS = [
  'ui-p0', 'qd-projects', 'type-unify', 'hero-copy', 'qd-process', 'ux-polish', 'qd-services', 'qd-proof', 'qd-res',
  'qd-cta', 'glass-cards', 'qd-light-panels', 'qd-mobile-hero', 'qd-fit-2026-12-01',
]
/** Homepage menu link -> where it goes on a city page. Home goes back to the homepage. */
export const CITY_MENU = { '#top': '/', '#services': '#services', '#projects': '#work', '#pricing': '#pricing', '#roadmap': '#process', '#faq': '#faq', '#contact': '#contact' }

/** @param {string} text @param {RegExp} pattern @param {string} what @returns {string} */
function need(text, pattern, what) {
  const found = text.match(pattern)
  if (!found) throw new Error(`city-home-parts: the homepage no longer has ${what}`)
  return found[1] ?? found[0]
}

/** Relative homepage links and images become root-absolute. @param {string} html @returns {string} */
const rooted = (html) => html.replace(/\b(href|src)="(?!\/|#|[a-z]+:)([^"]*)"/g, '$1="/$2"')

/** The homepage snapshot has light-theme colours written inline; use the theme tokens instead. @param {string} html @returns {string} */
const themed = (html) => html
  .replace(/rgba\(10, 13, 18, /g, 'rgba(var(--ink-rgb),')
  .replace(/color: rgb\(241, 240, 237\); background: rgb\(10, 13, 18\);/g, 'color: rgba(var(--ink-rgb),0.72); background: transparent;')
  .replace(/background: rgba\(241, 240, 237, 0\.9\)/, 'background: rgba(var(--page-rgb),0.9)')

/** @param {string} home @returns {string} */
export function homeStyles(home) {
  const region = need(home, /<style>([\s\S]*?region-toggle[\s\S]*?)<\/style>/, 'the India/Dubai toggle styles')
  const blocks = STYLE_IDS.map((id) => need(home, new RegExp(`<style id="${id}">([\\s\\S]*?)</style>`), `<style id="${id}">`))
  return [region.replaceAll('[aria-current="page"]', '[aria-current]'), ...blocks].join('\n')
}

/** @param {string} html @param {Record<string, string>} menu @returns {string} */
function menuLinks(html, menu) {
  return html
    .replace(/href="(#[a-z]+)"/g, (whole, hash) => (menu[hash] ? `href="${menu[hash]}"` : whole))
    .replace(/ aria-current="true"| data-on="[01]"(?= (?:aria|class="rounded))/g, '')
    .replace(/hreflang="(en-IN|en-AE)" aria-current="page"/g, 'hreflang="$1" aria-current="true"')
}

/** @param {string} home @param {Record<string, string>} [menu] @returns {string} */
export function homeMenu(home, menu = CITY_MENU) {
  const desktop = need(home, /<nav class="nav-desktop[\s\S]*?<\/nav>/, 'the desktop menu')
  const phone = need(home, /<nav class="nav-mobile[\s\S]*?<\/nav>/, 'the phone menu')
  // The homepage script fits the tagline to the logo; here the type scales with the logo in CSS.
  const fit = (html) => html.replace(/<span class="font-body font-normal uppercase" style="[^"]*">(The Next-Gen Brand Lab)<\/span>/, '<span class="city-tag">$1</span>')
  return rooted(themed(menuLinks(fit(desktop) + fit(phone), menu))).replace('aria-label="Section navigation"', 'aria-label="Page sections"')
}

/** One copy of the developer logos, without the homepage's links to each developer. @param {string} home @returns {string} */
export function homeLogos(home) {
  const track = need(home, /<div class="clients-track[^>]*>([\s\S]*?)<\/div>/, 'the developer logos')
  const links = track.match(/<a [\s\S]*?<\/a>/g) ?? []
  const pictures = links.slice(0, links.length / 2).map((a) => a.replace(/^<a [^>]*>/, '<span class="shrink-0" style="margin-right:var(--brand-gap)">').replace(/<\/a>$/, '</span>'))
  return rooted(pictures.join(''))
}

/** @param {string} home @param {string[]} names project names, in the order to show @returns {string} */
export function homeProjects(home, names) {
  const rail = need(home, /<ul class="qd-set">([\s\S]*?)<\/ul>/, 'the project cards')
  const cards = rail.match(/<li>[\s\S]*?<\/li>/g) ?? []
  return names.map((name, i) => {
    const card = cards.find((li) => li.includes(`<h3 class="qd-card-name">${name}</h3>`))
    if (!card) throw new Error(`city-home-parts: no homepage project card called "${name}"`)
    return rooted(card).replace(/<span class="qd-card-n">\d+<\/span>/, `<span class="qd-card-n">0${i + 1}</span>`)
  }).join('')
}

/** The link columns and the legal row under them. @param {string} home @param {string} [homePath] the page "#section" links belong to @returns {string} */
export function homeFooter(home, homePath = '/') {
  const from = home.indexOf('<div class="grid gap-9 sm:gap-8 footer-cols"')
  if (from < 0) throw new Error('city-home-parts: the homepage no longer has the footer columns')
  const columnsEnd = from + closingIndex(home.slice(from), 'div')
  const legalEnd = columnsEnd + closingIndex(home.slice(columnsEnd), 'div')
  const html = home.slice(from, legalEnd).replace(/<!--[\s\S]*?-->/g, '')
  return rooted(html.replace(/href="(#(?!top)[\w-]+)"/g, `href="${homePath}$1"`)).replace(/opacity: 0; transform: translateY\(\d+px\);?/g, '')
}

/** @param {string} homeScript site/js/app-home.js @returns {{ hero: string, wall: string }} */
export function homeVideos(homeScript) {
  const hero = need(homeScript, /const HERO_LIGHT_VIDEO =\s*'([^']+)'/, 'the hero video')
  const wall = need(homeScript, /const SERVICES_VIDEO = '([^']+)'/, 'the background video')
  return { hero, wall }
}
