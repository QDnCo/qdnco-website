import test from 'node:test'
import assert from 'node:assert/strict'
import { opensUsPage } from '../scripts/preview/geo-rule.mjs'

const browser = { 'accept-language': 'en-US,en;q=0.9', 'user-agent': 'Mozilla/5.0 (Macintosh) Safari/605.1.15' }
const ask = (change = {}) => opensUsPage({ method: 'GET', path: '/', country: 'US', ownOrigin: 'https://qdnco.com', ...change, headers: { ...browser, ...change.headers } })

test('a US visitor typing qdnco.com gets the US page', () => {
  assert.equal(ask(), true)
  assert.equal(ask({ headers: { referer: 'https://www.google.com/' } }), true)
  assert.equal(ask({ headers: { referer: 'https://qdnco.com.example/' } }), true)
})

test('visitors elsewhere, or of unknown location, stay on the India page', () => {
  for (const country of ['IN', 'AE', 'GB', '', 'XX', 'T1']) assert.equal(ask({ country }), false, country)
})

test('only the bare home page is affected', () => {
  for (const path of ['/usa/', '/dubai/', '/guides/', '/index.html']) assert.equal(ask({ path }), false, path)
  assert.equal(ask({ method: 'POST' }), false)
})

test('someone who chose India, or is already on the site, is left alone', () => {
  assert.equal(ask({ headers: { cookie: 'a=1; qd_region=in' } }), false)
  assert.equal(ask({ headers: { referer: 'https://qdnco.com/usa/' } }), false)
  assert.equal(ask({ headers: { cookie: 'qd_region=india' } }), true)
})

test('crawlers keep seeing the India home page', () => {
  assert.equal(ask({ headers: { 'accept-language': undefined } }), false)
  for (const agent of ['Googlebot/2.1', 'Google-InspectionTool/1.0', 'GoogleOther', 'bingbot/2.0', 'facebookexternalhit/1.1', 'ChatGPT-User/1.0', 'Chrome-Lighthouse', 'Mediapartners-Google', 'APIs-Google']) {
    assert.equal(ask({ headers: { 'user-agent': `Mozilla/5.0 (compatible; ${agent})` } }), false, agent)
  }
})
