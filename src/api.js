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

export function getPublishedContent(type) { return request(`/public/content/${type}`) }
export function getPublishedContentItem(type, slug) { let decoded = slug; try { decoded = decodeURIComponent(slug) } catch {} return request(`/public/content/${type}/${encodeURIComponent(decoded)}`) }
export function getPublicStats() { return request('/public/stats') }
export function getPublicMedia() { return request('/public/media') }
export function getPublicBoard() { return request('/public/board') }
export function getPublicFunds() { return request('/public/funds') }


export function normalizeProgramme(item) {
  return { slug: item.slug, icon: item.metadata?.icon || 'heart', fund: item.metadata?.fund || 'general', tag: item.metadata?.tag || 'BBDC', en: item.titleEn, bn: item.titleBn, desc_en: item.excerptEn, desc_bn: item.excerptBn, body_en: (item.bodyEn || '').split(/\n\n+/).filter(Boolean), body_bn: (item.bodyBn || '').split(/\n\n+/).filter(Boolean), img: item.imageUrl }
}
export async function getProgrammes() { const data = await getPublishedContent('programme'); return (data.items || []).map(normalizeProgramme) }
