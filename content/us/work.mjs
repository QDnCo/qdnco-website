/* Copy for https://qdnco.com/usa/work/ */

const POLICY = '/about/editorial-policy.html'

export const PAGE = {
  path: '/usa/work/',
  crumb: 'Work',
  title: 'Our Work: USA Contractors and India Case Studies | QDnCo',
  description: 'What QDnCo has done for electrical and pest control companies in the USA, three case studies from India, and how every number on the page is labeled.',
  kicker: 'QDnCo work',
  headline: 'Our work, and where every number comes from.',
  lead: `QDnCo is a marketing agency in Bengaluru, India. We have worked for electrical and pest control companies in the USA, and mostly for property developers at home. Each result has a label that says who counted it. The full list is in our <a href="${POLICY}">editorial policy</a>.`,
}

/** What can be said about the US work today. Scope was confirmed by Vinayak on 12 December 2026. */
export const US_WORK = {
  heading: 'In the USA: electrical and pest control companies',
  lead: 'Ask us about this work on the call.',
  rows: [
    ['Clients', 'Electrical contractors and pest control companies in the United States. Names withheld.'],
    ['What we ran', 'Google Ads, Meta ads, websites and landing pages, and local search with Google Business Profile.'],
    ['Results', 'Not published. We print a number only when we can say where it came from and the client is fine with it being public.'],
  ],
}

/**
 * Real US case studies, shown as soon as this list has an entry. Leave it empty until the
 * figures exist: the editorial policy promises "no invented results", and US ad law treats
 * made-up client results as deception. One entry looks like this:
 *   { client: 'Electrical contractor, Texas', label: 'Client-reported', period: 'March to June 2026',
 *     did: 'Google Search and Local Services Ads', results: [['$112', 'per lead that passed the five checks']] }
 * TODO(vinayak): add entries with real figures from the ad accounts.
 */
export const US_CASES = []

export const INDIA_CASES = [
  {
    figure: '51%', label: 'Owner-reported',
    title: 'A home developer whose sales team called half the leads ready',
    text: 'A 14-day campaign for new homes in North Bengaluru brought in more than 150 leads. The client’s sales team scored 51% of them ready for a sales conversation.',
    carries: 'We agreed what a good lead was before launch, so nobody argued about it afterward. The five checks on the lead sheet we use in the USA come from the same habit.',
    href: '/work/indium-north-bangalore.html', link: 'Read the home developer case',
  },
  {
    figure: '27+', label: 'Owner-reported',
    title: 'A learning center that didn’t need ads',
    text: 'A children’s learning center got more than 27 enrollments from its Google Business Profile and local search work. It spent nothing on ads.',
    carries: 'Contractors live on the same map results. If your profile is half empty, fixing that can be a better first step than a bigger ad budget.',
    href: '/work/roboprenr.html', link: 'Read the local search case',
  },
  {
    figure: 'B2B', label: 'Results private',
    title: 'A software company with a sales cycle of months',
    text: 'For LogicLaunch, a form fill said very little about who would buy. We set the ads to learn from deals moving forward in the CRM instead.',
    carries: 'Commercial contracts work the same way. A property manager’s first message is worth little until it turns into a bid.',
    href: '/work/logiclaunch.html', link: 'Read the B2B case',
  },
]

export const LABELS = {
  heading: 'What the labels mean',
  lead: 'These sit next to our own results. Prices from other companies link to where they were published.',
  rows: [
    ['Observed', 'We read it from an ad account or a public source, and we give the dates.'],
    ['Client-reported', 'The client’s own team counted it.'],
    ['Owner-reported', 'It comes from QDnCo’s own past reports and has not been matched to the ad platform’s records yet.'],
    ['Market estimate', 'Someone else published it, and we link to them. Every lead price we quote for the USA is one of these.'],
  ],
}
