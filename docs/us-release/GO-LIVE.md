# Going live with the US pages

Status on 13 December 2026: the pages are live at `https://qdnco.com/usa/` (published at `/us/` on 12 December in PR #21, moved to `/usa/` on 13 December), so step 1 is done. Old `/us/` links answer 301 to the same page under `/usa/`. The automatic switch that opens `/usa/` for US visitors is **off**, and neither redirect rule has been run on the live site.

## Order of steps

1. **Merge and deploy the pages.** They work on their own at `https://qdnco.com/usa/`. US searchers can find them through the sitemap, hreflang and the footer link on the India home page.
2. **Request indexing** for `/usa/` in Search Console, then wait until URL Inspection shows `/usa/` indexed with itself as the canonical, and `/` still canonical to itself.
3. **Switch on the US redirect** with one of the two rules below. Use one, never both.
4. **Run the checks** right away, and roll back if any of them fails.
5. **Look at `/` in URL Inspection** twice a week for four weeks.

## Why the redirect waits

Google crawls mostly from US addresses. A rule that sends every US visitor to `/usa/` would also send Google there, and the India home page could drop out of search. Both rules below skip crawlers, but Google has not approved that design, so it should go on only after `/usa/` is indexed. Hostinger's CDN also keeps redirects for up to 20 minutes unless told not to, which could send Indian visitors to the US page. The rules switch that off.

## What the rule does

A visitor in the US who opens exactly `qdnco.com/` gets `/usa/`, with any campaign tags kept. Everyone else sees what they see today. It skips people who clicked "QDnCo India" (cookie `qd_region=in`), people already browsing the site, crawlers, and visitors whose country is unknown. The reference is `scripts/preview/geo-rule.mjs`, with tests in `tests/geo-rule.test.mjs`. If you change one, change all three.

The three give normal visitors the same answer. They differ in rare cases only: Cloudflare matches parts of words, so a cookie such as `qd_region=india` or a referrer such as `qdnco.com.example` also skips the redirect, and it redirects a request whose `Accept-Language` header is present but empty. Apache and Cloudflare also treat `www.qdnco.com` as our own site.

## Option 1: Cloudflare (best if you move DNS there)

Rules > Redirect Rules > Create rule > Custom filter expression:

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
 and not lower(http.user_agent) contains "crawl"
 and not lower(http.user_agent) contains "spider"
 and not lower(http.user_agent) contains "slurp"
 and not lower(http.user_agent) contains "preview"
 and not lower(http.user_agent) contains "lighthouse"
 and not lower(http.user_agent) contains "google-"
 and not lower(http.user_agent) contains "-google"
 and not lower(http.user_agent) contains "googleother"
 and not lower(http.user_agent) contains "facebookexternalhit"
 and not lower(http.user_agent) contains "meta-external"
 and not lower(http.user_agent) contains "whatsapp/"
 and not lower(http.user_agent) contains "chatgpt-user"
 and not lower(http.user_agent) contains "claude-user"
 and not lower(http.user_agent) contains "perplexity-user")
```

- Type: Static. URL: `https://qdnco.com/usa/`. Status code: **302**, not 301. Preserve query string: **on**.
- Turn Hostinger's CDN off first. Hostinger does not support running both.
- SSL mode: Full (strict). "Flexible" causes redirect loops here.
- Not run in a Cloudflare account yet. Test it with Cloudflare's rule simulator before you deploy it.

## Option 2: Hostinger `.htaccess` (works with today's DNS)

Paste into `site/.htaccess` after the canonical-host block and before "Legacy URLs":

```apache
# ── US visitors opening the bare home page → /usa/ (302, never 301) ──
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
  RewriteCond %{HTTP_USER_AGENT} !(bot|crawl|spider|slurp|preview|lighthouse|Google-|-Google|GoogleOther|facebookexternalhit|meta-external|WhatsApp/|ChatGPT-User|Claude-User|Perplexity-User) [NC]
  RewriteRule ^$ https://qdnco.com/usa/ [R=302,L,E=QD_GEO:1]
</IfModule>
<IfModule mod_headers.c>
  # Required: Hostinger CDN caches 302s for up to 20 minutes otherwise.
  Header always set Cache-Control "private, no-store" env=QD_GEO
</IfModule>
```

- Tested on a local Apache with a simulated country. Not tested on Hostinger's LiteSpeed server.
- Remove this block if you move to Cloudflare later.

First confirm that Hostinger knows the visitor's country. Add this, open `/qd-geo-check?r=1` from India and from a US connection, then remove it:

```apache
  RewriteCond %{ENV:GEOIP_COUNTRY_CODE} ^([A-Z][A-Z])$
  RewriteRule ^qd-geo-check$ https://qdnco.com/404.html?country=%1 [R=302,L]
```

## Checks after switching it on

- From the US, `/` answers 302 with `Cache-Control: private, no-store`.
- Repeated US requests never show `x-hcdn-cache-status: HIT`.
- From India straight afterwards, `/` answers 200 with the India page.
- Search Console's live test of `/` shows the India page.
- On `/usa/`, "QDnCo India" in the footer opens `/` and stays there.

## Rolling back

Delete the rule and flush the CDN cache. Do it at once if Google picks `/usa/` as the canonical for `/`, reports a redirect on `/`, or shows the US title for searches in India.

## See it locally

```
node scripts/preview/us-preview.mjs                # as a US visitor:      http://localhost:4400
node scripts/preview/us-preview.mjs --country=IN   # as an Indian visitor: http://localhost:4400
```

## Editing the pages

- Words: `content/us/*.mjs`. Layout: `scripts/generate/us/*.mjs`. Styles: `site/css/us.css`. Behavior: `site/js/us.js`.
- After a change, run `node scripts/generate/us/make-us.mjs`, then `node scripts/build/make-sitemap.mjs`, then `npm test`.
- If you change `us.css`, `us.js` or `lead-capture.js`, raise the `?v=` values at the top of `scripts/generate/us/shell.mjs`. The CDN keeps scripts for seven days.
- When words or numbers really change, set that page's date in `UPDATED` in `scripts/generate/us/shell.mjs`. It feeds the visible date and the schema date.
- Real US results go in `US_CASES` in `content/us/work.mjs`. The section appears once the list has an entry.
- Lead prices are in `content/us/benchmarks.mjs`. Refresh the Local Services ones every quarter.
