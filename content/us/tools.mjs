/* Copy for https://qdnco.com/usa/tools/ and the calculators under it. Tables are worked out in scripts/generate/us/tool-pages.mjs. */
import { LINKS } from './tool-rates.mjs'

export const HUB = {
  path: '/usa/tools/', crumb: 'Calculators',
  title: 'Free Marketing Calculators for USA Contractors | QDnCo',
  description: 'Free contractor marketing calculators: Google Ads leads and jobs, monthly marketing budget, cost per lead, and Local Services Ads compared with Google Ads.',
  kicker: 'Contractor marketing calculators for home services', headline: 'Work out the numbers before you hire anyone.',
  lead: 'Four calculators for pest control, electrical, plumbing, HVAC and roofing companies in the USA. They start from published prices with the source named, and every starting figure can be replaced with yours.',
}

/** In page order. `question` is what the visitor is asking; `text` says what the tool does. */
export const TOOLS = [
  {
    id: 'estimate', path: '/usa/tools/google-ads-calculator/', crumb: 'Google Ads calculator', name: 'Google Ads calculator',
    question: 'What will my ad budget bring in?',
    text: 'Enter a monthly budget for Google Search and Local Services Ads. See leads, booked visits, paid jobs and the cost of each job.',
    title: 'Google Ads Calculator for Contractors in the USA | QDnCo',
    description: 'Google Ads ROI calculator for contractors. Enter a budget and see leads, booked visits, paid jobs and cost per job for plumbing, HVAC, electrical and roofing.',
    kicker: 'Google Ads calculator for contractors', headline: 'What will your ad budget bring in?',
    lead: 'Pick your trade and a monthly budget for Google Search ads and Local Services Ads. The calculator turns it into leads, booked visits and paid jobs, then counts our fee in the cost of each job.',
  },
  {
    id: 'budget', path: '/usa/tools/marketing-budget-calculator/', crumb: 'Marketing budget calculator', name: 'Marketing budget calculator',
    question: 'How much should I spend to get the jobs I want?',
    text: 'Start from the number of extra jobs you want each month. Get the ad budget, the leads it takes and the share of revenue it uses.',
    title: 'Contractor Marketing Budget Calculator | QDnCo',
    description: 'Work out a marketing budget for your plumbing, HVAC, roofing, electrical or pest control company from the jobs you want, with agency fees counted in.',
    kicker: 'Contractor marketing budget calculator', headline: 'Start with the jobs you want, and work back to the budget.',
    lead: 'Most advice gives you a percentage of revenue. This starts from the other end: how many more jobs your crews can take, and what it costs to get them.',
  },
  {
    id: 'lead-cost', path: '/usa/tools/cost-per-lead-calculator/', crumb: 'Cost per lead calculator', name: 'Cost per lead calculator',
    question: 'What did my leads really cost last month?',
    text: 'Put in last month’s spend, leads and jobs. Get cost per lead, per good lead and per paid job, and the jobs you need to break even.',
    title: 'Cost Per Lead Calculator for Home Services | QDnCo',
    description: 'Find your cost per lead, cost per good lead and cost per paid job from last month’s figures, then compare them with published home services averages.',
    kicker: 'Cost per lead calculator for home services', headline: 'What did last month’s leads really cost you?',
    lead: 'Cost per lead is ad spend plus fees, divided by leads. It only means something next to the cost of a lead worth calling back and the cost of a paid job, so this works out all three.',
  },
  {
    id: 'compare', path: '/usa/tools/lsa-vs-google-ads-calculator/', crumb: 'LSA vs Google Ads calculator', name: 'LSA vs Google Ads calculator',
    question: 'Which lead source is cheaper once the job is paid?',
    text: 'Compare any two sources, such as Local Services Ads, Google Ads, Facebook or a lead seller, by the cost of each paid job.',
    title: 'LSA vs Google Ads Calculator for Contractors | QDnCo',
    description: 'Compare Google Local Services Ads with Google Ads, Facebook or bought leads by cost per lead, per booked visit and per paid job, using your own numbers.',
    kicker: 'Local Services Ads vs Google Ads', headline: 'Which source gets you paid jobs for less?',
    lead: 'The cheaper lead isn’t always the cheaper job. Put two lead sources next to each other for the same month and compare what each paid job cost.',
  },
]

