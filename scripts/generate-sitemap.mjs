// Refresh dist/sitemap.xml after a build, adding published blog posts and
// events from the public API. The build itself stays offline and emits the
// static routes; run this at deploy time when network access is available:
//   npm run build && node scripts/generate-sitemap.mjs
import fs from 'node:fs'
import path from 'node:path'

const ORIGIN = (process.env.SITE_ORIGIN || 'https://bbdc.org.bd').replace(/\/$/, '')
const API = process.env.API_BASE || 'https://api.bbdc.org.bd/api/v1'
const sitemapPath = path.join(process.cwd(), 'dist', 'sitemap.xml')

async function slugs(endpoint) {
  try {
    const res = await fetch(`${API}${endpoint}`)
    if (!res.ok) return []
    const data = await res.json()
    return (data.items || []).map((item) => item.slug).filter(Boolean)
  } catch {
    return []
  }
}

const existing = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : ''
const urls = new Set([...existing.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]))
for (const slug of await slugs('/public/content/post')) urls.add(`${ORIGIN}/blog-post/?slug=${encodeURIComponent(slug)}`)
for (const slug of await slugs('/public/content/event')) urls.add(`${ORIGIN}/events/${encodeURIComponent(slug)}/`)

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...urls].sort().map((u) => `  <url><loc>${u.replace(/&/g, '&amp;')}</loc></url>`).join('\n')}\n</urlset>\n`
fs.mkdirSync(path.dirname(sitemapPath), { recursive: true })
fs.writeFileSync(sitemapPath, xml)
console.log(`sitemap.xml written with ${urls.size} URLs`)
