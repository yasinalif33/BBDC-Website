import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { PROGRAMMES, CAMPAIGNS, STORIES, EVENTS, DONATION_PAGES } from './src/data.js'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

// Every route is its own HTML file (true MPA). The list is derived from the
// same data the pages render, so a new programme/campaign/post gets its
// page automatically. Titles are per-page.
function routes() {
  const list = [
    { path: '/', title: 'BBDC - Beyond Boundaries for Development and Change' },
    { path: '/about', title: 'About - BBDC' },
    { path: '/programmes', title: 'What we do - BBDC' },
    { path: '/campaigns', title: 'Campaigns - BBDC' },
    { path: '/donate', title: 'Donate - BBDC' },
    { path: '/celebrate', title: 'Celebrate With BBDC' },
    { path: '/blog', title: 'Blog - BBDC' },
    { path: '/blog-post', title: 'Blog Post - BBDC' },
    { path: '/volunteer', title: 'Volunteer - BBDC' },
    { path: '/transparency', title: 'Transparency - BBDC' },
    { path: '/contact', title: 'Contact - BBDC' },
    { path: '/where-we-work', title: 'Where BBDC Works - BBDC' },
    { path: '/how-we-work', title: 'How BBDC Works - BBDC' },
    { path: '/impact', title: 'The Change We Make - BBDC' },
    { path: '/events', title: 'BBDC Events - BBDC' },
    { path: '/get-involved', title: 'Ways to Help - BBDC' },
    { path: '/sdgs', title: 'BBDC and the Global Goals - BBDC' },
    { path: '/zakat', title: 'Zakat Calculator - BBDC' },
    { path: '/reports', title: 'Our Reports - BBDC' },
    { path: '/find-blood', title: 'Find a Blood Donor - BBDC' },
    { path: '/leave-a-review', title: 'Share Your Experience - BBDC' },
    { path: '/privacy-policy', title: 'Privacy Policy - BBDC' },
    { path: '/terms-and-conditions', title: 'Terms and Conditions - BBDC' },
    { path: '/refund-policy', title: 'Refund Policy - BBDC' },
    { path: '/videos', title: 'Video Showcase - BBDC' },
    { path: '/news', title: 'News and Media Coverage - BBDC' },
    { path: '/quiz', title: 'Quiz - BBDC' },
    { path: '/landing', title: 'BBDC Campaign' },
    { path: '/frames', title: 'Profile Frames - BBDC' },
    { path: '/member', title: 'Member Dashboard - BBDC' },
    { path: '/shop', title: 'Shop - BBDC' },
    { path: '/thank-you', title: 'Thank You - BBDC' },
    { path: '/404', title: 'Page not found - BBDC' },
  ]
  for (const d of DONATION_PAGES) {
    list.push({ path: `/donate/${d.slug}`, title: `${d.en} - Donate - BBDC`, desc: d.desc_en })
    list.push({ path: `/product/${d.legacy}`, title: `${d.en} - Donate - BBDC`, desc: d.desc_en })
  }
  for (const p of PROGRAMMES) list.push({ path: `/programmes/${p.slug}`, title: `${p.en} - BBDC`, desc: p.desc_en })
  for (const c of CAMPAIGNS) list.push({ path: `/campaigns/${c.slug}`, title: `${c.en} - BBDC`, desc: c.desc_en })
  for (const s of STORIES) list.push({ path: `/blog/${s.slug}`, title: `${s.en} - BBDC`, desc: s.ex_en })
  for (const e of EVENTS) list.push({ path: `/events/${e.slug}`, title: `${e.en} - BBDC`, desc: e.ex_en })
  return list
}

