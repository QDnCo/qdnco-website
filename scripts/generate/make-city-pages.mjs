#!/usr/bin/env node
/* Build /services/real-estate-marketing-agency-<city>/ and /css/city.css.

   The look (menu, hero, cards, footer, styles) is read from the homepage by city-home-parts.mjs,
   so run this again after changing the homepage. The words come from content/cities/.
   Dates: PUBLISHED is fixed; change a page's date only when its content changes.

   Usage: node scripts/generate/make-city-pages.mjs [--check] */
import { CITY_PAGES } from '../../content/cities/index.mjs'
import { citySchema } from './city-schema.mjs'
import { showBlocks, showSection, splitBlocks, toSections } from './city-blocks.mjs'
import { homeProjects } from './city-home-parts.mjs'
import { ctaPanel, hero, homeShell, htmlPage, questions, relatedReading, SITE, writeOrCheck } from './home-shell.mjs'

const UPDATED = '2027-01-01'
const PROJECTS = ['Indium Group', 'Brigade Granada', 'Kumar Platina', 'Nikoo Homes 9', 'Vaishnavi Life', 'Godrej Woodscapes']
const ADS = ['01', '02', '03', '04', '05', '06', '07', '08']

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
  const cta = page.cta ?? { heading: `Marketing a project in ${page.city}?`, text: 'Tell us the area, the price band and what has not worked so far. The first call and the plan are free.' }
  const after = page.afterRelated ? showBlocks(splitBlocks(page.afterRelated)) : ''
  return [questions(page.faqHeading ?? `Questions ${page.city} developers ask`, page.faqs), relatedReading(page.related, after), ctaPanel(cta.heading, cta.text)].join('\n')
}

/** @param {object} page @returns {import('./home-shell.mjs').Hero} */
const heroText = (page) => ({
  eyebrow: `For ${page.city} property developers`,
  h1: page.h1 ?? `Real estate marketing agency in ${page.city}`,
  sub: `We run digital marketing for ${page.city} real estate projects. See which campaigns bring qualified buyers to site visits, week by week.`,
  second: ['#work', 'See the work'],
  formSub: `For your ${page.city} project. No commitment.`,
})

/** @param {object} page @param {object} parts @param {{ css: string, js: string }} versions @returns {string} */
function render(page, parts, versions) {
  const { lead, sections } = toSections(page.body)
  const services = page.servicesId ?? 'services'
  for (const id of [services, 'work', 'pricing', 'process']) {
    if (!sections.some((s) => s.id === id)) throw new Error(`make-city-pages: ${page.slug} has no section with id="${id}", which the menu links to`)
  }
  const main = sections.map((s) => showSection(s, s.id === 'work' ? workExtras(parts.projects) : '')).join('\n')
  return htmlPage({
    lang: 'en',
    meta: { title: page.title, desc: page.desc, url: `${SITE}/services/real-estate-marketing-agency-${page.slug}/`, type: 'website', image: `${SITE}/og/og-india.jpg` },
    schema: page.schema ?? citySchema(page, UPDATED),
    versions, parts,
    menu: parts.menu.replaceAll('href="#services"', `href="#${services}"`),
    main: [hero(heroText(page), parts), intro(page, lead), main, closing(page)].join('\n'),
  })
}

/** @returns {Map<string, string>} path under site/ -> content */
function buildAll() {
  const shell = homeShell()
  const parts = { ...shell.parts, projects: homeProjects(shell.home, PROJECTS) }
  const files = new Map([['css/city.css', shell.css]])
  for (const page of CITY_PAGES) files.set(`services/real-estate-marketing-agency-${page.slug}/index.html`, render(page, parts, shell.versions))
  return files
}

const count = writeOrCheck(buildAll(), 'scripts/generate/make-city-pages.mjs') - 1
console.log(`${count} city pages ${process.argv.includes('--check') ? 'up to date' : 'written'}`)
