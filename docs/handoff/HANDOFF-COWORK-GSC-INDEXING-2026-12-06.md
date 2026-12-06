# Handoff for Claude Cowork: request Google indexing for six new pages

Written 6 Dec 2026 by Claude Code. You work in the browser only. Code changes stay
with Claude Code, so report back anything it needs (see "Report back" at the end).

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
- All six pages are live (HTTP 200) since 6 Dec 2026: the two guides in commit `2ed57ac`, the four service pages
  in commits `218f8c1`–`403d97a` on `main`.
- All six are in https://qdnco.com/sitemap.xml.
- All six were submitted to IndexNow (Bing etc.) on 6 Dec 2026; it accepted them (200). Google doesn't use IndexNow,
  which is why this handoff exists.

## URLs
Guides:
1. https://qdnco.com/guides/plotted-development-marketing.html
2. https://qdnco.com/guides/real-estate-seo-and-geo-for-developers.html

Service pages (do these first; they are the commercial pages):
3. https://qdnco.com/services/meta-ads-real-estate-bangalore/
4. https://qdnco.com/services/google-ads-real-estate/
5. https://qdnco.com/services/real-estate-project-launch-marketing/
6. https://qdnco.com/services/

Use these exact URLs: `https`, no `www`. The guides end in `.html`; the service pages end in `/`.

**Daily limit:** Google allows only a small number of indexing requests a day (often about 10 per property). If you hit
"Quota exceeded", stop, note which URLs are left, and finish them the next day. Order of priority: 3, 4, 5, 1, 2, 6.

---

## Task 1: Request indexing (do this for each URL, one at a time)
1. Open Search Console and select the qdnco.com property (see Accounts).
2. Paste the URL into the **"Inspect any URL in …"** bar at the top and press Enter. Wait for the result.
3. Read the result:
   - **"URL is on Google"**: it's already indexed. Don't request indexing. Note "already indexed".
   - **"URL is not on Google"**, usually "URL is unknown to Google" for a new page: go on to step 4.
   - Anything else, such as "Excluded by 'noindex' tag", "Blocked by robots.txt", "Duplicate" or a canonical
     that isn't this URL: **stop**, don't request indexing, and copy the exact message into the report. Claude Code fixes it.
4. Optionally click **Test live URL** and confirm "URL is available to Google". If it isn't, stop and report the message.
5. Show Vinayak → his yes → click **Request indexing**. Wait for "Indexing requested" (this can take about a minute).
   - If you see "Quota exceeded", stop and note it. The daily limit resets the next day.
6. Repeat for the next URL, in the priority order above.

## Task 2: Sitemap status check (look only)
Indexing → **Sitemaps**. Find `https://qdnco.com/sitemap.xml` and note its **Status** and **Last read** date.
Don't submit, resubmit or remove anything. If the sitemap isn't listed at all, note that and ask Vinayak;
don't add it unless he says yes.

## Note: GA4 handoff of 5 Dec
In `docs/HANDOFF-COWORK-GA4-ADMIN-2026-12-05.md`, **Task 9 (post-deploy URL check) is done.** The 404 redirects went live
on 6 Dec (commit `b1b864e`) and Claude Code checked every URL in that table: each one ends on a working page,
and the made-up URL shows the "Page not found" page as it should. Tasks 1–8 there are still open. Do them only if Vinayak asks.

---

## Report back (paste this filled in for Vinayak and Claude Code)
```
Property used: ______
URL 1 (guides/plotted-development-marketing): status before ______ | live test ______ | indexing requested yes/no
URL 2 (guides/real-estate-seo-and-geo-for-developers): status before ______ | live test ______ | indexing requested yes/no
URL 3 (services/meta-ads-real-estate-bangalore/): status before ______ | live test ______ | indexing requested yes/no
URL 4 (services/google-ads-real-estate/): status before ______ | live test ______ | indexing requested yes/no
URL 5 (services/real-estate-project-launch-marketing/): status before ______ | live test ______ | indexing requested yes/no
URL 6 (services/): status before ______ | live test ______ | indexing requested yes/no
URLs left for tomorrow (quota): ______
Problems or exact error messages: ______
Sitemap status: ______ | last read: ______
Anything skipped or pending: ______
```

## Done when
- [ ] Each of the six URLs is either already indexed or shows "Indexing requested" (or is listed as left for the next day because of the quota)
- [ ] Any blocker (noindex, robots, canonical, quota) is copied into the report word for word
- [ ] The sitemap status was noted
