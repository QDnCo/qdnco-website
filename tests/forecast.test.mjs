import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

const src = readFileSync(new URL('../site/js/forecast/engine.js', import.meta.url), 'utf8')
const ctx = {}; ctx.globalThis = ctx; vm.runInNewContext(src, ctx)
const F = ctx.QDForecast

test('owner rule: no bookings in Month 1 (setup); bookings lag site visits by a month → ₹5L a month gives 0, 1, 2, 3 = 6', () => {
  const f = F.forecast(250000, 250000, 15000000)
  assert.deepEqual(Array.from(f.rows, (r) => r.bookings), [0, 1, 2, 3])
  assert.equal(f.total.bookings, 6)
  assert.ok(Math.abs(f.rows[1].bookingsRaw - f.rows[0].visits * 0.1) < 1e-9)
  assert.ok(f.total.laterVisits > 40)
})

test('owner example, Month 4: ₹4.1L after GST, ~745 leads, ~447 qualified, ~44 site visits', () => {
  const m4 = F.forecast(250000, 250000, 1e7).rows[3]
  assert.ok(Math.abs(m4.netSpend - 410000) < 1)
  assert.ok(Math.abs(m4.leads - 745) < 5, String(m4.leads))
  assert.ok(Math.abs(m4.qualified - 447) < 4, String(m4.qualified))
  assert.ok(Math.abs(m4.visits - 44.7) < 0.6, String(m4.visits))
})

test('18% GST comes off the spend entered before any lead is bought', () => {
  const t = F.forecast(600000, 400000, 1e7).total
  assert.ok(Math.abs(t.gst - t.spend * 0.18) < 1)
})

test('revenue = bookings × price; ROAS = revenue ÷ ad spend entered (retainer excluded)', () => {
  const t = F.forecast(600000, 400000, 15000000).total
  assert.equal(t.revenue, t.bookings * 15000000)
  assert.ok(Math.abs(t.roas - t.revenue / t.spend) < 1e-9)
  assert.equal(F.forecast(600000, 400000, 0).total.revenue, 0)
})

test('Month 1 is a part month, and zero spend gives zero', () => {
  assert.ok(Math.abs(F.forecast(310000, 0, 1e7).rows[0].spend - 160000) < 1)
  assert.equal(F.forecast(0, 0, 1e7).total.visits, 0)
})

test('Dubai: 5% VAT and the proposal rates (Meta AED 400→375, Google AED 650→600, 30%→40% qualified)', () => {
  const f = F.forecast(8000, 12000, 2000000, 'dubai')
  assert.ok(Math.abs(f.total.tax - f.total.spend * 0.05) < 1)
  const m2 = f.rows[1]
  assert.ok(Math.abs(m2.leads - (8000 * 0.95 / 375 + 12000 * 0.95 / 600)) < 1e-9)
  assert.equal(m2.qualRate, 0.35)
  assert.ok(Math.abs(m2.visits - m2.qualified * 0.4) < 1e-9)
  assert.equal(f.rows[0].bookings, 0)
  assert.equal(f.total.bookings, f.rows.reduce((a, r) => a + r.bookings, 0))
  assert.equal(f.market, 'dubai')
})
