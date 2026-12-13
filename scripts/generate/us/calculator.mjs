/* Cost calculator on /usa/. The browser copy of calculate() is in site/js/us.js; tests/us-pages.test.mjs keeps them equal. */
import { TRADES } from '../../../content/us/trades.mjs'
import { esc } from './shell.mjs'
import { BENCHMARKS, CALCULATOR_DEFAULTS, CALCULATOR_NOTE, MONTHLY_FEE, SOURCES } from '../../../content/us/benchmarks.mjs'

const SOURCE_LABELS = { search: 'Google Search ads', lsa: 'Local Services Ads' }

/** @param {number} value @returns {string} */
export const money = (value) => '$' + Math.round(value).toLocaleString('en-US')

/** @param {{cpl:number, spend:number, good:number, booked:number, fee?:number}} input @returns {{leads:number, perGoodLead:number, jobs:number, perJob:number, feeShare:number}} */
export function calculate({ cpl, spend, good, booked, fee = MONTHLY_FEE }) {
  const leads = spend / cpl
  const goodLeads = leads * good / 100
  const jobs = goodLeads * booked / 100
  const total = spend + fee
  return { leads, perGoodLead: total / goodLeads, jobs, perJob: total / jobs, feeShare: fee / total }
}

/** @param {number} value @param {number} min @param {number} max @returns {string} how far along the slider is */
function sliderFill(value, min, max) {
  return ((value - min) / (max - min) * 100).toFixed(1) + '%'
}

/** @param {{id:string, label:string, min:number, max:number, step:number, value:number, shown:string}} control @returns {string} */
function slider({ id, label, min, max, step, value, shown }) {
  return `<div class="ctl"><label for="c-${id}">${label}</label><output id="o-${id}" for="c-${id}">${shown}</output><input id="c-${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" style="--p:${sliderFill(value, min, max)}"></div>`
}

/** @returns {string} */
function inputs() {
  const { trade, source, spend, good, booked } = CALCULATOR_DEFAULTS
  const start = BENCHMARKS[trade][source]
  const trades = TRADES.filter(({ id }) => BENCHMARKS[id])
  const options = trades.map(({ id, label }) => `<option value="${id}"${id === trade ? ' selected' : ''}>${label}</option>`).join('')
  const sources = Object.entries(SOURCE_LABELS).map(([id, label]) =>
    `<label><input type="radio" name="c-source" value="${id}"${id === source ? ' checked' : ''}><span>${label}</span></label>`).join('')
  return `<form class="calc-in">
<div class="ctl"><label for="c-trade">Trade</label><select id="c-trade">${options}</select></div>
<fieldset class="pick"><legend class="vh">Where the leads come from</legend><div>${sources}</div></fieldset>
<div class="ctl"><label for="c-cpl">Ad cost per lead</label><span class="money">$<input id="c-cpl" type="number" inputmode="decimal" min="1" max="5000" step="0.01" value="${start.cpl}" aria-describedby="cpl-note"></span><p class="small" id="cpl-note">${start.note}</p></div>
${slider({ id: 'spend', label: 'Ad spend per month', min: 2000, max: 50000, step: 500, value: spend, shown: money(spend) })}
${slider({ id: 'good', label: 'Leads that pass the five checks', min: 10, max: 100, step: 5, value: good, shown: good + '%' })}
${slider({ id: 'booked', label: 'Good leads that become paid jobs', min: 5, max: 100, step: 5, value: booked, shown: booked + '%' })}
</form>`
}

/** @returns {string} */
function results() {
  const { trade, source, ...sliders } = CALCULATOR_DEFAULTS
  const out = calculate({ cpl: BENCHMARKS[trade][source].cpl, ...sliders })
  const row = (label, id, value) => `<div><dt>${label}</dt><dd id="${id}">${value}</dd></div>`
  return `<div class="calc-out" aria-live="polite">
<p class="out-label">One good lead costs you</p><p class="big out-big" id="r-good">${money(out.perGoodLead)}</p><p class="muted">with ad spend and our ${money(MONTHLY_FEE)} fee both counted</p>
<dl>${row('Leads a month', 'r-leads', Math.round(out.leads))}${row('Paid jobs a month', 'r-jobs', Math.round(out.jobs))}${row('Total cost per paid job', 'r-job', money(out.perJob))}${row('Our fee, as a share of the total', 'r-share', Math.round(out.feeShare * 100) + '%')}</dl>
<p class="small">If your gross profit on a job is lower than the cost per paid job, fix how calls get answered and followed up before you buy more leads.</p>
</div>`
}

/** @returns {string} */
export function calculatorSection() {
  const sources = SOURCES.map(([what, label, href]) => `<li>${what}: <a href="${href}" rel="noopener">${label}</a></li>`).join('')
  return `<section class="band mist" id="cost"><div class="in">
<div class="split head"><h2>What a good lead really costs, with our fee in it</h2><p class="lead">Agencies like to quote the ad cost and leave themselves out. Put in your own numbers and see the full price of a lead worth calling back.</p></div>
<div class="calc" id="calc" data-fee="${MONTHLY_FEE}" data-cpl="${esc(JSON.stringify(BENCHMARKS))}">
${inputs()}
${results()}</div>
<p class="small src">${CALCULATOR_NOTE}</p>
<details class="sources small"><summary>Where the lead prices come from</summary><ul>${sources}</ul></details>
</div></section>`
}
