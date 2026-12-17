#!/usr/bin/env node
/* Quality gate for daily blog posts. Exit 1 on any FAIL.

   Usage:
     node scripts/content-engine/check-post.mjs <site/…/post.html> [--research docs/research/…md]
     node scripts/content-engine/check-post.mjs --staged     (checks new posts staged in git)

   Checks: title/description length, one H1, self canonical, robots index,
   JSON-LD parses and has Article + BreadcrumbList + FAQPage, answer block
   40–90 words, body length, ≥ 4 FAQs, local links resolve, ≥ 5 external
   source links, no TODO/lorem/placeholder, not a near-duplicate of any other
   page on the site, research file exists with ≥ 8 sourced facts, and UAE
   posts that promote property mention Trakheesi/DLD permit rules. */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { NOINDEX_URLS } from '../../content/noindex-pages.mjs'

const ROOT = path.resolve(import.meta.dirname, '../..')
const SITE = path.join(ROOT, 'site')
const fails = []
const warns = []
const fail = (f, m) => fails.push(`FAIL ${path.relative(ROOT, f)}: ${m}`)
const warn = (f, m) => warns.push(`WARN ${path.relative(ROOT, f)}: ${m}`)

const text = (html) => html.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim()
const words = (t) => (t.match(/[\p{L}\p{N}₹%]+/gu) || [])

function shingles(t, n = 6) {
  const w = words(t.toLowerCase())
  const set = new Set()
  for (let i = 0; i + n <= w.length; i++) set.add(w.slice(i, i + n).join(' '))
  return set
}
function mainText(html) {
  const a = html.indexOf('<h1')
  const b = html.indexOf('<footer')
  return text(html.slice(a < 0 ? 0 : a, b < 0 ? html.length : b))
}
function allPages(dir = SITE, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['growth-status', 'creative-review', 'togethired', '.well-known', 'seo'].includes(e.name)) continue
    const p = path.join(dir, e.name)
    if (e.isDirectory()) allPages(p, out)
    else if (e.name.endsWith('.html')) out.push(p)
  }
  return out
}

