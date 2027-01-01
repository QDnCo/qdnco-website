/* Calculator markup for /usa/ and /usa/tools/. Behavior: site/js/us-tools/. Starting results are worked out here with the same engine. */
import '../../../site/js/us-tools/engine.js'
import { MONTHLY_FEE } from '../../../content/us/benchmarks.mjs'
import { TOOL_RATES, TOOL_TRADES, RATE_SOURCES } from '../../../content/us/tool-rates.mjs'
import { esc } from './shell.mjs'
import { money } from './calculator.mjs'

export const ENGINE = globalThis.QDUsTools
const TOOL_VERSION = '2027-01-01-2'
/** Scripts a page with a calculator needs. us.js comes first. */
export const TOOL_SCRIPTS = ['engine', 'widget'].map((name) => `/js/us-tools/${name}.js?v=${TOOL_VERSION}`)
const START = { trade: 'plumbing', search: 7000, lsa: 3000, jobs: 20 }

const FORMATS = {
  money, count: (n) => (n < 10 ? String(Math.round(n * 10) / 10) : Math.round(n).toLocaleString('en-US')),
  up: (n) => Math.ceil(n - 1e-9).toLocaleString('en-US'), pct: (n) => Math.round(n * 100) + '%', cents: (n) => '$' + n.toFixed(2),
}

/** @param {string} tool @param {string} [selected] @returns {string} */
function tradeSelect(tool, selected = START.trade) {
  const options = TOOL_TRADES.map(({ id, label }) => `<option value="${id}"${id === selected ? ' selected' : ''}>${label}</option>`).join('')
  return `<div class="ctl"><label for="${tool}-trade">Trade</label><select id="${tool}-trade" data-in="trade">${options}</select></div>`
}

/** @param {string} tool @param {{key:string, label:string, min:number, max:number, step:number, value:number, unit:string, hint?:string}} field @returns {string} */
function slider(tool, { key, label, min, max, step, value, unit, hint }) {
  const id = `${tool}-${key}`
  const shown = unit === 'money' ? money(value) : value + unit
  return `<div class="ctl"><label for="${id}">${label}</label><output for="${id}">${shown}</output><input id="${id}" data-in="${key}" data-unit="${unit}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" style="--p:${((value - min) / (max - min) * 100).toFixed(1)}%">${hint ? `<p class="small">${hint}</p>` : ''}</div>`
}

/** @param {string} tool @param {{key:string, label:string, value:number|null, dollars?:boolean, max?:number, hint?:string}} field @returns {string} */
function numberField(tool, { key, label, value, dollars = false, max = 1000000, hint = '' }) {
  const id = `${tool}-${key}`
  return `<div class="ctl"><label for="${id}">${label}</label><span class="money">${dollars ? '$' : ''}<input id="${id}" data-in="${key}" type="number" inputmode="decimal" min="0" max="${max}" step="any" value="${value ?? ''}"></span>${hint ? `<p class="small">${hint}</p>` : ''}</div>`
}

/** Job value for each source: Local Services jobs average less. @param {string} tool @param {object} rate @returns {string[]} */
function jobFields(tool, rate) {
  return [
    numberField(tool, { key: 'jobSearch', label: 'Average job from Google Search', value: rate.search.job, dollars: true }),
    numberField(tool, { key: 'jobLsa', label: 'Average job from Local Services', value: rate.lsa.job, dollars: true, hint: `<span data-note>${rate.note}</span>` }),
  ]
}

/** @param {[string,string,string,number|null,string?][]} rows [label, key, format, starting value, text when empty] @returns {string} */
function resultRows(rows) {
  return `<dl>${rows.map(([label, key, format, value, empty = '–']) =>
    `<div><dt>${label}</dt><dd data-out="${key}" data-fmt="${format}" data-empty="${empty}">${value === null ? empty : FORMATS[format](value)}</dd></div>`).join('')}</dl>`
}

/** @param {string} tool @param {string} fields @param {string} results @returns {string} */
function toolBox(tool, fields, results) {
  const needsRates = tool === 'estimate' || tool === 'budget'
  return `<div class="calc" data-us-tool="${tool}" data-fee="${MONTHLY_FEE}"${needsRates ? ` data-rates="${esc(JSON.stringify(TOOL_RATES))}"` : ''}>
<form class="calc-in">${fields}</form>
<div class="calc-out">${results}</div>
</div>`
}

