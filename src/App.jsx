import { Suspense, lazy, useEffect, useState } from 'react'
import { SiteProvider, useSite } from './context.jsx'
import { Header, Footer, UtilityBar, BackToTop } from './components.jsx'
import { Home } from './pagesHome.jsx'
import { About, ProgrammesIndex, ProgrammeDetail, CampaignsIndex, CampaignDetail, DonatePage, BlogIndex, PostDetail, CelebratePage } from './pages1.jsx'
import { VolunteerPage, TransparencyPage, ContactPage } from './pages2.jsx'
import { currentPath, matchRoute, hrefFor } from './site.js'
import { isMenuUrlHidden, isPageHidden } from './menus.js'
import { LOGO_URL } from './data.js'
import { WhereWeWorkPage, HowWeWorkPage, ImpactPage, EventsIndex, EventDetail, GetInvolvedPage, SdgsPage, ZakatPage, ReportsPage, FindBloodPage, LeaveReviewPage, PrivacyPage, TermsPage, RefundPage } from './pages3.jsx'
// Feature, donation-category and payment pages load on demand, so the
// home and information pages do not carry their code.
const featurePage = (name) => lazy(() => import('./pagesFeatures.jsx').then((m) => ({ default: m[name] })))
const VideosPage = featurePage('VideosPage')
const NewsPage = featurePage('NewsPage')
const QuizPage = featurePage('QuizPage')
const LandingPage = featurePage('LandingPage')
const FramesPage = featurePage('FramesPage')
const MemberPage = featurePage('MemberPage')
const ShopPage = featurePage('ShopPage')
const ThankYouPage = featurePage('ThankYouPage')
const DonationCategoryPage = lazy(() => import('./pagesDonate.jsx').then((m) => ({ default: m.DonationCategoryPage })))
const PaymentStatusPage = lazy(() => import('./pagesPayment.jsx').then((m) => ({ default: m.PaymentStatusPage })))

// True MPA: each URL is its own HTML file served by GitHub Pages, and the
// browser does a full page load. The bundle only decides which page
// component to mount for this file's URL. No router, no "#" in links.
function NotFound() {
  const { lang } = useSite(); const en = lang !== 'bn'
  const [checking, setChecking] = useState(false)
  useEffect(() => {
    const parts = currentPath().split('/').filter(Boolean)
    if (parts.length !== 1) return undefined
    let active = true
    setChecking(true)
    import('./api.js')
      .then(({ getPublishedPost }) => getPublishedPost(parts[0]))
      .then((data) => { if (active && (data.item || data.slug)) window.location.replace(hrefFor('/blog-post', { slug: parts[0] })) })
      .catch(() => {})
      .finally(() => { if (active) setChecking(false) })
    return () => { active = false }
  }, [])
  if (checking) return <div className="section" style={{ textAlign: 'center', paddingBlock: 96 }} aria-busy="true"><img src={LOGO_URL} alt="BBDC" decoding="async" style={{ height: 54, width: 'auto' }} /></div>
  return <div className="section gsap-item" style={{ textAlign: 'center', paddingBlock: 96 }}>
    <span className="eyebrow">404</span>
    <h1>{en ? 'This page could not be found.' : 'এই পৃষ্ঠাটি পাওয়া যায়নি।'}</h1>
    <p className="lead" style={{ marginInline: 'auto' }}>{en ? 'The link may be old, or the page may have moved. Start from the home page, or explore BBDC’s work.' : 'লিঙ্কটি পুরোনো হতে পারে, অথবা পৃষ্ঠাটি সরানো হয়েছে। হোম পৃষ্ঠা থেকে শুরু করুন, অথবা বিবিডিসির কাজ দেখুন।'}</p>
    <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 24 }}>
      <a className="btn btn-primary" href={hrefFor('/')}>{en ? 'Go to home' : 'হোমে যান'}</a>
      <a className="btn btn-outline" href={hrefFor('/programmes')}>{en ? 'Explore our work' : 'আমাদের কাজ দেখুন'}</a>
    </div>
  </div>
}

