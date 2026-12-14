/* https://qdnco.com/usa/work/ */
import { TRADES } from '../../../content/us/trades.mjs'
import { PAGE, US_WORK, US_CASES, INDIA_CASES, LABELS } from '../../../content/us/work.mjs'
import { leadForm } from './shell.mjs'
import { planSection } from './parts.mjs'
import { breadcrumb, pageSchema, rowsSection } from './blocks.mjs'

/** @param {{client:string, label:string, period:string, did:string, results:[string,string][]}} item @returns {string} */
function usCase({ client, label, period, did, results }) {
  return `<article class="case"><div><span class="stamp">${label}</span>${results.map(([figure, what]) => `<p class="big">${figure}</p><p>${what}</p>`).join('')}</div>
<div><h3 class="h-md">${client}</h3><p class="muted">${did}. ${period}.</p></div></article>`
}

/** @param {object} item @returns {string} */
function indiaCase({ figure, label, title, text, carries, href, link }) {
  return `<article class="case"><div><p class="big">${figure}</p><span class="stamp">${label}</span></div>
<div><h3 class="h-md">${title}</h3><p class="muted">${text}</p><p class="carries"><b>What carries over to your business.</b> ${carries}</p><a class="txt-link" href="${href}">${link}</a></div></article>`
}

/** @returns {object} page input for renderPage */
export function workPage() {
  const body = [
    `<section class="page-hero"><div class="in">${breadcrumb(PAGE)}<h1><span class="kicker">${PAGE.kicker}</span> ${PAGE.headline}</h1><p class="lead">${PAGE.lead}</p></div></section>`,
    rowsSection(US_WORK, 'mist'),
    US_CASES.length ? `<section class="band"><div class="in">${US_CASES.map(usCase).join('')}</div></section>` : '',
    `<section class="band"><div class="in"><div class="split head"><h2>In India: three cases worth your time</h2><p class="lead">Different country, different prices. We picked these because the method is the same one we would use for you.</p></div><div>${INDIA_CASES.map(indiaCase).join('')}</div></div></section>`,
    rowsSection(LABELS, 'mist'),
    planSection(leadForm(TRADES)).replace('band mist', 'band'),
  ].join('\n')
  return { path: PAGE.path, title: PAGE.title, description: PAGE.description, schema: pageSchema(PAGE), body }
}
