import { SOURCES, cite, pricing, proof, table } from './shared.mjs'

// TODO(vinayak): any Jaipur project (including agency-account work) we can name here, with our role and any figure we can publish?
const METRO = 'https://www.pmindia.gov.in/en/news_updates/cabinet-approves-jaipur-metro-project-phase-2/'
const RERA_ORDER = 'https://reralex.com/case/f7164d05-afb1-4485-a04b-e23e7d0214a3'
const rate = (area, price) => `<a href="https://www.squareyards.com/property-rates/${area}-jaipur" rel="noopener">${price}</a>`

export const JAIPUR = {
  slug: 'jaipur', city: 'Jaipur', state: 'Rajasthan',
  title: 'Real Estate Marketing Agency in Jaipur | QDnCo',
  desc: 'Real estate marketing agency for Jaipur developers: Meta and Google ads for flats, plots and villas, with Rajasthan RERA-ready creatives. From ₹75,000 a month.',
  card: 'Meta and Google ads for Jaipur flats, plots and villas, for buyers who are choosing between a flat and building their own home.',
  places: ['Jaipur'],
  answer: 'QDnCo is a real estate marketing agency that runs Meta and Google ads for Jaipur developers selling flats, plots and villas. We work out what your buyer is comparing you with, make the creatives, run campaigns in your own ad accounts and review lead quality with you every week. The fee is <strong>₹75,000–₹1,25,000 a month</strong> plus GST. Ad spend is separate. We work from Bengaluru.',
  facts: [
    ['9,758', 'homes sold in Jaipur in 2025, down 5% (PropEquity)'],
    ['75%+', 'of developers’ supply is priced below ₹75 lakh (Crisil)'],
    ['+7.1%', 'rise in bank-valued home prices in the year to June 2026'],
    ['₹75K–₹1.25L', 'our monthly fee, plus GST'],
  ],
  jump: [['flat-or-plot', 'Flat or plot'], ['areas', 'Areas'], ['plots', 'Plot approvals'], ['metro', 'Metro'], ['rera', 'Rajasthan RERA'], ['worth-it', 'Is it worth it?'], ['services', 'Services'], ['pricing', 'Pricing'], ['faq', 'FAQ']],
  body: `<h2 id="flat-or-plot">In Jaipur, your rival may be a plot, not another tower</h2>
<p>A family with ₹60 lakh in Jaipur has a choice that a Mumbai family does not. They can buy a flat, or buy land and build. ${cite(SOURCES.crisil2026, 'Crisil’s July 2026 study')} of ten tier-2 cities found that many home loans in Jaipur pay for building, renovating or buying a resale home, not for a new flat.</p>
<p>So a flat ad that only compares itself with other flats misses the real question. Answer it openly:</p>
${table(['What the family asks', 'Buying a flat', 'Buying a plot and building'], [
    ['<strong>When can we move in?</strong>', 'On the handover date, which you can show in writing', 'After the plan is approved and the house is built'],
    ['<strong>What will it cost in the end?</strong>', 'Known on day one, if you show the full cost sheet', 'Land price is known. Building cost can change.'],
    ['<strong>Who does the work?</strong>', 'The developer', 'The family, a contractor and a lot of weekends'],
    ['<strong>What do we own?</strong>', 'The flat and a share of the land', 'All of the land'],
    ['<strong>Can we change it later?</strong>', 'Very little', 'Yes, floor by floor'],
  ])}
<p>If you sell flats, the first three rows are your campaign. If you sell plots, the last two are. Saying what the other choice does better is also how you win trust in the first ten seconds.</p>
<h3 id="market">A careful market</h3>
<p>${cite(SOURCES.propEquity2025, 'PropEquity')} counted 9,758 homes sold in Jaipur in 2025, against 10,271 the year before. New supply rose 2% to 8,803 homes. ${cite(SOURCES.nhb2026, 'Bank valuations')} averaged ₹5,409 per sq ft of carpet area in June 2026, up 7.1% in a year. Prices are rising while fewer homes sell. Buyers take longer, compare more and need a reason to decide now that is not a fake deadline.</p>
<h2 id="areas">Jaipur by area: price and the first thing to say</h2>
${table(['Area', 'Average asking price per sq ft', 'Who is usually looking', 'What to say first'], [
    ['<strong>Vaishali Nagar</strong>', rate('vaishali-nagar', '₹6,300'), 'Business families already living in west Jaipur', 'A bigger, newer home without leaving the area'],
    ['<strong>Tonk Road</strong>', rate('tonk-road', '₹5,600'), 'Professionals, doctors and people who travel often', 'Distance to work and the hospitals, handover date'],
    ['<strong>Mansarovar</strong>', `${rate('mansarovar', '₹4,650')}<br>(₹5,450 in Mansarovar Extension)`, 'First-time buyers and government employees', 'Total price, EMI, the working metro line'],
    ['<strong>Ajmer Road</strong>', rate('ajmer-road', '₹4,000'), 'Plot and villa buyers, and investors', 'Approval, road access, what is built around it today'],
  ])}
<p class="srcline">Prices are Square Yards’ averages for September 2026, read on 1 January 2027. They are asking prices, not sale prices. The last two columns are our planning view, not survey data.</p>
<h3 id="jagatpura">Jagatpura and the south-east</h3>
<p>We would plan Jagatpura campaigns for young couples and people who work in Sitapura, then check that against your enquiries. Many projects here look alike in size and price. Show the nearest school, the road outside the gate and a real photo of the tower as it stands this month. We found no current price figure for Jagatpura that we trust, so we have left it out.</p>
<h2 id="plots">Marketing plots in Jaipur: approval is the headline</h2>
<p>Ask anyone in Jaipur about buying land and the first answer is about papers. Is it approved by the Jaipur Development Authority (JDA), or is it a housing society plot? Has the farm land been converted for homes? These are not small print. They are the ad.</p>
<ul><li><strong>Name the approval in the first line,</strong> and show the document on the landing page.</li><li><strong>Give the size in square yards and the road width in feet,</strong> the way people here ask for them.</li><li><strong>Film the site as it is today,</strong> from the main road to the gate, with the date on screen.</li><li><strong>Separate the two buyers.</strong> One wants to build a home. The other wants to hold land. They ask different questions and need different calls.</li><li><strong>Promise nothing about returns.</strong> Talk about the land, its papers and its roads.</li></ul>
<p>Our <a href="/guides/plotted-development-marketing.html">plotted development guide</a> has the full order of messages, and we offer <a href="/services/plotted-development-marketing-agency/">plotted development marketing</a> as its own service.</p>
<h2 id="metro">Metro Phase 2: approved, started, and years away</h2>
<p>The <a href="${METRO}" rel="noopener">Union Cabinet approved Jaipur Metro Phase 2</a> in April 2026. It is a 41 km line with 36 stations from Prahladpura to Todi Mod, by way of Sitapura, the airport, Tonk Road, SMS Hospital, Ambabari and Vidhyadhar Nagar. The <a href="https://telanganatoday.com/pm-modi-lays-foundation-stone-for-rs-13037-crore-jaipur-metro-phase-2-project" rel="noopener">foundation stone has been laid</a>. The target for completion is September 2031.</p>
<p>Many projects on Tonk Road and in Sitapura will put “metro” in their ads. Say what is true: the line is approved and the target is 2031. If your homes are ready in 2028, your buyer will live there for about three years without it. The Mansarovar line is the one that runs today.</p>
<h2 id="rera">Rajasthan RERA checks ads on its own</h2>
<p>The authority does not wait for a buyer to complain. In an <a href="${RERA_ORDER}" rel="noopener">order of 25 June 2026</a> it penalised a Jaipur promoter over ads for several projects, in a case it opened itself. The ads had left out the RERA website, the registration number and a QR code that could be scanned.</p>
<p>The rule behind it is Regulation 14 of the Rajasthan RERA Regulations, 2024. In practice, every ad needs:</p>
<ol><li><strong>The registration number,</strong> in large type.</li><li><strong>The RERA Rajasthan website address.</strong></li><li><strong>A QR code that scans,</strong> which we test on a phone at the size the ad will really appear.</li></ol>
<p>The authority’s move to <a href="https://www.patrika.com/jaipur-news/real-estate-news-rera-big-decision-the-game-of-tempting-promises-will-not-work-qr-code-will-be-mandatory-in-advertisements-19628612" rel="noopener">larger type and a QR code in every ad</a> was reported in May 2025. Check any template made before then, and any ad a channel partner made without asking you. We keep one approved set for everyone.</p>
<h2 id="worth-it">We cost more than most Jaipur agencies. When is that worth it?</h2>
<p>Jaipur agencies publish ad management fees from about ₹10,000 a month. Ours starts at ₹75,000. You should ask why.</p>
<p><strong>A local agency makes more sense</strong> if you have one small layout, a few homes left, an ad budget near ₹30,000 a month, or if you mostly need video shoots and hoardings.</p>
<p><strong>We make sense</strong> when a bad month is expensive: a new launch, a project with many homes, or two or more campaigns at once. <strong>An example with made-up numbers:</strong> suppose we cost ₹65,000 a month more than your other choice. Over four months that is ₹2.6 lakh. If the project sells ten homes at ₹50 lakh in that time, the extra fee is 0.52% of ₹5 crore in sales. If better screening brings one booking you would have lost, it has paid for itself. If it does not, leave. You keep the ad accounts and the data.</p>
<p>Compare us with local firms on our <a href="/guides/best-real-estate-marketing-agencies-in-jaipur.html">list of Jaipur agencies</a>.</p>
<h2 id="services">Real estate digital marketing services for Jaipur</h2>
<ul><li><strong>Lead generation on Facebook and Instagram.</strong> Separate campaigns for flats, plots and villas, each with its own questions.</li><li><strong>Google Ads.</strong> Searches such as “jda approved plots ajmer road” and “3 bhk in vaishali nagar”, with rental and job searches blocked.</li><li><strong>Creatives.</strong> Statics and reels are included. Hindi and English versions, approved by your team.</li><li><strong>Buyers from outside Jaipur.</strong> Rajasthani families working in Delhi, Mumbai, Surat or the Gulf. See <a href="/services/nri-real-estate-marketing-agency/">NRI real estate marketing</a>.</li><li><strong>Lead checks.</strong> Budget, location, purpose and timing, before a lead is counted as qualified.</li><li><strong>SEO and social media (optional).</strong> Quoted separately.</li></ul>
<h2 id="process">What the first month looks like</h2>
<ol><li><strong>A free call</strong> about your project, approvals, prices and past leads.</li><li><strong>Week one: research.</strong> We list the flats, plots and villas your buyer will compare, and read their live ads.</li><li><strong>Week two: creatives and tracking.</strong> You approve the messages, the RERA details and the lead definition.</li><li><strong>Week three: launch.</strong> Three or four reasons to buy go live together, in your ad accounts.</li><li><strong>Week four: the first honest review.</strong> What brought visits, what brought noise, and what we stopped.</li></ol>
${pricing('You pay for the number of campaigns. A flat project and a plotted layout run together count as separate campaigns.')}
<h2 id="work">Our experience, stated plainly</h2>
<p>We have no published Jaipur project and no Jaipur office. Our named projects are in Bangalore, Mysore and Chennai. We have worked on homes, villas and large launches there, and we know how to test a message. We do not yet know your colony, and the first two weeks exist to fix that.</p>
${proof('Jaipur')}`,
  faqs: [
    ['How much does a real estate marketing agency charge in Jaipur?', 'Prices vary widely. Some Jaipur agencies publish fees from about ₹10,000 a month for managing ads. Our fee is ₹75,000–₹1,25,000 a month plus GST and includes research, creatives, Meta and Google ads, lead checks and weekly reports. Ad spend is always separate.'],
    ['How do I sell plots in Jaipur online?', 'Lead with the approval, the plot size and the road, and show the papers on the landing page. Run one campaign for people who want to build and another for people who want to hold land. Then offer a site visit on a fixed day, with a map pin that opens at the gate.'],
    ['Does Rajasthan RERA require a QR code in ads?', 'Yes. Ads need the registration number, the RERA Rajasthan website and a QR code that can be scanned, under Regulation 14 of its 2024 regulations. In June 2026 the authority penalised a Jaipur promoter whose ads left them out.'],
    ['How do I get real estate leads in Jaipur?', 'Use Meta ads to reach people by area and budget, and Google Ads to catch people already searching. Ask in the form whether the buyer wants a flat or a plot, and whether it is to live in or to invest. Those two answers save your team many wasted calls.'],
    ['When will Jaipur Metro Phase 2 open?', 'The government’s target is September 2031. The 41 km line from Prahladpura to Todi Mod was approved in April 2026. Ads should describe it as approved or under construction, not as a working connection.'],
    ['Are flats or plots easier to sell in Jaipur?', 'Neither is easy by default. Crisil found that many home loans in Jaipur go to self-built homes, renovation and resale, so plots have steady demand. Flats win with families who want to move by a known date and avoid building. The ad should say which of the two needs it serves.'],
    ['Do you work with brokers and channel partners in Jaipur?', 'Yes. Broker campaigns have a different package and a smaller budget. The first call is free, and we will tell you if a local agency suits you better.'],
    ['Will someone from your team visit our site?', 'Not regularly. We work from Bengaluru and review campaigns on weekly calls. We ask your team for dated photos and videos of the site, and local shoots are quoted separately.'],
  ],
  related: [
    ['/guides/best-real-estate-marketing-agencies-in-jaipur.html', 'Best real estate marketing agencies in Jaipur', 'Local agencies compared, with the fees they publish.'],
    ['/guides/plotted-development-marketing.html', 'How to market a plotted development', 'The order of messages that works for land.'],
    ['/answers/what-questions-should-a-real-estate-lead-form-ask.html', 'What should a lead form ask?', 'Fewer questions, better chosen.'],
    ['/services/real-estate-marketing-agency-gurgaon/', 'Real estate marketing agency in Gurgaon', 'For Jaipur developers also selling in NCR.'],
    ['/guides/how-much-should-a-developer-spend.html', 'How much should a developer spend?', 'Set the ad budget from your sales target.'],
  ],
}
