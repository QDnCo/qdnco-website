/* Published starting values for the calculators on /usa/ and /usa/tools/.
   Cost per lead comes from benchmarks.mjs. Booking rates and job values were read on their source pages on
   12 December 2026 and again on 1 January 2027. Notes: docs/research/us/market.md and benchmarks.json.
   book  = % of leads that book a visit.
   close = % of booked visits that become paid jobs.
   job   = average job value in dollars; null when no reliable figure is published. */
import { BENCHMARKS } from './benchmarks.mjs'

const HOME_SERVICES_CLOSE = 42 // SearchLight, January 2026: a 38% booking rate and 42% match rate make about 16 customers per 100 leads

const source = (trade, channel, book) => ({ cpl: BENCHMARKS[trade][channel].cpl, book })

export const TOOL_TRADES = [
  { id: 'pest', label: 'Pest control' }, { id: 'electrical', label: 'Electrical' }, { id: 'plumbing', label: 'Plumbing' },
  { id: 'hvac', label: 'HVAC' }, { id: 'roofing', label: 'Roofing' },
]

export const TOOL_RATES = {
  pest: {
    search: source('pest', 'search', 42.1), lsa: source('pest', 'lsa', 42.1), close: HOME_SERVICES_CLOSE, job: null,
    note: 'No booking rate or job value is published for pest control. The booking rate is the average across home services, so enter your own job value and check the result against your records.',
  },
  electrical: {
    search: source('electrical', 'search', 41.2), lsa: source('electrical', 'lsa', 38.9), close: HOME_SERVICES_CLOSE, job: 2491,
    note: 'Job value is the published average for electrical customers from search ads, January 2026. The Local Services figures come from only 27 companies.',
  },
  plumbing: {
    search: source('plumbing', 'search', 41.5), lsa: source('plumbing', 'lsa', 44.5), close: HOME_SERVICES_CLOSE, job: 2208,
    note: 'Job value is the published average for plumbing customers from search ads, January 2026.',
  },
  hvac: {
    search: { cpl: 198, book: 36 }, lsa: { cpl: 57.67, book: 41.8 }, close: HOME_SERVICES_CLOSE, job: 3102,
    note: 'Job value is the published average for HVAC customers from search ads, January 2026. Repairs and replacements are mixed together.',
  },
  roofing: {
    search: source('roofing', 'search', 58.3), lsa: source('roofing', 'lsa', 38.5), close: 31, job: 7383,
    note: 'Job value and booking rate come from 15 roofing accounts, September to November 2026. In that data about 18 of every 100 leads became customers.',
  },
}

const link = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`
export const LINKS = {
  searchlight: link('https://searchlightdigital.io/what-is-a-good-cost-per-lead-for-hvac-google-ads/', 'SearchLight, January 2026'),
  lsa: link('https://thedatadriventrades.substack.com/p/google-lsa-performance-october-2026', 'SearchLight, October 2026'),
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
  ['Pest control lead prices', LINKS.coalmarch],
]
