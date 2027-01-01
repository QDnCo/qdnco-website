#!/usr/bin/env node
/* Render one blog post from a JSON spec into the production site, using an
   existing live page as the shell so nav, theme, analytics and CSS match.

   Usage: node scripts/content-engine/render-post.mjs <spec.json>

   India  → site/guides/<slug>.html          (shell: an existing guide)
   UAE    → site/dubai/<slug>/index.html     (shell: an existing Dubai guide)

   It also adds the post to its hub (guides/index.html or dubai/insights/index.html),
   to site/llms.txt and site/llms-full.txt. Re-running with the same slug
   rewrites the page and does not duplicate hub or llms entries.

   Spec fields (see docs/content-engine/post-spec.md):
   market, slug, title, description, headline, crumb, eyebrow, lede,
   answer_html, body_html, faq[[q,a]], related[[href,title,blurb]],
   keyfacts[[big,small]] (India only), cta, date (YYYY-MM-DD), minutes, about[]
   Optional for guides written for other countries: lang (for example en-US) and
   contact (replaces the sentence after "questionnaire about your project"). */
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '../..')
const SITE = path.join(ROOT, 'site')
const ORIGIN = 'https://qdnco.com'

const SHELLS = {
  india: { file: 'guides/whatsapp-follow-up-real-estate-leads.html', oldUrl: `${ORIGIN}/guides/whatsapp-follow-up-real-estate-leads.html`, end: '    <footer class="foot">' },
  uae: { file: 'dubai/trakheesi-permit-guide/index.html', oldUrl: `${ORIGIN}/dubai/trakheesi-permit-guide/`, end: '</main>' },
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function outPath(spec) {
  return spec.market === 'india' ? path.join(SITE, 'guides', `${spec.slug}.html`) : path.join(SITE, 'dubai', spec.slug, 'index.html')
}
export function postUrl(spec) {
  return spec.market === 'india' ? `${ORIGIN}/guides/${spec.slug}.html` : `${ORIGIN}/dubai/${spec.slug}/`
}

function required(spec) {
  const need = ['market', 'slug', 'title', 'description', 'headline', 'crumb', 'eyebrow', 'lede', 'answer_html', 'body_html', 'faq', 'related', 'cta', 'date']
  const missing = need.filter((k) => spec[k] === undefined || spec[k] === '')
  if (missing.length) throw new Error(`spec is missing: ${missing.join(', ')}`)
  if (!['india', 'uae'].includes(spec.market)) throw new Error('market must be india or uae')
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(spec.slug)) throw new Error('slug must be lowercase-hyphenated')
  if (!/^\d{4}-\d{2}-\d{2}$/.test(spec.date)) throw new Error('date must be YYYY-MM-DD')
}

export function jsonLd(spec, url) {
  const isIndia = spec.market === 'india'
  const crumbs = isIndia
    ? [['Home', `${ORIGIN}/`], ['Guides', `${ORIGIN}/guides/`], [spec.crumb, url]]
    : [['Home', `${ORIGIN}/`], ['Dubai', `${ORIGIN}/dubai/`], ['Insights', `${ORIGIN}/dubai/insights/`], [spec.crumb, url]]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article', '@id': `${url}#article`, headline: spec.headline, description: spec.description,
        datePublished: spec.datePublished || spec.date, dateModified: spec.date, inLanguage: spec.lang || (isIndia ? 'en-IN' : 'en-AE'),
        author: { '@id': `${ORIGIN}/#organization` }, publisher: { '@id': `${ORIGIN}/#organization` }, mainEntityOfPage: url,
        about: (spec.about || []).map((name) => ({ '@type': 'Thing', name })),
        ...(spec.place ? { contentLocation: { '@type': 'Place', name: spec.place } } : {}),
      },
      { '@type': 'BreadcrumbList', '@id': `${url}#crumbs`, itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: spec.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  }
}

function mainHtml(spec) {
  const isIndia = spec.market === 'india'
  const up = isIndia ? '../' : '../../'
  const crumbs = isIndia
    ? `<nav class="crumbs" aria-label="Breadcrumb"><a href="${up}">Home</a><span>/</span><a href="./">Guides</a><span>/</span>${esc(spec.crumb)}</nav>`
    : `<nav class="crumbs" aria-label="Breadcrumb"><a href="${up}">Home</a><span>/</span><a href="../">Dubai</a><span>/</span><a href="../insights/">Insights</a><span>/</span>${esc(spec.crumb)}</nav>`
  const keyfacts = isIndia && spec.keyfacts?.length
    ? `<div class="keyfacts">${spec.keyfacts.map(([b, t]) => `<div class="keyfact"><b>${esc(b)}</b><span>${esc(t)}</span></div>`).join('')}</div>\n` : ''
  const faq = isIndia
    ? `<div class="faq">\n${spec.faq.map(([q, a]) => `    <details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}\n  </div>`
    : spec.faq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join('\n')
  const related = spec.related.map(([h, t, b]) => `      <li><a href="${h}">${esc(t)}<small>${esc(b)}</small></a></li>`).join('\n')
  const contact = spec.contact ? esc(spec.contact) : isIndia ? 'You get the market read before anyone spends a rupee on advertising.' : 'Email qdnco01@gmail.com or WhatsApp +91 88611 79992.'
  const body = `${isIndia ? '' : '<main>\n'}${spec.research ? `<!-- research: ${spec.research} -->\n` : ''}<p class="eyebrow">${spec.eyebrow}</p><h1>${esc(spec.headline)}</h1><p class="updated">Last updated ${spec.date} &middot; ${spec.minutes || 8} min read</p><p class="lede">${esc(spec.lede)}</p>