function PageUnavailable() {
  const { lang, menuConfig } = useSite(); const en = lang !== 'bn'
  return <div className="section gsap-item" style={{ textAlign: 'center', paddingBlock: 96 }}>
    <span className="eyebrow">{en ? 'Unavailable' : 'উপলব্ধ নয়'}</span>
    <h1>{en ? 'This page is not available right now.' : 'এই পৃষ্ঠাটি এখন উপলব্ধ নয়।'}</h1>
    <p className="lead" style={{ marginInline: 'auto' }}>{en ? 'BBDC has hidden this page for now. You can return home or support our work.' : 'বিবিডিসি আপাতত এই পৃষ্ঠাটি লুকিয়ে রেখেছে। আপনি হোমে ফিরতে বা আমাদের কাজে সহায়তা করতে পারেন।'}</p>
    <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 24 }}>
      <a className="btn btn-primary" href={hrefFor('/')}>{en ? 'Go to home' : 'হোমে যান'}</a>
      {!isMenuUrlHidden(menuConfig, '/donate') && <a className="btn btn-outline" href={hrefFor('/donate')}>{en ? 'Donate' : 'দান করুন'}</a>}
    </div>
  </div>
}
function Page() {
  const { menuConfig, menuReady } = useSite()
  // A payment return link lands with payment/invoice parameters; show the
  // verified status page wherever it arrives.
  const params = new URLSearchParams(window.location.search)
  if (params.has('payment') || params.has('invoice') || params.has('invoice_number')) return <PaymentStatusPage />
  if (!menuReady && currentPath() !== '/') return <div className="section" style={{ textAlign: 'center', paddingBlock: 96 }} aria-busy="true"><img src={LOGO_URL} alt="BBDC" decoding="async" style={{ height: 54, width: 'auto' }} /></div>
  if (isPageHidden(menuConfig, currentPath())) return <PageUnavailable />
  const route = matchRoute(currentPath())
  switch (route.page) {
    case 'home': return <Home />
    case 'about': return <About />
    case 'programmes': return <ProgrammesIndex />
    case 'programme': return <ProgrammeDetail slug={route.slug} />
    case 'campaigns': return <CampaignsIndex />
    case 'campaign': return <CampaignDetail slug={route.slug} />
    case 'donate': return <DonatePage />
    case 'donation-category': return <DonationCategoryPage slug={route.slug} />
    case 'celebrate': return <CelebratePage />
    case 'blog': return <BlogIndex />
    case 'blog-post': return <PostDetail slug={new URLSearchParams(window.location.search).get('slug') || ''} />
    case 'post': return <PostDetail slug={route.slug} />
    case 'volunteer': return <VolunteerPage />
    case 'transparency': return <TransparencyPage />
    case 'contact': return <ContactPage />
    case 'where-we-work': return <WhereWeWorkPage />
    case 'how-we-work': return <HowWeWorkPage />
    case 'impact': return <ImpactPage />
    case 'events': return <EventsIndex />
    case 'event': return <EventDetail slug={route.slug} />
    case 'get-involved': return <GetInvolvedPage />
    case 'sdgs': return <SdgsPage />
    case 'zakat': return <ZakatPage />
    case 'reports': return <ReportsPage />
    case 'find-blood': return <FindBloodPage />
    case 'leave-a-review': return <LeaveReviewPage />
    case 'privacy-policy': return <PrivacyPage />
    case 'terms-and-conditions': return <TermsPage />
    case 'refund-policy': return <RefundPage />
    case 'videos': return <VideosPage />
    case 'news': return <NewsPage />
    case 'quiz': return <QuizPage />
    case 'landing': return <LandingPage />
    case 'frames': return <FramesPage />
    case 'member': return <MemberPage />
    case 'shop': return <ShopPage />
    case 'thank-you': return <ThankYouPage />
    case 'payment-status': return <PaymentStatusPage />
    default: return <NotFound />
  }
}
function Shell() {
  const path = currentPath()
  const isHome = path === '/'
  // Motion: GSAP + ScrollTrigger across the whole site. Content is never
  // hidden in CSS, so if JS or GSAP fails the page stays fully visible.
  // Reduced-motion users get no animation at all.
  useEffect(() => {
    let cleanup
    let active = true
    import('./animations.js')
      .then(({ initAnimations }) => { if (active) cleanup = initAnimations() })
      .catch(() => {})
    return () => { active = false; if (cleanup) cleanup() }
  }, [])
  return <>
    <UtilityBar />
    <Header topBarH={40} />
    {!isHome && <div className="header-spacer" />}
    <main className="wrap"><Suspense fallback={<div className="section" style={{ textAlign: 'center', paddingBlock: 96 }} aria-busy="true"><img src={LOGO_URL} alt="BBDC" decoding="async" style={{ height: 54, width: 'auto' }} /></div>}><Page /></Suspense></main>
    <Footer />
    <BackToTop />
  </>
}
export default function App() {
  return <SiteProvider><Shell /></SiteProvider>
}
