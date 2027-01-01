/* https://qdnco.com/usa/tools/ and the four calculator pages under it. */
import { TRADES } from '../../../content/us/trades.mjs'
import { MONTHLY_FEE } from '../../../content/us/benchmarks.mjs'
import { HUB, TOOLS, HOW, TOOL_FAQ } from '../../../content/us/tools.mjs'
import { TOOL_RATES, TOOL_TRADES } from '../../../content/us/tool-rates.mjs'
import { ORIGIN, leadForm } from './shell.mjs'
import { money } from './calculator.mjs'
import { ENGINE, TOOL_SCRIPTS, budgetTool, compareTool, estimateTool, leadCostTool, rateSources } from './tool-parts.mjs'
import { faqList, faqSchema, planSection } from './parts.mjs'
import { ORG, pageSchema, rowsSection, tableSection } from './blocks.mjs'

const MARKUP = { estimate: estimateTool, budget: budgetTool, 'lead-cost': leadCostTool, compare: compareTool }
const whole = (value) => Math.round(value).toLocaleString('en-US')
/** One table row per trade. @param {(rate:object, label:string) => string[]} cells @returns {string[][]} */
const perTrade = (cells) => TOOL_TRADES.map(({ id, label }) => [label, ...cells(TOOL_RATES[id])])

const SAMPLE_SPEND = 5000
const SAMPLE_JOBS = 10
/** Cost of a booked visit in ad spend alone. */
const perBooked = ({ cpl, book }) => cpl / (book / 100)

const TABLES = {
  estimate: {
    heading: 'What $5,000 of Google Search ads buys, by trade', lead: 'The same budget goes very different distances. This is ad spend only, before any agency fee.',
    columns: ['Trade', 'Cost per lead', 'Leads', 'Booked visits', 'Paid jobs', 'Ad cost per paid job'],
    rows: perTrade(({ search, close }) => {
      const out = ENGINE.buy(SAMPLE_SPEND, search, close)
      return [money(search.cpl), whole(out.leads), whole(out.booked), whole(out.paid), money(SAMPLE_SPEND / out.paid)]
    }),
    source: 'Worked out from published averages, rounded. Pest control uses the HVAC and plumbing booking rate because we found none for the trade. Not QDnCo results.',
  },
  budget: {
    heading: 'Ad budget for 10 extra jobs a month', lead: 'Before the agency fee. Search ads cost more per job but have more room to grow.',
    columns: ['Trade', 'Leads from Search', 'Google Search budget', 'Leads from Local Services', 'Local Services budget'],
    rows: perTrade((rate) => ['search', 'lsa'].flatMap((source) => {
      const out = ENGINE.budget({ jobs: SAMPLE_JOBS, source, close: rate.close, jobSearch: 0, jobLsa: 0, fee: 0 }, rate)
      return [whole(out.leads), money(out.spend)]
    })),
    source: 'Worked out from published averages, rounded. Pest control uses borrowed booking rates: HVAC and plumbing for Search, all trades for Local Services Ads. Your own booking rate changes this more than anything else.',
  },
  'lead-cost': {
    heading: 'Average cost per lead by trade', lead: 'Published averages for the USA, to hold your own number against. They cover ad spend only, so leave your fees out when you compare.',
    columns: ['Trade', 'Google Search ads', 'Local Services Ads'],
    rows: perTrade(({ search, lsa }) => [money(search.cpl), money(lsa.cpl)]),
    source: 'Search figures cover 2025 for pest control, January 2026 for electrical, plumbing and HVAC, and the first half of 2026 for roofing. Local Services figures cover 2025 for pest control, October 2026 for electrical, plumbing and HVAC, and June 2026 for roofing.',
  },
  compare: {
    heading: 'Local Services Ads and Google Ads, trade by trade', lead: 'Ad cost only. A booked visit is a lead that agreed to a time, which isn’t a sale yet.',
    columns: ['Trade', 'Search: per lead', 'Search: per booked visit', 'Local Services: per lead', 'Local Services: per booked visit'],
    rows: perTrade(({ search, lsa }) => [money(search.cpl), money(perBooked(search)), money(lsa.cpl), money(perBooked(lsa))]),
    source: 'Worked out from published lead prices and booking rates. The two sources were measured in different months. Pest control uses borrowed booking rates: HVAC and plumbing for Search, all trades for Local Services Ads.',
  },
}

/** @param {{crumb:string, path:string}} page @returns {string} */
function toolCrumb(page) {
  const middle = page.path === HUB.path ? '' : '<li><a href="/usa/tools/">Calculators</a></li>'
  return `<nav aria-label="Breadcrumb"><ol class="crumb"><li><a href="/usa/">QDnCo USA</a></li>${middle}<li aria-current="page">${page.crumb}</li></ol></nav>`
}

