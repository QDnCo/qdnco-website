# US launch: SEO plan for qdnco.com/us/

Date: 12 December 2026. Status: plan only; nothing here is built or deployed.

## 0. Summary

1. **Build four pages now:** `/us/`, pest control, electrician, and real estate developer. Build plumbing/HVAC and roofing next, each once it passes the uniqueness gate in section 2.3. Do not build US case studies, US pricing, LinkedIn Ads or city pages yet.
2. **Publish `/us/` first and leave the redirect off.** Switch it on only after Google has indexed `/us/` and the checks in section 5.7 pass.
3. **Redirect design:** a 302 from the exact path `/` only, for visitors located in the US, skipping crawlers, anyone who chose India, and anyone already browsing the site.
4. **Main risk:** Google's documentation advises against IP-based redirects and says to treat Googlebot like any other visitor from its country. Following that literally would hide the India home page from Google. Exempting crawlers protects the page but departs from the written advice (section 5.2).
5. **Biggest technical trap:** Hostinger's CDN [caches 302 responses for up to 20 minutes](https://www.hostinger.com/support/how-hostinger-cdn-caching-works/) by default. Without a `no-store` header, one US visitor's redirect could be served to Indian visitors and to Googlebot.

### What could not be verified

| Item | Status |
|---|---|
| US search volume, difficulty, CPC for every keyword | **Unknown.** OpenSEO is connected but has 0 credits and no project. No figures are estimated here. |
| Exact Google ranking positions | **Unknown.** The SERP review used a US web search tool. It shows who is present, not their position. |
| Current US impressions for qdnco.com | **Unknown.** The connected Search Console account lists only vyostra.com. |
| `GEOIP_COUNTRY_CODE` on this hosting plan behind Hostinger CDN | Documented by Hostinger, **not tested on the live server**. |
| The conditional `no-store` header on LiteSpeed | Works on local Apache 2.4.67, **not tested on LiteSpeed**. |
| What $5,000 a month includes, whether ad spend is extra, contract length, US hours, US phone | **TODO(vinayak)** |
| Any US or home-services client result | **None found in the repository.** Do not imply any. |
| Whether QDnCo has managed Google Local Services Ads | **TODO(vinayak)** |

---

## 1. Keyword research

Volume, difficulty and CPC are unknown for every row. "Seen in results" lists sites the search returned on 12 December 2026, in no ranking order.

### 1.1 Terms with commercial intent

| Term | Intent | Seen in results | Owner page |
|---|---|---|---|
| home services marketing agency | Hire | WebFX, SEO.com, Comrade, Scorpion, Ignite Visibility, Hook Agency | `/us/` |
| contractor marketing agency | Hire, broader (includes general contractors) | WebFX, Higher Visibility, SmartSites, Straight North, Builder Funnel | `/us/` (secondary) |
| pest control marketing agency | Hire | Scorpion, WebFX, Hook Agency, 97th Floor, Blue Corona, Thrive, Mad Fish Digital | Pest control |
| pest control google ads / PPC agency | Hire | Scorpion, Thrive, Blue Corona, WebFX, Go Fish Digital, Cube Creative; many Fiverr and Upwork listings | Pest control (section) |
| pest control lead generation | Mixed: pay-per-lead sellers and agencies | Hook Agency, Service Direct, Thrive, Scorpion, FieldRoutes | Pest control (section) |
| electrician marketing agency | Hire | WebFX, Ignite Visibility, Hook Agency, Scorpion, Thrive, Straight North, SmartSites | Electrician |
| google ads for electricians | Mostly how-to | Housecall Pro, ServiceTitan, Jobber, Comrade, LinkNow, Blue Corona | Electrician (section) |
| plumbing marketing agency | Hire | Hook Agency, WebFX, Blue Corona, Straight North, RYNO, Comrade | Plumbing and HVAC |
| HVAC marketing agency | Hire | WebFX, SEO.com, Hook Agency, Thrive, Comrade, Ignite Visibility, Foxxr | Plumbing and HVAC |
| roofing marketing agency | Hire | WebFX, Hook Agency, JobNimbus, Thrive, Socius, Comrade, Webtonic | Roofing |
| google ads for roofers / roofing PPC | Mixed | Hook Agency, ServiceTitan, Scorpion, WebFX, JobNimbus, HawkSEM | Roofing (section) |
| local services ads management | Hire | WebFX, Sterling Sky, Blue Corona, Hook Agency, Single Grain | None yet (2.2) |
| home builder marketing agency | Hire | WebFX, Higher Visibility, OuterBox, Chatter Buzz, Hook Agency, Blue Corona | Real estate (secondary) |
| real estate developer marketing agency | Hire | Evenbound, Mediaboom, Etho SEO, The Influence Agency, plus articles | Real estate |
| real estate marketing agency | Mostly realtors comparing tools and lists | Luxury Presence, Ylopo, Placester, WebFX, The Close, HousingWire | Not targeted |
| LinkedIn ads for commercial contractors | Thin, mostly articles | Hook Agency, Webtonic, Contractor Magazine, Coalition | `/us/` and roofing (section) |
| contractor / HVAC marketing cost | Research before hiring | Hook Agency, WebFX, Housecall Pro | `/us/` FAQ |