/** Explanation under each calculator. */
export const HOW = {
  estimate: {
    heading: 'How the calculator works it out', lead: 'Four steps, with a published figure behind each one where there is one.',
    rows: [
      ['Budget to leads', 'Each budget is divided by the published cost per lead for your trade and that source. Searches for a company’s own name are left out where the source separates them, because those people already knew the company.'],
      ['Leads to booked visits', 'In SearchLight’s January 2026 data, plumbing books 41.5% of search leads, electrical 41.2% and HVAC 36%. Local Services Ads have their own rates.'],
      ['Booked visits to paid jobs', 'The slider starts at 42% for most trades. SearchLight’s January 2026 report on search ads uses that rate to turn a 38% booking rate into about 16 customers per 100 leads, and we apply it to both sources. Roofing starts at 31%, which we worked out from about 18 customers per 100 leads. Use your own records if you have them.'],
      ['Cost per job', 'Ad spend plus our $5,000 monthly fee, divided by paid jobs. Local Services jobs have their own, lower average value. Revenue counts the first job only, so repeat customers and quarterly plans come on top.'],
    ],
  },
  budget: {
    heading: 'How the budget is worked out', lead: 'It runs the sales process backward.',
    rows: [
      ['Jobs to booked visits', 'If 42 of every 100 booked visits become paid jobs, 20 jobs need about 48 visits.'],
      ['Visits to leads', 'Your trade’s published booking rate says how many leads it takes to fill those visits.'],
      ['Leads to ad budget', 'The number of leads times the published cost per lead for the source you picked. “Half each” takes half the jobs from Search and half from Local Services Ads.'],
      ['The ceiling', 'Local Services Ads only show when people nearby are searching. The median business in the data spent $3,988 a month on them and got 76 leads, so a very large Local Services budget may not get spent.'],
    ],
  },
  'lead-cost': {
    heading: 'The formulas', lead: 'You can check every one of them on paper.',
    rows: [
      ['Cost per lead', '(Ad spend + fees) ÷ leads. For $6,000 and 50 leads, that is $120.'],
      ['Cost per good lead', '(Ad spend + fees) ÷ leads worth calling back. With 30 good leads, $200.'],
      ['Cost per paid job', '(Ad spend + fees) ÷ paid jobs. With 12 jobs, $500.'],
      ['Jobs to break even', '(Ad spend + fees) ÷ gross profit on an average job. At $900 a job, 7 jobs.'],
    ],
  },
  compare: {
    heading: 'How to make it a fair comparison', lead: 'Most bad decisions about lead sources come from comparing unlike numbers.',
    rows: [
      ['Same dates', 'Use one full month for both, and wait until the jobs from that month are decided.'],
      ['Count each person once', 'Someone who calls three times is one lead. Credit them to the source that brought them first.'],
      ['Same definition', 'Use one rule for a booked visit and one for a paid job, whichever source it came from.'],
      ['Look at the job too', 'Ten drain cleanings and ten water heaters are both ten jobs. If one source brings bigger work, compare profit as well as cost.'],
    ],
  },
}

