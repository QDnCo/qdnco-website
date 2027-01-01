# US market research: local service businesses

Prepared 2026-12-12 for the US page and its cost-per-lead calculator. The calculator's data is in `benchmarks.json` in this folder.

How to read this file:

- Every figure links to a page that was opened for this research. Search snippets were not used as evidence.
- "Own calculation" marks arithmetic done here from sourced inputs.
- "Judgement" marks an opinion, not a finding.
- Anything that could not be confirmed is in section 7, not in the body.

## 1. Short version

1. **A lead from someone who did not already know the company costs about $148 to $253 on Google Search in these trades.** Cheaper averages usually include searches for the company's own name. SearchLight puts those at $34 a lead and non-branded search at $149 ([SearchLight, Jan 2026](https://searchlightdigital.io/what-is-a-good-cost-per-lead-for-hvac-google-ads/)).
2. **Local Services Ads are the cheapest measured paid source, at about $49 to $96 a lead, but the product is changing now.** Google is moving it into Performance Max, and costs rose 23% in November on one 221-account sample.
3. **Follow-up decides the return.** About 4 in 10 Local Services leads book. Only 52% of calls to home service businesses reach a person.
4. **A $5,000 retainer suits companies with roughly $1.5M or more in revenue and at least $5,000 a month for ads.** It does not suit solo operators or individual real estate agents.
5. **Two gaps must stay visible on the page.** There is no current trade-level Meta cost per lead, and no reliable Local Services figure for real estate.

## 2. Benchmarks by trade

### 2.1 Recommended calculator values

| Trade | Google Search CPL | Range to show | CPC | Click to lead | LSA CPL | Meta lead ads CPL |
|---|---|---|---|---|---|---|
| Pest control | **$148** | $126 to $241 | $14.47 | 9.5% | **$96** | $42.95 (category) |
| Electricians | **$163** | $94 to $163 | $12.18 | 9.08% | **$48.75** (27 firms) | $42.95 (category) |
| Plumbing | **$167** | $129 to $167 | $10.49 | 7.63% | **$69.05** | $42.95 (category) |
| HVAC | **$198** | $128 to $198 | $9.68 | 6.56% | **$57.67** | $42.95 (category) |
| Roofing | **$253** | $228 to $280 | $25.65 | 10.1% | **$91.16** | $42.95 (category) |
| Real estate agent | **$157.59** | none published | $3.19 | 1.29% | no reliable figure | $13.74 |
| Real estate brokerage | **$162.39** | none published | $3.71 | 1.53% | no reliable figure | $13.74 |
| Home builder | no published figure | | | | no figure | $13.74 (category) |

