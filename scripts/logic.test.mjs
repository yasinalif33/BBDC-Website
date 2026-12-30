import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { normalizeMenuConfig, applyMenuItems, isMenuUrlHidden, isPageHidden } from '../src/menus.js'
import { normalizePaymentStatus, paymentModeFromSettings, paymentStatusCopy, orderStatusCopy } from '../src/payment.js'

test('menu config: absent or malformed config leaves defaults untouched', () => {
  const defaults = [{ to: '/about', title: 'About' }, { to: '/donate', title: 'Donate' }]
  for (const raw of [undefined, null, 'not json', 42, []]) {
    assert.deepEqual(applyMenuItems(normalizeMenuConfig(raw), 'header', defaults, 'en').map((i) => i.to), ['/about', '/donate'])
  }
})

test('menu config: hidden pages, label overrides, order and custom items', () => {
  const config = normalizeMenuConfig({
    hiddenPages: ['/find-blood'],
    items: { 'header:/donate': { order: 1, labelEn: 'Give', labelBn: 'দিন' } },
    customItems: [
      { location: 'header', labelEn: 'Eid Appeal', url: '/campaigns/eid', order: 2 },
      { location: 'header', labelEn: 'Bad', url: 'javascript:alert(1)', order: 3 },
      { location: 'footer', labelEn: 'Elsewhere', url: '/news', order: 1 },
    ],
  })
  const items = applyMenuItems(config, 'header', [{ to: '/about', title: 'About' }, { to: '/donate', title: 'Donate' }, { to: '/find-blood', title: 'Find Blood' }], 'en')
  assert.deepEqual(items.map((i) => i.title), ['Give', 'Eid Appeal', 'About'])
  assert.equal(isPageHidden(config, '/find-blood'), true)
  assert.equal(isMenuUrlHidden(config, '/find-blood/anything'), true)
  assert.equal(isMenuUrlHidden(config, 'https://example.org/find-blood'), false)
})

test('payment status: only verified states are named as such', () => {
  assert.equal(normalizePaymentStatus('paid'), 'paid')
  assert.equal(normalizePaymentStatus('success'), 'paid')
  assert.equal(normalizePaymentStatus('cancelled'), 'cancelled')
  assert.equal(normalizePaymentStatus('failed'), 'failed')
  assert.equal(normalizePaymentStatus('something-else'), 'pending')
  assert.equal(paymentStatusCopy('en', 'paid').title, 'Payment confirmed')
  assert.equal(paymentStatusCopy('bn', 'pending').status, 'pending')
})

test('payment mode is read from public settings but never shown', () => {
  assert.equal(paymentModeFromSettings({ 'payments.mode': 'live' }), 'live')
  assert.equal(paymentModeFromSettings({}), 'unknown')
  assert.equal(paymentModeFromSettings(null), 'unknown')
})

test('order status: unpaid pending orders are not described as paid', () => {
  assert.match(orderStatusCopy('en', { status: 'pending', paymentStatus: 'unpaid' }).label, /not taken yet/)
  assert.equal(orderStatusCopy('en', { status: 'confirmed', paymentStatus: 'paid' }).label, 'Paid')
})

test('legacy redirect map is valid and covers the seven donation products', () => {
  const map = JSON.parse(fs.readFileSync(new URL('../legacy-redirects.json', import.meta.url), 'utf8'))
  const from = map.redirects.map((r) => r.from)
  for (let i = 1; i <= 7; i += 1) assert.ok(from.includes(`/product/bbdc-d-${i}/`), `bbdc-d-${i}`)
})

test('visitor copy carries no environment or placeholder wording', () => {
  const banned = /\b(sandbox|staging|illustrative|demo|sample|placeholder|dummy|lorem)\b|backend data|ব্যাকএন্ড|স্টেজিং|টেস্ট পেমেন্ট/i
  for (const file of fs.readdirSync(new URL('../src', import.meta.url))) {
    if (!/\.(jsx?|css)$/.test(file)) continue
    const text = fs.readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8')
    // HTML placeholder attributes are form hints, not copy.
    const copy = text.replace(/placeholder=\{?("[^"]*"|'[^']*'|\{[^}]*\})\}?/g, '')
    assert.ok(!banned.test(copy), `${file} contains banned visitor wording`)
  }
})