/** [question, answer html] */
export const TOOL_FAQ = {
  estimate: [
    ['How much do Google Ads cost for contractors?', `A Google Search lead costs about $148 in pest control, $163 for electricians, $167 for plumbers, $198 for HVAC and $253 for roofers, by published averages (${LINKS.coalmarch}, ${LINKS.searchlight}, ${LINKS.roofing99}). A $5,000 monthly budget therefore buys roughly 20 to 34 leads, depending on the trade.`],
    ['What is a good return on Google Ads for a home service company?', 'Compare the cost of a paid job with the gross profit on that job. If ads and fees come to $900 a job and the job leaves $1,200 after labor and materials, it pays on the first visit. Return on ad spend alone hides the agency fee, so count it in.'],
    ['How much should I spend on Google Ads to start?', 'Enough to learn something in a month. At $167 a lead, $1,000 buys six leads, which is too few to judge anything. For most trades here, $5,000 a month or more gives you around 20 to 30 leads to read.'],
    ['Does this calculator include Local Services Ads?', 'Yes. Search ads and Local Services Ads have separate sliders because you pay per click for one and per valid lead for the other. Set either one to $0 to see the other by itself.'],
    ['Is the estimate a guarantee?', 'No. It is arithmetic on published averages from other companies’ accounts, not QDnCo results. We don’t promise a number of leads or jobs to anyone.'],
  ],
  budget: [
    ['What percentage of revenue should a contractor spend on marketing?', `Published advice for HVAC runs from 10 to 15% for companies under $1 million, 8 to 12% between $1 and $3 million, and 5 to 8% above that (${LINKS.bdr}). Pest control companies actually spend 6.6% on average (${LINKS.npma}). The first set is one coaching firm’s advice and the second is survey data.`],
    ['How much should a plumbing company spend on marketing?', `${LINKS.hook}, a marketing agency, suggests 5 to 8% of revenue under $1 million, 8 to 12% from $1 to $5 million, and 10 to 15% or more above that. It sells marketing, so read it with that in mind. The calculator gives you a second opinion based on jobs.`],
    ['How much should a roofing company spend on marketing?', 'Roofing leads are the most expensive of the trades here, at about $253 each on Google Search, and the jobs are the largest. Ten extra roofing jobs a month from search ads need roughly 55 leads. Pick roofing in the calculator to see the budget for your own target.'],
    ['Should the marketing budget include the agency fee?', 'Yes. The fee is part of what each job costs you. Ad spend, agency fees, call tracking and software all belong in the same total.'],
    ['Should I spend the same amount every month?', `Usually not. In 2025, pest control search leads averaged $126 in August and $241 in December (${LINKS.coalmarch}). Spend more when people need you and leads are cheaper, and hold some back for slow months.`],
  ],
  'lead-cost': [
    ['How do I calculate cost per lead?', 'Add your ad spend and any agency or software fees for the month, then divide by the number of leads. $6,000 spent for 50 leads is $120 a lead.'],
    ['What is a good cost per lead for home services?', 'One that leaves profit after the job. As a reference, published Google Search averages run from $148 in pest control to $253 in roofing, and Local Services Ads from about $49 to $96. A $250 lead can be a bargain for a roof and a loss for a drain cleaning.'],
    ['What is a good cost per lead for HVAC?', `HVAC search ads averaged $198 a lead across 432 accounts in January 2026 (${LINKS.searchlight}). Heating repair was cheaper at $144, and AC repair was $231, measured in January when few people need it. Local Services Ads averaged about $58.`],
    ['Why is my cost per lead lower than these averages?', 'Check whether your figure includes people searching for your company name. Those leads averaged $34 in the same data, against $149 for everyone else, and many of them would have called you anyway.'],
    ['Do you keep the numbers I type in?', 'No. This calculator runs in your browser, and the figures you enter are not sent to us.'],
  ],
  compare: [
    ['Are Local Services Ads cheaper than Google Ads?', `Per lead, yes, in every trade we have figures for. Plumbers paid about $69 for a Local Services lead and $167 for a search lead (${LINKS.lsa}, ${LINKS.searchlight}). The two samples cover different months, so treat the gap as approximate.`],
    ['Should I run Local Services Ads or Google Ads?', `Many contractors run both. Local Services Ads cost less per lead but you control less: Google decides which searches you show for, and your reviews matter. Search ads let you choose the jobs, the words and the page. Google’s screening for Local Services Ads takes ${LINKS.badge}, so search can start sooner.`],
    ['Do I pay for bad leads on Local Services Ads?', 'You pay per valid lead. A valid lead can still be a caller who never books, so count what you were charged in total, and compare the cost of a paid job.'],
    ['Are Local Services Ads going away?', `They are ${LINKS.pmax}, starting with some home service advertisers in August 2026. You still pay per valid lead. Prices have been rising during the change, so update your figures every month.`],
    ['Can I compare Angi, Thumbtack or Facebook leads here?', 'Yes. Any two sources work, as long as you have the spend, leads, booked visits and paid jobs for the same month.'],
  ],
}
