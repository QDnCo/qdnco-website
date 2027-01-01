import { SOURCES, cite, pricing, proof, soldPerMonth, table } from './shared.mjs'

const SALES = 19249 // Hyderabad home sales, Jan–Jun 2026 (Knight Frank)
const row = (area, places, share, unsold, quarters, price) => [`<strong>${area}</strong><br>${places}`, `${share}%`, soldPerMonth(SALES, share), unsold, quarters, price]

export const HYDERABAD = {
  slug: 'hyderabad', city: 'Hyderabad', state: 'Telangana',
  title: 'Real Estate Marketing Agency in Hyderabad | QDnCo',
  desc: 'Real estate marketing agency for Hyderabad developers: Meta and Google ads for apartments, villas and plots, TG RERA-ready creatives. From ₹75,000 a month.',
  card: 'Meta and Google ads for Hyderabad apartments, villas and plots in a year when launches rose 58%, with the TG RERA ad rules.',
  places: ['Hyderabad'],
  answer: 'QDnCo is a real estate marketing agency that runs Meta and Google ads for Hyderabad developers selling apartments, villas and plots. We research your buyers, make the creatives, run campaigns in your own ad accounts and report weekly on lead quality. The fee is <strong>₹75,000–₹1,25,000 a month</strong> plus GST. Ad spend is separate. We work from Bengaluru.',
  facts: [
    ['+58%', 'new homes launched in Hyderabad in 2026 (Anarock)'],
    ['+12%', 'homes sold in 2026, the fastest growth of the top seven cities'],
    ['45%', 'of sales are homes priced ₹1–2 crore (Knight Frank)'],
    ['₹75K–₹1.25L', 'our monthly fee, plus GST'],
  ],
  jump: [['market', 'Market'], ['areas', 'Areas'], ['west', 'West Hyderabad'], ['plots-villas', 'Plots & villas'], ['tg-rera', 'TG RERA'], ['services', 'Services'], ['pricing', 'Pricing'], ['faq', 'FAQ']],
  body: `<h2 id="market">Hyderabad launched far more homes than it sold in 2026</h2>
<p>Sales were good. Supply was enormous. ${cite(SOURCES.anarock2026, 'Anarock')} counted about 68,420 new homes launched in Hyderabad in 2026, up 58% in a year, against about 50,155 sold. That is roughly 18,000 more homes launched than sold. Knight Frank, used for the area table below, counts differently and shows the first half of 2026 closer to balance: 20,466 launched and 19,249 sold.</p>
<p>For your project this means three things:</p>
<ul><li><strong>Your launch will share its month with others.</strong> Buyers will see several similar ads in the same week, and the auction costs more when many projects bid at once.</li><li><strong>“New launch” is not a reason to buy.</strong> The ad needs something the buyer can check: clear title, approvals, density per acre, possession date or the builder’s finished projects.</li><li><strong>Selling takes longer.</strong> Anarock put the time to clear unsold stock at <a href="https://www.siasat.com/hyderabad-real-estate-market-gathers-pace-as-sales-rise-3600747/" rel="noopener">28 months in the September quarter</a>. Plan a campaign for the months after launch, not just the first weekend.</li></ul>
<h2 id="areas">Hyderabad by area: sales, stock and price</h2>
${table(['Area', 'Share of sales', 'Homes sold a month', 'Unsold homes', 'Quarters to sell', 'Example price per sq ft'], [
    row('West', 'Kokapet, Gachibowli, Kondapur, Kukatpally', 63, '36,458', '6.2', 'Kokapet ₹11,179–₹12,500'),
    row('North', 'Kompally, Medchal, Alwal', 17, '8,197', '4.8', 'Kompally ₹6,220–₹6,353'),
    row('South', 'Rajendra Nagar, Shamshabad', 9, '5,745', '8.3', 'Rajendra Nagar ₹6,950–₹7,655'),
    row('East', 'Uppal, LB Nagar, Malkajgiri', 9, '4,104', '4.9', 'LB Nagar ₹7,307–₹7,559'),
    row('Central', 'Banjara Hills, Jubilee Hills, Begumpet', 3, '1,590', '4.5', 'Banjara Hills ₹14,400–₹16,020'),
  ])}
<p class="srcline">Source: ${cite(SOURCES.knightFrank)}. Shares are from the report’s chart and are rounded; its text puts the West at 60%. “Homes sold a month” is our calculation.</p>
<h3 id="west">West Hyderabad: Kokapet, Financial District, Tellapur and Kollur</h3>
<p>About six in ten Hyderabad homes are sold in the west, close to the offices of HITEC City, Gachibowli and the Financial District. So are most of the unsold ones. Towers in Kokapet and Narsingi compete on height, clubhouse and views, and their ads look the same.</p>
<p>We split this market by what the buyer is giving up. A Kokapet buyer pays more to stay near work. A Tellapur or Kollur buyer drives further for a bigger home. Those are two different ads, two landing pages and two budgets, even when one developer owns both projects.</p>
<h3 id="north-east">North and East: Kompally, Medchal, Uppal and LB Nagar</h3>
<p>Stock clears faster here, in under five quarters, and prices are close to half of Kokapet’s. Many buyers already live nearby and are leaving a rented or older flat. Price, loan and distance to school lead the ad. In the east, the working metro lines to Nagole and LB Nagar are a fact you can use today.</p>
<h3 id="south">South: Shamshabad, Rajendra Nagar and the airport side</h3>
<p>South Hyderabad’s share of launches grew from 8% to 11% in a year, but stock takes longest to sell here, at over eight quarters. Much of the interest is investment. Investors compare paperwork, so show approvals, layout permission and dated infrastructure facts rather than growth promises.</p>
<h2 id="price">The ₹1–2 crore home is now the normal Hyderabad home</h2>
<p>Homes priced ₹1–2 crore made up 45% of sales in the first half of 2026. Homes at ₹2–5 crore grew from 18% to 23%. Homes under ₹50 lakh were just 3%. A household spending this much usually involves two earners and often parents, and it rarely decides on one visit.</p>
<p>Your follow-up should match. We build the sequence with your sales team: a call within minutes, the floor plan and cost sheet on WhatsApp, a weekend slot for the family, then a second conversation about loans and paperwork. See our <a href="/guides/whatsapp-follow-up-real-estate-leads.html">WhatsApp follow-up guide</a>.</p>
<h2 id="plots-villas">Marketing plots and villas around Hyderabad</h2>
<p>Plots and villas are a large part of what is advertised around the Outer Ring Road, and they need a different campaign from apartments.</p>
${table(['', 'Apartments', 'Villas', 'Plots'], [
    ['<strong>First question</strong>', 'What will I pay each month?', 'How many villas, on how many acres?', 'Is the title clear and the layout approved?'],
    ['<strong>Proof to show</strong>', 'Floor plan, possession date, builder record', 'Plot size, built-up area, finished sample villa', 'Layout approval number, survey details, site photos with date'],
    ['<strong>Common waste</strong>', 'Rental and resale searches', 'People with an apartment budget', 'Brokers and sellers of other plots'],
    ['<strong>Visit</strong>', 'Show flat', 'Site and sample villa', 'Site walk with boundary stones marked'],
  ])}
<p>Do not sell a plotted layout as if it were a finished housing project. TG RERA has <a href="https://www.deccanchronicle.com/southern-states/telangana/tg-rera-issues-show-cause-notices-over-pre-launch-ads-without-mandatory-registration-1938951" rel="noopener">pulled up a developer</a> for exactly that. More on <a href="/services/plotted-development-marketing-agency/">plotted development marketing</a>.</p>
<h2 id="tg-rera">TG RERA: what Hyderabad developers are being penalised for</h2>
<p>Telangana’s regulator watches ads closely. Three rules cover most of the trouble:</p>
<ul><li><strong>No pre-launch ads.</strong> TG RERA says projects over 500 square metres, or with more than eight apartments, must be registered before they are advertised. If yours is near either limit, confirm with the authority. Calling it “pre-launch”, “EOI” or “investor offer” changes nothing.</li><li><strong>Show the number clearly.</strong> The TG RERA registration number and the authority’s website belong in the ad, large enough to read. <a href="https://www.deccanchronicle.com/southern-states/telangana/tg-rera-issues-show-cause-notices-over-pre-launch-ads-without-mandatory-registration-1938951" rel="noopener">Notices have gone</a> to developers who printed the number too small.</li><li><strong>Describe what is registered.</strong> If the registration is for a layout, the ad must not present a full residential project.</li></ul>
<p>One developer was <a href="https://telanganatoday.com/tgrera-fines-real-estate-companies" rel="noopener">fined ₹10 lakh</a> in 2026 for marketing two unregistered projects. In a separate warning that year, TG RERA also named agents and advertising platforms, so we ask for the certificate before we build anything that goes live.</p>
<h2 id="services">What our Hyderabad real estate marketing covers</h2>
<ul><li><strong>Research.</strong> Your closest competing projects, their prices and live ads, and the objections buyers raise in reviews and forums.</li><li><strong>Facebook and Instagram ads.</strong> Creatives by buyer type, with qualifying questions on budget, unit type and timeline.</li><li><strong>Google Ads.</strong> Project name, area and unit searches such as “3 bhk in tellapur” or “villas in kompally”, with rental, job and resale searches blocked.</li><li><strong>Lead checks.</strong> A written definition of a qualified lead and a weekly count of how many passed.</li><li><strong>Real estate SEO and branding (optional).</strong> Project and area pages, Google Maps and AI search, quoted separately.</li><li><strong>NRI campaigns.</strong> Run separately by country and calling hours: <a href="/services/nri-real-estate-marketing-agency/">NRI real estate marketing</a>.</li></ul>
<h2 id="budget">A four-month budget, worked out</h2>
<p>This is an example, not a forecast. Suppose you spend ₹1.5 lakh a month on ads. Over four months that is ₹6 lakh. Our fee adds ₹3–5 lakh. The total is ₹9–11 lakh before GST. If that led to ten bookings at ₹1.5 crore each, marketing would have cost about 0.6–0.7% of the ₹15 crore sold.</p>
<p>The useful question is how many bookings would make the spend worthwhile for you, and whether your sales team can handle the visits needed to get there. Our <a href="/tools/real-estate-booking-forecast-calculator.html">booking forecast calculator</a> works it out from your own numbers.</p>
<h2 id="process">How we start</h2>
<ol><li><strong>Free first call.</strong> We ask about registration, land title, pricing, inventory and your sales team. You get a straight answer on whether ads are the right next step.</li><li><strong>Two weeks of groundwork.</strong> Research, positioning, creatives, tracking and a lead definition your sales head signs off.</li><li><strong>Go live.</strong> Campaigns start in your own ad accounts once you approve them.</li><li><strong>Improve every week.</strong> We drop ads that bring weak leads, even when they are cheap, and move the money.</li></ol>
${pricing('Apartments, villas and plots are priced the same way: by the number of campaigns, not by the value of the homes.')}
<h2 id="work">Our track record</h2>
<p>We do not have a published Hyderabad project or a Hyderabad office. Our named projects are in Bangalore, Mysore and Chennai. Bangalore is a useful comparison because both cities sell to technology employees near large office districts, but we would not copy a Bangalore plan into Kokapet without research.</p>
<!-- TODO(vinayak): any Hyderabad project (including agency-account work) we can name here, with our role and any figure we can publish? -->
${proof('Hyderabad')}`,
  faqs: [
    ['How much does real estate marketing cost in Hyderabad?', 'Our fee is ₹75,000–₹1,25,000 a month plus GST for a minimum of four months, covering research, creatives, Meta ads, Google ads and weekly reports. Ad spend is separate; we suggest about ₹1 lakh a month or more. Four months at ₹1.5 lakh in ads comes to roughly ₹9–11 lakh in total before GST.'],
    ['Can I advertise a pre-launch project in Hyderabad?', 'Not before TG RERA registration, if the project needs it. TG RERA says that covers projects over 500 square metres or with more than eight apartments, so confirm with the authority if yours is near either limit. TG RERA treats pre-launch and EOI ads as advertising, and has fined developers for it.'],
    ['What should a real estate ad show under TG RERA?', 'The TG RERA registration number and the authority’s website, large enough to read. The ad must also match what is registered: a registered layout cannot be advertised as a finished housing project.'],
    ['How do I get real estate leads in Hyderabad?', 'Run Meta ads for reach and Google Ads for people already searching your area or project, put price and location in the ad, and keep brokers in a separate campaign. Then call within minutes. Judge the result by qualified leads and site visits.'],
    ['Do you market villas and open plots?', 'Yes. Plots and villas get their own campaigns, creatives and questions. For plots, clear title and layout approval come first in the ad, because that is what buyers ask about first.'],
    ['Which area of Hyderabad has the most buyers?', 'West Hyderabad, with about 60% of home sales in the first half of 2026, according to Knight Frank. It also has about 65% of the city’s unsold homes, so it is the largest market and the most crowded one.'],
    ['Do you have an office in Hyderabad?', 'No. We work from Bengaluru and run the campaigns remotely. Your sales team handles visits, and your ad accounts stay in your name.'],
    ['What cost per lead should I expect in Hyderabad?', 'We have no delivered Hyderabad figure to publish. Cost depends on area, price, competition that month and how many checks the form includes. We agree a test budget and a cost per qualified lead to aim for before launch, and review it weekly.'],
  ],
  related: [
    ['/services/plotted-development-marketing-agency/', 'Plotted development marketing', 'Selling plots on proof, not promises.'],
    ['/services/real-estate-marketing-agency-bangalore/', 'Real estate marketing in Bangalore', 'Where most of our named projects are.'],
    ['/answers/should-i-advertise-before-rera.html', 'Can I advertise before RERA registration?', 'What you can prepare while you wait.'],
    ['/services/real-estate-project-launch-marketing/', 'Project launch marketing', 'Before, during and after launch day.'],
    ['/guides/best-real-estate-marketing-agencies-in-hyderabad.html', 'Best real estate marketing agencies in Hyderabad', 'Eight agencies compared, including local ones.'],
  ],
}