export function checkPost(file, researchFile) {
  const html = fs.readFileSync(file, 'utf8')
  const head = html.split('</head>')[0]
  const title = (head.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || ''
  const desc = (head.match(/<meta name="description" content="([^"]*)"/) || [])[1] || ''
  if (title.length < 30 || title.length > 60) fail(file, `title is ${title.length} chars (30–60)`)
  if (desc.length < 120 || desc.length > 160) fail(file, `meta description is ${desc.length} chars (120–160)`)
  const h1 = (html.match(/<h1[\s>]/g) || []).length
  if (h1 !== 1) fail(file, `${h1} H1 tags (need exactly 1)`)
  const canon = (head.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] || ''
  const rel = path.relative(SITE, file).replace(/\\/g, '/')
  const expected = 'https://qdnco.com/' + rel.replace(/index\.html$/, '')
  if (canon !== expected) fail(file, `canonical ${canon} ≠ ${expected}`)
  /* A post deliberately taken out of the index (content/noindex-pages.mjs) must say
     noindex, follow; every other post must be indexable. */
  const robots = NOINDEX_URLS.has(expected) ? /<meta name="robots" content="noindex, follow"/ : /<meta name="robots" content="index, follow/
  if (!robots.test(head)) fail(file, NOINDEX_URLS.has(expected) ? 'robots meta is not noindex, follow (listed in content/noindex-pages.mjs)' : 'robots meta is not index, follow')

  const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  const types = new Set()
  for (const m of lds) {
    try {
      const j = JSON.parse(m[1])
      for (const n of j['@graph'] || [j]) types.add(n['@type'])
    } catch (e) { fail(file, `JSON-LD does not parse: ${e.message}`) }
  }
  for (const t of ['Article', 'BreadcrumbList', 'FAQPage']) if (!types.has(t)) fail(file, `JSON-LD lacks ${t}`)

  const ans = (html.match(/<div class="answer">([\s\S]*?)<\/div>/) || [])[1]
  if (!ans) fail(file, 'no answer block')
  else {
    const n = words(text(ans)).length
    if (n < 40 || n > 90) fail(file, `answer block is ${n} words (40–90)`)
  }
  const body = mainText(html)
  const n = words(body).length
  if (n < 1200) fail(file, `body is ${n} words (need ≥ 1,200 of real content)`)
  const faqs = (html.match(/<details><summary>/g) || []).length + (html.match(/<h3>[^<]*\?<\/h3>/g) || []).length
  if (faqs < 4) fail(file, `${faqs} FAQs (need ≥ 4)`)
  const h2 = (html.match(/<h2[\s>]/g) || []).length
  if (h2 < 5) fail(file, `${h2} H2 sections (need ≥ 5)`)

  if (/TODO|lorem ipsum|\[citation|\bXX\b|placeholder/i.test(body)) fail(file, 'placeholder text left in the post')

  const dir = path.dirname(file)
  const hrefs = [...html.matchAll(/href="([^"#?]+)/g)].map((m) => m[1])
  const external = new Set()
  let internal = 0
  for (const h of hrefs) {
    if (/^https?:\/\//.test(h)) { if (!h.startsWith('https://qdnco.com')) external.add(h); continue }
    if (/^(mailto|tel|javascript):/.test(h)) continue
    let t = h.startsWith('/') ? path.join(SITE, h) : path.join(dir, h)
    if (fs.existsSync(t) && fs.statSync(t).isDirectory()) t = path.join(t, 'index.html')
    if (!fs.existsSync(t)) fail(file, `broken local link: ${h}`)
    else internal++
  }
  const bodyHtml = html.slice(html.indexOf('<h1'), html.indexOf('<footer'))
  const bodyExternal = new Set([...bodyHtml.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]).filter((u) => !u.startsWith('https://qdnco.com')))
  if (bodyExternal.size < 5) fail(file, `${bodyExternal.size} external sources linked in the body (need ≥ 5)`)
  const bodyInternal = [...bodyHtml.matchAll(/href="(?!https?:|mailto:|tel:|#)([^"]+)"/g)].length
  if (bodyInternal < 4) fail(file, `${bodyInternal} internal links in the body (need ≥ 4)`)

  if (rel.startsWith('dubai/') && /(launch|off-plan|buy|invest|book|price)/i.test(body) && !/Trakheesi|DLD|Dubai Land Department/.test(body)) {
    fail(file, 'UAE post discusses selling property but never mentions DLD/Trakheesi advertising rules')
  }

  // Near-duplicate check against every other page (6-word shingles, Jaccard).
  const mine = shingles(body)
  for (const other of allPages()) {
    if (other === file) continue
    const o = shingles(mainText(fs.readFileSync(other, 'utf8')))
    if (!o.size) continue
    let inter = 0
    for (const s of mine) if (o.has(s)) inter++
    const j = inter / (mine.size + o.size - inter)
    if (j > 0.25) fail(file, `near-duplicate of ${path.relative(ROOT, other)} (similarity ${(j * 100).toFixed(0)}%)`)
    else if (j > 0.12) warn(file, `overlaps ${path.relative(ROOT, other)} (similarity ${(j * 100).toFixed(0)}%)`)
  }

  if (researchFile !== null) {
    const rf = researchFile || guessResearch(file)
    if (!rf || !fs.existsSync(rf)) fail(file, `no research file (${rf || 'none given'})`)
    else {
      const r = fs.readFileSync(rf, 'utf8')
      const facts = (r.match(/^\s*[-*] .*https?:\/\//gm) || []).length
      if (facts < 8) fail(file, `research file has ${facts} sourced facts (need ≥ 8 lines with a URL)`)
    }
  }
}

function guessResearch(file) {
  const html = fs.readFileSync(file, 'utf8')
  const m = html.match(/<!-- research: ([^ ]+) -->/)
  return m ? path.join(ROOT, m[1]) : null
}

function stagedPosts() {
  const out = execFileSync('git', ['diff', '--cached', '--name-only', '--diff-filter=A'], { cwd: ROOT, encoding: 'utf8' })
  return out.split('\n').filter((f) => /^site\/guides\/[^/]+\.html$/.test(f) || /^site\/dubai\/[^/]+\/index\.html$/.test(f)).filter((f) => !/\/insights\/index\.html$/.test(f)).map((f) => path.join(ROOT, f))
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2)
  let files = []
  let research
  if (args[0] === '--staged') files = stagedPosts()
  else {
    files = [path.resolve(args[0])]
    const i = args.indexOf('--research')
    if (i > 0) research = path.resolve(args[i + 1])
  }
  for (const f of files) checkPost(f, research)
  for (const w of warns) console.log(w)
  for (const f of fails) console.log(f)
  console.log(fails.length ? `\n${fails.length} problem(s). Not publishable.` : `\nPASS (${files.length} post(s) checked)`)
  process.exit(fails.length ? 1 : 0)
}
