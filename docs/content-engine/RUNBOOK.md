# Daily content engine: runbook

> **Paused 15 Dec 2026.** No new guides or answers until the agency pages are indexed and ranking. The engine may only build or refresh pages in `site/services/`, one at a time, through `service-page-builder`. See `docs/handoff/HANDOFF-SEO-RANKING-PLAN-2026-12-15.md`.

Every day this publishes **one India post** (`site/guides/<slug>.html`) and **one UAE post**
(`site/dubai/<slug>/index.html`) to qdnco.com. A scheduled task starts a fresh session that
follows this file from top to bottom. Read it fully before doing anything.

Business context lives in `.agents/product-marketing.md`. Marketing skills vendored from
coreyhaines31/marketingskills live in `.claude/skills/` (its README maps skills to agents).
For Step 1, read `.claude/skills/content-strategy/SKILL.md` and `.claude/skills/programmatic-seo/SKILL.md`.

## Ground rules (never break these)

- **Truth.** Every number, price, date, name and claim comes from a source found today and
  written into the research file with its URL. No source → leave it out. Never invent
  results, clients, testimonials, CPLs or statistics. QD & Co's own figures may be used only
  if they already appear on qdnco.com (quote the page).
- **Quality over volume.** If a market does not yield at least 8 specific, sourced facts that
  no existing qdnco.com page already says, **skip it**: mark it `status: "skipped"` with a
  reason in `content/editorial/backlog.json` and take the next item. If no item works, publish
  nothing for that country today and say so in the run report. A skipped day is fine; thin
  pages are not.
- **Scope.** Only touch: the two new post files, `site/guides/index.html`,
  `site/dubai/insights/index.html`, `site/llms.txt`, `site/llms-full.txt`,
  `content/editorial/*.json`, `docs/research/**`, `docs/content-engine/reports/**`. Never touch
  other pages, CSS, JS, CI, `.htaccess`, or `sitemap.xml` (CI regenerates the sitemap).
- **Dates.** Use today's date in Asia/Kolkata (`TZ=Asia/Kolkata date +%F`).
- **UAE compliance.** UAE posts are informational about markets. If a post discusses selling
  or advertising property, it must say that Dubai property ads need a DLD advertising permit
  through Trakheesi and link `../trakheesi-permit-guide/`. Never present a specific unit,
  price list or offer as an ad.

## Step 0: set up

```sh
git checkout main && git pull --ff-only
npm ci --ignore-scripts
TODAY=$(TZ=Asia/Kolkata date +%F)
```

## Step 1: plan (you, the orchestrator)

1. Read `content/editorial/backlog.json` and `content/editorial/published.json`.
2. For each country pick the first `status: "todo"` item with the lowest `priority`.
3. Choose the **post type** by rotation over that country's last 4 posts in `published.json`:
   `market-deep-dive` → `problem-solution` → `informational` → `market-deep-dive` → … and
   `promotional` at most once every 7 days for that country. Themes (`kind: "theme"`) are
   `informational` by default.
4. Choose an **angle**: a specific question a developer, broker or buyer in that market would
   type into Google or ChatGPT (for example "Is Devanahalli plot demand driven by the airport
   or by investors?"). Check `site/guides/`, `site/answers/`, `site/areas/`, `site/dubai/` with
   grep: if an existing page already answers that question, pick another angle.
5. If fewer than 10 `todo` items remain for a country, append 10 new real micro-markets for it
   (priority 2) to the backlog in the same commit.

## Step 2: research → agent `market-researcher`

Run the `market-researcher` agent once per country, in parallel, with: country, market, post
type, angle. It writes `docs/research/<india|uae>/<item-id>.md` and returns a verdict:
`PROCEED` (≥ 8 new sourced facts) or `SKIP` (with reason). On `SKIP`, mark the item skipped and
repeat Step 1 for that country once; if the second also skips, publish nothing for it today.

## Step 3: write → agent `blog-writer`

Run `blog-writer` per country with the research file path and the plan. It writes a post spec
JSON to `/tmp/<item-id>.json` and runs:

```sh
node scripts/content-engine/render-post.mjs /tmp/<item-id>.json
```

which renders the page in the live site shell and links it from the hub, `llms.txt` and
`llms-full.txt`.

## Step 4: verify → agent `blog-verifier` (blocking)

Run `blog-verifier` per post. It runs the deterministic gate and its own editorial review and
returns `PASS` or `FAIL` with fixes. On `FAIL`, send the fixes back to `blog-writer` once, then
verify again. If it still fails, delete that post's files, revert its hub/llms lines
(`git checkout -- <file>` for files only that post touched), mark the item `skipped`, and carry
on with the other country.

Always also run, after both posts are rendered:

```sh
node scripts/content-engine/check-post.mjs <each post file>
npm test
python3 -m unittest discover -s ci -p 'test_*.py'
```

All must pass before Step 5.

## Step 5: publish (you)

1. Update `content/editorial/backlog.json` (status `done`, append to `published[]`) and
   `content/editorial/published.json` (`{date, country, item_id, post_type, angle, url, file,
   research}`).
2. Commit once per run on `main`:
   `git add <exact files>` (never `git add -A`), then
   `git commit -m "Daily posts $TODAY: <India title> | <UAE title>"` with the attribution
   trailer your environment requires. The repo's commit hook runs the gate again.
3. `git push origin main`. If the push is rejected because `main` moved, `git pull --rebase`
   and push again once. CI tests, regenerates the sitemap, deploys and submits IndexNow.

## Step 6: report

Write `docs/content-engine/reports/daily/$TODAY.md` (commit it with the posts) with: each
post's URL, post type, angle, word count, number of sources, gate result, anything skipped and
why. End the session with a three-line summary: what went live, what was skipped, anything
Vinayak must do.

## Weekly (Mondays): agent `performance-analyst`

On Mondays, after the daily posts, run `performance-analyst`. It writes
`docs/content-engine/reports/weekly/<YYYY-Www>.md` and may add up to two `refresh` items to the
top of the backlog (see that agent). On the first Monday of a month it also writes the monthly
report.
