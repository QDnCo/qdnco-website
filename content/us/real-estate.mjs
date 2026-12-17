/* Copy for https://qdnco.com/usa/real-estate-developer-marketing/ */

const GOOGLE_HOUSING = 'https://support.google.com/adspolicy/answer/143465?hl=en'
const META_HOUSING = 'https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/special-ad-category'

export const PAGE = {
  id: 'realestate',
  path: '/usa/real-estate-developer-marketing/',
  crumb: 'Real estate developers',
  title: 'Real Estate Developer Marketing Agency, USA | QDnCo',
  description: 'Google and Meta ads for real estate developers, home builders and brokerages in the USA from $5,000 a month. Project pages and websites are priced separately.',
  kicker: 'Real estate developer marketing agency for projects in the USA',
  headline: 'Launching housing projects is most of what we do.',
  lead: 'QDnCo plans and runs launch campaigns for residential developers in India. We now offer the same planning and Google and Meta ads to developers, home builders and brokerages in the USA, from $5,000 a month. We have no project results in the USA yet, and we’d rather say so here than on the call.',
  service: 'Real estate developer marketing',
  image: { src: '/og/og-us-real-estate.jpg', alt: 'A street in the USA with an open house sign, and the line: Launching housing projects is most of what we do.' },
}

export const CARRIES = {
  heading: 'What carries over from India, and what doesn’t',
  lead: 'The planning process carries over. Buyers, agents and housing rules in the USA don’t, so we’d research your market first.',
  good: ['Carries over', [
    'Research on buyers and competing projects before any ad runs',
    'A project page that answers price, plan and location questions first',
    'A written definition of a good buyer lead, agreed with your sales team',
    'A follow-up plan for your sales team, so no buyer waits for a call back',
    'Counting visits and contracts, and reporting form fills as form fills',
  ]],
  bad: ['Does not carry over', [
    'Lead prices. Leads in the USA cost many times more.',
    'Buyer’s agents, commissions and the MLS, which shape how homes sell in the USA',
    'Mortgage rates, HOA fees and property taxes as buying questions',
    'Fair housing law, which controls who you can target and what an ad can say',
  ]],
}

export const RULES = {
  heading: 'Housing ads in the USA come with targeting limits',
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
  ['What counts as a result on a development campaign?', 'Record the property, buyer or renter, tour attendance and transaction status separately. A scheduled tour is pipeline. Count a lease when signed and a sale at the agreed closing milestone. Report cancellations and the measurement period alongside cost per outcome.'],
  ['Have you marketed a housing project in the USA?', 'No. Our housing work is in India, and our work in the USA has been for service businesses. If you need an agency with closings in the USA to show, hire one that has them. If you want the launch method and full access to the numbers, talk to us.'],
  ['Do you work with individual real estate agents?', 'Usually not. Our retainers start at $5,000 a month, or $60,000 a year, and the median REALTOR® <a href="https://www.nar.realtor/newsroom/experienced-realtors-anchor-the-industry-as-housing-affordability-remains-top-hurdle-new-nar-report" rel="noopener">grossed $59,200 in 2025</a>. It can make sense for a brokerage or a large team.'],
  ['What does a real estate lead cost in the USA?', 'On search ads, the median in the USA is <a href="https://localiq.com/blog/real-estate-search-advertising-benchmarks/" rel="noopener">$157.59 for residential agents and $162.39 for brokerages</a>, from April 2025 to March 2026. We haven’t found a reliable figure for home builders, so we’d set your target from your own first weeks of data.'],
  ['Can you target home buyers by ZIP code or age?', 'No. Google and Meta both block ZIP code, age and gender targeting for housing ads in the USA. We use city and radius targeting, the words people search, and a price in the ad.'],
]
