/* Published US cost-per-lead figures for the calculator on /usa/.
   Every value was read on its source page on 12 December 2026. Full notes and the
   figures we rejected are in docs/research/us/market.md and benchmarks.json.
   Refresh the Local Services values every quarter: Google is moving that product
   into Performance Max and prices are rising. */

export const MONTHLY_FEE = 5000

/** Starting positions of the calculator. 55% x 30% = 16 to 17 paid jobs per 100 leads (see CALCULATOR_NOTE). */
export const CALCULATOR_DEFAULTS = { trade: 'electrical', source: 'search', spend: 10000, good: 55, booked: 30 }

/** cpl in US dollars. Real estate is left out on purpose: no home builder figure is published. */
export const BENCHMARKS = {
  pest: {
    search: { cpl: 148, note: 'Coalmarch’s average for its pest control clients in the USA in 2025. From January to November, months ran from $126 in August to $173 in February.' },
    lsa: { cpl: 96, note: 'Coalmarch’s average for its pest control clients in the USA in 2025.' },
  },
  electrical: {
    search: { cpl: 163, note: 'SearchLight, 173 accounts in the USA, January 2026. Leaves out searches for the company’s own name.' },
    lsa: { cpl: 48.75, note: 'SearchLight, October 2026. Only 27 electrical companies, so treat it as a rough guide.' },
  },
  plumbing: {
    search: { cpl: 167, note: 'SearchLight, 404 plumbing accounts in the USA, January 2026. General HVAC campaigns averaged $198.' },
    lsa: { cpl: 69.05, note: 'SearchLight, plumbing companies in the USA, October 2026. HVAC companies paid about $58.' },
  },
  roofing: {
    search: { cpl: 253, note: '99 Calls, roofing campaigns it manages in the USA, January to June 2026.' },
    lsa: { cpl: 91.16, note: 'SearchLight, 26 roofing companies in the USA, June 2026.' },
  },
}

export const CALCULATOR_NOTE = 'Lead prices here are market estimates published by other companies, not QDnCo results. The last two sliders start at 55% and 30%, which makes 16 or 17 paid jobs from 100 leads. SearchLight puts HVAC and plumbing search ads at roughly 16 in January 2026. This is arithmetic, not a forecast. Real estate is left out because we found no published lead price for home builders.'

export const SOURCES = [
  ['Pest control', 'Coalmarch, 2026 Marketing Benchmark Report (PDF)', 'https://coalmarch.com/public_files/coalmarch-2025-dev/2025-12/2026-Marketing-Benchmark-Report.pdf'],
  ['Electrical, plumbing and HVAC search ads', 'SearchLight, January 2026, 816 contractors', 'https://searchlightdigital.io/what-is-a-good-cost-per-lead-for-hvac-google-ads/'],
  ['Electrical, plumbing and HVAC Local Services Ads', 'SearchLight, October 2026, 969 businesses', 'https://thedatadriventrades.substack.com/p/google-lsa-performance-october-2026'],
  ['Roofing search ads', '99 Calls, January 2024 to June 2026, 105 advertisers', 'https://99calls.com/blog/google-ads-lead-costs-roofing-contractors'],
  ['Roofing Local Services Ads', 'Roofing Data by SearchLight, June 2026', 'https://roofingdata.substack.com/p/it-cost-91-per-unique-roofing-lead'],
]
