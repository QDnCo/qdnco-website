/* Copy for https://qdnco.com/us/pest-control-marketing/ */

const COALMARCH = 'https://coalmarch.com/public_files/coalmarch-2025-dev/2025-12/2026-Marketing-Benchmark-Report.pdf'

export const PAGE = {
  id: 'pest',
  path: '/us/pest-control-marketing/',
  crumb: 'Pest control',
  title: 'Pest Control Marketing Agency: Ads, SEO & Leads | QDnCo',
  description: 'Google and Meta ads, local SEO, websites and lead follow-up for US pest control companies, planned around seasons and recurring plans. From $5,000/month.',
  kicker: 'Pest control marketing agency for US companies',
  headline: 'Find the customers who sign up for the year.',
  lead: 'Recurring service brings in <a href="https://www.npmapestworld.org/your-business/latest-news/us-pest-control-industry-sustains-steady-growth-with-6-increase-in-2025/" rel="noopener">85% of residential pest control revenue</a> in the US. So we plan your ads and local search around plans, and count one-time jobs on their own line. Retainers start at $5,000 a month.',
  service: 'Pest control marketing',
}

/** Average Google Ads cost per lead by month, 2025, pest control clients of one US agency. */
export const MONTHS = [['Jan', 157], ['Feb', 173], ['Mar', 165], ['Apr', 162], ['May', 171], ['Jun', 159], ['Jul', 136], ['Aug', 126], ['Sep', 165], ['Oct', 165], ['Nov', 165], ['Dec', 241]]

export const CHART = {
  heading: 'The same lead costs almost twice as much in December',
  lead: 'A Google Ads lead averaged $126 in August and $241 in December for one US agency’s pest control clients. A flat monthly budget buys the fewest leads when they cost the most.',
  source: `Average cost per Google Ads lead, 2025. Source: <a href="${COALMARCH}" rel="noopener">Coalmarch, 2026 Marketing Benchmark Report</a>, page 40. These are Coalmarch’s clients, not ours.`,
}

export const SEASONS = [
  ['January to March', 'Get ready while it is quiet. Build the termite and mosquito pages, fix the Google Business Profile, and ask last year’s customers for reviews and renewals.'],
  ['April to June', 'Ants and termite swarms start the year. Raise search spend, and put mosquito plans on Facebook and Instagram before the yard fills up.'],
  ['July to September', 'The best stretch in the data. The most clicks turned into leads, and July and August had the cheapest leads of the year. Spend hardest here, if your routes can take it.'],
  ['October to December', 'Leads get expensive. Keep search on for rodents and bed bugs, cut the broad terms, and put the rest into renewals and referrals.'],
]

export const JOBS = {
  heading: 'One campaign per kind of job',
  lead: 'A termite inspection and a wasp nest have different prices, different hurry and different customers. Put in one campaign, the cheap clicks eat the budget.',
  columns: ['Job', 'Where we advertise', 'What counts as a good lead'],
  rows: [
    ['General pest, quarterly plan', 'Google Search and Local Services Ads all year', 'Homeowner in your area who wants service this month'],
    ['Termites', 'Google Search with its own page, strongest in spring', 'Owns the home, or is under contract to buy it'],
    ['Bed bugs', 'Google Search, phone number first', 'Wants someone out this week'],
    ['Mosquito and yard', 'Facebook and Instagram from early spring', 'Has a yard in your area and wants the season'],
    ['Rodents', 'Google Search in fall and winter', 'Signs inside the home, wants an inspection'],
    ['Commercial accounts', 'Google Search and LinkedIn', 'Runs a restaurant, building or warehouse you can serve'],
  ],
}

export const BLOCKED = {
  heading: 'Searches we block for pest control',
  lead: 'Plenty of people typing about ants want a spray or a photo. Their clicks cost money too, so the block list goes in before launch and grows every week.',
  items: ['homemade ant killer', 'best roach spray', 'what does a termite look like', 'mouse traps for sale', 'pest control jobs near me', 'pest control license test', 'how to get rid of fruit flies', 'exterminator salary'],
}

export const FAQ = [
  ['How much does a pest control lead cost?', `In 2025, Coalmarch’s US pest control clients paid an average of <a href="${COALMARCH}" rel="noopener">$148 for a Google Ads lead and $96 for a Local Services Ads lead</a>. A year earlier it was $113 and $86. Those clients are companies with $500,000 to $20 million in revenue, so a small market may look different.`],
  ['When should a pest control company spend the most on ads?', 'July to September, if you have technicians free. In the 2025 Coalmarch data those months turned the most clicks into leads, and July and August had the cheapest leads. December was the worst month, with the highest lead price and about half the conversion rate of August.'],
  ['Should we advertise one-time treatments or quarterly plans?', 'Answer the search people make, then offer the plan. Someone with ants today types “exterminator near me”, not “quarterly plan”. We send them to a page that books the visit and explains the plan, and your office offers it on the call. The sheet counts the two separately.'],
  ['Do termites and bed bugs need their own pages?', 'Yes. A termite customer may need a letter for a house closing. A bed bug customer wants privacy and speed. One general pest page answers neither, and Google tends to charge less for a click when the page matches the search.'],
]
