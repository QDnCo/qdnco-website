import { SOURCES, cite, pricing, proof, soldPerMonth, table } from './shared.mjs'

const SALES = 47355 // Mumbai region home sales, Jan–Jun 2026 (Knight Frank)
const row = (area, places, share, unsold, quarters, price) => [`<strong>${area}</strong><br>${places}`, `${share}%`, soldPerMonth(SALES, share), unsold, quarters, price]

export const MUMBAI = {
  slug: 'mumbai', city: 'Mumbai', state: 'Maharashtra',
  title: 'Real Estate Marketing Agency in Mumbai | QDnCo',
  desc: 'Real estate marketing agency for Mumbai, Navi Mumbai and Thane developers: Meta and Google ads, MahaRERA-ready creatives, data by area. From ₹75,000 a month.',
  card: 'Meta and Google ads for Mumbai, Navi Mumbai and Thane projects, with sales and unsold stock by area and the MahaRERA ad rules.',
  places: ['Mumbai', 'Navi Mumbai', 'Thane'],
  answer: 'QDnCo is a real estate marketing agency that runs Meta and Google ads for developers in Mumbai, Navi Mumbai and Thane. We research your area, make the creatives, run campaigns in your own ad accounts and report every week on lead quality. The fee is <strong>₹75,000–₹1,25,000 a month</strong> plus GST. Ad spend is separate. We work from Bengaluru.',
  facts: [
    ['47,355', 'homes sold in the Mumbai region, January–June 2026 (Knight Frank)'],
    ['64%', 'of those sales were in the outer suburbs and Navi Mumbai'],
    ['₹75K–₹1.25L', 'our monthly fee, plus GST'],
    ['₹50,000', 'the most MahaRERA can fine for a badly labelled ad'],
  ],
  jump: [['areas', 'Areas'], ['navi-mumbai', 'Navi Mumbai'], ['thane', 'Thane'], ['redevelopment', 'Redevelopment'], ['maharera', 'MahaRERA'], ['pricing', 'Pricing'], ['faq', 'FAQ']],
  body: `<h2 id="areas">Which part of Mumbai are you selling in?</h2>
<p>A buyer comparing flats in Dombivli and a buyer comparing flats in Worli have almost nothing in common, so one “Mumbai” campaign wastes money on both. This table shows where homes are selling and where unsold stock is piling up.</p>
${table(['Area', 'Share of sales', 'Homes sold a month', 'Unsold homes', 'Quarters to sell', 'Example price per sq ft'], [
    row('Peripheral Central Suburbs', 'Kalyan, Dombivli, Ambernath', 23, '1,427', '1.0', 'Dombivli ₹9,443–₹9,527'),
    row('Peripheral Western Suburbs', 'Vasai, Virar, Bhayandar', 21, '7,443', '1.6', 'Virar ₹7,950–₹8,066'),
    row('Navi Mumbai', 'Kharghar, Panvel, Ulwe, Vashi', 20, '34,837', '8.1', 'Kharghar ₹10,500–₹12,351'),
    row('Western Suburbs', 'Andheri, Goregaon, Borivali', 15, '37,412', '10.8', 'Goregaon ₹26,078–₹27,340'),
    row('Central Suburbs', 'Chembur, Ghatkopar, Mulund', 10, '28,046', '10.6', 'Mulund ₹23,062–₹23,182'),
    row('Thane', 'Ghodbunder Road, Majiwada', 8, '36,116', '17.4', 'Ghodbunder Road ₹12,183–₹12,307'),
    row('Central Mumbai', 'Worli, Lower Parel, Dadar', 2, '7,990', '16.2', 'Lower Parel ₹32,671–₹35,730'),
    row('South Mumbai', 'Malabar Hill, Colaba', 1, '4,750', '15.1', 'Tardeo ₹82,510–₹84,014'),
  ])}
<p class="srcline">Source: ${cite(SOURCES.knightFrank)}. “Homes sold a month” is our calculation from its totals. “Quarters to sell” is how long today’s unsold homes would last at the average sales pace of the last eight quarters, so it can differ from the January–June figure.</p>
<p><strong>How to use it.</strong> Where stock clears in one or two quarters, buyers decide quickly and price leads the ad. Where it would take ten or more, your buyer is choosing between many similar projects, so the ad has to say what yours has that the next one does not.</p>
<h3 id="western-suburbs">Western and Central Suburbs: compare with the building next door</h3>
<p>From Andheri to Borivali and Chembur to Mulund, many buyers already live nearby and want a bigger or newer home. They know the area better than any ad does. We keep the targeting tight around the project, lead with the exact carpet area and the walk to the station or metro, and put the full cost in front of them early. Prices rose 7% in Borivali and 6% in Andheri in a year, so an old price sheet loses trust fast.</p>
<h3 id="outer-suburbs">Kalyan, Dombivli, Vasai and Virar: monthly cost and travel time</h3>
<p>These two belts sell more homes than anywhere else in the region. Many buyers are leaving a rented flat, so the questions are the monthly EMI, the train time and the possession date. Leads are easier to get here and easier to waste: calling speed and loan eligibility checks matter more than a clever film.</p>
<h3 id="south-central">South and Central Mumbai: a small audience that needs a private conversation</h3>
<p>Together these areas sold roughly 240 homes a month. A campaign here should expect few enquiries and spend its effort on checking them. We cover the approach on our <a href="/services/luxury-real-estate-marketing-agency/">luxury real estate marketing</a> page.</p>
<h2 id="navi-mumbai">Real estate marketing in Navi Mumbai: sell the commute that exists today</h2>
<p>Navi Mumbai’s share of regional sales rose from 18% to 20% in a year, and 21% of new launches were here. Two things changed the pitch. The Atal Setu sea link cut the drive to South Mumbai, and <a href="https://en.wikipedia.org/wiki/Navi_Mumbai_International_Airport" rel="noopener">Navi Mumbai International Airport</a> started flights on 25 December 2025. Panvel prices rose 9% in a year.</p>
<p>Every project in Panvel, Ulwe and Kharghar now says “near the airport”. That line no longer separates you. What does:</p>
<ul><li><strong>Real travel times</strong> from the project gate to named offices, at the hour people leave for work.</li><li><strong>Two campaigns, not one.</strong> Families who will live there ask about schools, water and the station. Investors ask about rent and resale. Mixed together, you cannot tell which one is working.</li><li><strong>Only open infrastructure in the headline.</strong> Planned metro lines go lower down, labelled as planned, with the source.</li></ul>
<h2 id="thane">Real estate marketing in Thane: standing out among 36,000 unsold homes</h2>
<p>Thane has about as many unsold homes as Navi Mumbai but sells fewer than half as many a month. Much of that competition sits along Ghodbunder Road, Kolshet Road and Pokhran Road, in large gated projects that look alike in a feed.</p>
<p>So we start with a comparison sheet: your five closest projects, their carpet areas, all-in prices, possession dates and live ads. The campaign is built on the one or two points where you clearly win. If there is no such point, we tell you before you spend on media, because more ads will not fix it.</p>
<h2 id="redevelopment">Marketing a redevelopment project</h2>
<p>In the older suburbs, much of the new supply is a society being rebuilt. Buyers like the location and worry about the rest. A good redevelopment campaign answers these on the page, before the sales call:</p>
<ul><li>How many homes go to existing members and how many are for sale</li><li>Which floors, views and parking spaces the sale homes really get</li><li>What monthly maintenance is likely to be in a small building with lifts and a podium</li><li>Which approvals are in place, and the possession date filed with MahaRERA</li><li>How the price compares with a resale flat on the same road</li></ul>
<p>With only a few dozen homes to sell, you need a few serious buyers, not thousands of leads. A 2–3 km radius and strong Google search coverage usually make more sense than city-wide reach.</p>
<h2 id="maharera">MahaRERA rules your ads must follow</h2>
<p>Maharashtra has some of the strictest ad rules in India. Under an order dated <a href="https://www.freepressjournal.in/mumbai/maharera-mandates-prominent-display-of-regulatory-details-in-real-estate-ads" rel="noopener">8 April 2025</a>, every project ad must show:</p>
<ul><li>The MahaRERA registration number, the MahaRERA website address and the project’s QR code</li><li>All three in the top-right part of the ad, in a colour that stands out</li><li>The number and website in a font at least as large as your largest contact detail</li></ul>
<p>It covers social media and WhatsApp as well as newspapers and hoardings. The fine is up to ₹50,000, with ten days to correct the ad. We design these into the creative template from the start, so a resized story or reel cover does not lose them. Nothing runs before registration, EOI campaigns included: <a href="/answers/should-i-advertise-before-rera.html">what you can do while registration is pending</a>.</p>
<h2 id="services">What we do for Mumbai developers</h2>
<h3 id="google-meta-ads">Google Ads and Meta ads for real estate in Mumbai</h3>
<p>Facebook and Instagram reach people before they search. Google catches them when they do. For a Kharghar project that means separate ad groups like these:</p>
${table(['What the buyer types', 'What it tells you', 'Where the ad should land'], [
    ['“2 bhk in kharghar new project”', 'Ready to compare', 'Price, carpet area and plan for the 2 BHK only'],
    ['“kharghar vs panvel for investment”', 'Still choosing an area', 'An honest area comparison, then the project'],
    ['“[your project name] price”', 'Already interested', 'The project page, above portals and brokers bidding on your name'],
    ['“flat on rent kharghar”', 'Not a buyer', 'Blocked as a negative keyword'],
  ])}
<p>These are examples of intent, not search volumes. More on both channels: <a href="/services/google-ads-real-estate/">Google Ads for real estate</a> and <a href="/services/meta-ads-real-estate-bangalore/">Meta ads for real estate</a>.</p>
<h3>Advertising creatives and project branding</h3>
<p>The monthly fee includes the ad creatives your campaigns need: statics and reels, each built on a different reason to buy. Project positioning is part of Month 1. A full brand identity, brochure or film shoot is quoted separately.</p>
<h3>Lead quality, agreed in writing</h3>
<p>Before launch we write down with your sales team what counts as a qualified lead. Each week you see how many passed. Here is why that matters, using made-up numbers: ₹1 lakh that buys 300 leads with 10% usable costs ₹3,333 per useful lead. The same ₹1 lakh buying 100 leads with 45% usable costs ₹2,222. The “expensive” campaign is the cheaper one.</p>
<h2 id="process">How the first two months run</h2>
<ol><li><strong>Free first call.</strong> Registration status, price sheet, unsold inventory and how fast your team calls leads back.</li><li><strong>Weeks 1–2.</strong> Buyer and competitor research for your area, positioning, creatives, tracking and lead routing.</li><li><strong>Weeks 3–4.</strong> Campaigns go live after you approve them. Brokers and home buyers are kept in separate campaigns.</li><li><strong>Month 2.</strong> Budget moves towards the ads that bring site visits, and weak ones are stopped.</li></ol>
${pricing('The fee is the same as for our Bangalore clients. There is no Mumbai premium, and no charge for a local office we do not have.')}
<h2 id="work">Our experience, stated plainly</h2>
<p>We have no published Mumbai project yet, and we have no Mumbai office. Our named work is in Bangalore, Mysore and Chennai. What carries over is the method: research, campaign structure, lead checks and reporting. What does not carry over is local knowledge, which is why Month 1 starts with your area.</p>
<!-- TODO(vinayak): any Mumbai, Navi Mumbai or Thane project (including agency-account work) we can name here, with our role and any figure we can publish? -->
${proof('Mumbai')}`,
  faqs: [
    ['How much does a real estate marketing agency cost in Mumbai?', 'QDnCo charges ₹75,000–₹1,25,000 a month plus GST, depending on the number of campaigns, for at least four months. That covers research, creatives, Meta and Google ads and weekly reports. Ad spend is separate and paid by you to the platforms; we recommend about ₹1 lakh a month or more per project.'],
    ['Do you have an office in Mumbai?', 'No. We work from Bengaluru and run Mumbai campaigns remotely. Your ad accounts stay in your name, and you speak to the people running the campaigns.'],
    ['Do you market projects in Navi Mumbai and Thane?', 'Yes, as separate markets. Navi Mumbai had 20% of the region’s home sales in the first half of 2026 and Thane 8%, and Thane’s unsold stock would take about twice as long to clear. The message, budget and targeting differ.'],
    ['What is the cost per lead for real estate in Mumbai?', 'We have no delivered Mumbai figure to publish, so we will not quote one as a promise. It depends on the area, the price and how strictly you screen leads. Ask any agency for its cost per qualified lead along with the written definition of “qualified”.'],
    ['What must a real estate ad show under MahaRERA?', 'The MahaRERA registration number, the MahaRERA website address and the project QR code, in the top-right part of the ad. The number and website must be at least as large as your contact details. The rule also covers social media and WhatsApp ads.'],
    ['Can we collect EOIs before MahaRERA registration?', 'Not through advertising. Section 3 of the RERA Act bars advertising or inviting bookings for a project that needs registration and does not have it. We can prepare the research, creatives and campaigns meanwhile.'],
    ['Do you market redevelopment projects?', 'Yes. They need a tight radius, strong Google search coverage and clear answers on sale inventory, parking, maintenance and possession. With few homes to sell, lead quality matters far more than volume.'],
    ['Do you also do SEO and social media for real estate in Mumbai?', 'Yes, both are optional and quoted separately. Ads bring enquiries within days of going live, while SEO takes months, so most launches start with ads and add SEO for the project or developer name.'],
  ],
  related: [
    ['/services/real-estate-marketing-agency-pune/', 'Real estate marketing agency in Pune', 'The same state rules, a different buyer.'],
    ['/services/nri-real-estate-marketing-agency/', 'NRI real estate marketing', 'Reaching buyers in the Gulf and beyond.'],
    ['/guides/rera-compliant-advertising.html', 'RERA-compliant advertising', 'What every property ad must show.'],
    ['/guides/how-much-should-a-developer-spend.html', 'How much should a developer spend?', 'Setting a launch budget.'],
    ['/guides/best-real-estate-marketing-agencies-in-mumbai.html', 'Best real estate marketing agencies in Mumbai', 'Nine agencies compared, including local ones.'],
  ],
}
