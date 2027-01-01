/* Published starting values for the calculators on /usa/ and /usa/tools/.
   Cost per lead comes from benchmarks.mjs. Booking rates and job values were read on their source pages on
   12 December 2026 and again on 1 January 2027. Notes: docs/research/us/market.md and benchmarks.json.
   book  = % of leads that book a visit.
   close = % of booked visits that become paid jobs.
   job   = average job value in dollars, per source; null when we found no figure, or only a very small sample (roofing, Local Services Ads). */
import { BENCHMARKS } from './benchmarks.mjs'

const HOME_SERVICES_CLOSE = 42 // SearchLight, January 2026: a 38% booking rate and 42% match rate make about 16 customers per 100 leads

/** Borrowed for trades where we found no booking rate. Search: HVAC and plumbing contractors, January 2026, searches for the company's own name left out. LSA: all trades, October 2026. */
const BORROWED_BOOK = { search: 37.6, lsa: 42.1 }

const source = (trade, channel, book, job) => ({ cpl: BENCHMARKS[trade][channel].cpl, book, job })

export const TOOL_TRADES = [
  { id: 'pest', label: 'Pest control' }, { id: 'electrical', label: 'Electrical' }, { id: 'plumbing', label: 'Plumbing' },
  { id: 'hvac', label: 'HVAC' }, { id: 'roofing', label: 'Roofing' },
]

export const TOOL_RATES = {
  pest: {
    search: source('pest', 'search', BORROWED_BOOK.search, null), lsa: source('pest', 'lsa', BORROWED_BOOK.lsa, null), close: HOME_SERVICES_CLOSE,
    note: 'We found no published booking rate or job value for pest control. The booking rates are borrowed: 37.6% is the HVAC and plumbing average for search ads, and 42.1% is the all-trades average for Local Services Ads. Enter your own job values.',
  },
  electrical: {
    search: source('electrical', 'search', 41.2, 2491), lsa: source('electrical', 'lsa', 38.9, 1434), close: HOME_SERVICES_CLOSE,
    note: 'Job values are published averages for electrical customers, January and February 2026. Local Services lead prices come from only 27 companies.',
  },
  plumbing: {
    search: source('plumbing', 'search', 41.5, 2208), lsa: source('plumbing', 'lsa', 44.5, 1714), close: HOME_SERVICES_CLOSE,
    note: 'Job values are published averages for plumbing customers, January and February 2026.',
  },
  hvac: {
    search: { cpl: 198, book: 36, job: 3102 }, lsa: { cpl: 57.67, book: 41.8, job: 2110 }, close: HOME_SERVICES_CLOSE,
    note: 'Job values are published averages for HVAC customers, January and February 2026. Repairs and replacements are mixed together.',
  },
  roofing: {
    search: source('roofing', 'search', 58.3, 7383), lsa: source('roofing', 'lsa', 38.5, null), close: 31,
    note: 'The search job value comes from 15 roofing accounts, September to November 2026. For Local Services Ads we found only a small sample, $5,747 across 6 companies in June 2026, so enter your own.',
  },
}

const link = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`
export const LINKS = {
  searchlight: link('https://searchlightdigital.io/what-is-a-good-cost-per-lead-for-hvac-google-ads/', 'SearchLight, January 2026'),
  lsa: link('https://thedatadriventrades.substack.com/p/google-lsa-performance-october-2026', 'SearchLight, October 2026'),
  lsaFeb: link('https://searchlightdigital.io/google-local-service-ads-cost-per-lead/', 'SearchLight, February 2026'),
  roofingSearch: link('https://roofingdata.substack.com/p/a-roofing-lead-costs-280-on-google', 'Roofing Data, September to November 2026'),
  roofingLsa: link('https://roofingdata.substack.com/p/it-cost-91-per-unique-roofing-lead', 'Roofing Data, June 2026'),
  roofing99: link('https://99calls.com/blog/google-ads-lead-costs-roofing-contractors', '99 Calls, 2026'),
  coalmarch: link('https://coalmarch.com/public_files/coalmarch-2025-dev/2025-12/2026-Marketing-Benchmark-Report.pdf', 'Coalmarch, 2025'),
  bdr: link('https://www.bdrco.com/?p=38249', 'BDR, June 2026'),
  hook: link('https://hookagency.com/blog/plumbers-marketing-spend/', 'Hook Agency'),
  npma: link('https://www.npmapestworld.org/content-pages/press-releases/npma-and-pco-bookkeepers-release-comprehensive-2025-pest-control-industry-cost-study/', 'NPMA and PCO Bookkeepers, 2025'),
  badge: link('https://support.google.com/localservices/answer/12174778?hl=en', 'three to four weeks on average'),
  pmax: link('https://support.google.com/google-ads/answer/17213585?hl=en', 'moving into Performance Max campaigns'),
}

export const RATE_SOURCES = [
  ['Plumbing, HVAC and electrical search ads: lead price, booking rate, job value', LINKS.searchlight],
  ['Plumbing, HVAC and electrical Local Services Ads', LINKS.lsa],
  ['Roofing search ads: lead price', LINKS.roofing99],
  ['Roofing search ads: booking rate, job value', LINKS.roofingSearch],
  ['Roofing Local Services Ads', LINKS.roofingLsa],
  ['Local Services Ads: job values', LINKS.lsaFeb],
  ['Booked visits that become paid jobs: 42% for most trades', LINKS.searchlight],
  ['Booked visits that become paid jobs: 31% for roofing, our calculation', LINKS.roofingSearch],
  ['Pest control lead prices', LINKS.coalmarch],
  ['Pest control booking rate, search ads (HVAC and plumbing average)', LINKS.searchlight],
  ['Pest control booking rate, Local Services Ads (all trades)', LINKS.lsa],
]
