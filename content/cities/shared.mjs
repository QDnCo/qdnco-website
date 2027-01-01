/* Blocks and sources shared by the city pages. Anything city-specific belongs in that city's own file. */

/** Every outside figure on a city page comes from one of these. */
export const SOURCES = {
  knightFrank: {
    name: 'Knight Frank, India Real Estate, January–June 2026',
    url: 'https://content.knightfrank.com/research/3116/documents/en/india-real-estate-office-and-residential-market-h1-2026-12927.pdf',
  },
  anarock2026: {
    name: 'Anarock, housing sales and launches in 2026',
    url: 'https://www.equitybulls.com/news/381288/housing-sales-up-1-y-o-y-new',
  },
  crisil2026: {
    name: 'Crisil Intelligence, Housing hotspots, July 2026',
    url: 'https://www.crisil.com/content/dam/crisil-intelligence/what-we-think/reports/2026/07/housing-hotspots.pdf',
  },
  nhb2026: {
    name: 'NHB RESIDEX bank valuations, June 2026',
    url: 'https://paisareality.com/property-market',
  },
  propEquity2025: {
    name: 'PropEquity, tier-2 housing sales in 2025',
    url: 'https://businessnewsthisweek.com/news/housing-sales-in-15-tier-2-cities-dip-10-percent-in-2025-launches-decline-6-percent-propequity/',
  },
}

/** @param {{ name: string, url: string }} source @param {string} [label] @returns {string} */
export const cite = (source, label = source.name) => `<a href="${source.url}" rel="noopener">${label}</a>`

/** @param {string[]} head @param {string[][]} rows @returns {string} */
export function table(head, rows) {
  const th = head.map((h) => `<th scope="col">${h}</th>`).join('')
  const body = rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')
  return `<div class="tablewrap"><table><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table></div>`
}

/** Homes sold a month in one area: half-year city sales x area share / 6, to the nearest ten.
 * @param {number} halfYearSales @param {number} sharePercent @returns {string} */
export function soldPerMonth(halfYearSales, sharePercent) {
  const monthly = (halfYearSales * sharePercent) / 100 / 6
  return `about ${(Math.round(monthly / 10) * 10).toLocaleString('en-IN')}`
}

/** Fees must match /pricing/ (content/pricing-content.mjs). @param {string} intro @returns {string} */
export function pricing(intro) {
  return `<h2 id="pricing">What it costs</h2><p>${intro}</p>${table(['Item', 'Cost', 'What it covers'], [
    ['<strong>Facebook, Instagram and Google ads</strong>', '<strong>₹75,000–₹1,25,000</strong> a month plus GST, by number of campaigns', 'Research, campaign plan, ad creatives, setup in your accounts, weekly improvement and the lead-quality report'],
    ['Ad spend', 'About ₹1,00,000 a month or more (recommended)', 'Paid by you straight to Meta and Google. No mark-up.'],
    ['SEO, Google Maps and AI search; social media', 'Quoted separately', 'Optional'],
  ])}<p>The minimum engagement is four months, and about the first two weeks go into research and setup. Shoots, drone footage and influencer videos are quoted separately. Full details: <a href="/pricing/">pricing</a>.</p>`
}

/** The delivered benchmark, always labelled as Bangalore work. @param {string} city @returns {string} */
export function proof(city) {
  return `<div class="guide-grid"><a class="guide-card" href="/work/indium-north-bangalore.html"><b>Indium Group · North Bangalore</b><span>Not ${/^[AEIOU]/.test(city) ? 'an' : 'a'} ${city} project. 150+ leads at about ₹266 each over fourteen days, with 51% scored sales-ready by the client. Owner-reported, not yet reconciled.</span><span class="chip chip-result">₹266 CPL · 51% sales-ready</span></a><a class="guide-card" href="/work/"><b>All case studies</b><span>Named projects for Brigade, Godrej, Kumar, Nambiar and others, mostly in Bangalore. Each one states our role and labels its figures.</span></a></div>`
}
