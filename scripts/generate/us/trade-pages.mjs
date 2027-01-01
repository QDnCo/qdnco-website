/* The pest control, electrician and real estate developer pages. */
import { TRADES } from '../../../content/us/trades.mjs'
import { MONTHLY_FEE } from '../../../content/us/benchmarks.mjs'
import * as pest from '../../../content/us/pest-control.mjs'
import * as electrician from '../../../content/us/electrician.mjs'
import * as realEstate from '../../../content/us/real-estate.mjs'
import { ORIGIN, leadForm } from './shell.mjs'
import { renderScene } from './scene.mjs'
import { money } from './calculator.mjs'
import { leadSheet, checkList, faqList, faqSchema, planSection } from './parts.mjs'
import { blockedSection, breadcrumb, pageSchema, rowList, rowsSection, tableSection } from './blocks.mjs'

/** @param {object} page @param {object} trade @returns {string} */
function hero(page, trade) {
  return `<section class="hero hero-trade"><div class="hero-in"><div class="copy">
${breadcrumb(page)}
<h1><span class="kicker">${page.kicker}</span> ${page.headline}</h1>
<p class="lead">${page.lead}</p>
<div class="acts"><a class="btn btn-main" href="#plan">Get a written plan for my area</a><a class="btn btn-line" href="/usa/#pricing">See what $5,000 covers</a></div>
</div></div>
<div class="scene-box solo">${renderScene([trade])}</div></section>`
}

/** @param {object} trade @param {string} heading @param {string} lead @returns {string} */
function sheetSection(trade, heading, lead) {
  return `<section class="band mist"><div class="in"><div class="split head"><h2>${heading}</h2><p class="lead">${lead}</p></div>
${leadSheet(trade)}
<div class="split checks-row"><div><h3 class="h-md">A good lead passes five checks</h3><p class="muted">We agree the details with you in writing before launch.</p></div>${checkList()}</div></div></section>`
}

/** Ads the retainer covers. We offer Local Services Ads to home service trades only, so not to developers. @param {string} tradeId @returns {string} */
function coveredAds(tradeId) {
  return tradeId === 'realestate' ? 'Google and Meta ads' : 'Google Ads, Local Services Ads and Meta ads'
}

/** @param {string} tradeId @returns {string} */
function priceSection(tradeId) {
  return `<section class="band price price-slim"><div class="in split"><div><h2>From ${money(MONTHLY_FEE)} a month</h2></div>
<div><p class="lead">That covers ${coveredAds(tradeId)}, from research to the weekly lead sheet. Landing pages, websites and local search cost extra. Ad spend goes on your own card. The first agreement is four months, then 30 days’ notice from either side.</p>${tradeId === 'realestate' ? '<p>Comparing firms? Read our list of <a href="/guides/best-real-estate-marketing-agencies-in-usa.html">real estate marketing agencies in the USA</a>.</p>' : ''}<div class="acts"><a class="btn btn-line" href="/usa/#pricing">See everything it covers</a><a class="btn btn-line" href="/usa/work/">See our work</a></div></div></div></section>`
}

/** @param {[string,string][]} faq @param {string} heading @returns {string} */
function faqSection(faq, heading) {
  return `<section class="band"><div class="in split"><div class="stick"><h2>${heading}</h2></div>${faqList(faq)}</div></section>`
}

/** Monthly lead prices as columns, with the figures in a table underneath. @returns {string} */
function seasonChart() {
  const top = Math.max(...pest.MONTHS.map(([, value]) => value))
  const low = Math.min(...pest.MONTHS.map(([, value]) => value))
  const bars = pest.MONTHS.map(([month, value]) =>
    `<li class="${value === top || value === low ? 'on' : ''}" style="--h:${(value / top * 100).toFixed(1)}%"><b>$${value}</b><i></i><span>${month}</span></li>`).join('')
  const cells = pest.MONTHS.map(([month, value]) => `<tr><th scope="row">${month}</th><td>$${value}</td></tr>`).join('')
  return `<section class="band"><div class="in">
<div class="split head"><h2>${pest.CHART.heading}</h2><p class="lead">${pest.CHART.lead}</p></div>
<figure><ol class="months" aria-hidden="true">${bars}</ol>
<figcaption class="small src">${pest.CHART.source}</figcaption></figure>
<details class="sources small"><summary>Show every month as a table</summary><table class="plain-table"><thead><tr><th scope="col">Month</th><th scope="col">Cost per lead</th></tr></thead><tbody>${cells}</tbody></table></details>
<div class="split checks-row"><div><h3 class="h-md">How we’d spread the year</h3><p class="muted">A starting point. Your climate and your own records change it.</p></div>${rowList(pest.SEASONS)}</div>
</div></section>`
}

/** @returns {string} */
function carriesSection() {
  const column = ([title, items]) => `<div><h3 class="h-md">${title}</h3><ul class="dots">${items.map((item) => `<li>${item}</li>`).join('')}</ul></div>`
  const { heading, lead, good, bad } = realEstate.CARRIES
  return `<section class="band"><div class="in"><div class="split head"><h2>${heading}</h2><p class="lead">${lead}</p></div><div class="pair">${column(good)}${column(bad)}</div></div></section>`
}

/** Sections between the hero and the price, in page order. @returns {Record<string, (trade:object) => string[]>} */
const MIDDLE = {
  pest: (trade) => [
    seasonChart(),
    tableSection(pest.JOBS, 'mist'),
    blockedSection(pest.BLOCKED),
    sheetSection(trade, 'Your week, one lead per line', 'Plan sign-ups and one-time jobs are counted apart, and the junk stays on the page where you can see it.'),
  ],
  electrical: (trade) => [
    tableSection(electrician.JOBS),
    tableSection(electrician.CHANNELS, 'mist'),
    rowsSection(electrician.SETUP),
    blockedSection(electrician.BLOCKED, 'flush'),
    sheetSection(trade, 'Every lead, listed by job', 'This is the report you get each week. Count the panel upgrades yourself.'),
  ],
  realestate: (trade) => [
    carriesSection(),
    tableSection(realEstate.RULES, 'mist'),
    rowsSection(realEstate.INSTEAD),
    rowsSection(realEstate.STAGES, 'flush'),
    sheetSection(trade, 'Buyers, agents and renters, sorted', 'Your sales team gets the buyers. You get the whole list, so you can see what the ads are attracting.'),
  ],
}
const FAQ_HEADINGS = { pest: 'Questions from pest control owners', electrical: 'Questions from electrical contractors', realestate: 'Questions from developers and builders' }

/** @param {{PAGE:object, FAQ:[string,string][]}} content @returns {object} page input for renderPage */
function tradePage({ PAGE: page, FAQ: faq }) {
  const trade = TRADES.find(({ id }) => id === page.id)
  const body = [hero(page, trade), ...MIDDLE[page.id](trade), priceSection(page.id), faqSection(faq, FAQ_HEADINGS[page.id]), planSection(leadForm(TRADES, page.id))].join('\n')
  return { path: page.path, title: page.title, description: page.description, image: page.image, schema: [...pageSchema(page), faqSchema(faq, ORIGIN + page.path)], body }
}

/** @returns {object[]} */
export function tradePages() {
  return [pest, electrician, realEstate].map(tradePage)
}