Sources: pest from [Coalmarch](https://coalmarch.com/public_files/coalmarch-2025-dev/2025-12/2026-Marketing-Benchmark-Report.pdf). Electrical, plumbing and HVAC search CPL from [SearchLight, Jan 2026](https://searchlightdigital.io/what-is-a-good-cost-per-lead-for-hvac-google-ads/), with CPC, conversion rate and low end from [LocaliQ](https://localiq.com/blog/home-services-search-advertising-benchmarks/). Roofing search from [99 Calls](https://99calls.com/blog/google-ads-lead-costs-roofing-contractors). LSA from [SearchLight, Oct 2026](https://thedatadriventrades.substack.com/p/google-lsa-performance-october-2026) and [Roofing Data, June 2026](https://roofingdata.substack.com/p/it-cost-91-per-unique-roofing-lead). Real estate from [LocaliQ](https://localiq.com/blog/real-estate-search-advertising-benchmarks/). Meta from [LocaliQ Facebook 2026](https://localiq.com/blog/facebook-advertising-benchmarks/).

### 2.2 Rules for the calculator

- **Use the published CPL directly. Do not compute it from CPC and conversion rate.** LocaliQ publishes separate medians, so they do not multiply out. Plumbing gives $10.49 / 7.63% = $137, while the published CPL is $129.02. For real estate agents the gap is $247 against $157.59 (own calculation).
- **For electricians, plumbing and HVAC, the CPC and conversion rate come from a different source than the recommended CPL.** Show them as context, not as steps in a sum.
- **Do not show false precision.** Round to the nearest $5 or show the range.
- **Date-stamp it.** Say "published US benchmarks, 2024 to 2026", and refresh LSA values every quarter.
- **Keep the Meta figure out of any booked-job estimate.** Only 16% of form leads from social were bookable, against about half from search ([SearchLight, Sept 2026, 89 contractors](https://thedatadriventrades.substack.com/p/it-takes-79-website-visitors-to-book)).
- **If the calculator estimates booked jobs**, use the trade's own rate. Search, non-branded: plumbing 41.5%, electrical 41.2%, HVAC 36.0% ([SearchLight, January 2026](https://searchlightdigital.io/what-is-a-good-cost-per-lead-for-hvac-google-ads/)), roofing 58.3%. LSA: plumbing 44.5%, HVAC 41.8%, electrical 38.9%, roofing 38.5%. No published rate was found for pest control, so the calculators borrow 37.6% (HVAC and plumbing, search) and 42.1% (all trades, LSA, October 2026) and say so on the page. Leave real estate blank.
- **Booked to paid: 42%.** The same SearchLight page multiplies a 38% book rate by a 42% match rate to get roughly 16% of leads becoming customers. It also defines match rate as a share of leads, and its own $149 per lead and $804 per customer imply about 18.5%, so 42% is a cautious starting value (checked 1 January 2027).
- **"Booked" is not "sold".** In roofing, 38.5% of LSA leads booked but 14.0% became paying customers ([Roofing Data, June 2026](https://roofingdata.substack.com/p/it-cost-91-per-unique-roofing-lead)).

### 2.3 Where sources conflict

**Electricians, plumbing, HVAC (search CPL)**

| Trade | LocaliQ median | SearchLight non-branded | Recommended |
|---|---|---|---|
| Electricians | $93.69 | $163 (173 accounts) | $163 |
| Plumbing | $129.02 | $167 (404 accounts) | $167 |
| HVAC | $127.74 AC, $129.02 heating | $198 general (432 accounts) | $198 |

SearchLight is newer, US contractors only, and separates branded searches. LocaliQ covers April 2024 to March 2025, mixes Google with Microsoft Ads, and does not say branded campaigns were removed. SearchLight has its own limits. It covers one month (January), it is spend-weighted, and its accounts spend about $18,200 a month on average (own calculation). Show LocaliQ as the low end.

**Roofing (search CPL).** Four sources land within about 11% of the recommended $253:

| Source | CPL | Sample |
|---|---|---|
| [LocaliQ](https://localiq.com/blog/home-services-search-advertising-benchmarks/) | $228.15 | Apr 2024 to Mar 2025, median |
| [Roofing Data](https://roofingdata.substack.com/p/branded-vs-non-brand-google-ads-a) | $238 non-brand, median $206 | 28 contractors, Jan to Jun 2026 |
| [99 Calls](https://99calls.com/blog/google-ads-lead-costs-roofing-contractors) | **$253** | 105 advertisers, 2026 to mid-June |
| [Roofing Data](https://roofingdata.substack.com/p/a-roofing-lead-costs-280-on-google) | $280 non-brand, median account $314 | 15 accounts, Sep to Nov 2026 |

CPC and conversion rate do conflict: LocaliQ has $10.70 and 3.70%, and 99 Calls has $25.65 and 10.1%. Use the 99 Calls pair, which is consistent with its own CPL.

**Pest control.** LocaliQ has no pest category. Coalmarch is the only trade-specific search source found. Its LSA figure appears as $94 on page 44 and $96 on page 47. Some blogs quote "$59 / $91 / $53" for pest control; those match Coalmarch's lawn care results, not pest.

**Real estate.** Three numbers are in circulation and they measure different things:

- $102.51 is the LocaliQ average for all real estate. Rentals ($99.48) and property management ($76.71) pull it down.
- $157.59 is LocaliQ's residential agent figure. Use this one.
- $7.40 is [CINC's](https://www.cincpro.com/blog/google-real-estate-lead-value-index-report) Google buyer lead for Q3 2026. The index is built on home-search advertising, where a lead is mostly a registration rather than an enquiry (judgement; CINC does not define it on that page).

**LSA.**

| Trade | Recommended | Other published figures |
|---|---|---|
| Electrical | $48.75 (Oct 2026) | $39 (SearchLight Feb), $35.70 (99 Calls, 197 leads) |
| Plumbing | $69.05 | $57 (SearchLight Feb), $56.90 (99 Calls, 266 leads) |
| HVAC | $57.67 | $51 (SearchLight Feb), $76.45 (99 Calls, 5 leads, unusable) |
| Roofing | $91.16 | $83.12 (May), $65.80 (99 Calls), $162 ([Media Captain](https://www.themediacaptain.com/google-local-service-ad-statistics/), undated) |
| Pest | $96 | $38 ([Blue Grid](https://bluegridmedia.com/lsa-cpl-by-industry-2026-dataset), blended) |

SearchLight's October figures count a homeowner who calls three times once. That matters: the June roofing sample had 5,540 conversions but 3,227 unique leads. Raw platform counts look cheaper than they are.

**Meta.** The only current figure is the category median: Home and Home Improvement at $42.95, with a CPC of $2.18 and a conversion rate of 5.32%. Trade-level social figures exist ($62.80 to $116.75) on a [LocaliQ page](https://localiq.com/blog/home-services-advertising-benchmarks/) marked "updated 2026", but the data is from May 2020 to June 2021. Do not use them. One specialist agency says roofing and HVAC installs often run above $100 on Meta ([Hook Agency](https://hookagency.com/blog/winning-meta-ads-for-home-service-businesses/), opinion, no sample).

### 2.4 Direction of cost

- LSA CPL rose 8.8% year on year in October on the same 476 businesses ($57.11 to $62.13), then 23% in November on 221 accounts ($56.18 to $68.99) ([Oct](https://thedatadriventrades.substack.com/p/google-lsa-performance-october-2026), [Nov](https://thedatadriventrades.substack.com/p/is-the-lsa-migration-costing-you)).
- Paid search CPL from January to July 2026 against 2025: roofing +8.9%, HVAC -7.6% ([Modernize, PDF](https://modernize.com/wp-content/uploads/2026/09/Modernize-Customer-Acquisition-Outlook.pdf)).
- Pest search CPL rose from $113 to $148 between 2024 and 2025 (Coalmarch).
- Performance Max leads cost less but book less: $72 and 32.2% for HVAC and plumbing, $113 and 31.6% for roofing.

## 3. Market facts

### 3.1 Number of businesses

Employer establishments, from [Census County Business Patterns 2023](https://www2.census.gov/programs-surveys/cbp/datasets/2023/cbp23us.zip), the latest year available. Businesses without employees are not counted.

| Trade (NAICS) | Establishments | Employees | Under 5 staff | 10 or more staff |
|---|---|---|---|---|
| Pest control (56171) | 16,535 | 139,150 | 57% | 4,266 (26%) |
| Electrical (23821) | 83,342 | 1,015,983 | 59% | 19,266 (23%) |
| Plumbing and HVAC (23822) | 111,207 | 1,214,761 | 58% | 25,749 (23%) |
| Roofing (23816) | 25,519 | 215,242 | 65% | 5,030 (20%) |
| Real estate agents and brokers (5312) | 163,894 | 395,264 | 92% | 4,747 (3%) |
| Residential building construction (2361) | 212,178 | 905,357 | not computed | not computed |

Shares are own calculations. Census combines plumbing and HVAC, and the electrical and plumbing rows include commercial contractors.

IBISWorld counts are higher because its definition is wider: [112,814 roofing businesses](https://www.ibisworld.com/united-states/number-of-businesses/roofing-contractors/198), [119,020 HVAC](https://www.ibisworld.com/united-states/number-of-businesses/heating-air-conditioning-contractors/1945/) and [31,307 pest control](https://www.ibisworld.com/united-states/number-of-businesses/pest-control/1495/) in 2026. Do not mix the two sets.

### 3.2 Growth

| Trade | Jobs 2025 | Projected growth 2025 to 2035 | Median pay | Source |
|---|---|---|---|---|
| Pest control workers | 108,700 | 6% | $45,250 | [BLS](https://www.bls.gov/ooh/building-and-grounds-cleaning/pest-control-workers.htm) |
| Electricians | 821,000 | 9% | $63,190 | [BLS](https://www.bls.gov/ooh/construction-and-extraction/electricians.htm) |
| Plumbers | 510,600 | 7% | $63,800 | [BLS](https://www.bls.gov/ooh/construction-and-extraction/plumbers-pipefitters-and-steamfitters.htm) |
| HVAC technicians | 440,900 | 11% | $61,010 | [BLS](https://www.bls.gov/ooh/installation-maintenance-and-repair/heating-air-conditioning-and-refrigeration-mechanics-and-installers.htm) |
| Roofers | 166,900 | 5% | $55,440 | [BLS](https://www.bls.gov/ooh/construction-and-extraction/roofers.htm) |
| Real estate brokers and agents | 530,600 | 2% | $57,400 | [BLS](https://www.bls.gov/ooh/sales/real-estate-brokers-and-sales-agents.htm) |

- Pest control revenue was $13.416B in 2025, up 6%, across 16,565 firms. Recurring work is 85.4% of residential service revenue ([NPMA](https://www.npmapestworld.org/your-business/latest-news/us-pest-control-industry-sustains-steady-growth-with-6-increase-in-2025/)).
- Housing is weak. Existing-home sales fell 14.7% year on year in November 2026, to an annual rate of 3.49 million, with a median price of $409,400 ([NAR](https://www.nar.realtor/research-and-statistics/housing-statistics/existing-home-sales)). Real estate is the hardest of these segments to sell into right now (judgement).

### 3.3 Ticket size

| Trade | Average ticket | Basis |
|---|---|---|
| Electrical | $2,491 search, $1,434 LSA | SearchLight, Jan and Feb 2026 |
| Plumbing | $2,208 search, $1,714 LSA | SearchLight, Jan and Feb 2026 |
| HVAC | $3,102 search, $2,110 LSA | SearchLight, Jan and Feb 2026 |
| Roofing | $7,383 unbranded search | 15 accounts, Sep to Nov 2026 |
| Roofing, LSA | $5,747 in aggregate (per-account mean $5,283, median $4,834) | 6 businesses, [Roofing Data, June 2026](https://roofingdata.substack.com/p/it-cost-91-per-unique-roofing-lead). Too small to use as a default |
| Roof replacement | $6,885 to $23,993 for a 2,000 sq ft home | [This Old House](https://www.thisoldhouse.com/roofing/shingle-roof-cost) |
| Real estate agent | 9 transaction sides, $2.7M volume a year (medians) | [NAR Member Profile 2026](https://www.nar.realtor/newsroom/experienced-realtors-anchor-the-industry-as-housing-affordability-remains-top-hurdle-new-nar-report) |

- **Repeat value is real.** Ten contractors tracked 55,983 leads from 2024 through to November 2026. Return on ad spend rose from 5.18x on the first job to 8.80x over the customer's life ([SearchLight](https://thedatadriventrades.substack.com/p/we-followed-55000-real-google-ads)).
- **Pest control ticket and lifetime value: not verified.** The figures found were illustrations in agency blogs. The trade does have a 58% gross margin and 74% recurring income on average ([NPMA and PCO Bookkeepers, Dec 2025](https://www.npmapestworld.org/content-pages/press-releases/npma-and-pco-bookkeepers-release-comprehensive-2025-pest-control-industry-cost-study/)).

### 3.4 Seasonality

- **Pest control:** Rollins, owner of Orkin, earned 21.9%, 26.6%, 27.3% and 24.3% of 2025 revenue in Q1 to Q4 (own calculation from the [10-K](https://www.rollins.com/investors/financial-information/sec-filings/content/0000084839-26-000008/rol-20251231.htm)). Search CPL was lowest in August ($126) and highest in December ($241).
- **HVAC:** LSA leads per day fell 20.7% from September to October 2026, after cooling season and before heating season (SearchLight). October is a gap month.
- **Plumbing and electrical:** LSA leads per day fell 11.1% and 18.1% from September to October 2026. No full-year pattern was found for either trade.
- **Roofing:** work slows in winter in northern states ([BLS](https://www.bls.gov/ooh/construction-and-extraction/roofers.htm)). Non-brand CPL ranged from $182 (June) to $315 (January) in 2026 ([Roofing Data](https://roofingdata.substack.com/p/branded-vs-non-brand-google-ads-a)).
- **Real estate:** sales usually peak in June, up 8.2% on May ([NAR](https://www.nar.realtor/news/economists-outlook/the-market-dynamics-of-june-sales-inventory-and-buyer-trends)).
- **All trades:** LSA cost per lead sat at $57 to $59 from October to April, then stepped up to $64 in May and peaked at $65.78 in July.

## 4. How US homeowners choose a contractor

### 4.1 Famous speed-to-lead statistics, traced

| Claim | Verdict | What the source says |
|---|---|---|
| "21 times more likely to qualify a lead in 5 minutes than in 30" | Real, old, narrow | The [2007 MIT and InsideSales study](https://25649.fs1.hubspotusercontent-na2.net/hub/25649/file-13535879-pdf/docs/mit_study.pdf) covered six companies, 15,000+ leads and 100,000+ call attempts. It "did not address close ratios", used a software vendor's data, and was not about home services. |
| "Contact within an hour is 7 times better" | Real, old | HBR, March 2011. A separate part of the research covered 1.25M leads at 42 companies; "nearly seven times" compares the first hour with waiting an hour longer. The 2,241-company audit found 37% replied within an hour and 23% never did. Read through a [quoted extract](https://www.smartcompany.com.au/marketing/20110704-are-you-letting-online-leads-go-cold/), because the [original](https://hbr.org/2011/03/the-short-life-of-online-sales-leads) is paywalled. |
| "78% buy from the first company to respond" | **Do not use** | No study exists. An [audit of every citation](https://ainora.lt/blog/78-percent-buy-from-first-responder-study-2026) traces it to a 2008 vendor white paper with no sample. The "Lead Connect survey" it is credited to was never found. |
| "35 to 50% of sales go to the first responder" | **Do not use** | The same audit finds the earliest copy on a vendor blog in 2010, with no study named. |

The audit is published by a company with its own product to sell. Its links to the MIT study matched the original when checked.

### 4.2 What current data supports

- **Paid visitors act quickly.** Of 2,510 visitors who converted from search ads at nine contractors, 93% did so within an hour of the click and 90% on the first click ([SearchLight, Nov 2026](https://thedatadriventrades.substack.com/p/what-23m-of-google-ads-spend-bought)).
- **Many calls go unanswered.** 52% of calls to home service businesses are answered by a person, rising to 65% for calls over 15 seconds and 73% over 30 seconds. Of answered calls, 38% are leads, and 45% of those convert on the call ([Invoca 2026](https://www.invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026)). Invoca sells call software, and its customers tend to be larger businesses (judgement).
- **Follow-up is missed.** Across 72 contractors in Q3 2026, 62.5% of leads never booked. Of those that were graded, 75% could not have been booked, such as wrong numbers and solicitors. Of the bookable ones that were missed, 48% were lost because a planned follow-up never happened ([SearchLight](https://thedatadriventrades.substack.com/p/625-of-your-leads-never-book-period)).

### 4.3 Reviews

[BrightLocal 2026](https://www.brightlocal.com/research/local-consumer-review-survey/) surveyed 1,002 US adults about local businesses in general:

- 97% read reviews, and 41% always do (29% in 2025).
- 68% will only use a business with 4 stars or more. 31% want at least 4.5 (17% in 2025).
- 47% will not use a business with fewer than 20 reviews.
- 74% only care about reviews from the last three months.
- Google is used by 71%, down from 83%. ChatGPT and similar tools are used by 45%, up from 6%.

### 4.4 Calls, forms and texts

Sources disagree because they ask different people:

- 58% of homeowners prefer to schedule by phone ([Tinuiti, 2024 study](https://reports.tinuiti.com/tinuiti-home-services-marketing-study/page-4.html)).
- 51% want the contractor's first contact by text, up from 29% in 2025. Email is 22% and phone 20% ([Modernize 2026, PDF](https://modernize.com/wp-content/uploads/2026/11/Modernize_2026_Homeowner_Insight_Report.pdf), 39,114 responses).

Modernize asked people who had already filled in a form about a planned project such as a roof or HVAC system. A sensible reading is that urgent buyers call and planned buyers want a text, so the offer needs both (judgement).

### 4.5 Comparing quotes

62% plan to compare three or more quotes, up from 40% in 2025. 14% are ready to hire at once. After price, the top factors are warranty (50%), expertise (36%), timeline (32%), communication (30%) and reviews (29%). All from Modernize 2026, a self-selected sample.

### 4.6 Emergency demand

- **HVAC replacements:** contractors say 31% are true emergencies, 34% are failures that can be scheduled, and 35% are planned ([ACEEE, Dec 2026](https://www.aceee.org/news/most-hvac-replacements-arent-emergencies-giving-heat-pumps-a-better-shot/), 98 contractors).
- **Any home emergency:** more than 8 in 10 homeowners had one in the past year. Heating and cooling failures led at 30% ([HomeServe survey, Aug 2025](https://www.contractormag.com/plumbing/residential-plumbing/news/55315755/homeowners-unprepared-for-emergency-repairs-a-2025-survey), 2,524 adults). HomeServe sells repair plans.
- No source gave the emergency share of plumbing, electrical or pest leads.

## 5. Rules, as of December 2026

This is research, not legal advice. Have a US lawyer review consent wording before texting or auto-dialling anyone.

### 5.1 Calls and texts (TCPA)

- **One-to-one consent is dead.** The 11th Circuit struck it down on January 24, 2025, and the FCC removed it from its rules that year ([Goodwin](https://www.goodwinlaw.com/en/insights/blogs/2025/09/the-fcc-issues-final-rule-formally-eliminating-the-one-to-one-consent-requirement)). Do not write copy that says it applies.
- **Written consent still applies** to marketing calls and texts sent by autodialer, and to prerecorded voice calls. It must name the number, be signed (electronic is fine), and not be a condition of purchase ([47 CFR 64.1200](https://www.ecfr.gov/current/title-47/section-64.1200)).
- **One court disagrees.** On February 25, 2026 the 5th Circuit held that consent need not be in writing, in a case about a pest control company ([Holland & Knight](https://www.hklaw.com/en/insights/publications/2026/03/tcpa-reset-fifth-circuit-rejects-prior-express-written-consent-rule)). That covers only the 5th Circuit. Keep written consent everywhere.
- **New opt-out rules took effect on November 25, 2026.** A business may name one opt-out method if it is clearly disclosed. Opt-outs must be honoured within 10 business days, and opting out of marketing ends all marketing ([Federal Register](https://www.federalregister.gov/documents/2026/10/26/2026-21821/enhancing-the-ability-of-consumers-to-control-the-robocalls)).
- **Quiet hours:** no sales calls before 8am or after 9pm in the customer's local time.
- **Do-not-call exemption:** an enquiry allows calls for three months, and a purchase for 18 months.
- **Damages:** $500 per violation, up to three times that if wilful ([47 USC 227](https://www.law.cornell.edu/uscode/text/47/227)).

**State rules go further:**

- **Florida** requires prior written consent for automated sales calls and texts, with damages of at least $500. A person must reply STOP and allow 15 days before suing over texts ([Fla. Stat. 501.059](https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0500-0599/0501/Sections/0501.059.html)).
- **Texas** has covered marketing texts since September 1, 2025. Senders must register with the state unless exempt, and consumers can sue ([Morgan Lewis](https://www.morganlewis.com/pubs/2025/09/texas-telephone-solicitation-law-now-covers-text-messages)). Check exemptions before running text follow-up for Texas clients.

### 5.2 Email (CAN-SPAM)

Accurate sender and subject line, a postal address, a working opt-out honoured within 10 business days, and up to $53,088 per email in penalties. There is no exemption for business-to-business email, and a company stays responsible for what its vendors send ([FTC guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)). This covers the agency's own outreach too.

### 5.3 Reviews, testimonials and performance claims (FTC)

- The reviews rule bans fake reviews, incentives tied to a positive review, undisclosed insider reviews, and suppressing bad reviews ([FTC Q&A](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers), [16 CFR 465](https://www.ecfr.gov/current/title-16/part-465)). The FTC warned 10 companies on December 22, 2025, citing penalties of up to $53,088 per violation ([FTC](https://www.ftc.gov/node/327403)).
- A testimonial with results implies typical results. Either hold proof or clearly state what customers can generally expect ([16 CFR 255.2](https://www.ecfr.gov/current/title-16/section-255.2)).
- **For this page:** label the calculator as published benchmarks, not results or a forecast. If Indian or UAE results appear, say where they are from.

### 5.4 Google Local Services Ads

- **One badge, "Google Verified".** It replaced Google Guaranteed and Google Screened from October 2025 ([Google](https://blog.google/products/ads-commerce/google-verified-august-2025/)). The money-back guarantee has ended ([Google help](https://support.google.com/localservices/answer/16498018?hl=en)). Never write "Google Guaranteed".
- **It is becoming Performance Max with pay-per-lead goals.** US home services began in August 2026. Advertisers still pay per valid lead. Manual bids and manual lead disputes are gone, and old reports do not carry over ([Google](https://support.google.com/google-ads/answer/17213585?hl=en)). In early December, 62% of 89 tracked accounts had moved around December 4.
- **Verification takes 3 to 4 weeks on average.** A public, verified Google Business Profile is required. Home service trades may need business and owner checks, general liability insurance and state licences. Electricians, plumbers and HVAC also face background checks on field staff. Real estate agents need a licence check for each agent, owner identity verification and professional liability insurance ([Google](https://support.google.com/localservices/answer/12174778?hl=en)).

### 5.5 Housing ads

- **Meta:** housing ads must be declared as a Special Ad Category. That fixes age at 18 to 65+, and removes gender, ZIP code, location exclusions, lookalikes and most detailed targeting. The smallest radius is 15 miles ([Meta](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/special-ad-category)).
- **Google:** in the US, housing ads cannot target by age, gender, parental status, marital status or ZIP code. City targeting and radius targeting of at least 1 km are allowed ([Google](https://support.google.com/adspolicy/answer/143465?hl=en)).
- **This may reach beyond real estate.** A [third-party guide](https://www.jonloomer.com/special-ad-categories-meta-ads/) quotes Meta's definition as including "housing repairs". Meta's own definition could not be read. Do not promise ZIP or age targeting on Meta to roofers, plumbers or HVAC firms until this is checked in Ads Manager.

### 5.6 State privacy laws

- 20 states have a broad consumer privacy law in effect, counting Florida's narrower one. Four more were passed in 2026: Louisiana and Oklahoma start January 1, 2027, Alabama May 1, 2027, and Vermont January 1, 2028 ([Mayer Brown tracker](https://www.mayerbrown.com/en/insights/resource-centers/cybersecurity-and-data-privacy-resource-center/state-privacy-law-tracker), [FPF, Dec 2026](https://fpf.org/wp-content/uploads/2026/12/FPF-Comprehensive-Privacy-Law-Report-3ed-Supplement.pdf)).
- California applies above $26,625,000 in revenue, rising to $28,488,750 on January 1, 2027 ([CPPA](https://www.cppa.ca.gov/regulations/cpi_adjustment.html)), or when a business buys, sells or shares data on 100,000 or more residents or households ([California AG](https://oag.ca.gov/privacy/ccpa)).
- Most local contractors fall below these thresholds (judgement). The page still needs a privacy policy that covers ad pixels, call tracking and the CRM.

## 6. Is a $5,000 retainer sensible?

**Yes, for a multi-channel service to an established company. No, for a single channel or a small operator.**

### 6.1 Published US prices

| Agency | Published price | Covers |
|---|---|---|
| [Hook Agency](https://hookagency.com/pricing/) (home services only) | Most clients pay $5,000 to $8,000 a month | Search, paid ads and website |
| Hook Agency, by item | SEO $3,750; Google Ads with LSA from $2,000; Meta from $3,000; website $1,000 or $2,000 for 12 months | Each priced separately |
| [Redefine Web](https://redefineweb.com/industries/home-services-marketing-agency/home-services-marketing-retainer/) | $1,499, $2,499, $3,999, or from $6,000 | $3,999 includes SEO, GBP, Google Ads up to $8K spend, and Meta |
| WebFX | Local SEO from [$575](https://www.webfx.com/industries/home-services/agency/); [PPC](https://www.webfx.com/ppc/pricing/) $750 up to $5K spend, then $975 or 15% to $30K | Single channels |
| [Hook Agency guide](https://hookagency.com/blog/digital-marketing-costs-for-home-service-businesses-in-2026/) | Most home service firms pay $2,500 to $10,000 | Agency's own estimate |
| [Valley Marketing Group](https://thevalleymarketinggroup.com/blog/hvac-home-services-marketing-cost-2026/) | $3,500 to $6,000 | SEO plus Google Ads, the "main lane" |

$5,000 sits in the middle of the market, and matches the entry point of a US specialist with published US case studies. A new entrant without US results should expect to be compared on scope and terms (judgement). For Google Ads alone at $5,000 of spend, it is 2.5 to 7 times what these agencies charge.

### 6.2 Ad budget behind it

- The median business spends $3,988 a month on LSA and gets 76 leads (SearchLight, Oct 2026).
- The average pest control client spends $6,656 a month on all paid ads (Coalmarch).
- Roofing accounts spending $15,000 or more a month returned 9.3x on Google Ads. Those under $5,000 returned 3.9x ([Roofing Data](https://roofingdata.substack.com/p/a-roofing-lead-costs-280-on-google), 15 accounts).

Worked example, own calculation, using SearchLight's January 2026 averages for non-branded search ($149 a lead, $804 a paying customer, $2,516 a ticket):

| Ad spend | Retainer | Leads | Customers | Revenue | Revenue per $1 of total cost |
|---|---|---|---|---|---|
| $2,500 | $5,000 | 17 | 3 | $7,800 | $1.04 |
| $5,000 | $5,000 | 34 | 6 | $15,600 | $1.56 |
| $10,000 | $5,000 | 67 | 12 | $31,300 | $2.09 |
| $15,000 | $5,000 | 101 | 19 | $46,900 | $2.35 |

This is revenue, not profit, and it counts first jobs only. It excludes LSA, which returned a median 7.26x in October, and any organic leads. It shows that the retainer does not pay for itself on search alone at low spend. Do not publish this table as a forecast.

### 6.3 Which size it fits

Published norms for marketing as a share of revenue: 6.6% is the actual average in pest control (NPMA and PCO Bookkeepers). The SBA suggested 7 to 8% for firms under $5M, in [2012 guidance](https://webarchive.library.unt.edu/web/20120927044340/http://www.sba.gov/community/blogs/how-set-marketing-budget-fits-your-business-goals-and-provides-high-return-investmen). A speaker on the [HVAC trade body's blog](https://hvac-blog.acca.org/smart-spending-how-to-allocate-your-2026-marketing-budget-for-maximum-roi/) suggests 10% for growth.

Added 1 January 2027, both pages opened that day. These are advice from firms that sell to contractors, not survey data:

- [BDR, June 2026](https://www.bdrco.com/?p=38249), HVAC: 10 to 15% of revenue under $1M, 8 to 12% from $1M to $3M, 5 to 8% above $3M. The site refuses some automated requests, so check it in a browser.
- [Hook Agency](https://hookagency.com/blog/plumbers-marketing-spend/), plumbing: 5 to 8% under $1M, 8 to 12% from $1M to $5M, 10 to 15% or more above that.

| Retainer plus ads | Per year | Revenue needed at 10% | At 8% | At 6.6% |
|---|---|---|---|---|
| $10,000 a month | $120,000 | $1.2M | $1.5M | $1.8M |
| $15,000 a month | $180,000 | $1.8M | $2.25M | $2.7M |

(Own calculation.)

**Fits:**

- Contractors with about $1.5M or more in revenue, at least $5,000 a month for ads, and someone to answer the phone. $10,000 or more is safer for roofing and HVAC.
- Pest control firms building recurring accounts.
- Real estate teams, brokerages and builders. The median team does about 31 sides and $17.5M a year ([NAR](https://www.nar.realtor/news/economists-outlook/the-feature-sheet-2026-member-profile)).

**Does not fit:**

- Owner-operators and one- or two-truck firms. 57% to 65% of establishments in these trades have fewer than five staff.
- Firms under about $1M in revenue.
- Individual agents. The median REALTOR earned $59,200 gross in 2025 and spent $9,530 on the whole business. The retainer alone is $60,000 a year.

The page should say this plainly. A short "who this is not for" section will save both sides time (judgement).

## 7. Not verified

Do not use these without further work.

**Benchmarks**

- Trade-level Meta CPL for 2025 or 2026, in any trade. Several blogs publish figures without a sample.
- Pest control Meta CPL, booking rate, average ticket and lifetime value.
- LSA CPL for real estate. The only dataset found had 35 leads ($15.30). Other pages quote $6 to $75 with no data.
- Home builder CPL. One builder agency says [no industry standard exists](https://www.doyouconvert.com/blog/building-your-cost-per-lead-benchmark/).
- A $98.12 pest control search CPL credited to PCT and Evergrow. The page blocks automated reading.
- LocaliQ's 2026 all-industry sample size. The figure appeared only in a search snippet.
- LinkedIn Ads benchmarks for these trades were not researched. LinkedIn is a weak fit for homeowner leads, and belongs with builders and commercial work (judgement).

**Market**

- IBISWorld figures for plumbers and electricians, and its revenue figures.
- Zonda Cost vs Value 2026 for roofing. The site blocks automated reading.
- Census counts of businesses without employees.
- A primary source for HVAC seasonality. Lennox's 10-K could not be opened.

**Behaviour**

- Emergency share of plumbing, electrical and pest leads.
- "Calls convert 10 to 15 times better than web forms". Widely repeated; no primary source found.
- The well-known Google "near me" visit statistics. The original page no longer loads.

**Rules**

- Meta's own definition of a housing ad, including "housing repairs".
- Whether federal do-not-call lawsuits cover text messages. Courts are reported to be split; no ruling was opened.
- The Texas registration fee, security deposit and exemption list in the statute itself.
- Scorpion's and Clutch's prices. Both sites block automated reading.
