# Handover: "AI bots blocked" report on qdnco.com

**Date:** 27 Nov 2026
**Status:** Open. Fix chosen but not yet applied or deployed.
**Owner:** _unassigned_

## Summary

Someone reported that AI crawlers are blocked on qdnco.com and that this hurts SEO/AEO.
The investigation found **no site-wide bot block**. The one real problem is that
`https://qdnco.com/seo/` returns **403 to every client, bots included**, and robots.txt
points crawlers to it. A tool that follows that link sees "blocked", which is the most
likely cause of the report.

## What was checked

| Check | Result |
|---|---|
| Hostinger → CDN → **AI Audit** (qdnco.com, last 24 h) | 110 AI-crawler requests, **110 allowed, 0 blocked**. OAI-SearchBot 46, PetalBot 23, meta-webindexer 20, PerplexityBot 9, GPTBot 7, ChatGPT-User 5. No crawler set to Block (58 listed). |
| Live `robots.txt` | `User-agent: * Allow: /`, plus explicit `Allow: /` for GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, Applebot-Extended, Bingbot, Amazonbot, meta-externalagent. |
| `release/.htaccess` (= `site/.htaccess`) | No user-agent rules, no deny rules. Only www/HTTPS redirects, cache headers, legacy 301s. |
| Meta robots (`release/index.html`) | `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` |
| Live `llms.txt` | Loads (200). |
| Live `/seo/` | **403 Forbidden** |
| GitHub issues | None open or closed. |

Not done: a live request with real bot user-agents (`curl -A "GPTBot/1.2" …`). The
network in the investigation environment blocked it. Run it before closing (see Verify).

## Root cause

- `scripts/build/build-dist.mjs` (around line 136) copies `seo/` into the release as raw
  files (`*.md`, `*.json`). There is **no `index.html`** in `seo/`.
- Hostinger has directory listing turned off, so a request for `/seo/` returns 403.
- `site/robots.txt` (production source; `public/robots.txt` is a generator input, update both) advertises the folder twice:
  - line 14: `Allow: /seo/`
  - line 21: `# Extended SEO/AEO/GEO corpus: https://qdnco.com/seo/`
- This was already flagged in `qdnco.com-audit/SEO-AUDIT-2026-11-08.md`
  (robots.txt row: warning; action item 3).

## Fix (pick one)

**Option A: stop advertising it (5 min)**
1. Remove both `/seo/` lines from `site/robots.txt` (production source; `public/robots.txt` is a generator input, update both).
2. Rebuild, then check that `release/robots.txt` no longer contains `/seo/`.
3. Deploy with the normal CI workflow (push to `main`).

**Option B: make `/seo/` public (15–30 min)**
1. Generate `seo/index.html` at build time: a plain HTML page with a title, a short
   description and a link to each file in the folder (`aeo-answer-bank.md`,
   `content-briefs.md`, `entity-graph.json`, `geo-local-signals.md`,
   `keyword-clusters.json`, `schema-fragments.json`).
2. Check that the individual files return 200 with the right content types (`.md` as
   `text/markdown` or `text/plain`; `.json` as `application/json`).
3. Optionally add `/seo/` to `llms.txt` (it isn't there now) and to the sitemap.
4. Deploy.

Recommendation: **A**, unless the `/seo/` corpus should be public on purpose. B exposes
internal keyword clusters and content briefs to competitors.

## Verify after deploy

```bash
for ua in "GPTBot/1.2" "OAI-SearchBot/1.0" "ClaudeBot/1.0" "PerplexityBot/1.0" "Googlebot/2.1" "bingbot/2.0"; do
  for p in / /robots.txt /llms.txt /answers/ /seo/; do
    printf "%-18s %-12s " "$ua" "$p"
    curl -s -o /dev/null -w "%{http_code}\n" -A "Mozilla/5.0 (compatible; $ua)" "https://qdnco.com$p"
  done
done
```

Expected: 200 everywhere. With Option A, `/seo/` can stay 403 because it's no longer
advertised. Then:
- Recheck Hostinger → CDN → AI Audit: blocked requests should still be 0.
- Find the original ticket (Hostinger support / Search Console / Bing Webmaster / email)
  and confirm it refers to `/seo/`. If it names other URLs, add them here.

## Context

- Local repo branch at the time of handover: `feat/indexnow-and-llms-pricing`
- Deploys: GitHub Actions → Hostinger over FTP (`.github/workflows/`)
- The Hostinger CDN is on for qdnco.com, finance.qdnco.com and togethired.qdnco.com.
  The AI Audit tab is where crawler blocking would be toggled if it is ever needed.
