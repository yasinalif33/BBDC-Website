import { IMG } from './data.js'

export const API_BASE = 'https://api.bbdc.org.bd/api/v1'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'content-type': 'application/json', ...(options.headers || {}) },
    ...options,
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || 'Request failed. Please try again.')
  return data
}

export function formPayload(form, extra = {}) {
  const values = Object.fromEntries(new FormData(form).entries())
  return {
    name: values.name || values['full-name'] || 'Website visitor',
    email: values.email || null,
    phone: values.phone || values.contact || null,
    subject: values.subject || null,
    message: values.message || values.reason || values.review || null,
    payload: { ...values, ...extra, source: 'bbdc-website' },
    website: '',
  }
}

export function submitForm(type, payload) {
  return request(`/public/forms/${type}`, { method: 'POST', body: JSON.stringify(payload) })
}

export function searchDonors(bloodGroup, area = '') {
  const params = new URLSearchParams()
  if (bloodGroup && bloodGroup !== 'All') params.set('bloodGroup', bloodGroup)
  if (area) params.set('area', area)
  return request(`/public/donors/search?${params.toString()}`)
}

export function initiateDonation(payload) {
  return request('/public/donations/initiate', { method: 'POST', body: JSON.stringify(payload) })
}

export function getPublishedPosts() {
  return request('/public/content/post')
}

export function getPublishedPost(slug) { let decoded = slug; try { decoded = decodeURIComponent(slug) } catch {} return request(`/public/content/post/${encodeURIComponent(decoded)}`) }

export function getPublishedEvents() {
  return request('/public/content/event')
}

const contentTypeMap = { landing: 'landingPage', frame: 'profileFrame', thankyou: 'thankYouPage' }
export function getPublishedContent(type) { return request(`/public/content/${contentTypeMap[type] || type}`) }
export function getPublishedContentItem(type, slug) { let decoded = slug; try { decoded = decodeURIComponent(slug) } catch {} return request(`/public/content/${contentTypeMap[type] || type}/${encodeURIComponent(decoded)}`) }
export function getPublicStats() { return request('/public/stats') }
export function getPublicMedia() { return request('/public/media') }
export function getPublicBoard() { return request('/public/board') }
export function getPublicFunds() { return request('/public/funds') }


const PROGRAMME_IMAGES = { 'health-camps': IMG.health, education: IMG.education, 'food-relief': IMG.food, livelihoods: IMG.livelihood, 'climate-environment': IMG.climate, 'disaster-response': IMG.disaster, 'social-awareness': IMG.awareness }
export function normalizeProgramme(item) {
  return { slug: item.slug, icon: item.metadata?.icon || 'heart', fund: item.metadata?.fund || 'general', tag: item.metadata?.tag || 'BBDC', en: item.titleEn, bn: item.titleBn, desc_en: item.excerptEn, desc_bn: item.excerptBn, body_en: (item.bodyEn || '').split(/\n\n+/).filter(Boolean), body_bn: (item.bodyBn || '').split(/\n\n+/).filter(Boolean), img: PROGRAMME_IMAGES[item.slug] || item.imageUrl }
}
export async function getProgrammes() { const data = await getPublishedContent('programme'); return (data.items || []).map(normalizeProgramme) }

export function getPublicQuizzes() { return request('/public/quizzes') }
export function getPublicQuiz(slug) { let decoded = slug; try { decoded = decodeURIComponent(slug) } catch {} return request(`/public/quizzes/${encodeURIComponent(decoded)}`) }
export function submitQuiz(slug, payload) { let decoded = slug; try { decoded = decodeURIComponent(slug) } catch {} return request(`/public/quizzes/${encodeURIComponent(decoded)}/attempts`, { method: 'POST', body: JSON.stringify(payload) }) }
export function loginMember(email, password) { return request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }) }
export async function getMemberDashboard(token) {
  const headers = { authorization: `Bearer ${token}` }
  try { return await request('/member/dashboard', { headers }) }
  catch (err) {
    if (!/not found|404/i.test(err.message)) throw err
    const [me, profile] = await Promise.allSettled([
      request('/auth/me', { headers }),
      request('/app/profile', { headers }),
    ])
    if (me.status === 'rejected' && profile.status === 'rejected') throw err
    return {
      user: me.status === 'fulfilled' ? me.value.user : undefined,
      profile: profile.status === 'fulfilled' ? (profile.value.profile || profile.value.user || profile.value) : undefined,
    }
  }
}
export function getDonationStatus(invoiceNumber) {
  return request(`/public/donations/${encodeURIComponent(invoiceNumber)}/status`)
}

// One order per product: the endpoint takes a flat customer record plus a
// single productSlug and quantity, and returns the order with its verified
// status and paymentStatus. If a checkout step is added later and the
// response carries a paymentUrl, the shop page follows it.
export function createShopOrder(payload) { return request('/public/shop/orders', { method: 'POST', body: JSON.stringify(payload) }) }

export function getPublicSettings(signal) {
  return request('/public/settings', signal ? { signal } : {})
}

export function getPostComments(legacyPostId) { return request(`/app/comments?legacyPostId=${encodeURIComponent(legacyPostId)}`) }
export function postPostComment(payload) { return request('/app/comments', { method: 'POST', body: JSON.stringify(payload) }) }
