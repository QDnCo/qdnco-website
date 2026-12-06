# Handoff for Claude Cowork: remaining qdnco.com GA4 and Clarity tasks

Written 6 Dec 2026 by Claude Code. Replaces the open tasks (1–8) of
`docs/HANDOFF-COWORK-GA4-ADMIN-2026-12-05.md`. You work in the browser only. Code changes
stay with Claude Code, so report back anything it needs (see "Report back" at the end).

## Rules
- **Ask Vinayak and wait for his "yes" before every Save, Link, Create, Submit or Activate.**
  First show him what you are about to change: page, field, old value, new value.
- Don't change anything this handoff doesn't list. Don't delete anything.
- If a screen differs from these steps, or a step fails twice, stop and ask him.
- Never invent values such as IPs, IDs or account names. Ask Vinayak.
- If a task is already done when you open the page, don't redo it. Note "already done" in the report.

## Accounts
- Browser: **Brave**, Google account **qdnco01@gmail.com** (account index 2, so URLs use `authuser=2`).
- GA4 account 409593530, property **556023581**, web stream "qdnco.com (India + Dubai)",
  stream ID **15847177284**, measurement ID **G-GZE73M9Q4M**.
- GA base URL: `https://analytics.google.com/analytics/web/?authuser=2#/a409593530p556023581/`

## Already done (don't redo)
- GA loads only on qdnco.com, never on localhost. Consent Mode v2 defaults are set in `/js/analytics.js`.
- `whatsapp_click`, `call_click`, `email_click`, `file_download`, `lead_form_open`, `forecast_calculated`
  are live. `generate_lead` fires only after a confirmed submit and is already a key event.
- Enhanced measurement is fully on.
- **404 redirects are live** (6 Dec 2026, commit `b1b864e`). Claude Code checked every URL in the old post-deploy
  table on the live site: all end on a working page. The old handoff's Task 9 is done.
- Microsoft Clarity code is in `analytics.js` but **switched off**: it needs a real project ID (Task 1).

## Order
Task 1 first (Claude Code is waiting on the ID). Task 2 is the most important GA task. Task 8 comes last,
and only after Claude Code confirms Clarity is deployed.

---

## Task 1: Create the Clarity project
1. Open https://clarity.microsoft.com and sign in with Google as qdnco01@gmail.com.
2. If a qdnco.com project already exists, don't create another. Just copy its ID (step 4).
3. Otherwise ask Vinayak, then create a new project: name `QDnCo`, website `https://qdnco.com`, category Business/Services.
4. On the install screen, **don't** paste code anywhere and don't choose a "third-party install".
   Copy only the **project ID**, the short code in `https://www.clarity.ms/tag/<ID>` or under Settings → Overview.
5. Report the ID back right away, even before finishing the other tasks. Claude Code adds it to `analytics.js` and deploys.

## Task 2: Turn on internal-traffic filtering (most important GA task)
**Why:** the filter is still in "Testing", so the team's own visits count as real traffic.
On 1 Dec, homepage views spiked to 58 when about 6 were expected, and Direct accounts for 9 of the 12 leads.

1. Ask Vinayak for his **office** and **home** public IPv4 addresses. He gets each one by opening
   https://ifconfig.me on that network. If one changes often (a dynamic IP), note that in the report.
   Also ask whether Adarsh and Sai work from other networks that should be included.
2. Admin → Data collection and modification → Data streams → "qdnco.com (India + Dubai)" →
   Configure tag settings → Show more → **Define internal traffic** → Create:
   - Rule name: `QDnCo team`
   - traffic_type value: `internal`
   - Conditions: IP address **equals** `<office IP>`, then add a condition for each other IP: IP address equals `<IP>`.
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
Ask Vinayak which QDnCo Ads account (customer ID) to link. If there isn't one, skip this task and note "no Ads account".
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
Copy every page path that has that title, with its views, into the report.
Then set the date range to **7 Dec 2026 – today** and copy those paths separately. The redirects went live
on 6 Dec, so hits before that are expected. Claude Code checks each path against the new redirects,
and the 7 Dec-onwards list is the one that matters.

## Task 8: Connect Clarity to GA4 (only after Clarity is live)
Wait until Claude Code says the Clarity ID is deployed **and** Clarity → Dashboard shows recordings
(this can take up to 2 hours after deploy). If that hasn't happened yet, mark this task "waiting".
Then go to Clarity → Settings → Setup → **Google Analytics integration** → Get started → sign in as qdnco01@gmail.com
→ choose property **556023581** → show Vinayak → his yes → Save.

---

## Report back (paste this filled in for Vinayak and Claude Code)
```
Clarity project ID: ______ (new / already existed)
Internal traffic rule: created yes/no, IPs: ______ (dynamic? __)
Internal Traffic filter: Active yes/no
Event retention: 14 months yes/no
Search Console linked: yes/no (property used: ______ / blocker: ______)
Google Ads linked: yes/no/no account (customer ID: ______)
Key events: whatsapp_click __, lead_form_open __, call_click __
404 page paths, last 28 days (path, views): ______
404 page paths, 7 Dec onwards (path, views): ______
Clarity ↔ GA4: connected yes/no/waiting
Anything skipped, already done or pending: ______
```

## Done when
- [ ] Clarity project ID sent to Claude Code
- [ ] Internal Traffic filter is **Active**; event retention is **14 months**
- [ ] Search Console linked (and Google Ads, if there is an account)
- [ ] `whatsapp_click`, `lead_form_open`, `call_click` are key events
- [ ] 404 paths reported (both date ranges)
- [ ] Clarity linked to GA4, or marked "waiting" until Claude Code confirms the deploy
