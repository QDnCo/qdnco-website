/* https://qdnco.com/us/ */
import { TRADES } from '../../../content/us/trades.mjs'
import { SERVICES, COVERS, EXTRAS, KEEP, PEOPLE, PROOF, FAQ, TRADE_NOTES } from '../../../content/us/home.mjs'
import { MONTHLY_FEE } from '../../../content/us/benchmarks.mjs'
import { ORIGIN, EMAIL, leadForm } from './shell.mjs'
import { renderScene } from './scene.mjs'
import { calculatorSection, money } from './calculator.mjs'
import { tradePicker, leadSheet, checkList, faqList, faqSchema, planSection } from './parts.mjs'

const DEFAULT_TRADE = 'electrical'
const URL = `${ORIGIN}/us/`
const ORG = `${ORIGIN}/#organization`

/** @returns {string} */
function hero() {
  return `<section class="hero"><div class="hero-in"><div class="copy">
<h1><span class="kicker">Home services marketing agency for US contractors</span> See every lead, what it cost, and whether it was any good.</h1>
<p class="lead">We run Google, Meta and LinkedIn ads, local search and websites for US service businesses. Every week you get a sheet that shows all of it.</p>
${tradePicker(TRADES, 'trade-pick', DEFAULT_TRADE, 'What do you do?')}
<div class="acts"><a class="btn btn-main" href="#plan">Get a written plan for my area</a><a class="btn btn-line" href="#pricing">See what $5,000 covers</a></div>
</div></div>
<div class="scene-box">${renderScene(TRADES)}</div></section>`
}

/** @returns {string} */
function sheetSection() {
  return `<section class="band" id="sheet"><div class="in">
<div class="split head"><h2>This is what lands in your inbox every week</h2><p class="lead">Most marketing reports count leads. This one lists them, junk included, so you can check our work against your own phone.</p></div>
<div>${TRADES.map((trade) => leadSheet(trade, true)).join('')}</div>
<div class="split checks-row"><div><h3 class="h-md">A good lead passes five checks</h3><p class="muted">We agree the details with you in writing before launch. A lead that fails any one of them stays on the sheet, gets marked as junk, and we work on the cause that week.</p></div>${checkList()}</div>
</div></section>`
}

/** @returns {string} */
function servicesSection() {
  return `<section class="band" id="services"><div class="in split">
<div class="stick"><h2>What we run for you</h2><p class="lead">You will not need all six. The plan says which ones to start with and which to leave alone.</p></div>
<ul class="rows">${SERVICES.map(([name, text]) => `<li><h3>${name}</h3><p>${text}</p></li>`).join('')}</ul>
</div></section>`
}

/** @returns {string} */
function pricingSection() {
  const list = (items) => `<ul class="dots">${items.map((item) => `<li>${item}</li>`).join('')}</ul>`
  return `<section class="band price" id="pricing"><div class="in">
<div class="price-top"><h2>Retainers start at</h2><p class="big price-num">${money(MONTHLY_FEE)}<span> a month</span></p></div>
<div class="price-cols"><div><h3>What that covers</h3>${list(COVERS)}</div><div><h3>What costs extra</h3>${list(EXTRAS)}</div>
<div><h3>When not to hire us</h3><p>If our fee plus ad spend is more than you can commit for four months, wait. Same if your crews are already full, or if nobody can answer the phone during the day. More leads will not fix those.</p></div></div>
</div></section>
<section class="band"><div class="in split"><div class="stick"><h2>What you own, and how you leave</h2><p class="lead">Read this part before you sign with any agency, including us.</p></div>
<dl class="rows">${KEEP.map(([name, text]) => `<div><dt><h3>${name}</h3></dt><dd><p>${text}</p></dd></div>`).join('')}</dl></div></section>`
}

/** @returns {string} */
function workSection() {
  const results = PROOF.map(([figure, what, where, href, label]) => `<li><p class="big">${figure}</p><p><b>${what}</b></p><p class="small">${where}</p><a href="${href}">${label}</a></li>`).join('')
  return `<section class="band mist" id="work"><div class="in">
<div class="split head"><h2>What we have done, and what we can show</h2><p class="lead">We do not name our US clients on this page, and we print no numbers for them. The two results here are from India, where most of our work is. Read them for how we work, because US lead prices are much higher.</p></div>
<ul class="proof"><li><p class="big big-word">US trades</p><p><b>Google Ads, Meta ads, websites and local search for electrical and pest control companies</b></p><p class="small">Names withheld. Ask us about this work on the call.</p><a href="/us/work/">See what we did and how we label results</a></li>${results}</ul>
</div></section>`
}

/** @returns {string} */
function peopleSection() {
  return `<section class="band" id="team"><div class="in split">
<div><h2>We are in Bengaluru, India</h2><p class="lead">If you want someone to visit your office, hire locally. If you want to see the price, the ad account and every lead for yourself, distance matters a lot less.</p>
<p class="lead">In winter, 9 am in New York is 7:30 pm here. We agree a fixed weekly call that falls in your working day before you sign, and everything else is in writing.</p></div>
<ul class="people">${PEOPLE.map(([name, role, src]) => `<li><img src="${src}" alt="${name}" loading="lazy" width="320" height="380"><b>${name}</b><span>${role}</span></li>`).join('')}</ul>
</div></section>`
}

/** @returns {string} */
function tradesSection() {
  return `<section class="band flush" id="trades"><div class="in split">
<div class="stick"><h2>Every trade buys leads differently</h2><p class="lead">So the plan, the ads and the searches we block are different too.</p></div>
<ul class="rows">${TRADE_NOTES.map(([name, text, href]) => `<li><h3>${name}</h3><div><p>${text}</p>${href ? `<a class="txt-link" href="${href}">${name} marketing in detail</a>` : ''}</div></li>`).join('')}</ul>
</div></section>`
}

/** @returns {object[]} */
function schema() {
  return [
    { '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: 'Home services marketing agency for US contractors', inLanguage: 'en-US', about: { '@id': ORG } },
    { '@type': 'Organization', '@id': ORG, name: 'QDnCo', url: `${ORIGIN}/`, logo: `${ORIGIN}/brands/qdco-logo.jpg`, email: 'qdnco01@gmail.com', address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', addressCountry: 'IN' } },
    ...SERVICES.map(([name, text]) => ({ '@type': 'Service', name: `${name} for US service businesses`, serviceType: name, description: text, provider: { '@id': ORG }, areaServed: { '@type': 'Country', name: 'United States' } })),
    faqSchema(FAQ, URL),
  ]
}

/** @returns {object} page input for renderPage */
export function landingPage() {
  const body = [hero(), sheetSection(), calculatorSection(), servicesSection(), tradesSection(), pricingSection(), workSection(), peopleSection(),
    `<section class="band mist" id="faq"><div class="in split"><div class="stick"><h2>Questions contractors ask</h2><p class="lead">Yours is not here? Email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p></div>${faqList(FAQ)}</div></section>`,
    planSection(leadForm(TRADES)).replace('band mist', 'band')].join('\n')
  return {
    path: '/us/',
    title: 'Home Services Marketing Agency for US Contractors | QDnCo',
    description: 'Google, Meta and LinkedIn ads, local SEO and websites for US pest control, electrical, plumbing, HVAC and roofing companies. Retainers from $5,000 a month.',
    schema: schema(), body,
  }
}
