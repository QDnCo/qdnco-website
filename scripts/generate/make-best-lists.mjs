#!/usr/bin/env node
/* Build the 34 "best agencies" pages, under /guides/ and /dubai/, in the
   homepage's design. The words come from content/best-lists/; change a page's date only when they change.
   These pages compare companies, so QDnCo's own project cards and ad creatives are left out on purpose.

   Usage: node scripts/generate/make-best-lists.mjs [--check] */
import { BEST_LISTS } from '../../content/best-lists/index.mjs'
import { jsonLd } from '../content-engine/render-post.mjs'
import { showBlocks, showSection, splitBlocks, toSections } from './city-blocks.mjs'
import { homeFooter, homeMenu } from './city-home-parts.mjs'
import { ctaPanel, hero, homeShell, htmlPage, questions, read, relatedReading, SITE, writeOrCheck } from './home-shell.mjs'

/** @typedef {import('../../content/best-lists/index.mjs').BestList} BestList */

const JUMP = [['compare', 'The list'], ['agencies', 'Each company'], ['faq', 'Questions']]

/** @param {string} text @returns {string} */
const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
/** @param {BestList} page @returns {boolean} */
const isDubai = (page) => page.path.startsWith('/dubai/')

/** Services, projects and prices are on the homepage of the page's market; questions and the form are on the page.
 * @param {string} homePath @returns {Record<string, string>} */
function menuFor(homePath) {
  const onHome = ['#dubai', '#services', '#projects', '#pricing', '#roadmap'].map((id) => [id, `${homePath}${id}`])
  return { '#top': homePath, ...Object.fromEntries(onHome), '#faq': '#faq', '#contact': '#contact' }
}

/** @param {BestList} page @returns {string} */
function crumbs(page) {
  const trail = isDubai(page) ? [['/', 'Home'], ['/dubai/', 'Dubai'], ['/dubai/insights/', 'Insights']] : [['/', 'Home'], ['/guides/', 'Guides']]
  return `<nav class="crumbs" aria-label="Breadcrumb">${trail.map(([href, label]) => `<a href="${href}">${label}</a><span>/</span>`).join('')}${esc(page.crumb)}</nav>`
}

/** @param {BestList} page @returns {string} */
function intro(page) {
  const stats = page.facts.map(([value, label]) => `<div class="city-stat"><b>${value}</b><span>${label}</span></div>`).join('')
  const answer = page.answer.replace(/<p>/g, '<p class="city-answer">')
  const jump = JUMP.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')
  return `<section class="city-sec city-intro" aria-labelledby="answer"><div class="qd-svc-inner">${crumbs(page)}<div class="list-answer"><h2 class="hero-heading qd-process-title" id="answer">The short answer</h2><div class="answer">${answer}</div></div>${stats ? `<div class="city-stats">${stats}</div>` : ''}<nav class="city-jump" aria-label="On this page">${jump}</nav><p class="updated">Last updated ${page.updated} &middot; ${page.minutes} min read</p></div></section>`
}

/** @param {BestList} page @returns {object} */
function schema(page) {
  return jsonLd({ ...page, market: isDubai(page) ? 'uae' : 'india', lang: page.schemaLang, date: page.updated, datePublished: page.published, faq: page.faqs }, SITE + page.path)
}

/** @param {BestList} page @param {ReturnType<typeof homeShell>} shell @param {Record<string, { menu: string, footer: string }>} markets @returns {string} */
function render(page, shell, markets) {
  const { lead, sections } = toSections(page.body)
  for (const id of ['compare', 'agencies']) {
    if (!sections.some((s) => s.id === id)) throw new Error(`make-best-lists: ${page.path} has no section with id="${id}"`)
  }
  const market = markets[isDubai(page) ? 'dubai' : 'india']
  // The UK and US lists belong to neither side of the India/Dubai switch.
  const menu = page.lang === 'en' ? market.menu : market.menu.replace(/(hreflang="en-IN") aria-current="true"/g, '$1')
  const parts = { ...shell.parts, footer: market.footer }
  const top = { eyebrow: page.eyebrow, h1: esc(page.headline), sub: esc(page.lede), second: ['#compare', 'See the list'], formSub: `For your ${page.project ? `${page.project} ` : ''}project. No commitment.` }
  return htmlPage({
    lang: page.lang,
    meta: { title: esc(page.title), desc: esc(page.description), url: SITE + page.path, type: 'article', image: page.ogImage },
    schema: schema(page), versions: shell.versions, parts, menu,
    main: [
      `${page.research ? `<!-- research: ${page.research} -->\n` : ''}${hero(top, parts)}`, intro(page) + showBlocks(lead), ...sections.map((s) => showSection(s)),
      questions('Questions people ask', page.faqs.map(([q, a]) => [esc(q), esc(a)])), relatedReading(page.related), ctaPanel(esc(page.cta), esc(page.ctaText)),
    ].join('\n'),
  })
}

/** @returns {Map<string, string>} path under site/ -> content */
function buildAll() {
  const shell = homeShell()
  const dubaiHome = read('site/dubai/index.html')
  const markets = {
    india: { menu: homeMenu(shell.home, menuFor('/')), footer: shell.parts.footer },
    dubai: { menu: homeMenu(dubaiHome, menuFor('/dubai/')), footer: homeFooter(dubaiHome, '/dubai/') },
  }
  return new Map(BEST_LISTS.map((page) => [`${page.path.slice(1)}${page.path.endsWith('/') ? 'index.html' : ''}`, render(page, shell, markets)]))
}

const count = writeOrCheck(buildAll(), 'scripts/generate/make-best-lists.mjs')
console.log(`${count} best-agencies pages ${process.argv.includes('--check') ? 'up to date' : 'written'}`)