/** Name and phone, asked before the ad budget estimate. @returns {string} */
function gate() {
  return `<form class="calc-gate" data-gate novalidate>
<p class="out-label">Your estimate is ready</p>
<p class="muted">Add your name and phone number to see the leads, booked visits, paid jobs and cost per job.</p>
<div><label for="est-name">Your name</label><input id="est-name" name="name" type="text" autocomplete="name" maxlength="90" aria-describedby="est-e-name" required><p class="err" id="est-e-name"></p></div>
<div><label for="est-phone">Phone</label><input id="est-phone" name="phone" type="tel" autocomplete="tel" maxlength="40" aria-describedby="est-e-phone" required><p class="err" id="est-e-phone"></p></div>
<button class="btn btn-line" type="submit" disabled>Show my estimate</button>
<p class="small">We use these to call you about your estimate. <a href="/legal/privacy.html">Privacy</a></p>
<noscript><p class="small">This calculator needs JavaScript. The plan form on this page works by email too.</p></noscript>
</form>`
}

/** Ad budget in, leads and jobs out. Results stay out of the HTML until the name and phone step. @returns {string} */
export function estimateTool() {
  const rate = TOOL_RATES[START.trade]
  const fields = [
    tradeSelect('estimate'),
    slider('estimate', { key: 'search', label: 'Google Search ads per month', min: 0, max: 50000, step: 500, value: START.search, unit: 'money' }),
    slider('estimate', { key: 'lsa', label: 'Local Services Ads per month', min: 0, max: 20000, step: 250, value: START.lsa, unit: 'money' }),
    ...jobFields('estimate', rate),
    slider('estimate', { key: 'close', label: 'Booked visits that become paid jobs', min: 5, max: 100, step: 1, value: rate.close, unit: '%' }),
  ].join('\n')
  const results = `${gate()}
<div data-results tabindex="-1" hidden>
<p class="out-label">Paid jobs a month</p><p class="big out-big" data-out="paid" data-fmt="count">–</p>
${resultRows([['Leads a month', 'leads', 'count', null], ['Booked visits', 'booked', 'count', null], [`Cost per paid job, our ${money(MONTHLY_FEE)} fee included`, 'perPaid', 'money', null], ['First-job revenue', 'revenue', 'money', null, 'Add job values'], ['Revenue per $1 of ads and fee', 'perDollar', 'cents', null]])}
<p class="small">Published averages and arithmetic. Your area, prices and phone answering will move it.</p>
</div>
<p class="small gate-status" data-gate-status role="status"></p>`
  return toolBox('estimate', fields, results)
}

/** Jobs wanted in, ad budget out. @returns {string} */
export function budgetTool() {
  const rate = TOOL_RATES[START.trade]
  const out = ENGINE.budget({ jobs: START.jobs, source: 'both', close: rate.close, jobSearch: rate.search.job, jobLsa: rate.lsa.job, fee: MONTHLY_FEE }, rate)
  const sources = [['search', 'Google Search'], ['lsa', 'Local Services'], ['both', 'Half each']].map(([id, label]) =>
    `<label><input type="radio" name="budget-source" data-in="source" value="${id}"${id === 'both' ? ' checked' : ''}><span>${label}</span></label>`).join('')
  const fields = [
    tradeSelect('budget'),
    `<fieldset class="pick"><legend class="vh">Where the jobs come from</legend><div>${sources}</div></fieldset>`,
    slider('budget', { key: 'jobs', label: 'Extra paid jobs you want each month', min: 1, max: 100, step: 1, value: START.jobs, unit: '' }),
    ...jobFields('budget', rate),
    slider('budget', { key: 'close', label: 'Booked visits that become paid jobs', min: 5, max: 100, step: 1, value: rate.close, unit: '%' }),
    numberField('budget', { key: 'fee', label: 'Agency fee per month', value: MONTHLY_FEE, dollars: true, hint: 'Ours starts at $5,000. Put in any other quote, or 0 if you run the ads yourself.' }),
  ].join('\n')
  const results = `<p class="out-label">Ad budget you need each month</p><p class="big out-big" data-out="spend" data-fmt="money">${money(out.spend)}</p>
${resultRows([['Leads that takes', 'leads', 'up', out.leads], ['Ads and fee together', 'total', 'money', out.total], ['Total cost per paid job', 'perPaid', 'money', out.perPaid], ['First-job revenue', 'revenue', 'money', out.revenue, 'Add job values'], ['Marketing as a share of that revenue', 'share', 'pct', out.share]])}
<p class="small">If that share is higher than your gross margin, ads alone won’t pay on the first job. Ask for fewer jobs, a better booking rate, or more repeat work.</p>`
  return toolBox('budget', fields, results)
}

