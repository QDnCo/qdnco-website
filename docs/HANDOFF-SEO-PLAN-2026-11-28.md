# Handoff: qdnco.com SEO/AEO plan (for Claude Code)

**Created:** 28 Nov 2026
**Source audits:** `qdnco.com-audit/SEO-AUDIT-2026-11-28.md` (current), `qdnco.com-audit/SEO-AUDIT-2026-11-08.md` (detail)
**Related:** `docs/HANDOVER-AI-CRAWLER-ACCESS-2026-11-27.md`

## Ground rules

- **`site/` is the production source.** CI packages `site/` and deploys it over FTPS on
  push to `main` (`.github/workflows/hostinger.yml` → `ci/build.py` → `ci/deploy.py`, then
  `ci/indexnow.py`). `public/`, `_jsx-source/`, `content/` and `scripts/generate/` are
  generator inputs. If you change a generator, copy the approved output into `site/` on purpose.
- Work on a feature branch per phase. **Never push to `main` without Vinayak's OK.**
  A push to `main` deploys to production.
- Don't touch the server-managed paths: `growth-status/`, `creative-review/`, `togethired/`, `.well-known/`.
- After each phase, run the `seo-release-verifier` agent and `npm test` before asking for review.
- Keep the answer-first format: question as the H1 (or H2), then a 40–70 word direct answer, then detail.
- Dates must be true. Change `dateModified`, sitemap `lastmod` and "Last updated" only on pages whose content actually changed.

## Phase 1: technical fixes (about 1 day) → agent: `seo-perf-fixer`

| # | Task | Files | Done when |
|---|---|---|---|
| 1.1 | Remove the `/seo/` lines from robots.txt (`Allow: /seo/` and the "Extended SEO/AEO/GEO corpus" comment) | `site/robots.txt`, `public/robots.txt` | No `/seo/` in either file |
| 1.2 | Defer or lazy-load the 4 render-blocking unpkg scripts (react 18.3.1, react-dom, framer-motion 11.11.17, hls.js 1.5.17). Load hls.js only when a video enters the viewport. Better: self-host them under `site/js/vendor/` | `site/index.html`, `site/dubai/index.html` | No synchronous third-party `<script>` in `<head>`; the page still renders and the animations work (check in a browser, desktop and mobile widths) |
| 1.3 | Convert the heaviest images to WebP and update the references (start with `shots/nambiar-hero.png` 1.7 MB and `brands/vajram-dark-on-white.png` 857 KB, then `shots/*.jpg`). See `scripts/assets/optimise-assets.mjs` and `reencode-shots.mjs` | `site/shots/`, `site/brands/`, HTML refs | Homepage images under 2 MB total; no broken images (`scripts/audit/audit-links.mjs`) |
| 1.4 | Cut the HTML weight of `/` (639 KB) and `/dubai/` (779 KB): move inline JSON/data into a cached external file | same | Each under 250 KB (target 150 KB) |
| 1.5 | Regenerate `site/sitemap.xml` with `lastmod` from each file's last git commit date (`git log -1 --format=%cs -- <file>`) and trailing-slash URLs for the hubs (`/pricing/`, not `/pricing/index.html`). Make canonicals match. Add a script `scripts/build/make-sitemap.mjs` and call it from `ci/build.py` | `site/sitemap.xml`, `ci/build.py` | 131 URLs, all 200, real dates, canonical = sitemap URL |
| 1.6 | 301 `/x/index.html` → `/x/` for the hubs; make `http://www` a single hop | `site/.htaccess` | `curl -I` shows a single 301 |
| 1.7 | Shorten the Dubai H1 (currently "Real estate marketing agency for Dubai developers and realtors: Dubai Real Estate Marketing Campaigns") | `site/dubai/index.html` | One clear phrase, no repetition |

**Manual, Vinayak only:** add `qdnco.com` as a Domain property in Google Search Console and
in Bing Webmaster Tools, submit `https://qdnco.com/sitemap.xml` in both, and connect the GSC
property to the Advanced GSC connector.

## Phase 2: India service pages (weeks 2–3) → agent: `service-page-builder`

Build 3 commercial pages in `site/services/` (new section), using the same page shell,
nav, footer, lead form and JSON-LD conventions as the existing pages (copy from `site/areas/` or `site/pricing/`).

| Page | Target query | Proof to use |
|---|---|---|
| `/services/meta-ads-real-estate-bangalore/` | meta ads agency for real estate bangalore | Case studies in `site/work/` (Shristi, Indium, Wonderise, Godrej, Brigade) |
| `/services/google-ads-real-estate/` | google ads for real estate developers india | Same, plus the existing Google Ads guide |
| `/services/real-estate-project-launch-marketing/` | real estate project launch marketing agency | Link both ways with the pre-launch EOI playbook guide |

Each page needs:
- Title ≤ 60 characters, a meta description of 140–160 characters, and one H1 with the target phrase.
- A 40–60 word answer block under the H1: what you get, for whom, how it's priced.
- Process, deliverables, pricing (from `content/pricing-content.mjs`; must match `/pricing/`), 2–3 case-study cards, an FAQ (5 questions), and a CTA to the lead form.
- JSON-LD: `Service` + `BreadcrumbList` + `FAQPage`, with `provider` set to the existing Organization `@id`.
- Internal links in from the homepage services section, `/pricing/`, the related guides and answers, and the nav.
- Added to `site/sitemap.xml`, `site/llms.txt` and `site/llms-full.txt`.

Optional 2.4: a Chennai area page, `site/areas/` (two Chennai case studies exist).

## Phase 3: December freshness pass → agent: `freshness-refresher`

Publish by 15 Dec 2026, when 2027 searches start.
- `site/data/real-estate-cost-per-lead-benchmarks.html` → retitle to "…2027 benchmarks", refresh the tables, and add a "What changed for 2027" section.
- Budget, pricing and launch-planning guides → mention 2027 only where the content is year-specific.
- Dubai Trakheesi and DLD guides → recheck the rules and set "Rules as of December 2026".
- Prepare the 2027 edition of `data/india-dubai-buyer-acquisition-report.html` for January (draft only).
- On every page that changes: update "Last updated", `dateModified` and the sitemap `lastmod`.
- **Do not** add years to evergreen answers or bump dates without a content change.

The agent must ask Vinayak for any new numbers (CPL, budgets, results). Never invent data.

## Phase 4: distribution content (ongoing) → Codex (coordinated by `distribution-writer`)

Codex writes and publishes all off-site content: LinkedIn, Medium, Reddit, PR pitches and
any other platform. Codex will take care of it. The `distribution-writer` agent only prepares
briefs for Codex under `docs/distribution/briefs/` and tracks them in `docs/distribution/INDEX.md`.
- LinkedIn: one post per answer page (46 in total), 3 a week; link in the first comment.
- Medium: summaries of the 6 data reports, canonical link back to qdnco.com.
- Reddit: replies to real threads, with the affiliation disclosed ("I run QD & Co").
- PR: pitch emails for the data reports (ET Realty, Moneycontrol, HT Real Estate, Gulf News property).
- Same truth rules as the site: no invented numbers, results or testimonials.

## Verification (every phase) → agent: `seo-release-verifier`

Read-only. It runs `scripts/audit/audit-seo.mjs`, `audit-links.mjs` and `audit-release.py` where they apply, plus its own checks, and reports pass/fail. It never edits files.

## Order of work

1. Phase 1 (one branch, one PR) → verifier → Vinayak merges.
2. Phase 2 → verifier → merge.
3. Phase 3 by 15 Dec → verifier → merge.
4. Phase 4 runs in parallel from day 1 (it doesn't touch `site/`).
