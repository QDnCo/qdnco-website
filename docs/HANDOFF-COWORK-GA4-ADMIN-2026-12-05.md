# Handoff for Claude Cowork: qdnco.com GA4 admin, Clarity and post-deploy checks

Written 5 Dec 2026 by Claude Code. You work in the browser only. Code changes stay
with Claude Code, so report back anything it needs (see "Report back" at the end).

## Rules
- **Ask Vinayak and wait for his "yes" before every Save, Link, Create or Activate.**
  First show him what you are about to change: page, field, old value, new value.
- Don't change anything this handoff doesn't list. Don't delete anything.
- If a screen differs from these steps, or a step fails twice, stop and ask him.
- Never invent values such as IPs, IDs or account names. Ask Vinayak.

## Accounts
- Browser: **Brave**, Google account **qdnco01@gmail.com** (account index 2, so URLs use `authuser=2`).
- GA4 account 409593530, property **556023581**, web stream "qdnco.com (India + Dubai)",
  stream ID **15847177284**, measurement ID **G-GZE73M9Q4M**.
- GA base URL: `https://analytics.google.com/analytics/web/?authuser=2#/a409593530p556023581/`

## Already done (don't redo)
- GA loads only on qdnco.com, never on localhost.
- `whatsapp_click`, `call_click`, `email_click`, `file_download`, `lead_form_open`,
  `forecast_calculated` are live in `/js/analytics.js`. `generate_lead` fires only after a confirmed submit and is already a key event.
- Enhanced measurement is fully on.
- 404 fixes (301 redirects in `.htaccess`) are committed on branch `fix/ga4-404-sweep-2026-12-05`.
  They are **not live** until Vinayak merges the PR to `main`; the merge deploys automatically.
- Microsoft Clarity code is ready but **disabled**: it needs a real project ID (task 1).

---

## Task 1: Create the Clarity project (do first; Claude Code needs the ID)
1. Open https://clarity.microsoft.com and sign in with Google as qdnco01@gmail.com.
2. Ask Vinayak, then create a new project: name `QDnCo`, website `https://qdnco.com`, category Business/Services.
3. On the install screen, **don't** paste code anywhere and don't choose a "third-party install".
   Copy only the **project ID**, the short code in `https://www.clarity.ms/tag/<ID>` or under Settings → Overview.
4. Report the ID back (see the end). Claude Code adds it to `analytics.js`.

## Task 2: Turn on internal-traffic filtering (most important GA task)
**Why:** the filter is still in "Testing", so the team's own visits count as real traffic.
On 1 Dec, homepage views spiked to 58 when about 6 were expected, and Direct accounts for 9 of the 12 leads.

1. Ask Vinayak for his **office** and **home** public IPv4 addresses. He gets each one by opening
   https://ifconfig.me on that network. If one changes often (a dynamic IP), note that in the report.
2. Admin → Data collection and modification → Data streams → "qdnco.com (India + Dubai)" →
   Configure tag settings → Show more → **Define internal traffic** → Create:
   - Rule name: `QDnCo team`
   - traffic_type value: `internal`
   - Conditions: IP address **equals** `<office IP>`, then add a condition: IP address equals `<home IP>`.
   - Show Vinayak, get his yes, then Create.
3. Admin → Data collection and modification → **Data filters** (URL contains `admin/datapolicies/datafilters`) →
   "Internal Traffic" → change the filter state from **Testing** to **Active** → show Vinayak → his yes → Save.
   (GA warns that this is permanent for future data. That is expected.)
4. Check: Reports → Realtime. Open https://qdnco.com from Vinayak's network. After the filter
   is Active, that visit should **not** appear (it can take a few minutes).

## Task 3: Data retention
Admin → Data collection and modification → **Data retention** (`admin/datapolicies/dataretention`) →
Event data retention: **2 months → 14 months**. Leave "Reset user data on new activity" as it is.
Show Vinayak → his yes → Save.

## Task 4: Search Console link
1. Admin → Product links → **Search Console links** (`admin/integrations/search-console`) → Link.
2. Choose accounts: pick the property for **qdnco.com**. Prefer the Domain property `qdnco.com`;
   otherwise use `https://qdnco.com/`.
