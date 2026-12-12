/* Copy for https://qdnco.com/us/real-estate-developer-marketing/ */

const GOOGLE_HOUSING = 'https://support.google.com/adspolicy/answer/143465?hl=en'
const META_HOUSING = 'https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/special-ad-category'

export const PAGE = {
  id: 'realestate',
  path: '/us/real-estate-developer-marketing/',
  crumb: 'Real estate developers',
  title: 'Real Estate Developer Marketing Agency, US | QDnCo',
  description: 'Google and Meta ads for US real estate developers, home builders and brokerages from $5,000 a month. LinkedIn ads and project websites priced separately.',
  kicker: 'Real estate developer marketing agency for US projects',
  headline: 'Launching housing projects is most of what we do.',
  lead: 'QDnCo plans and runs launch campaigns for residential developers in India. We now offer the same planning and Google and Meta ads to US developers, home builders and brokerages, from $5,000 a month. We have no US project results yet, and we’d rather say so here than on the call.',
  service: 'Real estate developer marketing',
  image: { src: '/og/og-us-real-estate.jpg', alt: 'A US street with an open house sign, and the line: Launching housing projects is most of what we do.' },
}

export const CARRIES = {
  heading: 'What carries over from India, and what doesn’t',
  lead: 'The planning process carries over. US buyers, agents and housing rules don’t, so we’d research your market first.',
  good: ['Carries over', [
    'Research on buyers and competing projects before any ad runs',
    'A project page that answers price, plan and location questions first',
    'A written definition of a good buyer lead, agreed with your sales team',
    'A follow-up plan for your sales team, so no buyer waits for a call back',
    'Counting visits and contracts, and reporting form fills as form fills',
  ]],
  bad: ['Does not carry over', [
    'Lead prices. US leads cost many times more.',
    'Buyer’s agents, commissions and the MLS, which shape how US homes sell',
    'Mortgage rates, HOA fees and property taxes as buying questions',
    'Fair housing law, which controls who you can target and what an ad can say',
  ]],
}

export const RULES = {
  heading: 'US housing ads come with targeting limits',
  lead: 'Both platforms restrict housing ads. An agency that promises to target “young families in 28078” is promising something the platforms don’t allow.',
  columns: ['Targeting', 'Google Ads', 'Meta ads'],
  rows: [
    ['Age', 'Not allowed', 'Fixed at 18 to 65+'],
    ['Gender', 'Not allowed', 'All genders only'],
    ['Parental and marital status', 'Not allowed', 'Not available'],
    ['ZIP code', 'Not allowed', 'Not available'],
    ['Radius', 'At least 0.6 miles (1 km)', 'At least 15 miles'],
  ],
  source: `Sources: <a href="${GOOGLE_HOUSING}" rel="noopener">Google Ads policy</a> and <a href="${META_HOUSING}" rel="noopener">Meta’s special ad category rules</a>, read on December 12, 2026.`,
}

export const INSTEAD = {
  heading: 'So the ad has to do the sorting',
  lead: 'When you can’t pick the audience, you let the right people pick you.',
  rows: [
    ['Price in the ad', 'A starting price turns away people who can’t buy, before you pay for the click.'],
    ['Searches', 'Someone typing “new construction homes in Huntersville” has told you more than any audience setting could.'],
    ['One plan per ad', 'The three-bedroom townhome and the five-bedroom house get separate ads and pages. People sort themselves.'],
    ['Questions on the form', 'When they want to move and whether they have talked to a lender. Asked the same way to everyone.'],
    ['Wording', 'We describe the home, never the buyer. Federal law bars housing ads that <a href="https://www.law.cornell.edu/uscode/text/42/3604" rel="noopener">state a preference based on race, religion, sex, family status and other protected traits</a>. Have your counsel review ads before launch.'],
  ],
}

export const STAGES = {
  heading: 'How a launch runs',
  lead: 'The dates come from your sales calendar. The order stays the same.',
  rows: [
    ['Before opening', 'Research, pricing message, project page, interest list. Ads start small, to learn which plan and which price people ask about.'],
    ['Opening', 'Budget goes up for the opening weeks. Your sales team calls every lead, and the sheet shows visits booked by source.'],
    ['Selling through', 'Spend follows the homes that are left. If only the end units remain, the ads are about the end units.'],
  ],
}

export const FAQ = [
  ['Have you marketed a housing project in the US?', 'No. Our housing work is in India, and our US work has been for service businesses. If you need an agency with US closings to show, hire one that has them. If you want the launch method and full access to the numbers, talk to us.'],
  ['Do you work with individual real estate agents?', 'Usually not. Our retainers start at $5,000 a month, or $60,000 a year, and the median REALTOR® <a href="https://www.nar.realtor/newsroom/experienced-realtors-anchor-the-industry-as-housing-affordability-remains-top-hurdle-new-nar-report" rel="noopener">grossed $59,200 in 2025</a>. It can make sense for a brokerage or a large team.'],
  ['What does a real estate lead cost in the US?', 'On search ads, the US median is <a href="https://localiq.com/blog/real-estate-search-advertising-benchmarks/" rel="noopener">$157.59 for residential agents and $162.39 for brokerages</a>, from April 2025 to March 2026. We haven’t found a reliable figure for home builders, so we’d set your target from your own first weeks of data.'],
  ['Can you target home buyers by ZIP code or age?', 'No. Google and Meta both block ZIP code, age and gender targeting for US housing ads. We use city and radius targeting, the words people search, and a price in the ad.'],
]