/** @param {object} page @returns {string} */
function hero(page) {
  return `<section class="page-hero tool-hero"><div class="in">${toolCrumb(page)}<h1><span class="kicker">${page.kicker}</span> ${page.headline}</h1><p class="lead">${page.lead}</p></div></section>`
}

/** Linked list of calculators. @param {string} [skip] id of the one the visitor is on @returns {string} */
export function toolRows(skip = '') {
  return `<ul class="rows">${TOOLS.filter(({ id }) => id !== skip).map(({ path, name, question, text }) =>
    `<li><h3>${question}</h3><div><p>${text}</p><a class="txt-link" href="${path}">${name}</a></div></li>`).join('')}</ul>`
}

/** @param {object} page @returns {object[]} */
function toolSchema(page) {
  const url = ORIGIN + page.path
  const nodes = pageSchema(page)
  const trail = nodes.find((node) => node['@type'] === 'BreadcrumbList').itemListElement
  if (page.path === HUB.path) return [...nodes, { '@type': 'ItemList', '@id': `${url}#calculators`, itemListElement: TOOLS.map(({ name, path }, i) => ({ '@type': 'ListItem', position: i + 1, name, url: ORIGIN + path })) }]
  trail.splice(1, 1, { '@type': 'ListItem', position: 2, name: HUB.crumb, item: ORIGIN + HUB.path }, { '@type': 'ListItem', position: 3, name: page.crumb, item: url })
  return [...nodes,
    { '@type': 'WebApplication', '@id': `${url}#calculator`, name: page.kicker, url, description: page.text, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript', inLanguage: 'en-US', isAccessibleForFree: true, provider: { '@id': ORG } },
    faqSchema(TOOL_FAQ[page.id], url)]
}

const PLAN_HEADING = 'Want this worked out for your area?'

/** @param {object} page @returns {object} page input for renderPage */
function toolPage(page) {
  const body = [
    hero(page),
    `<section class="band tool-band" id="calculator"><div class="in">${MARKUP[page.id]()}
${page.id === 'lead-cost' ? '' : rateSources()}</div></section>`,
    tableSection(TABLES[page.id], 'mist'),
    rowsSection(HOW[page.id]),
    `<section class="band mist"><div class="in split"><div class="stick"><h2>Questions about the numbers</h2></div>${faqList(TOOL_FAQ[page.id])}</div></section>`,
    `<section class="band"><div class="in split"><div class="stick"><h2>More calculators</h2><p class="lead">Or see <a href="/usa/#pricing">what our ${money(MONTHLY_FEE)} retainer covers</a>.</p></div>${toolRows(page.id)}</div></section>`,
    planSection(leadForm(TRADES), PLAN_HEADING),
  ].join('\n')
  return { ...page, schema: toolSchema(page), body, scripts: TOOL_SCRIPTS }
}

/** @returns {object} */
function hubPage() {
  const trades = [['/usa/pest-control-marketing/', 'Pest control marketing', 'Lead prices month by month, and which jobs to advertise.'],
    ['/usa/electrician-marketing/', 'Electrician marketing', 'Google Search compared with Local Services Ads, by job type.'],
    ['/usa/real-estate-developer-marketing/', 'Real estate developer marketing', 'Housing ad rules on Google and Meta, and what to do instead.']]
  const body = [
    hero(HUB),
    `<section class="band tool-band" id="calculators"><div class="in split"><div class="stick"><h2>Pick the question you have</h2><p class="lead">All four are free. The Google Ads calculator asks for your name and phone number before it shows the estimate. The other three don’t.</p></div>${toolRows()}</div></section>`,
    tableSection(TABLES['lead-cost'], 'mist').replace('</table>', '</table>\n' + rateSources()),
    `<section class="band"><div class="in split"><div class="stick"><h2>Guides for your trade</h2></div><ul class="rows">${trades.map(([href, name, text]) => `<li><h3><a href="${href}">${name}</a></h3><p>${text}</p></li>`).join('')}</ul></div></section>`,
    planSection(leadForm(TRADES), PLAN_HEADING),
  ].join('\n')
  return { ...HUB, schema: toolSchema(HUB), body }
}

/** The ad budget estimate and links to the other calculators, for /usa/. @returns {string} */
export function landingEstimate() {
  return `<section class="band" id="estimate"><div class="in">
<div class="split head"><h2>What would your ad budget bring in?</h2><p class="lead">Set a monthly budget for Google Search and Local Services Ads. You get leads, booked visits, paid jobs and the cost of each job with our fee counted in.</p></div>
${estimateTool()}
${rateSources()}
<div class="split checks-row"><div><h3 class="h-md">More calculators for contractors</h3><p class="muted">These three don’t ask for your details.</p></div>${toolRows('estimate')}</div>
</div></section>`
}

/** @returns {object[]} */
export function toolPages() {
  return [hubPage(), ...TOOLS.map(toolPage)]
}
