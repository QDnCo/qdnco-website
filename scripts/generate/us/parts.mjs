/* Sections reused across the US pages. */
import { CHECKS } from '../../../content/us/trades.mjs'

const TICK = '<svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="14" fill="#5b32c8"/><path d="M8.5 15.5l4.4 4.4 8.8-9.4" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'

/** @param {{id:string,label:string}[]} trades @param {string} name radio group name @param {string} checked @param {string} legend @returns {string} */
export function tradePicker(trades, name, checked, legend) {
  return `<fieldset class="pick"><legend>${legend}</legend><div>${trades.map((trade) =>
    `<label><input type="radio" name="${name}" value="${trade.id}"${trade.id === checked ? ' checked' : ''}><span>${trade.label}</span></label>`).join('')}</div></fieldset>`
}

/** @param {string} reason @returns {string} */
function verdict(reason) {
  return reason ? `<span class="junk">Junk</span> ${reason}` : '<span class="good">Good</span>'
}

/** One week of sample leads for a trade. @param {object} trade @param {boolean} [switchable] @returns {string} */
export function leadSheet(trade, switchable = false) {
  const passed = trade.rows.filter((row) => !row[4]).length
  const each = (count) => '$' + Math.round(trade.spent / count).toLocaleString('en-US')
  const rows = trade.rows.map(([day, ask, source, town, reason]) =>
    `<tr${reason ? ' class="is-junk"' : ''}><td data-l="Day">${day}</td><td data-l="Asked for">${ask}</td><td data-l="Came from">${source}</td><td data-l="Town">${town}</td><td data-l="Verdict">${verdict(reason)}</td></tr>`).join('')
  return `<div class="sheet${switchable ? ` t t-${trade.id}` : ''}">
<div class="sheet-top"><b>Weekly lead sheet: ${trade.label.toLowerCase()}, ${trade.area}</b><span class="stamp">Sample, not client data</span></div>
<table><thead><tr><th>Day</th><th>Asked for</th><th>Came from</th><th>Town</th><th>Verdict</th></tr></thead><tbody>${rows}</tbody></table>
<div class="sheet-end"><span>${trade.rows.length} leads in, ${passed} good, ${trade.rows.length - passed} junk</span>${trade.mix ? `<span class="mix">${trade.mix}</span>` : ''}<span>${each(1)} spent: ${each(trade.rows.length)} a lead, ${each(passed)} a good lead</span></div>
</div>`
}

/** @returns {string} the written definition of a good lead */
export function checkList() {
  return `<ol class="checks">${CHECKS.map(([title, text]) => `<li>${TICK}<span><b>${title}.</b> ${text}</span></li>`).join('')}</ol>`
}

/** @param {[string,string][]} items @returns {string} */
export function faqList(items) {
  return `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`
}

/** @param {[string,string][]} items @param {string} url @returns {object} */
export function faqSchema(items, url) {
  const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&')
  return {
    '@type': 'FAQPage', '@id': `${url}#faq`,
    mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })),
  }
}

/** Closing section with the enquiry form. @param {string} form @param {string} [heading] @returns {string} */
export function planSection(form, heading = 'Get a written plan for your area') {
  return `<section class="band mist" id="plan"><div class="in split">
<div><h2>${heading}</h2><p class="lead">Tell us your trade, your town and what you spend now. Within 24 hours we send a campaign plan and a price, and set up a call to go through them.</p>
<ul class="dots"><li>The plan is free and yours to keep.</li><li>The price is fixed in writing before any work starts.</li><li>If ads are the wrong move for you, the plan will say so.</li></ul></div>
<div class="ticket"><div class="body">${form}</div></div>
</div></section>`
}