/** Last month's own figures in, costs out. @returns {string} */
export function leadCostTool() {
  const start = { spend: 6000, fee: 0, leads: 50, good: 30, jobs: 12, profit: 900 }
  const out = ENGINE.leadCost(start)
  const field = (key, label, extra = {}) => numberField('lead-cost', { key, label, value: start[key], ...extra })
  const fields = [
    field('spend', 'Ad spend last month', { dollars: true }),
    field('fee', 'Agency or software fees', { dollars: true, hint: 'Leave it out and every cost below looks better than it is.' }),
    field('leads', 'Leads you received'),
    field('good', 'Leads worth calling back', { hint: 'A real person, in your area, asking for work you do.' }),
    field('jobs', 'Paid jobs from those leads'),
    field('profit', 'Gross profit on an average job', { dollars: true, hint: 'The price, minus labor and materials.' }),
  ].join('\n')
  const results = `<p class="out-label">Your cost per lead</p><p class="big out-big" data-out="perLead" data-fmt="money">${money(out.perLead)}</p>
${resultRows([['Cost per good lead', 'perGood', 'money', out.perGood], ['Cost per paid job', 'perJob', 'money', out.perJob], ['Jobs needed to break even', 'breakEven', 'up', out.breakEven], ['Gross profit left after marketing', 'left', 'money', out.left]])}
<p class="small">The starting figures are an example. Replace them with your own.</p>`
  return toolBox('lead-cost', fields, results)
}

/** One month of plumbing leads at the published averages, rounded to whole people. @param {'search'|'lsa'} channel @param {number} spend @returns {{spend:number, leads:number, booked:number, paid:number}} */
function exampleSide(channel, spend) {
  const { leads, booked, paid } = ENGINE.buy(spend, TOOL_RATES.plumbing[channel], TOOL_RATES.plumbing.close)
  return { spend, leads: Math.round(leads), booked: Math.round(booked), paid: Math.round(paid) }
}

/** Two lead sources side by side. @returns {string} */
export function compareTool() {
  const sides = { A: exampleSide('search', 5000), B: exampleSide('lsa', 3000) }
  const costs = { A: ENGINE.sourceCosts(sides.A), B: ENGINE.sourceCosts(sides.B) }
  const names = { A: 'Source A, such as Google Ads', B: 'Source B, such as Local Services Ads' }
  const column = (side) => `<fieldset class="side"><legend>${names[side]}</legend>
${[['spend', 'Spend', true], ['leads', 'Leads', false], ['booked', 'Booked visits', false], ['paid', 'Paid jobs', false]].map(([key, label, dollars]) =>
    numberField('compare', { key: key + side, label, value: sides[side][key], dollars })).join('\n')}</fieldset>`
  const row = ([label, key]) => `<tr><th scope="row">${label}</th>${['A', 'B'].map((side) => `<td data-out="${key}${side}" data-fmt="money" data-empty="–">${money(costs[side][key])}</td>`).join('')}</tr>`
  const gap = Math.abs(costs.A.perPaid - costs.B.perPaid)
  const results = `<p class="out-label" data-summary role="status">Source ${costs.A.perPaid < costs.B.perPaid ? 'A' : 'B'} costs ${money(gap)} less for each paid job.</p>
<table class="duel"><thead><tr><td></td><th scope="col">A</th><th scope="col">B</th></tr></thead><tbody>${[['Cost per lead', 'perLead'], ['Cost per booked visit', 'perBooked'], ['Cost per paid job', 'perPaid']].map(row).join('')}</tbody></table>
<p class="small">The starting figures are one month of plumbing leads at the published averages below, not a client’s. Use the same dates for both sources.</p>`
  return toolBox('compare', column('A') + column('B'), results)
}

/** @returns {string} */
export function rateSources() {
  return `<details class="sources small"><summary>Where the starting figures come from</summary><ul>${RATE_SOURCES.map(([what, where]) => `<li>${what}: ${where}</li>`).join('')}</ul></details>`
}
