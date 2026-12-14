# Handoff for Claude Cowork: Search Console indexing and long-tail keyword tracking

Written 6 Dec 2026 by Claude Code; updated 9 Dec 2026 (daily posts 7–9 Dec, long-tail keyword work).
You work in the browser only. Code changes stay with Claude Code, so report back anything it
needs (see "Report back" at the end).

## Rules
- **Ask Vinayak and wait for his "yes" before clicking "Request indexing"** (it sends the URL to Google).
  First show him the inspection result for that URL.
- Don't change anything else in Search Console: no sitemap changes, no removals, no settings, no new users.
- If a screen differs from these steps, or a step fails twice, stop and ask him.
- Never invent values. If something is missing, ask Vinayak.

## Accounts
- Browser: **Brave**, Google account **qdnco01@gmail.com** (account index 2, so URLs use `authuser=2`).
- Search Console: https://search.google.com/search-console?authuser=2
- Property: prefer the Domain property **`qdnco.com`**; otherwise use the URL-prefix property `https://qdnco.com/`.
  If neither appears for this account, **stop** and tell Vinayak. Don't add or verify a property yourself.

## Already done (don't redo)
- Every URL below is live (HTTP 200) and in https://qdnco.com/sitemap.xml. Claude Code submits each one to IndexNow
  (Bing etc.) after deploy. Google doesn't use IndexNow, which is why this handoff exists. If a URL returns
  404, it isn't deployed yet: skip it and tell Vinayak.
