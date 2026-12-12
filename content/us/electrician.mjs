/* Copy for https://qdnco.com/us/electrician-marketing/ */

const SEARCH_DATA = 'https://searchlightdigital.io/what-is-a-good-cost-per-lead-for-hvac-google-ads/'
const LSA_DATA = 'https://searchlightdigital.io/google-local-service-ads-cost-per-lead/'

export const PAGE = {
  id: 'electrical',
  path: '/us/electrician-marketing/',
  crumb: 'Electrical',
  title: 'Electrician Marketing Agency: Google Ads & SEO | QDnCo',
  description: 'Google Ads, Meta ads, local SEO and lead follow-up for US electrical contractors, built around panels, EV chargers and generators. From $5,000/month.',
  kicker: 'Electrician marketing agency for US electrical contractors',
  headline: 'Fewer ceiling fans. More panels, chargers and generators.',
  lead: 'We run Google Ads, Meta ads, local search and websites for US electrical contractors, and report every lead by job type. You see which work your money brings in, and we move the budget toward the jobs you want. Retainers start at $5,000 a month.',
  service: 'Electrician marketing',
}

export const JOBS = {
  heading: 'We start with the jobs you want',
  lead: 'Tell us which work pays and which work fills gaps. Each kind gets its own campaign and its own page, because people buy them in different ways.',
  columns: ['Job', 'How people buy it', 'Where we advertise', 'What the page has to answer'],
  rows: [
    ['Panel upgrade', 'Planned, with two or three quotes', 'Google Search, Facebook', 'Permits, how long the power is off, who deals with the utility'],
    ['EV charger', 'Planned, around the time they buy the car', 'Google Search, Instagram', 'Can my panel take it, and what does the install include'],
    ['Standby generator', 'After an outage, or before storm season', 'Facebook before the season, Google Search during it', 'Size, fuel, service plan'],
    ['Troubleshooting', 'Same day', 'Google Search, Local Services Ads', 'How soon you can come, and the service call fee'],
    ['Fans, outlets, fixtures', 'Whenever they get to it', 'Nowhere, unless you want fill-in work', 'Your minimum charge'],
    ['Commercial and tenant work', 'By bid, over weeks or months', 'LinkedIn, Google Search', 'License, insurance, jobs of the same size'],
  ],
}

export const CHANNELS = {
  heading: 'Local Services leads are cheaper. The jobs are smaller too.',
  lead: 'One US data company tracked both for electrical contractors in early 2026. The cheap leads booked just as well, but the average ticket was about $1,000 lower. Most contractors need some of each.',
  columns: ['Electrical contractors', 'Google Search ads', 'Local Services Ads'],
  rows: [
    ['Cost per lead', '$163', '$39'],
    ['Leads that booked', '41.2%', '43.4%'],
    ['Average ticket', '$2,491', '$1,434'],
    ['How you pay', 'Per click', 'Per valid lead'],
    ['Getting started', 'Days', 'Three to four weeks on average, with extra screening for electricians'],
  ],
  source: `Source: SearchLight, <a href="${SEARCH_DATA}" rel="noopener">Google Ads, January 2026, 173 accounts</a> and <a href="${LSA_DATA}" rel="noopener">Local Services Ads, February 2026, 112 accounts</a>. These are not our clients. By October 2026 the Local Services figure had risen to <a href="https://thedatadriventrades.substack.com/p/google-lsa-performance-october-2026" rel="noopener">$48.75</a>. Screening time is from <a href="https://support.google.com/localservices/answer/12174778?hl=en" rel="noopener">Google</a>.`,
}

export const SETUP = {
  heading: 'How we set up Google Ads for electricians',
  lead: 'Ask any agency you talk to how they handle these five things.',
  rows: [
    ['Budgets', 'One campaign per job type, so ceiling fan clicks can never spend the panel upgrade money.'],
    ['Area', 'Drawn around where your trucks go, with the towns you would turn down left out.'],
    ['Hours', 'Ads run when someone can pick up. After-hours ads run only if you take after-hours calls.'],
    ['Feedback', 'We mark each call and form good or junk, and send the good ones back to Google so it looks for more like them.'],
    ['Your own name', 'People searching for your company already know you. Those leads get their own campaign and their own line on the sheet.'],
  ],
}

export const BLOCKED = {
  heading: 'Searches we block for electricians',
  lead: 'Apprentices, students and people with a screwdriver all search the same words your customers do. This is where a block list starts.',
  items: ['electrician apprentice jobs', 'how to wire a three-way switch', 'electrician salary', '200 amp panel for sale', 'outlet spacing code', 'electrical engineer near me', 'car electrician near me', 'free electrician training'],
}

export const FAQ = [
  ['How much do Google Ads cost for electricians?', `Plan on about $163 a lead for people who have never heard of you, based on <a href="${SEARCH_DATA}" rel="noopener">173 US accounts in January 2026</a>. An older study that covers Google and Microsoft ads puts the median at <a href="https://localiq.com/blog/home-services-search-advertising-benchmarks/" rel="noopener">$93.69 a lead and $12.18 a click</a>. Big-city prices run higher.`],
  ['Are Local Services Ads worth it for electricians?', 'Usually yes, as part of the mix. You pay per valid lead instead of per click, and the leads book well. The limits are size and control: the average ticket is smaller, and Google decides a lot of the targeting. Google also runs background checks on electricians before it lets you advertise there.'],
  ['How do we stop paying for DIY and job-seeker clicks?', 'Three things do most of the work: a block list that grows every week, separate campaigns for each job type, and marking junk calls as junk so Google stops looking for more of them. You will never get to zero, which is why the sheet shows what is left.'],
  ['Can you bring in commercial electrical work?', 'We can put you in front of property managers, facility managers and general contractors on LinkedIn and Google. It is slower than residential. Expect conversations and bid invitations first, then jobs. If you need work next month, start with residential.'],
]
