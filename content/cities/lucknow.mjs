import { SOURCES, cite, pricing, proof, table } from './shared.mjs'

// TODO(vinayak): any Lucknow project (including agency-account work) we can name here, with our role and any figure we can publish?
const ANAROCK_ICC = 'https://businessnewsthisweek.com/business/lucknow-real-estate-booms-as-uttar-pradesh-targets-dollar-1-trillion-economy-says-anarock-icc-report/'
const ANAROCK_STOCK = 'https://www.midlink.in/notes/lucknow-housing-demand-developers/'
const rate = (area) => `https://www.squareyards.com/property-rates/${area}-lucknow`

export const LUCKNOW = {
  slug: 'lucknow', city: 'Lucknow', state: 'Uttar Pradesh',
  title: 'Real Estate Marketing Agency in Lucknow | QDnCo',
  desc: 'Real estate marketing agency for Lucknow developers: Meta and Google ads for flats, plots and townships, with UP RERA-ready creatives. From ₹75,000 a month.',
  card: 'Meta and Google ads for Lucknow flats, plots and townships, in a city that has sold more homes than it launched since 2021.',
  places: ['Lucknow'],
  answer: 'QDnCo is a real estate marketing agency that runs Meta and Google ads for Lucknow developers selling flats, plots and townships. We find out who is buying at your price, make the creatives, run campaigns in your own ad accounts and report on lead quality every week. The fee is <strong>₹75,000–₹1,25,000 a month</strong> plus GST, and ad spend is separate. We work from Bengaluru.',
  facts: [
    ['28,600', 'homes sold from 2021 to March 2026, against about 18,000 launched'],
    ['18 months', 'of unsold stock in 2025, down from about 50 in 2021'],
    ['+64%', 'rise in average price from 2021 to the end of 2025'],
    ['₹75K–₹1.25L', 'our monthly fee, plus GST'],
  ],
  jump: [['supply', 'Supply'], ['prices', 'Prices'], ['areas', 'Areas'], ['township', 'Townships & plots'], ['leads', 'Lead quality'], ['up-rera', 'UP RERA'], ['services', 'Services'], ['pricing', 'Pricing'], ['faq', 'FAQ']],
  body: `<h2 id="supply">Lucknow has been selling more homes than it launches</h2>
<p>In many cities the worry is unsold homes. In Lucknow, unsold stock has been shrinking for years. A report by <a href="${ANAROCK_ICC}" rel="noopener">Anarock and the Indian Chamber of Commerce</a> counted nearly 28,600 homes sold between 2021 and March 2026. <a href="${ANAROCK_STOCK}" rel="noopener">About 18,000 were launched</a> in the same period. Unsold homes fell from over 16,800 to around 6,800.</p>
<p>${cite(SOURCES.propEquity2025, 'PropEquity')} saw the same direction in 2025. Sales in Lucknow rose 6% while they fell across most tier-2 cities, and new launches dropped 43% to 2,884 homes.</p>
<p>That is good news, with a warning. When stock is short, almost any campaign looks as if it works. Developers then carry the same plan into the next phase, when prices are higher and more projects are open. It is better to learn who your buyer is while selling is easy.</p>
<h2 id="prices">Your old budget filters are probably wrong</h2>
<p>Anarock put the average Lucknow price at about ₹3,890 per sq ft in 2021 and ₹6,380 at the end of 2025. Take a 1,200 sq ft home. At those averages it went from about ₹47 lakh to about ₹77 lakh. A lead form that still starts at “₹30–50 lakh” is now collecting people who cannot buy.</p>
<p>There is also no single “Lucknow price”. Three careful sources give three different numbers, because they measure different things:</p>
${table(['Source', 'Average per sq ft', 'What it measures'], [
    [cite(SOURCES.nhb2026), '₹6,599, down 0.4% in a year', 'Carpet area, homes valued by banks for loans'],
    [`<a href="${ANAROCK_ICC}" rel="noopener">Anarock–ICC, end of 2025</a>`, '₹6,380, up 64% since 2021', 'Average residential price in the city'],
    [cite(SOURCES.crisil2026), 'Above ₹10,000', 'Carpet area, supply by developers in 2025–26'],
  ])}
<p>Your buyer sees numbers like these online and arrives confused. A landing page that gives the total price, the carpet area and what is included answers the question before the sales call does. More on this: <a href="/answers/should-real-estate-ads-show-the-price.html">should ads show the price?</a></p>
<h3 id="bands">What has been launched, by price</h3>
<p>Of the homes launched from 2021 to 2025, over 36% cost ₹80 lakh to ₹1.5 crore and 33% were in the mid range below that. About 25% cost more than ₹1.5 crore. Only 7% were under ₹40 lakh. If your project is in the ₹80 lakh to ₹1.5 crore group, you have the most rivals, and your ads need the clearest difference.</p>
<h2 id="areas">Four growth corridors, four different buyers</h2>
<p>Anarock names Gomti Nagar Extension, Sultanpur Road, Faizabad Road and Sushant Golf City as key markets where prices grew by 73% to 86% between 2021 and 2025, against 64% for the city.</p>
${table(['Area', 'Average asking price per sq ft', 'Who is usually looking', 'What to lead with'], [
    ['<strong>Gomti Nagar Extension</strong>', 'We found no figure we trust', 'Families upgrading from older Gomti Nagar homes, senior officials and professionals', 'The address, the builder’s finished towers, handover date'],
    ['<strong>Sushant Golf City</strong>', `<a href="${rate('sushant-golf-city')}" rel="noopener">₹7,550</a>, from ₹6,450 in December 2025`, 'Buyers who want a planned township and more space', 'What is already built and open inside the township'],
    ['<strong>Sultanpur Road</strong>', `<a href="${rate('sultanpur-road')}" rel="noopener">₹6,350</a>, from ₹5,350`, 'Younger families and investors following new roads and offices', 'Drive times today, approvals, payment plan'],
    ['<strong>Faizabad Road</strong>', `<a href="${rate('faizabad-road')}" rel="noopener">₹5,350</a>`, 'First-time buyers and people from nearby districts', 'Total price, EMI, schools and hospitals close by'],
  ])}
<p class="srcline">Prices are average asking prices on Square Yards for September 2026, read on 1 January 2027. Asking prices are not sale prices. The buyer and message columns are our planning view, which we test against your own enquiries.</p>
<h3 id="metro">What you can say about the metro</h3>
<p>The Red Line runs from the airport to Munshi Pulia. The second line, from <a href="https://en.wikipedia.org/wiki/Lucknow_Metro" rel="noopener">Charbagh to Vasant Kunj</a>, was approved in August 2025 and is not open. It serves the old city and the west, not Sultanpur Road or Gomti Nagar Extension. An ad that hints otherwise will be found out on the first visit.</p>
<h2 id="township">Selling a township or plots in Lucknow</h2>
<p>Among ten tier-2 cities that ${cite(SOURCES.crisil2026, 'Crisil compared')}, Lucknow has the largest average project size. Big projects sell for years, and that changes the marketing.</p>
<ul><li><strong>Give each phase its own story.</strong> “New phase” is news to you, not to the buyer. Show what the last phase looks like now that people live there.</li><li><strong>Do not let your phases compete.</strong> Flats, plots and villas in one township need separate campaigns, or the cheapest one takes all the leads.</li><li><strong>For plots, lead with paper.</strong> Buyers ask about LDA approval, land title and road width before they ask about the clubhouse. Crisil notes that many Lucknow home loans pay for self-built homes, renovation and resale, so the plot buyer is a real and large group.</li><li><strong>Keep old leads warm.</strong> Someone who said “not now” in phase one may be ready in phase three. Here is <a href="/answers/how-to-nurture-real-estate-leads-not-ready-to-buy.html">how to stay in touch without annoying them</a>.</li></ul>
<p>More on land: <a href="/services/plotted-development-marketing-agency/">plotted development marketing</a>.</p>
<h2 id="leads">Real estate lead generation in Lucknow: count calls answered, not forms</h2>
<p>At least one Lucknow agency publishes a cost per lead below ₹200. The figure may well be true. It tells you what a form costs, not what a buyer costs. We ask your team to record five things for every lead:</p>
<ol><li><strong>Did the person answer the phone,</strong> and on which attempt?</li><li><strong>Does the budget fit</strong> the homes you have left?</li><li><strong>Who decides?</strong> In many families a parent or brother has to agree, so the visit should include them.</li><li><strong>Is a visit booked</strong> with a day and time?</li><li><strong>Did they come?</strong></li></ol>
<p>Every week we put those next to the ad that brought the lead. Often the cheapest ad has the worst answer rate, and we switch it off. This is <a href="/guides/what-counts-as-a-qualified-lead.html">what we mean by a qualified lead</a>.</p>
<h2 id="up-rera">UP RERA rules for Facebook, Instagram and property portals</h2>
<p>Uttar Pradesh has written ad rules for digital media, not only for newspapers. The <a href="https://www.livelaw.in/amp/consumer-cases/uprera-issues-guidelines-outlining-the-dos-and-donts-for-promoters-to-adhere-to-when-advertising-projects-251750" rel="noopener">UP RERA guidelines</a> ask for:</p>
<ul><li><strong>The number and the portal in the creative and in the text.</strong> Putting them only in the caption is not enough.</li><li><strong>A large, readable font,</strong> inside the main frame of the ad, in a colour that does not hide it.</li><li><strong>The same on property portals.</strong> Banner ads, text ads and descriptions on 99acres, MagicBricks and Housing.com need the number too.</li><li><strong>Registered agents only.</strong> Do not promote or take bookings through an agent whose registration has expired.</li></ul>
<p>The project’s <a href="https://www.freepressjournal.in/business/promoters-must-publish-realty-project-qr-codes-in-brochures-and-ads-up-rera" rel="noopener">UP RERA QR code</a> must also be in ads and brochures. This is enforced: <a href="https://bestmediainfo.com/mediainfo/mediainfo-marketing/up-rera-imposes-rs-266-crore-fine-on-91-developers-for-violating-ad-norms-8656562" rel="noopener">91 developers were fined ₹2.66 crore in total</a> for ad violations across the state. We check each size of every creative, because a code that scans on a hoarding can be useless in an Instagram story.</p>
<h2 id="services">What our real estate digital marketing covers in Lucknow</h2>
<ul><li><strong>Facebook and Instagram ads.</strong> By area, home type and price, with budget and timing questions in the form.</li><li><strong>Google Ads.</strong> For people already searching “flats in gomti nagar extension” or your project’s name.</li><li><strong>Ad creatives.</strong> Statics and reels are in the fee, in English or simple Hindi that your team approves.</li><li><strong>Buyers outside Lucknow.</strong> People working in Delhi, Mumbai or the Gulf who want a home near their parents. They get their own campaign and their own calling hours.</li><li><strong>Real estate SEO and branding (optional).</strong> Quoted separately.</li></ul>
<h2 id="process">How a Lucknow campaign starts</h2>
<ol><li><strong>Free first call.</strong> Inventory, prices, UP RERA status and how your sales team works today.</li><li><strong>Call back old enquiries.</strong> We ask your team to phone fifty past leads and note where they bought and why. Those answers shape the ads.</li><li><strong>Research and creatives.</strong> About two weeks, including tracking and a lead definition in writing.</li><li><strong>Go live.</strong> In your ad accounts, after you approve.</li><li><strong>Review every week.</strong> Calls answered, qualified leads, visits and what changes next.</li></ol>
${pricing('Flats, plots and townships are priced the same way: by how many campaigns you need.')}
<h2 id="work">What we have done, and where</h2>
<p>We do not have a published Lucknow project or an office in the city. Our named projects are in Bangalore, Mysore and Chennai. Mysore is the nearest comparison, as a smaller city where families decide together, but it is not Lucknow and we will not pretend it is. Nobody from our team can stand at your site on Sunday. If you need that, look at our <a href="/guides/best-real-estate-marketing-agencies-in-lucknow.html">list of Lucknow agencies</a>.</p>
${proof('Lucknow')}`,
  faqs: [
    ['How much does real estate digital marketing cost in Lucknow?', 'Our fee is ₹75,000–₹1,25,000 a month plus GST, by number of campaigns, for at least four months. It includes research, creatives, Meta ads, Google ads and weekly reports. Ad spend is separate, and we suggest about ₹1 lakh a month or more. At least one local agency publishes packages from ₹9,999 a month for a smaller scope.'],
    ['How do I get real estate leads in Lucknow?', 'Run Meta ads for reach by area and budget, and Google Ads for people already searching your area or project. Put the price and exact location in the ad, call within minutes, and record whether the person answered, qualified and visited. Then spend more on the ads that bring visits.'],
    ['What is the average property price in Lucknow?', 'It depends on the source. Bank valuations put it at ₹6,599 per sq ft of carpet area in June 2026. Anarock put the average at about ₹6,380 at the end of 2025. Crisil puts developers’ supply above ₹10,000 per sq ft of carpet area. They measure different things, so compare like with like.'],
    ['Which areas of Lucknow have seen prices rise the most?', 'Anarock names Gomti Nagar Extension, Sultanpur Road, Faizabad Road and Sushant Golf City as key markets where prices rose 73% to 86% between 2021 and 2025, against 64% for the whole city. That is the past. We do not use it as a promise of returns in ads.'],
    ['What does UP RERA require in social media ads?', 'The registration number and the UP RERA portal must be in the creative and in the text, in a large readable font, along with the project QR code. The same applies to property portals. Agents who promote the project must be registered.'],
    ['Can you market plots in Lucknow?', 'Yes, as a campaign separate from flats. Approval, title, plot size and road width come first in the ad. We ask for the papers before we write anything.'],
    ['Do you have an office in Lucknow?', 'No. We work from Bengaluru and run campaigns, creatives and reviews remotely. Your sales team handles calls and visits, and your ad accounts stay in your name.'],
    ['Can you run ads in Hindi?', 'Yes. We can run simple Hindi and English ads, and your team approves every line before it goes live. We test them against each other, because the better language changes with the price of the home.'],
  ],
  related: [
    ['/guides/best-real-estate-marketing-agencies-in-lucknow.html', 'Best real estate marketing agencies in Lucknow', 'Local agencies compared, with the figures they publish.'],
    ['/services/real-estate-marketing-agency-delhi-ncr/', 'Real estate marketing agency in Delhi NCR', 'Noida and Ghaziabad follow the same UP RERA rules.'],
    ['/answers/how-to-reduce-junk-leads-real-estate.html', 'How to reduce junk leads', 'When forms are cheap and nobody answers.'],
    ['/services/plotted-development-marketing-agency/', 'Plotted development marketing', 'Selling land on proof, not promises.'],
    ['/guides/ayodhya-real-estate-market.html', 'Ayodhya real estate market', 'For developers also looking at Ayodhya.'],
  ],
}
