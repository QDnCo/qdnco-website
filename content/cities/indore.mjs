import { SOURCES, cite, pricing, proof, table } from './shared.mjs'

// TODO(vinayak): any Indore project (including agency-account work) we can name here, with our role and any figure we can publish?
const METRO = 'https://en.wikipedia.org/wiki/Indore_Metro'
const rate = (area, price) => `<a href="https://www.squareyards.com/property-rates/${area}-indore" rel="noopener">${price}</a>`

export const INDORE = {
  slug: 'indore', city: 'Indore', state: 'Madhya Pradesh',
  title: 'Real Estate Marketing Agency in Indore | QDnCo',
  desc: 'Real estate marketing agency for Indore builders and colonisers: Meta and Google ads for townships, plots and flats, built for visits. From ₹75,000 a month.',
  card: 'Meta and Google ads for Indore townships, plots and flats, planned around site visits and the papers buyers ask for.',
  places: ['Indore'],
  answer: 'QDnCo is a real estate marketing agency that runs Meta and Google ads for Indore builders and colonisers selling townships, plots and flats. We plan the campaign around site visits, make the creatives, run everything in your own ad accounts and review the results with you each week. The fee is <strong>₹75,000–₹1,25,000 a month</strong> plus GST, with ad spend separate. We work from Bengaluru.',
  facts: [
    ['Lowest', 'unsold stock among ten tier-2 cities compared by Crisil'],
    ['20%+', 'of supply is priced above ₹2 crore'],
    ['16 stations', 'on the working metro line since September 2026'],
    ['₹75K–₹1.25L', 'our monthly fee, plus GST'],
  ],
  jump: [['market', 'Market'], ['trust', 'Plots & trust'], ['areas', 'Areas'], ['metro', 'Metro'], ['visits', 'Site visits'], ['mp-rera', 'MP RERA'], ['services', 'Services'], ['pricing', 'Pricing'], ['faq', 'FAQ']],
  body: `<h2 id="market">Indore is a small market with little unsold stock and big homes</h2>
<p>${cite(SOURCES.crisil2026, 'Crisil compared ten tier-2 cities')} in July 2026, including Jaipur, Lucknow, Surat and Nagpur. Indore stood out in several ways:</p>
${table(['Crisil’s comparison', 'Where Indore stands among the ten', 'What it means for your marketing'], [
    ['Unsold stock', '<strong>Lowest</strong>', 'You are not fighting a mountain of old stock. A clear launch can be heard.'],
    ['Time to sell current stock', 'Second shortest, after Nashik', 'Plan for speed: calls, visits and papers ready from day one.'],
    ['Total demand', 'Lowest', 'The audience is limited. The same ad gets tired quickly, so creatives must change often.'],
    ['Average home size', 'Second largest, after Bhubaneswar', 'Buyers expect space. Show room sizes, not only the number of bedrooms.'],
    ['Supply above ₹2 crore', 'More than 20% of supply', 'A premium buyer exists here, and needs a separate campaign.'],
  ])}
<p>Crisil also says bigger homes and rising prices have pushed the average home above ₹1 crore in Indore. That shrinks the group of people who can buy. ${cite(SOURCES.nhb2026, 'Bank valuations')} tell a gentler story: ₹5,037 per sq ft of carpet area in June 2026, up 5.8% in a year. New projects are priced well above the homes people already own, and your ads have to explain that gap.</p>
<h2 id="trust">Selling plots in Indore starts with trust</h2>
<p>Land is how many Indore families save. It is also where buyers fear being cheated, because illegal colonies are a public issue across the state. In February 2026 the urban development minister <a href="https://www.amarujala.com/madhya-pradesh/bhopal/state-government-will-soon-take-major-action-regarding-problem-of-illegal-colonies-in-madhya-pradesh-2026-02-27" rel="noopener">told the state assembly</a> that a strict law against them would come within three months. We have not confirmed what has happened to it since, so ask your lawyer.</p>
<p>An honest coloniser can turn this into an advantage. Put the proof where others put slogans:</p>
<ul><li><strong>The approvals, by name.</strong> Town and Country Planning (T&amp;CP) layout, land-use diversion, colony development permission and the RERA number.</li><li><strong>The work, by date.</strong> Roads, drainage, water and electricity, photographed this month.</li><li><strong>The land, by pin.</strong> A map location that opens at the gate, not at a landmark four kilometres away.</li><li><strong>The price, in full.</strong> Plot rate, development charges, registry cost and anything extra.</li></ul>
<p>Fewer people will fill the form. Those who do have already passed the question that usually ends the sale. This is the idea behind our <a href="/services/plotted-development-marketing-agency/">plotted development marketing</a>.</p>
<h3 id="flats">If you sell flats, explain the flat</h3>
<p>Crisil found that many Indore home loans go to self-built homes, renovation and resale. A flat buyer here is often the first in the family to choose one. Talk about security, lifts, maintenance cost and parking in plain words. Show a family using the home, not only the lobby.</p>
<h2 id="areas">Where you are selling changes the message</h2>
${table(['Area', 'Average asking price per sq ft', 'What is usually sold', 'Lead with'], [
    ['<strong>Nipania</strong>', rate('nipania', '₹6,350'), 'Larger flats and villas', 'Room sizes, finish, who else lives there'],
    ['<strong>Vijay Nagar</strong>', `${rate('vijay-nagar', '₹5,300')} for flats`, 'Flats close to offices and shops', 'Walkable daily life and the metro'],
    ['<strong>Ujjain Road</strong>', `${rate('ujjain-road', '₹4,250')} for flats`, 'Flats, villas and plots', 'Road access today and what is already built'],
    ['<strong>Super Corridor</strong>', rate('super-corridor', '₹4,150'), 'Plots and new flats', 'The working metro and named offices, without growth promises'],
    ['<strong>AB Bypass Road</strong>', `${rate('ab-bypass-road', '₹3,850')} for flats`, 'Townships and gated colonies', 'Open space, drive time at 9 am and at 7 pm'],
    ['<strong>Rau</strong>', rate('rau', '₹3,000'), 'First homes and plots', 'Total price, EMI, bus and road links'],
  ])}
<p class="srcline">Source: Square Yards averages, read on 1 January 2027. They are asking prices, not sale prices. The last two columns are our planning view.</p>
<h2 id="metro">The metro is now something you can show</h2>
<p>For years the Indore metro was a promise in property ads. That has changed. The first 6 km opened in May 2025. On 5 September 2026 another 11 km opened, so trains now run on about <a href="${METRO}" rel="noopener">17 km with 16 stations</a>, from Gandhi Nagar along the Super Corridor to Malviya Nagar Chauraha, near Vijay Nagar.</p>
<p>If your project is close to one of those stations, film the walk from the platform to your gate and put the minutes on screen. If it is near a station on the rest of the line, towards Palasia, Rajwada and the airport, call it “under construction”. The difference matters to the buyer and to RERA.</p>
<h2 id="visits">Plan for site visits, because Indore buyers want to see the land</h2>
<p>Most colonies are a drive from the city. The campaign is not finished when a form is filled. It is finished when the family is standing on the plot. Compare two campaigns, using made-up numbers:</p>
${table(['', 'Campaign A: cheap leads', 'Campaign B: price and papers in the ad'], [
    ['Ad spend', '₹1,00,000', '₹1,00,000'],
    ['Leads', '400 at ₹250', '160 at ₹625'],
    ['Site visits', '16', '32'],
    ['<strong>Cost of one visit</strong>', '<strong>₹6,250</strong>', '<strong>₹3,125</strong>'],
  ])}
<p>Campaign A looks better in the ad account. Campaign B is better for your business, and your team made 240 fewer calls. So we report visits, not only leads. To get more of them:</p>
<ul><li><strong>Offer two fixed slots,</strong> such as Saturday at 11 and Sunday at 4, instead of “come any time”.</li><li><strong>Send the pin, a photo of the gate and the name of the person who will meet them.</strong></li><li><strong>Confirm the evening before.</strong> One short call saves an empty Sunday.</li><li><strong>Invite the whole family.</strong> The person who filled the form is rarely the only one who decides.</li></ul>
<p>Work out your own numbers with the <a href="/tools/real-estate-booking-forecast-calculator.html">booking forecast calculator</a>.</p>
<h2 id="mp-rera">MP RERA: what we could confirm, and what we could not</h2>
<p>The central law applies in Madhya Pradesh as it does everywhere. An ad must carry the <a href="https://rera.mohua.gov.in/key-features-of-RERA.html" rel="noopener">project’s RERA registration number</a> and the website of the authority, <a href="https://www.rera.mp.gov.in/" rel="noopener">MP RERA</a>. A project that needs registration cannot be advertised before it has it, even as “pre-launch” or “coming soon”. That includes plotted colonies.</p>
<p>We looked for a Madhya Pradesh order on font size, position or QR codes, as Maharashtra and West Bengal have, and did not find one as of 1 January 2027. So we use the stricter habit: the number and website at the top right, large enough to read on a phone, with a QR code on print and hoardings. It costs nothing and answers the trust question at the same time.</p>
<h2 id="services">What you get from us as your real estate marketing company in Indore</h2>
<ul><li><strong>Campaign plan.</strong> Who you are selling to, what they compare you with and three or four messages to test.</li><li><strong>Facebook and Instagram ads.</strong> For plots, flats and premium homes, each in its own campaign.</li><li><strong>Google Ads.</strong> For people searching “plots in super corridor indore”, “3 bhk in nipania” or your colony’s name.</li><li><strong>Creatives in Hindi and English.</strong> Statics and reels are included in the fee, and changed often because the city’s audience is small.</li><li><strong>Lead checks.</strong> Budget, area, purpose and timing, in a weekly sheet you can read in five minutes.</li><li><strong>Google Maps and SEO (optional).</strong> Useful here, because people search the colony’s name and then drive out. Quoted separately.</li></ul>
<h2 id="process">How we start</h2>
<ol><li><strong>Free call.</strong> Your project, its approvals, what is left to sell and who answers the phone.</li><li><strong>Papers before pictures.</strong> We ask for approvals and the RERA certificate before we design anything.</li><li><strong>Two weeks of research and creative work.</strong> You approve each ad.</li><li><strong>Launch in your own accounts.</strong> The data stays with you if we ever part.</li><li><strong>A weekly call.</strong> Visits first, then leads, then spend.</li></ol>
${pricing('One fee covers Facebook, Instagram and Google for your Indore project. For a small colony with a very small ad budget, a local agency will usually suit you better.')}
<h2 id="work">What we can show you today</h2>
<p>We have no published Indore project and no Indore office. Our named projects are in Bangalore, Mysore and Chennai. We can show you a real weekly report, the ads behind it and how we decide to stop one. We cannot show you an Indore result yet. Local firms on our <a href="/guides/best-real-estate-marketing-agencies-in-indore.html">list of Indore agencies</a> may be able to, so ask them.</p>
${proof('Indore')}`,
  faqs: [
    ['What does a real estate marketing company in Indore cost?', 'We charge ₹75,000–₹1,25,000 a month plus GST, by number of campaigns, for a minimum of four months. That covers planning, creatives, Meta ads, Google ads, lead checks and a weekly review. You pay the platforms for ads directly, and we suggest about ₹1 lakh a month or more.'],
    ['How do I market a plotted colony in Indore?', 'Put the approvals, the plot size, the full price and the exact location in the ad. Show dated photos of roads and drainage. Then work on visits: fixed slots, a pin that opens at the gate and a confirmation call the evening before.'],
    ['Which metro stations are open in Indore?', 'Sixteen stations on about 17 km, from Gandhi Nagar along the Super Corridor to Malviya Nagar Chauraha, since 5 September 2026. The rest of the line, towards Palasia, Rajwada and the airport, is not open. Check again before you print, because this will change.'],
    ['Can I advertise a colony before MP RERA registration?', 'Not if the project needs registration. Under the RERA Act you cannot advertise, book or sell it first, and calling it a pre-launch does not change that. You can use the time to prepare research, creatives and papers.'],
    ['Is there demand for homes above ₹2 crore in Indore?', 'Developers think so. Crisil found that more than 20% of Indore’s supply is priced above ₹2 crore. The number of buyers is small, so the campaign should be small too, with private visits and a senior person on the phone.'],
    ['Why do my Indore ads bring leads but no visits?', 'Usually one of four things: the price or location was missing from the ad, the call came a day late, no fixed visit time was offered, or the form was too easy to fill. Check the last thirty leads against those four before you change agency.'],
    ['Do you make ads in Hindi?', 'Yes, in simple Hindi and English. Your team approves every line, and we compare which language brings more visits for your project.'],
    ['Do you have an office in Indore?', 'No. We work from Bengaluru, on calls and shared reports. Your team meets the buyers at the site. If you want an agency that can attend on weekends, choose a local one.'],
  ],
  related: [
    ['/guides/best-real-estate-marketing-agencies-in-indore.html', 'Best real estate marketing agencies in Indore', 'Local agencies compared, including what each is good at.'],
    ['/answers/how-to-market-a-plotted-development.html', 'How do I market a plotted development?', 'The short version.'],
    ['/answers/should-i-advertise-before-rera.html', 'Can I advertise before RERA registration?', 'What you can prepare while you wait.'],
    ['/answers/what-is-a-good-cost-per-site-visit.html', 'What is a good cost per site visit?', 'A better number to watch than cost per lead.'],
    ['/services/real-estate-marketing-agency-jaipur/', 'Real estate marketing agency in Jaipur', 'Another city where plots compete with flats.'],
  ],
}
