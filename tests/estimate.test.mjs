import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import test from 'node:test'
import ts from 'typescript'
import { fileURLToPath } from 'node:url'

const dir = new URL('../site/js/estimate/', import.meta.url)
const read = name => fs.readFileSync(new URL(name, dir), 'utf8')
const ctx = vm.createContext({ URLSearchParams })
vm.runInContext(read('catalog.js'), ctx)
vm.runInContext(read('engine.js'), ctx)
const catalog = ctx.QDEstimateCatalog
const engine = ctx.QDEstimate
const plain = value => JSON.parse(JSON.stringify(value))
const sel = (over = {}) => engine.normalise(catalog, { role: 'developer', service: 'ads', ...over })
const price = over => engine.quote(catalog, sel(over))

// Owner, 1 Dec 2026: monthly fees per project, excl. GST, same for every client role.
// Dubai: the same prices in AED (about ₹26 per AED, rounded).
const fees = { ads: 250000, seo: 100000, social: 100000, website: 100000 }

test('India: developers and mandate firms get the flat per-project package fee', () => {
  for (const role of ['developer', 'mandate']) {
    for (const [service, fee] of Object.entries(fees)) {
      for (let n = 1; n <= 5; n++) {
        const q = price({ role, service, count: n })
        assert.equal(q.priced, true); assert.equal(q.currency, 'INR'); assert.equal(q.unit, 'project')
        assert.equal(q.perUnit, fee, `${role} ${service} x${n}`)
        assert.equal(q.total, fee * n); assert.equal(q.flat, true)
      }
    }
  }
})
test('the website build is a one-time fee; retainers are monthly', () => {
  assert.equal(price({ service: 'website' }).oneTime, true)
  assert.equal(price({ service: 'ads' }).oneTime, false)
  const lead = engine.buildLead(catalog, sel({ service: 'website' }), { name: 'A', phone: '+91 90000 00000', project: 'Skyline' }, 'about')
  assert.equal(lead.quote, '₹1,00,000/project one-time')
})
test('the catalog states the ₹5L (AED 19,000) monthly ad spend', () => {
  assert.equal(catalog.minAdSpendInr, 500000); assert.equal(catalog.minAdSpendAed, 19000)
})
test('channel partners keep the earlier ad fees: ₹45,000 per campaign, AED tiers from 4,650', () => {
  const tiers = [4650, 4185, 3927, 3927, 3720]
  for (let n = 1; n <= 5; n++) {
    const q = price({ role: 'channel-partner', count: n })
    assert.equal(q.perUnit, 45000); assert.equal(q.unit, 'campaign'); assert.equal(q.currency, 'INR')
    const d = price({ role: 'channel-partner', market: 'dubai', count: n })
    assert.equal(d.perUnit, tiers[n - 1]); assert.equal(d.unit, 'project'); assert.equal(d.currency, 'AED')
  }
  assert.equal(catalog.cpMinAdSpendInr, 100000)
})
test('Dubai shows the developer package in AED', () => {
  const aed = { ads: 9500, seo: 3800, social: 3800, website: 3800 }
  for (const [service, fee] of Object.entries(aed)) {
    const q = price({ role: 'developer', market: 'dubai', service })
    assert.equal(q.priced, true); assert.equal(q.currency, 'AED'); assert.equal(q.perUnit, fee)
  }
  assert.equal(price({ role: 'channel-partner', market: 'dubai' }).roleLabel, 'Realtor / Channel partner')
})
test('5 is shown as 5+ and its total is a floor', () => {
  const q = price({ count: 9 })
  assert.equal(q.count, 5); assert.equal(q.countLabel, '5+'); assert.equal(q.isFloor, true)
  assert.equal('tiers' in q, false, 'no per-volume price table is exposed')
})
test('only Meta/Google ads for client roles get a price', () => {
  assert.deepEqual(plain(price({ service: 'crm' })), { priced: false, isClient: true, roleLabel: 'Developer' })
  assert.deepEqual(plain(price({ role: 'press' })), { priced: false, isClient: false, roleLabel: 'Media / press' })
})
test('the gate lead carries contact and market but no price', () => {
  const lead = engine.buildGateLead(catalog, 'dubai', { name: 'A', phone: '+971 50 000 0000' }, 'home:pricing')
  for (const key of ['name', 'phone', 'project', 'catchment', 'budget']) assert.ok(lead[key], key)
  assert.equal(lead.project, 'Opened the pricing calculator'); assert.equal(lead.catchment, 'Dubai')
  assert.equal(/₹|AED/.test(JSON.stringify(lead)), false)
})
test('money formats per market', () => {
  assert.equal(engine.formatMoney('INR', 140400), '₹1,40,400')
  assert.equal(engine.formatMoney('AED', 6717), 'AED 6,717')
})
test('lead carries the exact quote and every field the backend requires', () => {
  const lead = engine.buildLead(catalog, sel({ count: 2, addons: ['drone'] }), { name: 'A', phone: '+91 90000 00000', project: 'Skyline' }, 'about')
  for (const key of ['name', 'phone', 'project', 'catchment', 'budget']) assert.ok(lead[key], key)
  assert.equal(lead.project, 'Skyline · Developer · Facebook, Instagram & Google ads · 2 projects · ₹2,50,000/project/mo · + Drone')
  assert.equal(lead.catchment, 'India'); assert.equal(lead.budget, 'Discuss on call')
  assert.equal(lead.role, 'Developer'); assert.equal(lead.service_name, 'Facebook, Instagram & Google ads')
  assert.equal(lead.quote, '₹2,50,000/project/mo × 2 = ₹5,00,000/mo')
})
test('the quote field says so when no price was shown', () => {
  const lead = engine.buildLead(catalog, sel({ service: 'crm' }), { name: 'A', phone: '+91 90000 00000', project: '' }, 'about')
  assert.equal(lead.quote, 'No price shown (Let’s connect)'); assert.equal(lead.service_name, 'CRM Setup & Automation')
})
test('selection survives a URL round trip; legacy ?dubai still opens Dubai', () => {
  const s = sel({ market: 'dubai', role: 'channel-partner', count: 3, addons: ['motion'] })
  assert.deepEqual(plain(engine.normalise(catalog, engine.fromQuery(engine.toQuery(s)))), plain(s))
  assert.equal(engine.fromQuery('?dubai').market, 'dubai')
})
test('unknown ids fall back to defaults; add-ons toggle', () => {
  const s = engine.normalise(catalog, { market: 'mars', role: 'x', service: 'y', count: 0, addons: ['ugc', 'ugc', 'nope'] })
  assert.deepEqual(plain(s), { market: 'india', role: 'developer', service: 'ads', count: 1, addons: ['ugc'] })
  assert.deepEqual(plain(engine.toggleAddon(s, 'ugc').addons), [])
})
test('time zone picks the default market; elsewhere falls back to the page', () => {
  assert.equal(engine.marketFromTimeZone('Asia/Dubai'), 'dubai')
  assert.equal(engine.marketFromTimeZone('Asia/Kolkata'), 'india')
  assert.equal(engine.marketFromTimeZone('Asia/Calcutta'), 'india')
  assert.equal(engine.marketFromTimeZone('Europe/London'), null)
  assert.equal(engine.marketFromTimeZone(''), null)
})
test('phone validation matches the backend rule', () => {
  assert.equal(engine.validPhone('+91 90000 00000'), true)
  for (const bad of ['', '1234', 'letters12345678', '+1 234567890123456']) assert.equal(engine.validPhone(bad), false, bad)
})
test('estimate scripts type-check under TypeScript strict mode', () => {
  const files = ['types.d.ts', 'catalog.js', 'engine.js', 'listbox.js', 'widget.js', 'embed.js'].map(f => fileURLToPath(new URL(f, dir)))
  const program = ts.createProgram(files, {
    allowJs: true, checkJs: true, strict: true, noEmit: true,
    target: ts.ScriptTarget.ES2022, lib: ['lib.es2022.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
    types: [],
  })
  const diagnostics = ts.getPreEmitDiagnostics(program).map(d => {
    const where = d.file ? `${d.file.fileName.split('/').pop()}:${d.file.getLineAndCharacterOfPosition(d.start || 0).line + 1}` : ''
    return `${where} ${ts.flattenDiagnosticMessageText(d.messageText, '\n')}`
  })
  assert.deepEqual(diagnostics, [])
})