3. Select web stream **15847177284** → Next → show Vinayak → his yes → Submit.
4. If no qdnco.com property appears, **stop**. Tell Vinayak he must verify the domain in Search Console first:
   a DNS TXT record in Hostinger → Domains → DNS. Don't add DNS records yourself.

## Task 5: Google Ads link
Admin → Product links → **Google Ads links** (`admin/integrations/google-ads`).
Ask Vinayak which QD & Co Ads account (customer ID) to link. If there isn't one, skip this task and note "no Ads account".
If there is one: Link → choose that account → keep the defaults (personalised advertising on, auto-tagging on) →
show him → his yes → Submit.

## Task 6: Key events
Admin → Data display → **Events** (or Key events → New key event).
Mark as key events: **`whatsapp_click`**, **`lead_form_open`**, **`call_click`**.
- An event appears in the list only after it has fired on the live site at least once.
  If `call_click` is missing, ask Vinayak to tap the phone number on qdnco.com from his phone,
  wait about 30 minutes, then refresh. If it's still missing, create it under Key events → New key event
  with the exact name `call_click`.
- Show the list to Vinayak → his yes → toggle each one.

## Task 7: Find which URLs still hit the 404 page
Reports → Engagement → **Pages and screens**. Set the dimension to **Page path and screen class**
and add the secondary dimension **Page title**. Search for `Page not found`. Use the last 28 days.
Copy every page path that has that title, with its views, into the report. Claude Code checks
that each one is covered by the new redirects.

## Task 8: Connect Clarity to GA4 (only after Clarity is live)
Wait until Claude Code has deployed the Clarity ID and Clarity → Dashboard shows recordings
(this can take up to 2 hours after deploy).
Then go to Clarity → Settings → Setup → **Google Analytics integration** → Get started → sign in as qdnco01@gmail.com
→ choose property **556023581** → show Vinayak → his yes → Save.

## Task 9: Post-deploy URL check (only after Vinayak says the PR is merged)
Open each URL and confirm where it ends up. Each must land on a working page, not "Page not found":

| Open | Should land on |
|---|---|
| https://qdnco.com/work/brigade-eternia | /work/brigade-eternia.html |
| https://qdnco.com/legal/privacy | /legal/privacy.html |
| https://qdnco.com/legal/ | /legal/privacy.html |
| https://qdnco.com/tools/estimate.html | /tools/marketing-cost-calculator.html |
| https://qdnco.com/privacy-policy | /legal/privacy.html |
| https://qdnco.com/terms | /legal/terms.html |
| https://qdnco.com/about.html | /about/ |
| https://qdnco.com/pricing.html | /pricing/ |
| https://qdnco.com/portfolio/ | /work/ |
| https://qdnco.com/faq/ | /answers/ |
| https://qdnco.com/services/ | /#services (homepage) |
| https://qdnco.com/dubai/contact/ | /dubai/#contact |
| https://qdnco.com/dubai/pricing/ | /pricing/ |
| https://qdnco.com/work/index.html | /work/ |
| https://qdnco.com/this-page-does-not-exist | the "Page not found" page (correct) |

Spot-check that the homepage, /dubai/, /pricing/ and /work/ still load normally.

---

## Report back (paste this filled in for Vinayak and Claude Code)
```
Clarity project ID: ______
Internal traffic rule: created yes/no, IPs: ______ / ______ (dynamic? __)
Internal Traffic filter: Active yes/no
Event retention: 14 months yes/no
Search Console linked: yes/no (property used: ______ / blocker: ______)
Google Ads linked: yes/no/no account (customer ID: ______)
Key events: whatsapp_click __, lead_form_open __, call_click __
404 page paths from GA (path, views): ______
Clarity ↔ GA4: connected yes/no/waiting
Post-deploy URL check: all OK / failures: ______
Anything skipped or pending: ______
```

## Done when
- [ ] Internal Traffic filter is **Active**; event retention is **14 months**
- [ ] Search Console linked (and Google Ads, if there is an account)
- [ ] `whatsapp_click`, `lead_form_open`, `call_click` are key events
- [ ] Clarity project created, its ID sent to Claude Code, and later linked to GA4
- [ ] Every post-deploy URL lands on a working page
- [ ] "Page not found" views in GA near zero 3–7 days after deploy