// Generate the per-route HTML files from the index.html template. This runs
// when Vite loads the config, so `npm run build` needs no extra step, on
// this machine or in the GitHub Pages workflow.
const DESCRIPTIONS = {
  '/': 'BBDC is a volunteer organisation in Barishal, Bangladesh, working since 2012 on health, education, food relief, livelihoods and community support.',
  '/about': 'About BBDC, Beyond Boundaries for Development and Change, a volunteer organisation in Barishal since 2012.',
  '/programmes': 'Explore BBDC programmes in health, education, food relief, livelihoods, climate, disaster response and social awareness.',
  '/campaigns': 'Support BBDC campaigns for emergency relief, school kits, sewing machines and Eid giving in Barishal.',
  '/donate': 'Donate to BBDC and choose the fund your gift supports, from food relief and education to livelihoods and Zakat.',
  '/celebrate': 'Celebrate a birthday, wedding or special day by supporting a family in Barishal through BBDC.',
  '/blog-post': 'A story or update from BBDC in Barishal.',
  '/blog': 'Stories and updates from BBDC volunteers and the communities they serve in Barishal.',
  '/volunteer': 'Volunteer with BBDC in Barishal and help deliver health, education, relief and community programmes.',
  '/transparency': 'How BBDC stays accountable, from registration and reporting to how donations are used.',
  '/contact': 'Contact BBDC in Barishal, Bangladesh, with a question, partnership idea or message.',
  '/where-we-work': 'Where BBDC works, from Barishal neighbourhoods to nearby districts in Bangladesh.',
  '/how-we-work': 'How BBDC works, from first community visit to volunteer delivery and follow-up.',
  '/impact': 'The change BBDC makes in Barishal, and how supporter funds are put to work.',
  '/events': 'BBDC events in Barishal, including celebrations, distributions and community drives.',
  '/get-involved': 'Ways to help BBDC, by donating, volunteering, celebrating, giving Zakat or sharing your experience.',
  '/sdgs': 'How BBDC work in Barishal contributes to the United Nations Sustainable Development Goals.',
  '/zakat': 'Use the BBDC Zakat calculator to estimate your Zakat and support people who need it most.',
  '/reports': 'BBDC annual reports and financial summaries.',
  '/find-blood': 'Find a blood donor in Barishal by blood group through BBDC.',
  '/leave-a-review': 'Share your experience with BBDC as a donor, volunteer, partner or neighbour.',
  '/privacy-policy': 'BBDC privacy policy.',
  '/terms-and-conditions': 'BBDC terms and conditions.',
  '/refund-policy': 'BBDC refund policy.',
  '/videos': 'Watch BBDC videos and films from Barishal.',
  '/news': 'News articles, media coverage and publications featuring BBDC.',
  '/quiz': 'Take part in BBDC quizzes.',
  '/landing': 'Support a BBDC campaign.',
  '/frames': 'Create a BBDC campaign profile frame with your photo.',
  '/member': 'BBDC member login and personal dashboard.',
  '/shop': 'Shop BBDC products and support community work in Barishal.',
  '/thank-you': 'Thank you from BBDC.',
  '/404': 'This BBDC page could not be found.',
}
const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
function generatePages() {
  const template = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8')
  const input = {}
  for (const r of routes()) {
    const desc = r.desc || DESCRIPTIONS[r.path] || DESCRIPTIONS['/']
    const html = template
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(r.title)}</title>`)
      .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(desc)}" />`)
      .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(r.title)}" />`)
      .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(desc)}" />`)
    const file = r.path === '/' ? 'index.html' : r.path === '/404' ? '404.html' : `${r.path.slice(1)}/index.html`
    const full = path.join(rootDir, file)
    fs.mkdirSync(path.dirname(full), { recursive: true })
    fs.writeFileSync(full, html)
    const key = r.path === '/' ? 'main' : r.path.slice(1).replace(/\//g, '-')
    input[key] = full
  }
  return input
}

const input = generatePages()

// base '/BBDC-Website/' so every page, at any depth, resolves the shared
// assets and links from the same absolute prefix on GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: '/BBDC-Website/',
  build: { rollupOptions: { input } },
})