- 6 Dec: two guides (commit `2ed57ac`) and four service pages (`218f8c1`–`403d97a`).
- 7 Dec: two daily posts and the Dubai insights hub (`93c0519`).
- 8 Dec: "performance marketing for real estate" consolidated on one answer page, with 17 internal links (PR #14).
- 8 and 9 Dec: four daily posts (`65d521b`).
- 9 Dec: long-tail keyword edits on five existing pages (see Task 2).

---

## Task 1: Map the long-tail keywords to their ranking pages, and record a baseline (do first)
Claude Code has no Search Console access for qdnco.com, so it chose target pages by intent. Check that
Google agrees, and record where each query stands today so the 3–4 week re-check has a "before".

1. Performance → Search results → date range **Last 3 months** → Query filter, **Custom (regex)**:
   `^([^ ]+ ){3,}[^ ]+$`
2. For each query in the table, filter by that exact query, open the **Pages** tab, and note the page that
   ranks, its average position, clicks and impressions.
3. Fill in the table in the report. If Google shows a different page, write the actual page.

| Query | Page that should own it |
|---|---|
| performance marketing for real estate | /answers/what-is-real-estate-performance-marketing.html (PR #14) |
| real estate performance marketing | /answers/what-is-real-estate-performance-marketing.html (PR #14) |
| performance marketing for real estate developers | /answers/what-is-real-estate-performance-marketing.html (PR #14) |
| advertise in india from dubai | /answers/can-i-advertise-in-india-from-dubai.html (PR #14) |
| cost per qualified lead | **not edited yet**, see below |
| cpl in real estate | **not edited yet**, see below |
| cost per lead real estate | **not edited yet**, see below |
| difference between lead and enquiry | /answers/difference-between-lead-and-enquiry.html |
| dubai real estate leads for agents and brokers | /dubai/real-estate-lead-generation/ |
| dubai hills property for nri buyers | /dubai/nri-hni-real-estate-marketing/ |
| what should i expect to pay per qualified lead for a 3.5 crore luxury apartment campaign | /answers/cost-per-qualified-lead-luxury-apartments.html |
| trakheesi (any query containing it) | /dubai/trakheesi-permit-guide/ |

**The three cost-per-lead queries are on hold.** The brief says to add the H2 "What is a good cost per qualified lead
in real estate?" to `/pricing/` or `/insights/real-estate-funnel-economics.html`, "whichever ranks". Claude Code
couldn't see which one ranks, and the site also has `/guides/cost-per-qualified-lead-real-estate.html` and
`/answers/what-is-cpl-in-real-estate.html` on the same topic. Report which page Google shows for each of the three
queries. Claude Code adds the section to that page only, so that two pages don't compete for the same keyword.

Skip these off-topic queries: channel vs partner marketing, gated community bangalore, d group layout.

## Task 2: Request indexing (one URL at a time)
For each URL, in this priority order:
1. Paste the URL into the **"Inspect any URL in …"** bar and press Enter. Wait for the result.
2. Read the result:
   - **"URL is on Google"**: for the 9 Dec edited pages, still request indexing (the content changed).
     For the new pages, note "already indexed" and move on.
   - **"URL is not on Google"**: go on to step 3.
   - Anything else ("Excluded by 'noindex' tag", "Blocked by robots.txt", "Duplicate", a canonical that isn't
     this URL): **stop**, don't request indexing, and copy the exact message into the report.
3. Optionally click **Test live URL** and confirm "URL is available to Google".
4. Show Vinayak → his yes → **Request indexing** → wait for "Indexing requested".

**Daily limit:** Google allows only a small number of requests a day (often about 10 per property). When you see
"Quota exceeded", stop, note which URLs are left, and continue the next day in the same order.

| # | URL | Why |
|---|---|---|
| 1 | https://qdnco.com/guides/senior-living-in-india.html | new daily post (India), 9 Dec |
| 2 | https://qdnco.com/dubai/downtown-dubai-indian-buyers/ | new daily post (UAE), 9 Dec |
| 3 | https://qdnco.com/guides/hebbal-real-estate-marketing.html | new daily post (India), 8 Dec |
| 4 | https://qdnco.com/dubai/dubai-marina-resale-indian-buyers/ | new daily post (UAE), 8 Dec |
| 5 | https://qdnco.com/guides/ayodhya-real-estate-market.html | new daily post (India), 7 Dec |
| 6 | https://qdnco.com/dubai/jumeirah-village-circle-indian-investors/ | new daily post (UAE), 7 Dec |
| 7 | https://qdnco.com/answers/what-is-real-estate-performance-marketing.html | expanded to own the keyword, 8 Dec |
| 8 | https://qdnco.com/dubai/trakheesi-permit-guide/ | two new sections + FAQ, 9 Dec |
| 9 | https://qdnco.com/answers/cost-per-qualified-lead-luxury-apartments.html | new title and description, 9 Dec |
| 10 | https://qdnco.com/answers/difference-between-lead-and-enquiry.html | definitions + table, 9 Dec |
| 11 | https://qdnco.com/dubai/real-estate-lead-generation/ | new section, 9 Dec |
| 12 | https://qdnco.com/dubai/nri-hni-real-estate-marketing/ | new section, 9 Dec |
| 13 | https://qdnco.com/services/meta-ads-real-estate-bangalore/ | new service page, 6 Dec |
| 14 | https://qdnco.com/services/google-ads-real-estate/ | new service page, 6 Dec |
| 15 | https://qdnco.com/services/real-estate-project-launch-marketing/ | new service page, 6 Dec |
| 16 | https://qdnco.com/guides/plotted-development-marketing.html | new guide, 6 Dec |
| 17 | https://qdnco.com/guides/real-estate-seo-and-geo-for-developers.html | new guide, 6 Dec |
| 18 | https://qdnco.com/dubai/insights/ | new hub, 7 Dec |
| 19 | https://qdnco.com/services/ | new hub, 6 Dec |

Use these exact URLs: `https`, no `www`. Guides and answers end in `.html`; the others end in `/`.

## Task 3: Sitemap status check (look only)
Indexing → **Sitemaps**. Find `https://qdnco.com/sitemap.xml` and note its **Status** and **Last read** date.
Don't submit, resubmit or remove anything. If it isn't listed, note that and ask Vinayak.

## Task 4: Re-check in 3–4 weeks (on or after 30 Dec 2026)
Repeat Task 1 with the date range **Last 28 days**, and log before/after for each query:

| Query | Page | Position before | Position after | Clicks before → after | Impressions before → after |
|---|---|---|---|---|---|

Send the table to Vinayak and Claude Code.

## Note: GA4 handoff of 5 Dec
In `docs/HANDOFF-COWORK-GA4-ADMIN-2026-12-05.md`, **Task 9 (post-deploy URL check) is done.** The remaining
GA4 tasks are in `docs/handoff/HANDOFF-COWORK-GA4-REMAINING-2026-12-06.md`. Do them only if Vinayak asks.

---

## Report back (paste this filled in for Vinayak and Claude Code)
```
Property used: ______
Task 1 baseline (query | ranking page | position | clicks | impressions):
  ______
Cost-per-lead queries, page Google shows: cost per qualified lead ______ | cpl in real estate ______ | cost per lead real estate ______
Task 2 indexing (URL # | status before | indexing requested yes/no):
  ______
URLs left for the next day (quota): ______
Problems or exact error messages: ______
Sitemap status: ______ | last read: ______
Anything skipped or pending: ______
```

## Done when
- [ ] Baseline table filled in, including the page Google shows for the three cost-per-lead queries
- [ ] Each URL in Task 2 shows "Indexing requested" or "already indexed", or is listed for the next day because of the quota
- [ ] Any blocker is copied into the report word for word
- [ ] A reminder is set for the Task 4 re-check on or after 30 Dec 2026
