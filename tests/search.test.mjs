import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import { readFileSync } from 'node:fs'
import { NOINDEX_URLS } from '../content/noindex-pages.mjs'
import { render } from '../scripts/generate/aeo-render.mjs'

const source = (name) =>
  readFileSync(new URL('../site/js/' + name + '.js', import.meta.url), 'utf8')
const host = 'https://qdnco.com'
function journey(blocked = false) {
  const memory = new Map()
  const localStorage = {
    getItem(k) {
      if (blocked) throw new Error('disabled')
      return memory.get(k) || null
    },
    setItem(k, v) {
      if (blocked) throw new Error('disabled')
      memory.set(k, v)
    },
    removeItem(k) {
      memory.delete(k)
    },
  }
  return function visit(path, referrer = '', overrides = {}) {
    const location = new URL(path, host)
    const document = {
      referrer,
      addEventListener() {},
      createElement() {
        return {}
      },
      head: { appendChild() {} },
    }
    const ctx = vm.createContext({
      URL,
      URLSearchParams,
      location,
      localStorage,
      document,
      setTimeout,
      clearTimeout,
      AbortController,
      ...overrides,
    })
    ctx.window = ctx
    vm.runInContext(source('attribution'), ctx)
    vm.runInContext(source('lead-capture'), ctx)
    return {
      ctx,
      memory,
      data: ctx.QDLeadCapture.context(location.href, referrer),
    }
  }
}

test('content to contact preserves initial search and a subsequent assistant touch', () => {
  const visit = journey()
  visit(
    '/guides/?email=secret@example.com',
    'https://www.google.co.in/search?q=private',
  )
  const { data } = visit('/#contact', host + '/guides/')
  assert.deepEqual(
    [data.first_source, data.first_medium, data.first_landing],
    ['google', 'organic', '/guides/'],
  )
  visit('/data/?utm_source=chatgpt.com')
  const last = visit('/pricing/')
  assert.deepEqual(
    [
      last.data.first_source,
      last.data.last_source,
      last.data.last_landing,
      last.data.last_medium,
    ],
    ['google', 'chatgpt.com', '/data/', 'ai-assistant'],
  )
  assert.equal(last.data.utm_content, '')
  assert.doesNotMatch(JSON.stringify([...last.memory]), /private|secret/)
  assert.equal(
    last.ctx.QDLeadCapture.vyostraAnswers(last.data)['First landing path'],
    '/guides/',
  )
})
test('paid campaign fields stay distinct from entry URL and expire', () => {
  const visit = journey()
  const { memory } = visit(
    '/?utm_source=test&utm_medium=cpc&utm_campaign=pilot&utm_content=ad1&gclid=private',
  )
  const { data } = visit('/pricing/', host)
  assert.equal(data.utm_content, 'ad1')
  assert.equal(data.first_medium, 'cpc')
  assert.equal(data.utm_campaign, 'pilot')
  assert.doesNotMatch(JSON.stringify([...memory]), /private/)
  for (const [k, v] of memory)
    memory.set(k, JSON.stringify({ ...JSON.parse(v), at: 1 }))
  assert.equal(visit('/about/').data.first_source, '(direct)')
})
test('storage blocked, malformed or denied does not block a lead', () => {
  const blocked = journey(true)
  assert.equal(
    blocked('/answers/', 'https://chatgpt.com/').data.first_medium,
    'ai-assistant',
  )
  assert.equal(blocked('/', host + '/answers/').data.first_source, '(direct)')
  for (const options of [
    { navigator: { globalPrivacyControl: true } },
    { QDAnalyticsConsent: false },
    { dataLayer: [['consent', 'update', { analytics_storage: 'denied' }]] },
  ]) {
    const visit = journey()
    visit('/').memory.set('qd_first_touch', '{bad json')
    assert.equal(visit('/?gclid=private').data.first_medium, 'cpc (gclid)')
    const denied = visit('/?utm_source=google', '', options)
    assert.equal(denied.memory.size, 0)
    assert.equal(denied.data.first_landing, undefined)
    assert.equal(denied.data.page, host + '/')
  }
})
test('GA keeps only allowed acquisition inputs and separates topic from region', () => {
  const { ctx } = journey()(
    '/data/india-dubai.html?gclid=example&utm_campaign=pilot&mail=secret',
  )
  vm.runInContext(source('analytics'), ctx)
  const config = ctx.dataLayer.find((row) => row[0] === 'config')[2]
  assert.equal(config.market_topic, 'Dubai')
  assert.equal(config.content_group, 'India')
  assert.equal(config.campaign_name, 'pilot')
  assert.equal(
    config.page_location,
    host + '/data/india-dubai.html?gclid=example',
  )
  assert.doesNotMatch(JSON.stringify(ctx.dataLayer), /secret/)
})
test('live form can confirm through CRM alone, retaining both delivery statuses', async () => {
  const { ctx, data } = journey()('/data/', 'https://www.bing.com/')
  const events = []
  ctx.gtag = (...args) => events.push(args)
  const lead = { ...data, name: 'Test', request_id: 'sample-123' }
  const reply = await ctx.QDLeadCapture.send('sheet', lead, {
    retryDelays: [1, 1],
    fetch: async (url, opts) => {
      if (url === 'sheet') throw new Error('unavailable')
      const record = JSON.parse(opts.body)
      assert.equal(record.customFields['Request ID'], 'sample-123')
      assert.equal(record.customFields['First landing path'], '/data/')
      return {
        ok: true,
        json: async () => ({ success: true }),
        text: async () => '{"success":true}',
      }
    },
  })
  assert.equal(reply.via, 'vyostra')
  await new Promise((resolve) => setTimeout(resolve, 50))
  assert.equal(events[0][2].crm, 'ok')
  assert.equal(events[0][2].sheet, 'failed')
})
test('legacy rendering preserves India scope and explicit exclusions', () => {
  const { files } = render()
  const pricing = files['pricing/index.html']
  assert.match(pricing, /four months/i)
  assert.doesNotMatch(pricing, /paid market diagnostic|minimum three months/i)
  assert.equal(NOINDEX_URLS.size, 47)
  for (const url of NOINDEX_URLS) {
    const key = new URL(url).pathname.slice(1)
    if (files[key]) assert.match(files[key], /noindex, follow/)
  }
})

test('source-only placements keep their medium through to the form, including cached visits', () => {
  const visit = journey()
  const { data, memory } = visit('/tools/real-estate-lead-source-comparison.html?ref=producthunt&utm_source=producthunt')
  assert.equal(data.first_medium, 'referral')
  for (const [key, raw] of memory) {
    const record = JSON.parse(raw)
    record.channel.utm_medium = ''
    memory.set(key, JSON.stringify(record))
  }
  const lead = visit('/#contact').data
  assert.equal(lead.first_medium, 'referral')
  assert.equal(lead.last_medium, 'referral')
  assert.equal(lead.first_landing, '/tools/real-estate-lead-source-comparison.html')
  assert.equal(lead.first_source, 'producthunt')
  assert.equal(journey()('/?utm_source=producthunt&utm_medium=paid').data.first_medium, 'paid')
  assert.equal(journey()('/?utm_source=google&gclid=secret').data.first_medium, 'cpc (gclid)')
  assert.equal(journey()('/?utm_source=google').data.first_medium, '')
  assert.equal(journey()('/?utm_source=producthunt.example').data.first_medium, '')
})