${keyfacts}<h2 id="answer">The short answer</h2>
<div class="answer">${spec.answer_html}</div>
${spec.body_html.trim()}
<h2 id="faq">Questions people ask</h2>
${faq}
  <div class="related">
    <h2>Related reading</h2>
    <ul>
${related}
    </ul>
  </div>
  <div class="cta-band">
    <h2>${esc(spec.cta)}</h2>
    <p>A Phase 0 call is a questionnaire about your project and market. ${contact}</p>
    <a href="${up}#contact">Get my free plan &nearr;</a> <a href="https://wa.me/918861179992?text=Hi%20QDnCo%2C%20I%20would%20like%20a%20marketing%20plan%20for%20my%20project." target="_blank" rel="noopener">Chat on WhatsApp</a>
  </div>
${isIndia ? '' : '</main>\n'}`
  return isIndia ? `${crumbs}${body}` : `${crumbs}\n${body}`
}

export function render(spec) {
  required(spec)
  const shell = SHELLS[spec.market]
  let s = fs.readFileSync(path.join(SITE, shell.file), 'utf8')
  const url = postUrl(spec)
  s = s.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(spec.title)}</title>`)
  s = s.replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*"/g, (_, a) => `${a}${esc(spec.description)}"`)
  s = s.replace(/(<meta property="og:title" content=")[^"]*"/, (_, a) => `${a}${esc(spec.title)}"`)
  s = s.split(shell.oldUrl).join(url)
  if (spec.lang) s = s.replace(/<html lang="[^"]*"/, `<html lang="${esc(spec.lang)}"`)
  s = s.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">${JSON.stringify(jsonLd(spec, url))}</script>`)
  const a = s.indexOf('<nav class="crumbs"')
  const endIdx = s.indexOf(shell.end, a)
  if (a < 0 || endIdx < 0) throw new Error('shell markers not found; the template page changed')
  const b = spec.market === 'india' ? endIdx : endIdx + shell.end.length
  s = s.slice(0, a) + mainHtml(spec) + s.slice(b)
  if (s.includes(shell.oldUrl)) throw new Error('template URL leaked into the post')
  const out = outPath(spec)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, s)
  return out
}

function addOnce(file, marker, insertAfter, text) {
  const p = path.join(SITE, file)
  let s = fs.readFileSync(p, 'utf8')
  if (s.includes(marker)) return false
  const i = s.indexOf(insertAfter)
  if (i < 0) throw new Error(`${file}: anchor not found: ${insertAfter.slice(0, 60)}`)
  s = s.slice(0, i + insertAfter.length) + text + s.slice(i + insertAfter.length)
  fs.writeFileSync(p, s)
  return true
}

export function linkEverywhere(spec) {
  const url = postUrl(spec)
  const card = spec.market === 'india'
    ? `<a class="guide-card" href="${spec.slug}.html"><b>${esc(spec.crumb)}</b><span>${esc(spec.hub_blurb || spec.lede.slice(0, 90))}</span></a>`
    : `<li><a href="../${spec.slug}/">${esc(spec.headline)}<small>${esc(spec.hub_blurb || spec.date)}</small></a></li>`
  if (spec.market === 'india') {
    addOnce('guides/index.html', `href="${spec.slug}.html"`, '<a class="guide-card" href="pre-launch-eoi-playbook.html"><b>The pre-launch and EOI campaign playbook</b><span>How to build demand before inventory is sellable.</span></a>', card)
  } else {
    addOnce('dubai/insights/index.html', `href="../${spec.slug}/"`, '<ul class="post-list">', `\n${card}`)
  }
  const line = `- ${url} — ${spec.headline}${spec.llms_note ? ` (${spec.llms_note})` : ''}\n`
  const llmsAnchor = spec.market === 'india' ? '### Guides — https://qdnco.com/guides/\n' : '## Dubai insights\n'
  ensureSection('llms.txt', llmsAnchor)
  addOnce('llms.txt', url, llmsAnchor, line)
  ensureSection('llms-full.txt', '## Daily market posts\n')
  addOnce('llms-full.txt', url, '## Daily market posts\n', line)
}

function ensureSection(file, heading) {
  const p = path.join(SITE, file)
  const s = fs.readFileSync(p, 'utf8')
  if (!s.includes(heading)) fs.writeFileSync(p, `${s.replace(/\n*$/, '\n')}\n${heading}`)
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const spec = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))
  const out = render(spec)
  linkEverywhere(spec)
  console.log(`rendered ${path.relative(ROOT, out)} → ${postUrl(spec)}`)
}
