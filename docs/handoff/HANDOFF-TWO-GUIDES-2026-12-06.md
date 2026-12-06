# Handoff: publish two new guides to qdnco.com

**Created:** 6 Dec 2026
**Goal:** publish two finished guides by pushing to `main` (a push to `main` deploys to qdnco.com via `.github/workflows/hostinger.yml`).
**Approval:** Vinayak has approved pushing this commit to `main`.

## What is ready

A single commit, as a patch: `docs/handoff/qdnco-two-guides.patch` (based on `origin/main` at `1c7fe9f`).

New pages:
- `site/guides/plotted-development-marketing.html` — "How to market a plotted development: a playbook for Indian developers"
- `site/guides/real-estate-seo-and-geo-for-developers.html` — "Real estate SEO and GEO: how developers get found on Google and cited by AI"

Edited (internal links and AI-discovery entries only, no date bumps):
- `site/guides/index.html` — two new guide cards after the pre-launch EOI card
- `site/answers/how-to-market-a-plotted-development.html`, `site/answers/how-to-get-a-real-estate-project-recommended-by-chatgpt.html`, `site/answers/what-is-generative-engine-optimisation.html` — a related link to the matching new guide
- `site/resources/index.html` — two entries in the guides list
- `site/llms.txt`, `site/llms-full.txt` — entries for both guides

SEO already done: titles ≤ 60 characters, meta descriptions ≤ 160, one H1, self-canonical, answer-first block, Article + BreadcrumbList + FAQPage JSON-LD (validated), internal links in and out, llms entries. Every external claim is linked to its source (PIB/RERA, Deccan Herald on khata, Google Search Central, OpenAI crawler docs). No invented numbers.

Sitemap: not edited by hand. `ci/build.py` runs `scripts/build/make-sitemap.mjs` during deploy, which adds new pages automatically.

## Steps for Claude Code

Do this in a clean worktree so Vinayak's uncommitted changes on the current branch (`fix/ga4-404-sweep-2026-12-05`: `site/index.html`, `site/dubai/index.html`) are not touched.

```sh
cd ~/Desktop/QDnCo
git fetch origin
git worktree add ../QDnCo-guides origin/main -b content/two-guides-2026-12-06
cd ../QDnCo-guides
git am ../QDnCo/docs/handoff/qdnco-two-guides.patch
```

If `git am` conflicts because `main` moved, apply with `git am -3`, or abort and re-create the changes from the patch by hand.

Verify before pushing:

```sh
npm ci --ignore-scripts
npm test
python3 -m unittest discover -s ci -p 'test_*.py'
node scripts/build/make-sitemap.mjs --check || node scripts/build/make-sitemap.mjs   # needs full history
```

Then check both new pages open in a browser (light and dark theme, mobile width), and that all their local links resolve. Optionally run the `seo-release-verifier` agent.

Publish:

```sh
git push -u origin content/two-guides-2026-12-06
git push origin HEAD:main
```

If `main` is protected, open a PR from `content/two-guides-2026-12-06` and merge it.

## After deploy

- Confirm the Actions run on `main` succeeded.
- Confirm both URLs return 200 and are in https://qdnco.com/sitemap.xml:
  - https://qdnco.com/guides/plotted-development-marketing.html
  - https://qdnco.com/guides/real-estate-seo-and-geo-for-developers.html
- IndexNow runs from CI (`ci/indexnow.py`). Also request indexing for both URLs in Google Search Console.
- Clean up: `git worktree remove ../QDnCo-guides`.