### 1.2 What this means

- **Head terms are crowded.** The same specialists (Scorpion, WebFX, Hook Agency, Blue Corona, Thrive) appear across almost every trade, with years of trade-specific pages. A new folder on an Indian real estate site should not expect early rankings. Treat these pages first as landing pages for ads, outreach and referrals, and second as organic pages.
- **"Google ads for electricians" is mainly a how-to search.** Contractor software companies dominate it. Cover it as a section, not a separate page.
- **"Real estate marketing agency" in the US mostly means tools for individual agents.** A $5,000 minimum does not suit most of them. Developers and home builders match QDnCo's actual experience better.
- **The developer term looks less crowded** than the trade terms: results mixed small agencies, articles and non-US sites. This is an observation from one search, not a difficulty score.

### 1.3 Price context

These are published by agencies and software vendors, so treat them as market claims:

- Hook Agency: most home service businesses pay [$2,500 to $10,000 a month](https://hookagency.com/blog/digital-marketing-costs-for-home-service-businesses-in-2026/).
- WebFX: HVAC marketing costs [$2,500 to $12,000 a month](https://www.webfx.com/blog/home-services/hvac-marketing-pricing/).
- Housecall Pro: agency fees range from [$1,500 to over $7,000 a month](https://www.housecallpro.com/resources/digital-marketing-agencies-for-home-services/), with ad spend usually separate.
- Sterling Sky: Local Services Ads management [from $950 a month plus $500 setup](https://www.sterlingsky.ca/local-service-ads-management-and-consulting-services/).

$5,000 sits inside the first three ranges. The page must therefore say clearly what it includes.

### 1.4 To finish this section

Add OpenSEO credits (or use Google Keyword Planner) and pull US metrics for the 17 terms above. Do this before building the second group of pages, because volume should decide their order.

---

## 2. Page map

### 2.1 Build now

#### `/us/`

- **Primary keyword:** home services marketing agency
- **Title (57):** Home Services Marketing Agency for US Contractors | QDnCo
- **Meta (155):** Google, Meta and LinkedIn ads, local SEO, websites and lead follow-up for US pest control, electrical, plumbing, HVAC and roofing firms. From $5,000/month.
- **H1:** Home services marketing agency for US contractors
- **Intro (53 words):** QDnCo is a home services marketing agency for US pest control, electrical, plumbing, HVAC, roofing and real estate businesses. We run Google, Meta and LinkedIn ads, local SEO, websites and lead follow-up from $5,000 a month. The team works remotely from Bengaluru, India, and the work is judged on booked jobs, not clicks.
- **Must include:** what $5,000 covers (`#pricing`), one section per trade (`#plumbing-hvac` and `#roofing` stand in until those pages exist), a proof section, the FAQ from section 6, `#contact`, and a small "India site" link.

#### `/us/pest-control-marketing/`

- **Primary keyword:** pest control marketing agency
- **Title (55):** Pest Control Marketing Agency: Ads, SEO & Leads | QDnCo
- **Meta (153):** Google and Meta ads, local SEO, websites and lead follow-up for US pest control companies, planned around seasons and recurring plans. From $5,000/month.
- **H1:** Pest control marketing agency for US companies
- **Intro (50 words):** A pest control marketing agency should fill your routes with calls that become inspections and recurring plans, not just form fills. QDnCo runs Google and Meta ads, local SEO, websites and lead follow-up for US pest control companies from $5,000 a month, and tracks one-time jobs and recurring customers separately.
- **Content only this page can have:** one-time versus recurring value, seasonal budget by pest, termite and bed bug jobs versus general pest, and searches to exclude (DIY products, jobs, identification questions).

#### `/us/electrician-marketing/`

- **Primary keyword:** electrician marketing agency
- **Title (54):** Electrician Marketing Agency: Google Ads & SEO | QDnCo
- **Meta (149):** Google Ads, Meta ads, local SEO and lead follow-up for US electrical contractors, built around panels, EV chargers and generators. From $5,000/month.
- **H1:** Electrician marketing agency for US electrical contractors
- **Intro (51 words):** An electrician marketing agency should bring in the jobs you want more of, such as panel upgrades, EV chargers and generators, rather than every small repair call. QDnCo manages Google and Meta ads, local SEO, websites and lead follow-up for US electrical contractors from $5,000 a month, reported by job type.
- **Content only this page can have:** campaign structure by job type, a "Google Ads for electricians" section, residential versus commercial, and searches to exclude (jobs, apprenticeships, wiring how-tos, parts).

#### `/us/real-estate-developer-marketing/`

- **Primary keyword:** real estate developer marketing agency
- **Title (50):** Real Estate Developer Marketing Agency, US | QDnCo
- **Meta (146):** Google, Meta and LinkedIn ads, project websites and lead follow-up for US real estate developers, home builders and brokerages. From $5,000/month.
- **H1:** Real estate developer marketing agency for US projects
- **Intro (52 words):** A real estate developer marketing agency plans the launch, runs the ads and follows up every enquiry until a sales appointment. QDnCo does this for developers in India and now offers it to US developers, home builders and brokerages from $5,000 a month. We have no US project results to show yet.
- **Content only this page can have:** how launch work in India transfers and what does not, and US housing ad limits. Google bars targeting housing ads by [age, gender, marital status, parental status or ZIP code in the US and Canada](https://support.google.com/adspolicy/answer/143465?hl=en). Meta [fixes age at 18 to 65+, removes gender, ZIP code and lookalike targeting](https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/special-ad-category).
- **Overlap control:** keep "US" in the title, H1 and copy so it does not compete with `/` (India) or `/dubai/`.

### 2.2 Do not build yet

| Page | Why | What would change that |
|---|---|---|
| `/us/case-studies/` | No US or trade results exist in the repository. The title alone would mislead. | Two or more real US results, with permission. Until then, link to `/work/` and label it as India work. Roboprenr (local SEO) and LogicLaunch (B2B) are the closest matches. |
| `/us/pricing/` | One number with undefined scope is a thin page. | An approved table of inclusions, ad spend rules and contract terms. |
| `/us/local-services-ads-management/` | Clear hiring intent and the best later candidate, but it is not in the stated offer. | Confirmation that QDnCo has managed these accounts. |
| `/us/linkedin-ads/` | Little trade-specific demand seen. | Keyword data showing otherwise. |
| `/us/google-ads/`, `/us/meta-ads/`, `/us/local-seo/` | Generic service pages would overlap the trade pages. | Unique service content plus volume data. |
| State or city pages | Doorway pages. QDnCo has no US locations. | Nothing currently foreseen. |
| US blog | No capacity or data case yet. | Trade pages indexed and earning impressions. |

### 2.3 Build next, behind a uniqueness gate

Google's spam policy lists ["substantially similar pages"](https://developers.google.com/search/docs/essentials/spam-policies) and pages that funnel visitors elsewhere as doorway abuse. Six trade pages with the trade name swapped would fit that description.

**Gate:** publish a trade page only if most of its body could not be moved to another trade page by changing the noun. At minimum it needs its own job-type table, seasonality, excluded searches, cost calculation and three FAQs.

#### `/us/plumbing-hvac-marketing/`

- **Primary keyword:** plumbing and HVAC marketing agency
- **Title (53):** Plumbing & HVAC Marketing Agency for US Firms | QDnCo
- **Meta (147):** Google and Meta ads, local SEO, websites and lead follow-up for US plumbing and HVAC companies, split by repair and replacement. From $5,000/month.
- **H1:** Plumbing and HVAC marketing agency for US companies
- **Intro (51 words):** A plumbing and HVAC marketing agency has two jobs: catch emergency calls now and win planned replacements later. QDnCo runs Google and Meta ads, local SEO, websites and lead follow-up for US plumbing and HVAC companies from $5,000 a month, with separate budgets and reporting for repair calls and system replacements.
- **Trade-off:** competitors run separate plumbing and HVAC pages, so one combined page will be a weaker match for each term. That is still better than two thin pages.

#### `/us/roofing-marketing/`

- **Primary keyword:** roofing marketing agency
- **Title (54):** Roofing Marketing Agency: Ads, SEO & Follow-Up | QDnCo
- **Meta (143):** Google and Meta ads, local SEO, websites and lead follow-up for US roofing companies, reported by inspection and signed job. From $5,000/month.
- **H1:** Roofing marketing agency for US roofing companies
- **Intro (52 words):** A roofing marketing agency should be judged on inspections booked and contracts signed, because roofing clicks and leads are expensive. QDnCo runs Google and Meta ads, local SEO, websites and lead follow-up for US roofing companies from $5,000 a month, and adds LinkedIn ads where you sell commercial roofs to property managers.

**Owner approval needed:** the intros promise reporting by job type, recurring customer, inspection and signed job. Publish those lines only if QDnCo will deliver them.

### 2.4 Site changes that go with the pages

- `make-sitemap.mjs` needs no change. It includes any page with a canonical tag that is not `noindex`. Run it after the pages are committed, so `lastmod` is right.
- `robots.txt` needs no change.
- `llms.txt`: add a short "United States" section. It currently says QDnCo sells to real estate developers first, so the two statements must agree. Google says such files [are not needed for Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).
- `/answers/do-you-work-outside-real-estate.html`: update so it does not contradict the US offer.
- India home page: add a plain, crawlable link to `/us/`. Without it, `/us/` depends on the sitemap and hreflang for discovery.
- US pages: link to India, with no visible Dubai link. The Dubai hreflang tag in the `<head>` must stay; visitors do not see it.
- Analytics: `site_region` in `app-home.js` only knows `dubai` and `india`. Add `us`.

---

## 3. Schema plan

| Page | Use | Notes |
|---|---|---|
| `/us/` | `WebPage`, `Organization`, `Service` (one per real service), `BreadcrumbList` | Reuse `@id` `https://qdnco.com/#organization` |
| Trade pages | `WebPage`, `Service`, `BreadcrumbList` | `provider` points to the same organization `@id` |
| Real estate page | `WebPage`, `Service`, `BreadcrumbList` | Audience: developers, home builders, brokerages |

**Rules**

- On US pages the organization type is `Organization` only. Do not copy `LocalBusiness` and `ProfessionalService` from the India home page.
- If an address appears, use the real Bengaluru one. No US address, map, coordinates or opening hours.
- `areaServed` is `{"@type": "Country", "name": "United States"}`. It describes the market, not an office.
- No `AggregateRating` or `Review`. Google makes an organization's reviews about itself [ineligible for stars](https://developers.google.com/search/docs/appearance/structured-data/review-snippet).
- Add an `Offer` with a $5,000 monthly minimum only once the same price and scope are visible on the page. Google requires markup to [match visible content](https://developers.google.com/search/docs/appearance/structured-data/sd-policies).
- `FAQPage` is optional. Google [stopped showing FAQ rich results on 7 May 2026](https://developers.google.com/search/updates), so it brings no Google display benefit.
- Google says [no special schema is needed](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) for its AI features.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://qdnco.com/us/#webpage",
      "url": "https://qdnco.com/us/",
      "name": "Home Services Marketing Agency for US Contractors",
      "inLanguage": "en-US",
      "about": { "@id": "https://qdnco.com/#organization" }
    },
    {
      "@type": "Organization",
      "@id": "https://qdnco.com/#organization",
      "name": "QDnCo",
      "url": "https://qdnco.com/",
      "logo": "https://qdnco.com/brands/qdco-logo.jpg",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Bengaluru",
        "addressRegion": "Karnataka",
        "addressCountry": "IN"
      }
    },
    {
      "@type": "Service",
      "@id": "https://qdnco.com/us/#google-ads",
      "name": "Google Ads management for US home service companies",
      "serviceType": "Google Ads management",
      "provider": { "@id": "https://qdnco.com/#organization" },
      "areaServed": { "@type": "Country", "name": "United States" }
    }
  ]
}
```

---

## 4. Hreflang

Put this identical block in the `<head>` of `/`, `/dubai/` and `/us/`:

```html
<link rel="alternate" hreflang="en-IN" href="https://qdnco.com/" />
<link rel="alternate" hreflang="en-AE" href="https://qdnco.com/dubai/" />
<link rel="alternate" hreflang="en-US" href="https://qdnco.com/us/" />
<link rel="alternate" hreflang="x-default" href="https://qdnco.com/" />
```

- Each page keeps a canonical to itself. `/us/` uses `https://qdnco.com/us/`.
- All three pages must ship together. Google [ignores tags that are not returned](https://developers.google.com/search/docs/specialty/international/localized-versions) by the other page.
- `x-default` stays on `/`. Google suggests it for [auto-redirecting home pages](https://developers.google.com/search/docs/specialty/international/localized-versions), and it keeps visitors from other countries on the current page.
- Do not add hreflang to the US trade pages. They have no equivalent in India or Dubai.
- The three home pages differ in content, not only in region. Hreflang is a hint, and Google may treat them as separate pages.

Hreflang can show `/us/` directly to US searchers. The redirect therefore matters mainly for people who type the address or follow a link to `/`.

---

## 5. Geo routing

### 5.1 What Google says

| Source | Statement |
|---|---|
| [Locale-adaptive pages](https://developers.google.com/search/docs/specialty/international/locale-adaptive-pages) (updated 10 Dec 2025) | Default Googlebot IPs "appear to be based in the USA". Googlebot sends no `Accept-Language`. "Treat it like you would treat any other user from that country." Separate URLs with hreflang are recommended. |
| [Multi-regional sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) | "Don't use IP analysis to adapt your content." Avoid automatic redirects between language versions. Offer links instead. |
| [Redirects](https://developers.google.com/search/docs/crawling-indexing/301-redirects) | A 302 is not used as a signal that the target should be canonical, though the target may still be indexed. A 301 is. **A JavaScript `location` redirect is listed as permanent.** |
| [Googlebot](https://developers.google.com/search/docs/crawling-indexing/googlebot) | From US IPs, Googlebot's time zone is Pacific Time. |
| [John Mueller, Sept 2021](https://www.seroundtable.com/google-psa-geotargeting-redirect-google-32152.html) | If a service geo-redirects URLs, "make sure not to redirect to Google if you want your pages indexed." |
| [John Mueller, Jan 2019](https://www.seroundtable.com/google-geolocation-redirects-are-okay-26933.html) | For countries, follow the documentation. If redirecting the home page, make sure the country URLs do not redirect. "Ideally use banners." The same article quotes Google advice not to write special code for Googlebot. |

**These statements conflict.** The documentation says to treat Googlebot like a US visitor. The 2021 statement says not to redirect it. No source found endorses a design that redirects US visitors on `/` and also guarantees the India page stays indexed.

### 5.2 Options

| Option | Meets the owner's wish | India home page in Google | Fit with Google's advice |
|---|---|---|---|
| A. Banner on `/`, no redirect | Partly | Safe | Best |
| B. 302 for US visitors **and** Googlebot | Yes | **Likely lost:** most crawls would see only `/us/` | Literal fit |
| C. 302 for US visitors, crawlers exempt | Yes | Protected while the exemption works | Departs from "treat it like any other user" |
| D. Move India to `/in/`, make `/` a router | Yes | Moves the strongest page, with ranking risk | Good |

**Recommendation: C, with A as the fallback.** Ship A first. If the owner will accept no policy risk at all, stay on A. Consider D only if the US becomes the main market.

### 5.3 Rules the design must follow

| Concern | Decision |
|---|---|
| Path | Only exact `/`. Never `/us/`, `/dubai/`, guides or any other page. |
| Status | 302. Never 301 or JavaScript. |
| Choosing India | The "India site" link on `/us/` goes to `/` and sets the cookie `qd_region=in`. A visitor coming from any qdnco.com page is never redirected, so the link works even without the cookie. |
| How long it lasts | Set 180 days. Safari deletes script-set cookies after [7 days without interaction](https://webkit.org/tracking-prevention/), so some visitors will see `/us/` again. |
| Crawlers | Two guards: the request must have `Accept-Language` (Googlebot sends none, and this applies equally to all visitors), and known crawler names are skipped. |
| Unknown country | Stay on `/`. This covers an empty value and Cloudflare's `XX` (unknown) and `T1` (Tor). |
| Loops | `/us/` never redirects by location. |
| Campaign parameters | The query string is kept, including UTM tags and `gclid`. Browsers also [carry over any `#fragment`](https://www.rfc-editor.org/rfc/rfc9110#section-10.2.2). Ads should still link straight to `/us/` pages. |
| Caching | The 302 must be sent with `private, no-store`, because Hostinger CDN [caches 302s for up to 20 minutes](https://www.hostinger.com/support/how-hostinger-cdn-caching-works/). `/` itself already sends `no-cache` and showed `DYNAMIC` (not cached) on 12 December. |
| `Vary` | Do not rely on it. Cloudflare [ignores most `Vary` values by default](https://developers.cloudflare.com/cache/concepts/cache-control/), and visitor country is not a header browsers send. |

**Existing script on `/` and `/dubai/`:** it sends visitors between India and Dubai by device time zone, using JavaScript. Do not add US time zones to it. Googlebot reports Pacific Time, Google treats JavaScript redirects as permanent, and the script's crawler check does not match `Google-InspectionTool` or `GoogleOther`.

### 5.4 Which country signal exists

| Service | Signal |
|---|---|
| Hostinger CDN | **No country header is documented.** It lists [`X-Forwarded-For`, `X-Real-IP` and `X-Forwarded-Proto`](https://www.hostinger.com/support/hostinger-cdn-visitor-ip-addresses-in-logs-and-analytics/). |
| Hostinger web server | [`GeoIPEnable On`](https://www.hostinger.com/support/3738302-how-to-enable-geoip-at-hostinger/) provides `%{ENV:GEOIP_COUNTRY_CODE}` for `.htaccess` rules. |
| Cloudflare | [`CF-IPCountry`](https://developers.cloudflare.com/fundamentals/reference/http-headers/) to the origin once IP Geolocation is enabled, and `ip.src.country` inside its own rules. |

Two consequences:

- **The redirect does not need the future DNS change.** The current hosting may already support it, subject to the tests in 5.7.
- **Do not run both CDNs.** Hostinger says Cloudflare in front of its CDN is [not supported](https://www.hostinger.com/support/hostinger-cdn-vs-cloudflare/). The server may then see Cloudflare's address instead of the visitor's, so the GeoIP rule could misplace visitors. Remove the GeoIP rule before moving to Cloudflare.

### 5.5 `.htaccess` rules

Place this in `site/.htaccess` after the canonical-host block and before "Legacy URLs".

```apache
# ── US visitors opening the bare home page → /us/ (302, never 301) ──
# Skips: anyone who chose India, anyone already on the site, crawlers,
# requests without Accept-Language, and unknown countries.
<IfModule LiteSpeed>
  GeoIPEnable On
</IfModule>
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{REQUEST_METHOD} ^(GET|HEAD)$
  RewriteCond %{ENV:GEOIP_COUNTRY_CODE} ^US$
  RewriteCond %{HTTP:Accept-Language} .
  RewriteCond %{HTTP_COOKIE} !(^|;\s*)qd_region=in(;|$)
  RewriteCond %{HTTP_REFERER} !^https://(www\.)?qdnco\.com(/|$) [NC]
  RewriteCond %{HTTP_USER_AGENT} !(bot|crawl|spider|slurp|preview|Google-|GoogleOther|facebookexternalhit|meta-external|WhatsApp/|ChatGPT-User|Claude-User|Perplexity-User) [NC]
  RewriteRule ^$ https://qdnco.com/us/ [R=302,L,E=QD_GEO:1]
</IfModule>
<IfModule mod_headers.c>
  # Required: Hostinger CDN caches 302s for up to 20 minutes otherwise.
  Header always set Cache-Control "private, no-store" env=QD_GEO
</IfModule>
```

For an origin behind Cloudflare, replace the country line with the one below and remove `GeoIPEnable`:

```apache
  RewriteCond %{HTTP:CF-IPCountry} ^US$
```

The India link on `/us/`:

```html
<a href="/" hreflang="en-IN" data-region="in">India site</a>
<script>
document.querySelector('[data-region="in"]').addEventListener('click', function () {
  document.cookie = 'qd_region=in; Path=/; Max-Age=15552000; SameSite=Lax; Secure';
});
</script>
```

**Local test results** (Apache 2.4.67, with the country simulated):

| Request | Result |
|---|---|
| US browser on `/` | 302 to `/us/`, `private, no-store` |
| US browser on `/?utm_source=x&gclid=abc` | 302 to `/us/?utm_source=x&gclid=abc` |
| US browser arriving from google.com | 302 to `/us/` |
| India, unknown, `XX` or `T1` | 200, stays on `/` |
| India cookie, or a click from `/us/` | 200, stays on `/` |
| No `Accept-Language`; Googlebot, Google-InspectionTool or bingbot names | 200, stays on `/` |
| `/us/` and `/dubai/` from the US | 200, no redirect |
| `www.qdnco.com/?utm_source=x` from the US | 301 to `https://qdnco.com/?utm_source=x`, then the rule applies |

This proves the logic, not LiteSpeed's behaviour.

**If LiteSpeed drops the `no-store` header:** do not go live with this version. Have the rule rewrite internally to a small PHP file that sends the 302 and the header itself, or use Cloudflare.

### 5.6 Cloudflare equivalent

This is the stronger long-term version because the rule runs at Cloudflare rather than at the origin. Single Redirects are [available on all plans, with 10 rules on Free](https://developers.cloudflare.com/rules/url-forwarding/). The expression avoids regular expressions, which Free does not support.

**Rules > Redirect Rules > custom filter expression:**

```
(http.host in {"qdnco.com" "www.qdnco.com"}
 and http.request.uri.path eq "/"
 and http.request.method in {"GET" "HEAD"}
 and ip.src.country eq "US"
 and any(http.request.headers.names[*] == "accept-language")
 and not http.cookie contains "qd_region=in"
 and not http.referer contains "://qdnco.com"
 and not http.referer contains "://www.qdnco.com"
 and not cf.client.bot
 and not lower(http.user_agent) contains "bot"
 and not http.user_agent contains "Google-"
 and not http.user_agent contains "GoogleOther"
 and not http.user_agent contains "facebookexternalhit")
```

- **Type:** Static. **URL:** `https://qdnco.com/us/`. **Status:** 302 (the default is 301). **Preserve query string:** on (off by default).
- This expression was written from the documentation and has not been run in a Cloudflare account. Check it with Cloudflare's Rules simulator first.
- Turn Hostinger CDN off and remove the `.htaccess` geo rule, so only one rule exists.
- Do not use SSL mode "Flexible". The site already forces HTTPS, and that combination causes [redirect loops](https://developers.cloudflare.com/ssl/troubleshooting/too-many-redirects/). Use Full (strict).
- Do not add a "Cache Everything" rule covering `/`.
- Check that Cloudflare's bot settings do not block the AI crawlers that `robots.txt` welcomes.

### 5.7 Rollout

1. **Publish** the pages, hreflang and links in both directions, with no redirect. Optionally show US-time-zone visitors a small banner linking to `/us/`, marked `data-nosnippet`.
2. **Wait** until URL Inspection shows `/us/` indexed with itself as canonical, and `/` still canonical to itself.
3. **Test the country value** with this temporary rule. Open `/qd-geo-check?r=1` from India and from a US connection, changing the number each time to avoid the CDN cache. Remove the rule afterwards.

```apache
  RewriteCond %{ENV:GEOIP_COUNTRY_CODE} ^([A-Z][A-Z])$
  RewriteRule ^qd-geo-check$ https://qdnco.com/404.html?country=%1 [R=302,L]
```

4. **Switch on** the redirect. Immediately check all of these, and roll back if any fails:
   - A US request to `/` returns 302 with `Cache-Control: private, no-store`.
   - Repeated US requests never show `x-hcdn-cache-status: HIT`.
   - An Indian request straight afterwards returns 200 with the India page.
   - Search Console's live test of `/` shows the India page, not a redirect. Faking a Googlebot name from a laptop is not a valid test; the CDN returned 403 to that on 12 December.
5. **Monitor** `/` in URL Inspection twice a week for four weeks, along with India impressions.
6. **Roll back** by deleting the block and flushing the CDN cache. Do so if Google picks `/us/` as the canonical for `/`, reports a redirect on `/`, or shows the US title for India searches.

### 5.8 Remaining risk

- **Policy.** Google and typical US visitors would see different responses on `/`. Google defines cloaking by [intent to manipulate rankings and mislead users](https://developers.google.com/search/docs/essentials/spam-policies). That is not the purpose here: both pages are public, linked and declared with hreflang. I judge the risk of a penalty to be low, but that is a judgement and Google has not approved this design.
- **Indexing.** If the exemption fails, the India home page could drop out of Google or show US content. This is the most damaging outcome and the reason for the staged rollout.
- **Wrong location.** VPN users, travellers and mislabelled IP addresses will sometimes get the wrong page. The India link is their way back.
- **Unlisted crawlers** that send `Accept-Language` will be redirected.

---

## 6. FAQ for `/us/`

The questions come from themes in the agency, software and Google pages reviewed, not from interviews or a Reddit study. Validate them on sales calls. Draft answers:

**1. How much should a contractor pay a marketing agency?**
Published 2026 ranges run from about $1,500 to $12,000 a month, depending on services and market. [Hook Agency](https://hookagency.com/blog/digital-marketing-costs-for-home-service-businesses-in-2026/) says $2,500 to $10,000 for most home service businesses. Ad spend is usually separate. QDnCo starts at $5,000 a month. TODO(vinayak): state what is included and whether ad spend is extra.

**2. How do I know if $5,000 a month makes sense for my company?**
Add the agency fee and ad spend, then divide by your gross profit on an average job. That is the number of extra jobs needed to break even. For illustration, $5,000 in fees plus $5,000 in ads at $1,000 profit per job needs 10 extra jobs a month. If your crews cannot take that many, wait.

**3. What does a lead cost in my trade?**
LocaliQ's US search ad medians were $93.69 for electricians, $129.02 for plumbing, $127.74 for air conditioning and $228.15 for roofing. They cover [3,211 campaigns from April 2024 to March 2025](https://localiq.com/blog/home-services-search-advertising-benchmarks/), so treat them as a guide. The report has no pest control figure.

**4. Who should own the Google Ads account, website and data?**
You should. Ask for admin access to your ad accounts, analytics, domain, website and Google Business Profile from day one. Google says the client account [still owns its data and can remove an agency by unlinking](https://support.google.com/google-ads/answer/7456532?hl=en). Get the same terms in writing for your website and call recordings.

**5. Should I start with Google Ads, Local Services Ads or Facebook?**
Start where people already need you. Google Search reaches someone looking for an electrician today. Local Services Ads charge [only when a customer contacts you](https://support.google.com/localservices/answer/6224841?hl=en) and require screening. Facebook and Instagram suit planned work, seasonal offers and repeat customers more than emergencies.

**6. Is the Google Guaranteed badge still available?**
No. Google replaced it with a single [Google Verified badge](https://blog.google/products/ads-commerce/google-verified-august-2025/) in October 2025 and [ended the money-back guarantee](https://support.google.com/localservices/answer/16498018?hl=en). New advertisers must pass screening to get the badge. Be careful with any agency still selling "Google Guaranteed".

**7. Are shared leads cheaper than running my own ads?**
Per lead, often. Per booked job, not always, because several contractors may be calling the same homeowner. Compare both on cost per booked job over the same period. Your own ads also leave you with an account, a website and call data you keep.

**8. How quickly should we answer a new lead, and can we text them?**
Answer live whenever you can, and call back missed calls at once, because the homeowner is usually contacting others. Automated marketing texts in the US generally need the person's [prior express written consent](https://www.law.cornell.edu/cfr/text/47/64.1200), so add clear consent wording to forms and honor every "STOP". Ask a lawyer to review your setup.

**9. How will I know whether the agency is working?**
Ask for four numbers each month: total cost, qualified leads, booked jobs and revenue from those jobs, by channel. Clicks and impressions do not pay crews. Nobody can guarantee a top Google ranking, and Google [says to be wary of anyone who does](https://developers.google.com/search/docs/fundamentals/do-i-need-seo).

**10. Does it matter that the agency is in India?**
It matters for hours, calls and local knowledge. Bengaluru is 9.5 to 10.5 hours ahead of US Eastern time, so ask who answers during your working day. Ask for a named contact, a fixed weekly call and account ownership. QDnCo has no US office. TODO(vinayak): state US hours and the contact.

**Before publishing:** check whether Meta counts home repair ads as "housing"; secondary sources say it lists housing repair services, but Meta's own wording was not confirmed.

---

## 7. Decisions needed from Vinayak

1. What $5,000 a month includes, whether ad spend is extra, and the contract length.
2. Whether to accept the Google policy risk of option C or stay with the banner.
3. US working hours, the contact person and phone number.
4. Whether QDnCo has managed Local Services Ads.
5. Whether the reporting promises in the page intros can be delivered.
6. Credits for OpenSEO, or Keyword Planner access, and Search Console access for qdnco.com.
