// MPA helpers: the site is a true multi-page app. Every route is its own
// HTML file under the build base path, and every link is a plain
// <a href> to one of those files. No hash router, no "#" in URLs.
// The base comes from the Vite build (BASE_PATH), so the same code serves
// the preview subpath and the production domain root.
export const SITE_ORIGIN = 'https://bbdc.org.bd'
const rawBase = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/BBDC-Website/'
export const SITE_BASE = rawBase === '/' ? '' : rawBase.replace(/\/$/, '')

export function hrefFor(path, query) {
  const clean = path === '/' ? '/' : path.replace(/\/$/, '') + '/'
  const url = SITE_BASE + clean
  if (!query) return url
  const q = new URLSearchParams(query).toString()
  return url + '?' + q
}

export function currentPath() {
  let p = window.location.pathname
  if (p.startsWith(SITE_BASE)) p = p.slice(SITE_BASE.length)
  if (!p) p = '/'
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1)
  return p || '/'
}

export function currentFund() {
  return new URLSearchParams(window.location.search).get('fund')
}

const STATIC_PAGES = new Set([
  '/', '/about', '/programmes', '/campaigns', '/donate', '/celebrate',
  '/blog', '/blog-post', '/volunteer', '/transparency', '/contact',
  '/where-we-work', '/how-we-work', '/impact', '/events', '/get-involved',
  '/sdgs', '/zakat', '/reports', '/find-blood', '/leave-a-review',
  '/privacy-policy', '/terms-and-conditions', '/refund-policy',
  '/videos', '/news', '/quiz', '/landing', '/frames', '/member', '/shop', '/thank-you', '/payment-status',
])

export function matchRoute(path) {
  if (STATIC_PAGES.has(path)) return { page: path === '/' ? 'home' : path.slice(1) }
  const parts = path.split('/').filter(Boolean)
  if (parts.length === 2 && parts[0] === 'programmes') return { page: 'programme', slug: parts[1] }
  if (parts.length === 2 && parts[0] === 'campaigns') return { page: 'campaign', slug: parts[1] }
  if (parts.length === 2 && parts[0] === 'blog') return { page: 'post', slug: parts[1] }
  if (parts.length === 2 && parts[0] === 'events') return { page: 'event', slug: parts[1] }
  if (parts.length === 2 && parts[0] === 'donate') return { page: 'donation-category', slug: parts[1] }
  if (parts.length === 2 && parts[0] === 'product') return { page: 'donation-category', slug: parts[1] }
  return { page: 'not-found' }
}
