import { SOURCES, cite, pricing, proof, soldPerMonth, table } from './shared.mjs'

const SALES = 24862 // Delhi NCR home sales, Jan–Jun 2026 (Knight Frank)
const row = (city, share, launches, unsold, quarters, price, change) => [`<strong>${city}</strong>`, `${share}%`, `${launches}%`, soldPerMonth(SALES, share), unsold, quarters, `${price} (${change})`]

export const DELHI_NCR = {
  slug: 'delhi-ncr', city: 'Delhi NCR', state: 'Delhi',
  title: 'Real Estate Marketing Agency in Delhi NCR | QDnCo',
  desc: 'Real estate marketing agency for Delhi NCR: Meta and Google ads for projects in Delhi, Noida, Ghaziabad and Faridabad, under three RERA rulebooks. From ₹75,000.',
  card: 'Meta and Google ads for projects in Delhi, Noida, Greater Noida, Ghaziabad and Faridabad, with each state’s RERA ad rules.',
  places: ['Delhi', 'Noida', 'Greater Noida', 'Ghaziabad', 'Faridabad', 'Gurugram'],
  answer: 'QDnCo is a real estate marketing agency that runs Meta and Google ads for developers in Delhi, Noida, Greater Noida, Ghaziabad, Faridabad and Gurgaon. We treat each city as its own market, with its own RERA rules, and report lead quality every week. The fee is <strong>₹75,000–₹1,25,000 a month</strong> plus GST. Ad spend is separate. We work from Bengaluru.',
  facts: [
    ['6 cities', 'with average prices from ₹8,370 to ₹26,027 per sq ft'],
    ['3 states', 'each with its own RERA authority and ad rules'],
    ['12%', 'average price rise in NCR in 2026, the highest of the top seven markets (Anarock)'],
    ['₹75K–₹1.25L', 'our monthly fee, plus GST'],
  ],
  jump: [['cities', 'City by city'], ['noida', 'Noida'], ['ghaziabad', 'Ghaziabad'], ['delhi', 'Delhi'], ['faridabad', 'Faridabad'], ['rera', 'RERA rules'], ['pricing', 'Pricing'], ['faq', 'FAQ']],
  body: `<h2 id="cities">Delhi NCR is six housing markets, not one</h2>
<p>An ad set to “Delhi NCR” shows a Ghaziabad flat to someone in Gurgaon who will never cross the Yamuna to live. The distances are long, the prices differ three times over, and people choose the side of the city where they work. Start with the city.</p>
${table(['City', 'Share of sales', 'Share of launches', 'Homes sold a month', 'Unsold homes', 'Quarters to sell', 'Price per sq ft (change in a year)'], [
    row('Gurgaon', 42, 50, '59,727', '9.6', '₹18,354', '+6%'),
    row('Greater Noida', 26, 22, '24,818', '7.7', '₹9,734', '+6%'),
    row('Ghaziabad', 17, 15, '6,867', '3.2', '₹9,668', '+15%'),
    row('Noida', 9, 6, '6,320', '6.0', '₹15,109', '+8%'),
    row('Faridabad', 4, 6, '3,123', '9.9', '₹8,370', '+18%'),
    row('Delhi', 2, 1, '3,128', '11.5', '₹26,027', '+18%'),
  ])}
<p class="srcline">Source: ${cite(SOURCES.knightFrank)}. “Homes sold a month” is our calculation from its totals.</p>
<p><strong>What stands out:</strong> Ghaziabad’s unsold stock fell 33% in a year and would now clear in about three quarters. Gurgaon has over half of NCR’s unsold homes, and nearly all its new launches are priced above ₹2 crore. It has its own page: <a href="/services/real-estate-marketing-agency-gurgaon/">real estate marketing agency in Gurgaon</a>.</p>
<h2 id="noida">Real estate marketing in Noida and Greater Noida</h2>
<p>Together, Noida and Greater Noida made up 35% of NCR sales in the first half of 2026. They are usually advertised as one place. They should not be.</p>
<ul><li><strong>Noida and the Expressway sectors.</strong> Limited new supply, prices around ₹15,109 per sq ft, and buyers who work nearby or already live in Noida. Lead with the sector, the builder’s delivery record and the possession date.</li><li><strong>Greater Noida West.</strong> Families leaving rented flats in Noida, Delhi and Ghaziabad. Lead with total cost, move-in date and the daily commute. Many of these buyers have seen delayed projects, so construction proof comes before amenities.</li><li><strong>Greater Noida and Yamuna Expressway.</strong> Investment interest grew after <a href="https://en.wikipedia.org/wiki/Noida_International_Airport" rel="noopener">Noida International Airport</a> at Jewar began flights on 15 June 2026. The airport is real now. What buyers doubt is the distance, the services and the resale market, so answer those.</li></ul>
<p>In all three, past delays shape the conversation. A dated photo of the site each month will often do more than a new render.</p>
<h2 id="ghaziabad">Ghaziabad: sell time saved, with the train map</h2>
<p>Ghaziabad is the fastest-moving large market in NCR by this measure. The <a href="https://en.wikipedia.org/wiki/Delhi%E2%80%93Meerut_Regional_Rapid_Transit_System" rel="noopener">Delhi–Meerut rapid rail</a>, open end to end from Sarai Kale Khan to Modipuram since February 2026, gives projects near its stations a claim that is easy to check. Name the station, the walk or drive to it, and the time to Sarai Kale Khan or New Ashok Nagar. Prices rose 15% in a year, so refresh the price in your ads whenever your sheet changes.</p>
<h2 id="delhi">Delhi: small projects, local buyers, builder floors</h2>
<p>New supply inside Delhi is tiny: about 1% of NCR launches. Much of the work here is redevelopment and builder floors. Buyers often come from the same colony or the next one. A tight radius, Google searches by colony name and a well-kept WhatsApp list usually beat city-wide campaigns.</p>
<p>Check registration early. Under the central RERA Act, a project on up to 500 square metres of land, or with up to eight apartments, may not need registration. Many builder floors fall in that group. If yours does, keep the written basis for the exemption ready, because serious buyers will ask.</p>
<h2 id="faridabad">Faridabad: still the lowest average price of the six</h2>
<p>Faridabad averaged ₹8,370 per sq ft, up 18% in a year, but its stock takes almost ten quarters to sell. Ads should aim at people who already have a link to Faridabad or South Delhi, through work or family, and show why this home beats a smaller one in Delhi or Gurgaon at the same cost.</p>
<h2 id="rera">Three RERA authorities, three sets of ad rules</h2>
<p>A developer with projects on both sides of the border cannot reuse one ad template. This is what we check before anything runs:</p>
${table(['Where the project is', 'Authority', 'What the ad must show', 'Worth knowing'], [
    ['<strong>Noida, Greater Noida, Ghaziabad</strong>', 'UP RERA', 'Registration number, UP RERA website and the project’s <a href="https://www.freepressjournal.in/business/promoters-must-publish-realty-project-qr-codes-in-brochures-and-ads-up-rera" rel="noopener">QR code</a>', '<a href="https://bestmediainfo.com/mediainfo/mediainfo-marketing/up-rera-imposes-rs-266-crore-fine-on-91-developers-for-violating-ad-norms-8656562" rel="noopener">91 developers were fined ₹2.66 crore in total</a> for ad violations'],
    ['<strong>Gurgaon</strong>', 'Haryana RERA, Gurugram', 'Registration number and website in bold at the top right', 'A number that is hard to read can make the ad “misleading”'],
    ['<strong>Faridabad</strong>', 'Haryana RERA, Panchkula', 'Registration number and the authority’s website', 'A different bench from Gurgaon. Check its current directions.'],
    ['<strong>Delhi</strong>', 'Delhi RERA', 'Registration number and the authority’s website, as the central Act requires', 'We found no separate Delhi order on ad layout. Confirm before printing.'],
  ])}
<p>In every case, a project that needs registration cannot be advertised before it has one. This is a working summary as of 1 January 2027, not legal advice. Our <a href="/guides/rera-compliant-advertising.html">RERA advertising guide</a> covers the basics.</p>
<h2 id="budget">One city at a time, or the budget disappears</h2>
<p>A common NCR mistake is spreading a small budget over the whole region. Take ₹1.5 lakh a month across three cities. That is ₹50,000 each. At an assumed ₹1,000 a lead, each city gets 50 leads, and if 30% qualify, 15. Fifteen leads are too few to tell a good ad from a lucky one.</p>
<p>Put the same money into one city and you have about 45 qualified leads to learn from. These numbers are an example, not our forecast for your project. The rule we use: fund one city properly, learn what works, then open the next.</p>
<h2 id="services">What we do for NCR developers</h2>
<ul><li><strong>Digital marketing for real estate projects:</strong> Facebook, Instagram and Google ads, planned by city and sector</li><li><strong>Ad creatives:</strong> statics and reels with the right RERA block for each state, included in the fee</li><li><strong>Lead generation:</strong> forms that ask budget, preferred city and timeline, with brokers in a separate campaign</li><li><strong>Google search coverage:</strong> sector, colony and project-name searches, with rental and resale terms blocked</li><li><strong>SEO and social media (optional):</strong> quoted separately</li></ul>
<h2 id="process">How we start</h2>
<ol><li><strong>Pick the city and the buyer.</strong> On a free call we look at your enquiries so far and where those people live and work.</li><li><strong>Do the local homework.</strong> Competing projects, their live ads, price gaps and the doubts buyers post online.</li><li><strong>Prepare.</strong> Creatives, RERA checks, tracking, lead routing and a written qualified-lead definition.</li><li><strong>Run and review.</strong> Ads go live in your accounts in about the third week, followed by a weekly review with your sales team.</li></ol>
${pricing('One project in one city is the usual starting point. Each extra city usually means extra campaigns, which moves you up the fee range.')}
<h2 id="work">Our NCR experience</h2>
<p>We have no published Delhi NCR project, and no office in the region. Our named projects are in Bangalore, Mysore and Chennai. If daily in-person meetings matter to you, choose a local agency. If clear research, honest lead numbers and your own ad accounts matter more, talk to us.</p>
<!-- TODO(vinayak): any Delhi, Noida, Ghaziabad or Faridabad project (including agency-account work) we can name here, with our role and any figure we can publish? -->
${proof('Delhi NCR')}`,
  faqs: [
    ['How much does real estate marketing cost in Delhi NCR?', 'Our fee is ₹75,000–₹1,25,000 a month plus GST for at least four months. It includes research, creatives, Meta and Google ads and weekly reports. Ad spend is separate, and we recommend about ₹1 lakh a month or more for each project.'],
    ['Do you handle real estate marketing in Noida?', 'Yes, including Greater Noida, Greater Noida West and the Yamuna Expressway. Each gets its own campaign, because a Noida Expressway buyer and a Greater Noida West buyer differ in budget, commute and concerns.'],
    ['Can one campaign cover Delhi, Noida and Gurgaon?', 'It can, but it usually wastes money. People choose the side of NCR where they work, prices differ widely, and the RERA rules change at each state border. We run one campaign set per city and compare cost per qualified lead.'],
    ['What does UP RERA require in real estate ads?', 'The project’s registration number, the UP RERA website and the project QR code. The rules cover digital and social media ads as well as print. UP RERA has fined 91 developers a total of ₹2.66 crore for ad violations.'],
    ['Do builder floors in Delhi need RERA registration?', 'The central Act exempts projects on up to 500 square metres of land or with up to eight apartments, so many builder floors may not need it. Confirm with Delhi RERA or a lawyer for your plot, and keep the basis in writing.'],
    ['Which NCR city is selling fastest?', 'By quarters needed to clear unsold stock, Ghaziabad, at 3.2 in June 2026, according to Knight Frank. Gurgaon sells the most homes, with 42% of NCR sales, but also holds the most unsold stock.'],
    ['Do you have an office in Delhi?', 'No. We work from Bengaluru and run NCR campaigns remotely, in ad accounts that you own.'],
    ['What is a good cost per lead in Delhi NCR?', 'We have no delivered NCR figure to publish. Any single number for the region is misleading, since the average price in Delhi is three times Faridabad’s. Compare cost per qualified lead within one city and one price band.'],
  ],
  related: [
    ['/services/real-estate-marketing-agency-gurgaon/', 'Real estate marketing agency in Gurgaon', 'Dwarka Expressway, SPR, New Gurgaon and more.'],
    ['/services/google-ads-real-estate/', 'Real estate Google Ads', 'Catching people who are already searching.'],
    ['/answers/minimum-budget-real-estate-marketing.html', 'What is the minimum marketing budget?', 'How much is enough to learn something.'],
    ['/guides/rera-compliant-advertising.html', 'RERA-compliant advertising', 'What every property ad must show.'],
    ['/guides/best-real-estate-marketing-agencies-in-delhi-ncr.html', 'Best real estate marketing agencies in Delhi NCR', 'Ten agencies compared, including local ones.'],
  ],
}
