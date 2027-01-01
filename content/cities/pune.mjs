import { SOURCES, cite, pricing, proof, soldPerMonth, table } from './shared.mjs'

const SALES = 24890 // Pune home sales, Jan–Jun 2026 (Knight Frank)
const row = (area, places, share, launches, unsold, quarters) => [`<strong>${area}</strong><br>${places}`, `${share}%`, `${launches}%`, soldPerMonth(SALES, share), unsold, quarters]

export const PUNE = {
  slug: 'pune', city: 'Pune', state: 'Maharashtra',
  title: 'Real Estate Marketing Agency in Pune | QDnCo',
  desc: 'Real estate marketing agency for Pune and PCMC developers: Meta and Google ads planned by area and price band, MahaRERA-ready creatives. From ₹75,000 a month.',
  card: 'Meta and Google ads for Pune and PCMC projects, planned around which price bands and areas are selling and which are crowded.',
  places: ['Pune', 'Pimpri-Chinchwad'],
  answer: 'QDnCo is a real estate marketing agency that runs Meta and Google ads for developers in Pune and Pimpri-Chinchwad. We study your area and price band, make the creatives, run campaigns in your ad accounts and check lead quality every week. The fee is <strong>₹75,000–₹1,25,000 a month</strong> plus GST, with ad spend separate. We work from Bengaluru.',
  facts: [
    ['+54%', 'more unsold homes priced ₹1–2 crore than a year earlier'],
    ['1.9 quarters', 'to sell today’s stock of ₹50 lakh–₹1 crore homes'],
    ['61%', 'of Pune’s home sales are in the west and east'],
    ['₹75K–₹1.25L', 'our monthly fee, plus GST'],
  ],
  jump: [['price-band', 'Price bands'], ['areas', 'Areas'], ['hinjewadi', 'Hinjewadi & Wakad'], ['kharadi', 'Kharadi & Wagholi'], ['pcmc', 'PCMC'], ['maharera', 'MahaRERA'], ['pricing', 'Pricing'], ['faq', 'FAQ']],
  body: `<h2 id="price-band">In Pune, your price band decides how hard you have to work</h2>
<p>Developers often ask us about the area first. In Pune, look at price first. Homes between ₹50 lakh and ₹1 crore would sell out in under two quarters at the current pace. Homes between ₹1 crore and ₹2 crore have a growing queue of unsold stock behind them.</p>
${table(['Price of home', 'Unsold homes', 'Change in a year', 'Quarters to sell', 'What it means for your campaign'], [
    ['Under ₹50 lakh', '18,999', '−15%', '5.3', 'Loan eligibility decides most sales. Check it on the first call.'],
    ['<strong>₹50 lakh–₹1 crore</strong>', '11,966', '+23%', '<strong>1.9</strong>', 'Strong demand. Speed of follow-up is the usual limit.'],
    ['<strong>₹1–2 crore</strong>', '21,382', '<strong>+54%</strong>', '<strong>7.0</strong>', 'Crowded. You need one clear reason to be chosen.'],
    ['₹2–5 crore', '5,397', '+103%', '6.8', 'Stock has doubled. Fewer leads, screened harder.'],
  ])}
<p class="srcline">Source: ${cite(SOURCES.knightFrank)}.</p>
<p>The wider market tells the same story. ${cite(SOURCES.anarock2026, 'Anarock')} counted about 60,150 homes sold in Pune in 2026, down 8%, while launches held at about 67,395. More projects are chasing slightly fewer buyers, so a campaign that only announces “2 and 3 BHK, prime location” has less chance than it did two years ago.</p>
<h2 id="areas">Where Pune is buying</h2>
${table(['Area', 'Share of sales', 'Share of launches', 'Homes sold a month', 'Unsold homes', 'Quarters to sell'], [
    row('West', 'Hinjewadi, Wakad, Baner, Aundh, Bavdhan', 36, 35, '24,315', '4.8'),
    row('East', 'Kharadi, Wagholi, Hadapsar, Viman Nagar', 25, 29, '18,875', '6.4'),
    row('North', 'Pimpri, Chinchwad, Moshi, Chikhali, Chakan', 20, 19, '4,598', '1.6'),
    row('South', 'Kondhwa, Undri, Ambegaon, Sinhgad Road', 14, 11, '323', '0.2'),
    row('Central', 'Koregaon Park, Kothrud, Erandwane', 5, 6, '9,348', '16.7'),
  ])}
<p class="srcline">Source: Knight Frank, January–June 2026. “Homes sold a month” is our calculation from its totals.</p>
<h3 id="hinjewadi">West: Hinjewadi, Wakad, Tathawade and Baner</h3>
<p>This is Pune’s biggest market, and the story changed in November 2026 when <a href="https://en.wikipedia.org/wiki/Pink_Line_(Pune_Metro)" rel="noopener">Metro Line 3</a> opened between Maan, Hinjewadi and District Court, Shivajinagar. The 23.3 km line has 23 stations, but a few, including Baner Gaon and Shivaji Nagar, are due only in 2027. For years “metro coming soon” was in every ad. Now the buyer can check. Name a station only if it is open, and say how many minutes it takes on foot.</p>
<p>Price gaps are wide inside a few kilometres: about ₹11,140–₹11,309 per sq ft in Hinjewadi, ₹12,115–₹12,588 in Wakad and ₹16,418–₹16,987 in Baner. Wakad prices were flat over the year. A buyer shown a Baner price in a Hinjewadi search will leave, so each gets its own campaign.</p>
<h3 id="kharadi">East: Kharadi, Wagholi and Hadapsar</h3>
<p>East Pune had 29% of launches but 25% of sales, and its unsold stock grew 34% in a year. Kharadi (₹11,175–₹12,201 per sq ft) attracts people who work in its office parks. Wagholi (₹7,760–₹8,133) attracts people priced out of Kharadi. That makes Wagholi’s real competitor the smaller flat in Kharadi, not the next Wagholi tower, and the ads should make that comparison openly: extra room, lower EMI, and the honest drive time.</p>
<h3 id="pcmc">North: Pimpri-Chinchwad, Moshi and Chikhali</h3>
<p>Stock here would clear in under two quarters. Buyers often work in the industrial belt or have family close by. They are price-aware, they decide as a household, and they visit on weekends. Entry price, loan help and a clear site-visit offer do more than lifestyle films. Moshi is around ₹7,128–₹7,247 per sq ft and Chikhali ₹6,671–₹7,008.</p>
<h3 id="central">South and Central</h3>
<p>South Pune has very little unsold stock in this data, so a new project there can lead with availability. Central Pune is the opposite: small, expensive and slow, with nearly 17 quarters of stock. Projects in Kothrud, Erandwane and Koregaon Park are best sold to people who already live nearby. See <a href="/services/luxury-real-estate-marketing-agency/">luxury real estate marketing</a>.</p>
<h2 id="problems">Why Pune campaigns bring leads but not visits</h2>
<ul><li><strong>The map pin and the ad disagree.</strong> Calling a project “Baner” when it is in Sus or Mahalunge wins the click and loses the visit.</li><li><strong>The ad hides the price.</strong> In a city where ₹90 lakh and ₹1.3 crore are different markets, leaving price out fills your CRM with people who cannot buy.</li><li><strong>Brokers fill the form.</strong> Without a separate campaign for channel partners, the platform learns to find more brokers.</li><li><strong>Calls go out the next day.</strong> Someone who works in an IT office can talk at 1 pm or after 7 pm. Your calling hours should match. See <a href="/answers/how-fast-should-leads-be-called.html">how fast leads should be called</a>.</li></ul>
<h2 id="visits">Plan backwards from site visits</h2>
<p>A quick way to size a campaign, with example numbers you should replace with your own. Say you want 3 bookings a month and 1 in 10 visitors books. You need 30 visits. If half the people who agree to a visit turn up, you need 60 appointments. If 1 in 5 qualified leads agrees to a visit, you need 300 qualified leads.</p>
<p>That last number is often the surprise. Improving turn-up from 50% to 65% cuts the leads you need from 300 to about 231, for no extra media spend. So we look at confirmations, reminders and directions as well as the ads. Try your own figures in the <a href="/tools/real-estate-booking-forecast-calculator.html">booking forecast calculator</a>.</p>
<h2 id="services">Real estate digital marketing services for Pune projects</h2>
<ul><li><strong>Lead generation on Facebook, Instagram and Google.</strong> Meta for reach by area and job location, Google for searches like “3 bhk in wakad near metro” or your project’s name.</li><li><strong>Advertising creatives.</strong> Statics and reels are included in the fee. We test different reasons to buy, not five colours of one poster.</li><li><strong>Positioning and project branding.</strong> What the project stands for and who it is for, settled before the first ad.</li><li><strong>Real estate SEO (optional).</strong> Pages for your project, area and price searches, plus Google Maps. Quoted separately: <a href="/guides/real-estate-seo-and-geo-for-developers.html">how SEO works for developers</a>.</li></ul>
<h3>Marketing agency or sales company?</h3>
<p>Pune has both, and they are easy to confuse. A real estate <em>sales</em> or mandate company takes over selling, often with its own team on site, and earns a share of each sale. A <em>marketing</em> agency like ours brings and screens the enquiries, and your team sells. If you have no sales team, hire the sales company first. We also work with mandate firms, at the same fee as developers.</p>
<h2 id="maharera">MahaRERA ad rules, and a Pune example of getting them wrong</h2>
<p>Every ad must show the MahaRERA registration number, website address and QR code. They go in the top-right part of the ad, and the number and website must be at least as large as your contact details. Social media and WhatsApp ads are covered too.</p>
<p>In June 2026 MahaRERA’s Pune bench <a href="https://www.punekarnews.in/pune-developer-amol-ajit-ravetkar-fined-rs-1-65-lakh-across-11-projects-maharera-cracks-down-on-advertising-violations/" rel="noopener">fined one developer ₹1.65 lakh</a> over one full-page ad for six projects that ran in two newspapers. The website address was printed too small and two QR codes were in the wrong corner. Fines were counted per project and per newspaper, so a multi-project ad multiplies the risk. We check each size of each creative before it runs.</p>
<h2 id="process">How we work with a Pune developer</h2>
<ol><li><strong>Free call.</strong> Price sheet, inventory left, registration status and last month’s lead numbers.</li><li><strong>Research.</strong> The projects your buyer will compare you with, their live ads, and the gap you can own.</li><li><strong>Written lead definition.</strong> Budget, area, timeline and contact checks agreed with your sales head.</li><li><strong>Launch in week three.</strong> Campaigns run from your accounts and start only when you approve.</li><li><strong>Weekly review.</strong> Spend, qualified leads, appointments and visits, with the change we made and why.</li></ol>
${pricing('One fee covers Facebook, Instagram and Google. It depends on how many campaigns you run, not on how many leads come in.')}
<h2 id="work">What we can and cannot show you</h2>
<p>We have not published a Pune project, and we do not have a Pune office. Our named projects are in Bangalore, Mysore and Chennai. We would rather say that here than on the third call. Ask us to walk through a real campaign report, and ask every other agency on your list for the same.</p>
<!-- TODO(vinayak): any Pune or PCMC project (including agency-account work) we can name here, with our role and any figure we can publish? -->
${proof('Pune')}`,
  faqs: [
    ['How much does a real estate marketing agency charge in Pune?', 'Our fee is ₹75,000–₹1,25,000 a month plus GST, by number of campaigns, for a minimum of four months. Creatives, Meta ads, Google ads and weekly reports are included. You pay the ad spend directly to the platforms, and we suggest about ₹1 lakh a month or more.'],
    ['Which Pune areas do you cover?', 'All of Pune and Pimpri-Chinchwad, including Hinjewadi, Wakad, Tathawade, Baner, Kharadi, Wagholi, Hadapsar, Moshi, Chikhali, Kondhwa and Undri. Each project gets its own research, because buyers and prices change within a few kilometres.'],
    ['Do you have an office in Pune?', 'No. We work from Bengaluru. Research, creatives, campaigns and reporting are done remotely, and your sales team handles site visits.'],
    ['Is it harder to sell ₹1–2 crore flats in Pune now?', 'There is more competition. Knight Frank counted 21,382 unsold homes in that band in June 2026, up 54% in a year. They would take about seven quarters to sell, against under two for homes at ₹50 lakh–₹1 crore. A clear difference from nearby projects matters more than a bigger budget.'],
    ['How do I get more site visits from my Pune leads?', 'Call within minutes, show price and exact location in the ad, offer fixed visit slots, and confirm the day before. Then compare visits by campaign, not just leads, so money moves to the ads that bring people to the site.'],
    ['What is a good cost per lead in Pune?', 'We have no delivered Pune figure to publish. A low cost per lead often means a loose form or many brokers. Track cost per qualified lead and cost per site visit instead, using one definition across all campaigns.'],
    ['What is the difference between a real estate sales company and a marketing agency?', 'A sales or mandate company sells your inventory with its own team and is usually paid per sale. A marketing agency brings and screens enquiries for your team to sell and is usually paid a monthly fee. Some projects use both.'],
    ['Which is the best real estate marketing agency in Pune?', 'We do not claim to be. Shortlist three and compare the same things: named projects, written lead definition, who owns the ad account, the full price, and a real report with the client’s permission.'],
  ],
  related: [
    ['/services/real-estate-marketing-agency-mumbai/', 'Real estate marketing agency in Mumbai', 'Including Navi Mumbai and Thane.'],
    ['/services/real-estate-lead-generation-agency/', 'Real estate lead generation', 'How we screen leads before your team calls.'],
    ['/answers/what-is-a-good-site-visit-ratio.html', 'What is a good site visit ratio?', 'Check last month’s numbers.'],
    ['/answers/why-are-my-leads-bad.html', 'Why are my leads bad?', 'Find the cause before changing agency.'],
    ['/guides/best-real-estate-marketing-agencies-in-pune.html', 'Best real estate marketing agencies in Pune', 'Nine agencies compared, including local ones.'],
  ],
}
