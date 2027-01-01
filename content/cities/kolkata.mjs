import { SOURCES, cite, pricing, proof, soldPerMonth, table } from './shared.mjs'

// TODO(vinayak): any Kolkata project (including agency-account work) we can name here, with our role and any figure we can publish?
const SALES = 8368 // Kolkata home sales, Jan–Jun 2026 (Knight Frank)
const row = (area, places, share, unsold, change, quarters) => [`<strong>${area}</strong><br>${places}`, `${share}%`, soldPerMonth(SALES, share), unsold, change, quarters]
const WBRERA_ORDER = 'https://www.livelaw.in/pdf_upload/wbrera-notification-regarding-advartisementcrdownload-532985.pdf'

export const KOLKATA = {
  slug: 'kolkata', city: 'Kolkata', state: 'West Bengal',
  title: 'Real Estate Marketing Agency in Kolkata | QDnCo',
  desc: 'Real estate marketing agency for Kolkata, New Town and Howrah developers: Meta and Google ads by area and budget, WBRERA-ready creatives. From ₹75,000 a month.',
  card: 'Meta and Google ads for Kolkata, New Town and Howrah projects, planned around where unsold homes are piling up and where they are running out.',
  places: ['Kolkata', 'New Town', 'Howrah'],
  answer: 'QDnCo is a real estate marketing agency that runs Meta and Google ads for developers in Kolkata, New Town and Howrah. We research your buyers, make the creatives, run campaigns in your own ad accounts and check lead quality with your sales team every week. The fee is <strong>₹75,000–₹1,25,000 a month</strong> plus GST, with ad spend separate. We work from Bengaluru.',
  facts: [
    ['51%', 'of Kolkata’s unsold homes are in Rajarhat and New Town'],
    ['2.1 quarters', 'to sell today’s stock in South Kolkata'],
    ['74%', 'of homes sold cost under ₹1 crore'],
    ['₹75K–₹1.25L', 'our monthly fee, plus GST'],
  ],
  jump: [['market', 'Market'], ['areas', 'Areas'], ['new-town', 'New Town & Rajarhat'], ['south', 'South Kolkata'], ['budget', 'Budgets'], ['wbrera', 'WBRERA'], ['services', 'Services'], ['pricing', 'Pricing'], ['faq', 'FAQ']],
  body: `<h2 id="market">Kolkata has fewer unsold homes than before, but half of them are in one place</h2>
<p>Kolkata is a steady market, not a booming one. ${cite(SOURCES.knightFrank, 'Knight Frank')} counted 8,368 homes sold in the first half of 2026, up 3% in a year, and 7,316 launched, down 5%. Unsold stock fell 9% to 18,578 homes, the lowest level in its records. ${cite(SOURCES.anarock2026, 'Anarock')}, which counts differently, put the full year at about 15,735 sold, down 2%.</p>
<p>The city average hides the important part. Rajarhat and New Town hold 9,467 of those unsold homes, about half of the total, but make a quarter of the sales. Most other areas are short of stock. So the first question for your campaign is which of these two markets you are in.</p>
<h2 id="areas">Kolkata by area: what sells and what waits</h2>
${table(['Area', 'Share of sales', 'Homes sold a month', 'Unsold homes', 'Change in a year', 'Quarters to sell'], [
    row('South', 'Behala, Garia, Narendrapur, Tollygunge, Ballygunge', 37, '3,165', '−30%', '2.1'),
    row('Rajarhat', 'New Town, Rajarhat, Chinar Park', 25, '9,467', '+7%', '<strong>9.0</strong>'),
    row('North', 'BT Road, Jessore Road, Lake Town, Barasat', 22, '3,712', '−29%', '4.1'),
    row('West', 'Howrah, Uttarpara, Dankuni, Kona Expressway', 9, '436', '−53%', '1.1'),
    row('East', 'Salt Lake, Kankurgachi, Beliaghata, EM Bypass east', 4, '489', '+127%', '2.6'),
    row('Central', 'Park Street, Elgin Road, Camac Street', 3, '1,309', '+103%', '11.1'),
  ])}
<p class="srcline">Source: ${cite(SOURCES.knightFrank)}. “Homes sold a month” is our calculation from its totals.</p>
<h3 id="new-town">New Town and Rajarhat: the most choice, so the hardest comparison</h3>
<p>At the current pace it would take nine quarters to sell what is already on the market here. Buyers can compare a dozen towers in one weekend, at prices from about ₹3,800 to ₹8,350 per sq ft. An ad that says “2 and 3 BHK in New Town” gives them no reason to start with yours.</p>
<p>We look for the one thing a nearby project cannot say: a lower density, a finished earlier phase, a shorter walk to an office gate, or a handover date the buyer can trust. Then we test it against two or three other reasons before the budget goes up.</p>
<h3 id="south">South Kolkata: the biggest market, with little left to sell</h3>
<p>The South makes 37% of sales and has just over two quarters of stock. Prices run from ₹2,800–₹4,850 per sq ft in Narendrapur and ₹3,500–₹5,450 in Behala to ₹8,300–₹22,400 in Ballygunge. Those are different families with different questions, so they need separate campaigns. In Behala and Narendrapur, where prices rose 6–7% in a year, availability and a clear total price are good opening lines.</p>
<h3 id="north-howrah">North Kolkata and Howrah: price first, then the commute</h3>
<p>Madhyamgram starts around ₹2,680 per sq ft and BT Road around ₹3,050. We would plan for families buying a first home of their own. They need the all-in price, the loan amount and the travel time to work. Howrah and the west side have only 436 unsold homes in this data, so a new project there can lead with “homes available now”.</p>
<h3 id="central">Central Kolkata: a small, slow and expensive market</h3>
<p>Park Street homes are priced at ₹14,000–₹22,100 per sq ft, and unsold stock doubled in a year. Mass lead forms do not suit this buyer. A small budget, a private viewing and a senior person on the phone do. See <a href="/services/luxury-real-estate-marketing-agency/">luxury real estate marketing</a>.</p>
<h2 id="budget">Which budgets are buying in Kolkata</h2>
${table(['Price of home', 'Share of sales', 'Unsold homes', 'Quarters to sell', 'What we would test first'], [
    ['Under ₹50 lakh', '38%', '8,036', '4.8', 'Total cost and EMI in the ad, loan check on the first call'],
    ['<strong>₹50 lakh–₹1 crore</strong>', '36%', '6,372', '4.1', 'Location and handover date against the nearest rival'],
    ['₹1–2 crore', '15%', '3,135', '5.6', 'Space, parking and who the neighbours will be'],
    ['₹2–5 crore', '8%', '872', '<strong>2.6</strong>', 'Fewer, better-checked leads and private visits'],
  ])}
<p class="srcline">Source: Knight Frank, January–June 2026.</p>
<p>Homes at ₹2–5 crore are a small group, but their unsold stock fell 30% in a year. If you have larger homes, there are buyers for them. They will not come from the same ad as your 2 BHKs.</p>
<h2 id="metro">Use the metro in your ads, but only the part that runs</h2>
<p>The metro is a real reason to buy in Kolkata, and an easy way to lose trust. Besides the older Blue Line, this is what runs as of 1 January 2027:</p>
<ul><li><strong>Green Line.</strong> Trains run between <a href="https://en.wikipedia.org/wiki/Green_Line_(Kolkata_Metro)" rel="noopener">Howrah Maidan and Salt Lake Sector V</a>, under the river. For a Howrah project this is the strongest metro line to name.</li><li><strong>Yellow Line.</strong> Trains run between <a href="https://en.wikipedia.org/wiki/Yellow_Line_(Kolkata_Metro)" rel="noopener">Noapara and the airport (Jai Hind)</a>. The part towards Barasat is not open.</li><li><strong>Orange Line.</strong> Trains run between <a href="https://en.wikipedia.org/wiki/Orange_Line_(Kolkata_Metro)" rel="noopener">Kavi Subhash (New Garia) and Beleghata</a>. The safety inspection for the next part, to Salt Lake Sector V, was set for 28–29 December 2026. Its New Town stations and its link to the airport are not open.</li><li><strong>Purple Line.</strong> Trains run between <a href="https://en.wikipedia.org/wiki/Purple_Line_(Kolkata_Metro)" rel="noopener">Joka and Majerhat</a>, which helps Behala. The link to Esplanade is still being built.</li></ul>
<p>So Howrah and Behala projects can name a working station today. A New Town project should say “planned” and give no opening date. Check the status again on the day you launch, because this changes quickly.</p>
<h2 id="wbrera">WBRERA ad rules: size and position are written down</h2>
<p>West Bengal is more exact than most states. An <a href="${WBRERA_ORDER}" rel="noopener">order of 7 March 2024</a> covers print, hoardings, social media, WhatsApp, SMS and FM radio:</p>
<ul><li><strong>Position.</strong> The registration number and the WBRERA website go in the top-right corner.</li><li><strong>Size.</strong> The lettering must be at least one-third of the size used for the project name.</li><li><strong>Print.</strong> The registration block must be at least 20% of the length and breadth of the ad.</li><li><strong>Record.</strong> Every ad is to be uploaded in the project’s quarterly update on the WBRERA portal.</li></ul>
<p>The order allows a penalty of up to 5% of the project’s estimated cost. Advertising before registration is a separate offence. WBRERA <a href="https://www.millenniumpost.in/bengal/inviting-buyers-sans-registration-wbrera-fines-promoter-rs-55k-603170" rel="noopener">fined a developer ₹55,000</a> for a hoarding that invited bookings for an unregistered project. The authority also lists a July 2024 order on the same subject, which we have not been able to read, so check its <a href="https://rera.wb.gov.in/notification.php" rel="noopener">notifications page</a> before you print.</p>
<p>We keep a dated folder of every creative, so your quarterly upload is ready when it is due.</p>
<h2 id="services">Real estate digital marketing services for Kolkata projects</h2>
<ul><li><strong>Lead generation on Facebook and Instagram.</strong> Campaigns by area and budget, with questions that check budget, location and timing.</li><li><strong>Google Ads.</strong> Searches such as “3 bhk flat in new town kolkata” or your project’s name, with rental, job and resale searches blocked.</li><li><strong>Creatives.</strong> Statics and reels are part of the fee. We write in English. Bengali lines need a local writer, and we would rather say so than send you a translation.</li><li><strong>Real estate SEO in Kolkata (optional).</strong> Pages for your project, area and price searches, Google Maps and AI search, quoted separately. <a href="/guides/real-estate-seo-and-geo-for-developers.html">How SEO works for developers</a>.</li><li><strong>NRI campaigns.</strong> Separate budgets and calling hours by country: <a href="/services/nri-real-estate-marketing-agency/">NRI real estate marketing</a>.</li></ul>
<h3>What a local partner should do</h3>
<p>Puja-season events, hoardings, newspaper ads and channel partner meets need people in the city. If those are the main part of your plan, hire a Kolkata agency first. Our <a href="/guides/best-real-estate-marketing-agencies-in-kolkata.html">list of Kolkata agencies</a> is a fair place to start, and we can work beside one of them.</p>
<h2 id="process">From first call to weekly review</h2>
<ol><li><strong>Free call.</strong> We ask for your price sheet, homes left by size, WBRERA registration and last month’s leads.</li><li><strong>Research.</strong> The projects your buyer will visit on the same weekend, their prices and their live ads.</li><li><strong>Lead definition.</strong> You and we write down what counts as a qualified lead, so nobody argues about it later.</li><li><strong>Launch after about two weeks.</strong> Campaigns run from your accounts and start when you approve them.</li><li><strong>Weekly review.</strong> Spend, qualified leads, visits, and what we changed because of them.</li></ol>
${pricing('One fee covers Facebook, Instagram and Google. It goes up with the number of campaigns, not with the number of leads or the price of your homes.')}
<h2 id="work">Our work so far, and what is missing from it</h2>
<p>We have no published Kolkata project and no Kolkata office. Our named projects are in Bangalore, Mysore and Chennai. What carries over is the method: research first, several reasons to buy tested together, and a weekly count of useful leads. The prices, areas and language are yours, and we start those from zero.</p>
${proof('Kolkata')}`,
  faqs: [
    ['How much does a real estate marketing agency cost in Kolkata?', 'Our fee is ₹75,000–₹1,25,000 a month plus GST, by number of campaigns, for a minimum of four months. Creatives, Facebook, Instagram and Google ads and weekly reports are included. You pay the ad spend straight to the platforms, and we suggest about ₹1 lakh a month or more.'],
    ['Which part of Kolkata sells the most homes?', 'South Kolkata, with 37% of sales in the first half of 2026, followed by Rajarhat and New Town with 25% and the North with 22%, according to Knight Frank. South Kolkata would sell its current stock in about two quarters. Rajarhat and New Town would need nine.'],
    ['How do I sell a project in New Town when there is so much competition?', 'Start from the comparison. List the projects your buyer will visit on the same day, find one true advantage they do not have, and put it with the price in the ad. Then track visits by campaign and move money to the message that brings people to the site.'],
    ['What must a real estate ad show under WBRERA?', 'The project’s registration number and the WBRERA website, in the top-right corner, in letters at least one-third the size of the project name. In print, the block must be at least 20% of the ad’s length and breadth. The rules also cover WhatsApp, SMS, social media and radio.'],
    ['Do you make Bengali ads?', 'We do not write Bengali copy in-house. We write in English and can run Bengali ads that you or a local writer supply and approve. If most of your buyers need Bengali, a Kolkata agency may be the better first hire.'],
    ['Do you offer real estate SEO services in Kolkata?', 'Yes, as an optional service quoted separately from the ads. It covers pages for your project, area and price searches, your Google Maps profile and AI search. SEO takes months, so it supports a launch campaign and does not replace one.'],
    ['Can you run ads for a Howrah or Barasat project?', 'Yes. Those projects get their own research and campaigns, because the price, the commute and the buyer are different from New Town or South Kolkata. Loan eligibility and the all-in price usually come first.'],
    ['What cost per lead should I expect in Kolkata?', 'We have no delivered Kolkata figure to publish. It depends on area, price and how many checks the form has. We agree a test budget before launch and judge it on cost per qualified lead and cost per site visit.'],
  ],
  related: [
    ['/guides/best-real-estate-marketing-agencies-in-kolkata.html', 'Best real estate marketing agencies in Kolkata', 'Seven agencies compared, including local ones.'],
    ['/services/real-estate-lead-generation-agency/', 'Real estate lead generation', 'How we screen leads before your team calls.'],
    ['/answers/how-to-increase-site-visits-real-estate.html', 'How to increase site visits', 'For projects with leads but few visitors.'],
    ['/guides/rera-compliant-advertising.html#by-state', 'RERA ad rules by state', 'West Bengal beside seven other states.'],
    ['/services/real-estate-marketing-agency-mumbai/', 'Real estate marketing agency in Mumbai', 'Another city where the area decides the plan.'],
  ],
}
