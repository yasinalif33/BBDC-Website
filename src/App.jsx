import { useEffect } from 'react'
import { SiteProvider, useSite } from './context.jsx'
import { Header, Footer, UtilityBar, BackToTop } from './components.jsx'
import { Home } from './pagesHome.jsx'
import { About, ProgrammesIndex, ProgrammeDetail, CampaignsIndex, CampaignDetail, DonatePage, BlogIndex, PostDetail, CelebratePage } from './pages1.jsx'
import { VolunteerPage, TransparencyPage, ContactPage } from './pages2.jsx'
import { WhereWeWorkPage, HowWeWorkPage, ImpactPage, EventsIndex, EventDetail, GetInvolvedPage, SdgsPage, ZakatPage, ReportsPage, FindBloodPage, LeaveReviewPage, PrivacyPage, TermsPage, RefundPage } from './pages3.jsx'
import { VideosPage, NewsPage, QuizPage, LandingPage, FramesPage, MemberPage, ShopPage, ThankYouPage } from './pagesFeatures.jsx'
import { currentPath, matchRoute, hrefFor } from './site.js'

// True MPA: each URL is its own HTML file served by GitHub Pages, and the
// browser does a full page load. The bundle only decides which page
// component to mount for this file's URL. No router, no "#" in links.
function NotFound() {
  const { lang } = useSite(); const en = lang !== 'bn'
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
function Page() {
  const route = matchRoute(currentPath())
  switch (route.page) {
    case 'home': return <Home />
    case 'about': return <About />
    case 'programmes': return <ProgrammesIndex />
    case 'programme': return <ProgrammeDetail slug={route.slug} />
    case 'campaigns': return <CampaignsIndex />
    case 'campaign': return <CampaignDetail slug={route.slug} />
    case 'donate': return <DonatePage />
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
    default: return <NotFound />
  }
}
function Shell() {
  const path = currentPath()
  const isHome = path === '/'
  // Motion: scroll-reveal only. The hidden state only exists after JS adds
  // .js to <html> (see index.css), so content is never hidden if JS or the
  // observer fails. The .reveal class is removed after the transition so
  // each card's own hover transition takes over.
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('js')
    const revealAll = () => document.querySelectorAll('.reveal').forEach(el => el.classList.add('in-view'))
    try {
      if (!('IntersectionObserver' in window)) { revealAll(); return }
      const io = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (!en.isIntersecting) return
          const el = en.target
          el.classList.add('in-view')
          io.unobserve(el)
          setTimeout(() => el.classList.remove('reveal'), 850)
        })
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' })
      document.querySelectorAll('.band, .card, .prog-card, .camp-card, .story-card, .film-card, .side-card, .mini-card, .info-box, .fund-card, .take-option, .donate-panel, .zakat-card, .gift-card, .testi-card, .news-card, .partner-tile, .tl-item, .hero-pill, .hero-new h1, .hero-lead, .hero-cta, .newsletter-strip, .video-embed, .video-section, .video-player, .video-thumbs, .faq').forEach(el => { el.classList.add('reveal'); io.observe(el) })
      return () => { io.disconnect() }
    } catch { revealAll() }
  }, [])
  return <>
    <UtilityBar />
    <Header topBarH={40} />
    {!isHome && <div className="header-spacer" />}
    <main className="wrap"><Page /></main>
    <Footer />
    <BackToTop />
  </>
}
export default function App() {
  return <SiteProvider><Shell /></SiteProvider>
}
