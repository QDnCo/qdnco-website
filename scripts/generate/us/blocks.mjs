/* Section layouts shared by the trade pages and the work page. */
import { MONTHLY_FEE } from '../../../content/us/benchmarks.mjs'
import { ORIGIN, PUBLISHED, UPDATED } from './shell.mjs'

export const ORG = `${ORIGIN}/#organization`

export const DATES = { datePublished: PUBLISHED, dateModified: UPDATED }

/** The starting retainer for Google and Meta ads, as shown in the price section. */
export const RETAINER_OFFER = {
  '@type': 'Offer', name: 'Google and Meta ads retainer', url: `${ORIGIN}/us/#pricing`, priceCurrency: 'USD',
  priceSpecification: { '@type': 'UnitPriceSpecification', minPrice: MONTHLY_FEE, priceCurrency: 'USD', unitCode: 'MON', unitText: 'month' },
}

/** @param {[string,string][]} rows @returns {string} */
export function rowList(rows) {
  return `<dl class="rows">${rows.map(([name, text]) => `<div><dt><h3>${name}</h3></dt><dd><p>${text}</p></dd></div>`).join('')}</dl>`
}

/** Heading on the left, named rows on the right. @param {{heading:string, lead:string, rows:[string,string][]}} block @param {string} [tone] extra class @returns {string} */
export function rowsSection({ heading, lead, rows }, tone = '') {
  return `<section class="band ${tone}"><div class="in split"><div class="stick"><h2>${heading}</h2><p class="lead">${lead}</p></div>${rowList(rows)}</div></section>`
}

/** Comparison table that turns into cards on phones. @param {{heading:string, lead:string, columns:string[], rows:string[][], source?:string}} block @param {string} [tone] @returns {string} */
export function tableSection({ heading, lead, columns, rows, source }, tone = '') {
  const head = columns.map((name) => `<th scope="col">${name}</th>`).join('')
  const body = rows.map(([first, ...rest]) =>
    `<tr><th scope="row">${first}</th>${rest.map((cell, i) => `<td data-l="${columns[i + 1]}">${cell}</td>`).join('')}</tr>`).join('')
  return `<section class="band ${tone}"><div class="in">
<div class="split head"><h2>${heading}</h2><p class="lead">${lead}</p></div>
<table class="grid${columns.length === 3 ? ' even' : ''}"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>${source ? `\n<p class="small src">${source}</p>` : ''}
</div></section>`
}

/** Search boxes with a "blocked" sign. @param {{heading:string, lead:string, items:string[]}} block @param {string} [tone] @returns {string} */
export function blockedSection({ heading, lead, items }, tone = '') {
  return `<section class="band ${tone}"><div class="in split"><div><h2>${heading}</h2><p class="lead">${lead}</p></div>
<ul class="blocked" aria-label="Blocked searches">${items.map((item) => `<li>${item}</li>`).join('')}</ul></div></section>`
}

/** @param {{path:string, crumb:string}} page @returns {string} */
export function breadcrumb({ crumb }) {
  return `<nav aria-label="Breadcrumb"><ol class="crumb"><li><a href="/us/">QDnCo US</a></li><li aria-current="page">${crumb}</li></ol></nav>`
}

/** @param {{path:string, crumb:string, headline:string, title:string, description:string, service?:string}} page @returns {object[]} */
export function pageSchema(page) {
  const url = ORIGIN + page.path
  const nodes = [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: page.title, description: page.description, inLanguage: 'en-US', ...DATES, publisher: { '@id': ORG }, breadcrumb: { '@id': `${url}#breadcrumb` } },
    { '@type': 'Organization', '@id': ORG, name: 'QDnCo', url: `${ORIGIN}/`, logo: `${ORIGIN}/brands/qdco-logo.jpg` },
    { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'QDnCo US', item: `${ORIGIN}/us/` },
      { '@type': 'ListItem', position: 2, name: page.crumb, item: url },
    ] },
  ]
  if (page.service) nodes.push({ '@type': 'Service', '@id': `${url}#service`, name: page.service, description: page.description, provider: { '@id': ORG }, areaServed: { '@type': 'Country', name: 'United States' }, offers: RETAINER_OFFER })
  return nodes
}
