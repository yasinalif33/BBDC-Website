import { useEffect, useState } from 'react'
import { useSite, pick } from './context.jsx'
import { UI, FUNDS, LOGO_URL, REGISTRATION, SOCIALS, PARTNERS, VIDEOS, VIDEO_ID, BLOOD_GROUPS, donationPageForFund } from './data.js'
import { hrefFor, currentPath } from './site.js'
import { getPublishedContent, initiateDonation, submitForm } from './api.js'

export function Icon({ name, size = 20 }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true }
  const paths = {
    heart: <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z" /></>,
    drop: <><path d="M12 2.7s6.5 7 6.5 11.3a6.5 6.5 0 1 1-13 0C5.5 9.7 12 2.7 12 2.7z" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z" /><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" /></>,
    hand: <><path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10a2 2 0 0 0-4 0v7a6 6 0 0 0 6 6h1a6 6 0 0 0 6-6v-4a2 2 0 0 0-4 0" /></>,
    leaf: <><path d="M11 20A7 7 0 0 1 4 13c0-4 3-9 16-9-1 13-5 16-9 16z" /><path d="M4 21c4-6 8-10 12-12" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></>,
    users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
    food: <><path d="M3 11h18M4 11v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-9M8 11V7M12 11V7M16 11V7" /></>,
    share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
    moon: <><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" /></>,
    menu: <><path d="M3 6h18M3 12h18M3 18h18" /></>,
    close: <><path d="M18 6L6 18M6 6l12 12" /></>,
    chev: <><path d="M6 9l6 6 6-6" /></>,
    check: <><path d="M20 6L9 17l-5-5" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6l-10 7L2 6" /></>,
    phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z" /></>,
    pin: <><path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>,
    whatsapp: <><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5z" /><path d="M9.2 8.8c.4 2.7 3.3 5.6 6 6l1-1.6 2.6 1.1v2.1c-5 .7-10.4-4.7-9.7-9.7h2.1l1.1 2.6-1.1 1.5z" /></>,
    facebook: <><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></>,
    instagram: <><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></>,
    youtube: <><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></>,
    x: <><path d="M4 4l16 16M20 4L4 20" /></>,
    up: <><path d="M12 19V5M5 12l7-7 7 7" /></>,
    play: <><polygon points="7 4 20 12 7 20 7 4" fill="currentColor" stroke="none" /></>,
    quote: <><path d="M10 7.5C7.5 8.5 5.5 11 5.5 14v4.5h5V13H8c.3-2 1.2-3.5 2.5-4.5V7.5zm9 0c-2.5 1-4.5 3.5-4.5 6.5v4.5h5V13h-2.5c.3-2 1.2-3.5 2.5-4.5V7.5z" /></>,
  }
  return <svg {...p}>{paths[name] || paths.heart}</svg>
}
export function SmartImage({ src, alt = '', className = '', style }) {
  const [err, setErr] = useState(false)
  const [retry, setRetry] = useState(0)
  useEffect(() => { setErr(false); setRetry(0) }, [src])
  const imgStyle = style && style.height ? { width: '100%', objectFit: 'cover', ...style } : style
  if (err) return <div className="img-fallback" style={imgStyle}>{alt || 'BBDC'}</div>
  const imageSrc = retry && src ? `${src}${src.includes('?') ? '&' : '?'}v=${retry}` : src
  return <img src={imageSrc} alt={alt} className={className} style={imgStyle} onError={() => { if (retry < 2) setRetry(retry + 1); else setErr(true) }} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
}
export function t(ui, lang) { return UI[lang] || UI.en }
export function UtilityBar() {
  const { lang, setLang } = useSite()
  return <div className="utility-bar"><div className="container-x">
    <div className="util-left"><b>Barishal, Bangladesh</b><span>·</span><span className="util-reg">Registered volunteer organisation · Reg. No. Bari - 1836/17</span></div>
    <div className="util-right">
      <button className="util-lang" aria-label="Toggle language" onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}>{lang === 'en' ? <><b>EN</b> / বাং</> : <>EN / <b>বাং</b></>}</button>
      <a href="https://www.facebook.com/BBDCaid" target="_blank" rel="noreferrer">Facebook</a>
      <a href={hrefFor('/contact')}>{lang === 'bn' ? 'যোগাযোগ' : 'Contact'}</a>
    </div>
  </div></div>
}
export function Header({ topBarH = 40 }) {
  const { lang, setLang } = useSite()
  const u = t(null, lang)
  const [mobile, setMobile] = useState(false)
  const [mobileSub, setMobileSub] = useState(null)
  const [stuck, setStuck] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > Math.max(10, topBarH))
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const onKey = (e) => { if (e.key === 'Escape') { setOpenMenu(null); setMobile(false) } }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey) }
  }, [topBarH])
  const path = currentPath()
  const link = (to, label) => <a key={to} href={hrefFor(to)} className={path === to ? 'active' : ''}>{label}</a>
  const en = lang !== 'bn'
  const ml = (to, icon, title, desc) => ({ to, icon, title, desc })
  const MENUS = {
    about: {
      label: en ? 'About' : 'আমাদের সম্পর্কে',
      desc: en ? 'Volunteer-led since 2012, BBDC works with communities across Barishal and Bangladesh.' : '২০১২ সাল থেকে স্বেচ্ছাসেবী সংগঠন বিবিডিসি বরিশাল ও বাংলাদেশজুড়ে কাজ করে।',
      overview: '/about', kind: 'cols',
      cols: [
        [ml('/about', 'users', en ? 'About BBDC' : 'বিবিডিসি সম্পর্কে', en ? 'Who we are and what we stand for' : 'আমরা কে এবং কীসে বিশ্বাস করি'), ml('/how-we-work', 'arrow', en ? 'How BBDC Works' : 'বিবিডিসি কীভাবে কাজ করে', en ? 'Our method, from first visit to follow-up' : 'প্রথম সাক্ষাৎ থেকে ফলোআপ পর্যন্ত'), ml('/where-we-work', 'pin', en ? 'Where BBDC Works' : 'বিবিডিসি কোথায় কাজ করে', en ? 'Barishal and the districts we reach' : 'বরিশাল ও আশেপাশের জেলাসমূহ')],
        [ml('/impact', 'heart', en ? 'The Change We Make' : 'আমরা যে পরিবর্তন আনি', en ? 'Results, reach and how funds are used' : 'ফলাফল ও তহবিলের ব্যবহার'), ml('/transparency', 'shield', u.transparency, en ? 'How we stay accountable' : 'আমরা কীভাবে জবাবদিহি করি'), ml('/reports', 'book', en ? 'Our Reports' : 'আমাদের প্রতিবেদন', en ? 'Annual reports and financial summaries' : 'বার্ষিক প্রতিবেদন ও আর্থিক সারাংশ')],
        [ml('/volunteer', 'hand', u.volunteer, en ? 'Give your time with BBDC' : 'বিবিডিসির সঙ্গে সময় দিন'), ml('/contact', 'mail', u.contact, en ? 'Reach us with a question' : 'প্রশ্ন নিয়ে যোগাযোগ করুন')],
      ],
    },
    programmes: {
      label: en ? 'What we do' : 'আমরা যা করি',
      desc: en ? 'Seven focus areas, from health camps to climate action, all run by local volunteers.' : 'সাতটি ক্ষেত্র, স্বাস্থ্য ক্যাম্প থেকে জলবায়ু কর্মকাণ্ড, সবই স্থানীয় স্বেচ্ছাসেবকদের দ্বারা।',
      overview: '/programmes', kind: 'focus',
      focus: [
        ml('/programmes/health-camps', 'heart', en ? 'Health Camps' : 'স্বাস্থ্য ক্যাম্প', en ? 'Free checkups and medicine in villages' : 'গ্রামে বিনামূল্যে চিকিৎসা ও ওষুধ'),
        ml('/programmes/education', 'book', en ? 'Education' : 'শিক্ষা', en ? 'School kits, tutoring and scholarships' : 'স্কুল কিট, টিউশন ও বৃত্তি'),
        ml('/programmes/food-relief', 'food', en ? 'Food & Relief' : 'খাদ্য ও ত্রাণ', en ? 'Food packs and emergency relief' : 'খাদ্যপ্যাক ও জরুরি ত্রাণ'),
        ml('/programmes/livelihoods', 'hand', en ? 'Livelihoods' : 'জীবিকা', en ? 'Skills and small business support' : 'দক্ষতা ও ক্ষুদ্র ব্যবসায় সহায়তা'),
        ml('/programmes/climate-environment', 'leaf', en ? 'Climate & Environment' : 'জলবায়ু ও পরিবেশ', en ? 'Tree planting and clean water' : 'বৃক্ষরোপণ ও বিশুদ্ধ পানি'),
        ml('/programmes/disaster-response', 'shield', en ? 'Disaster Response' : 'দুর্যোগ সাড়া', en ? 'Rapid help when floods hit' : 'বন্যায় দ্রুত সাহায্য'),
        ml('/programmes/social-awareness', 'share', en ? 'Social Awareness' : 'সামাজিক সচেতনতা', en ? 'Health, rights and community talks' : 'স্বাস্থ্য, অধিকার ও সচেতনতা'),
      ],
      explore: [
        ml('/campaigns', 'heart', u.campaigns, ''),
        ml('/sdgs', 'sun', en ? 'Global Goals' : 'বৈশ্বিক লক্ষ্য', ''),
      ],
    },
    involved: {
      label: en ? 'Get Involved' : 'যুক্ত হোন',
      desc: en ? 'Give money, time, skills or a voice. Every way to help starts here.' : 'অর্থ, সময়, দক্ষতা বা কণ্ঠ দিন। সাহায্যের সব উপায় এখান থেকে শুরু।',
      overview: '/get-involved', kind: 'cols',
      cols: [
        [ml('/donate', 'heart', u.donate, en ? 'Give once or every month' : 'একবার বা প্রতি মাসে দিন'), ml('/volunteer', 'hand', u.volunteer, en ? 'Give your time in Barishal' : 'বরিশালে সময় দিন'), ml('/celebrate', 'sun', u.celebrate, en ? 'Turn a special day into a gift' : 'বিশেষ দিনকে উপহারে রূপ দিন'), ml('/quiz', 'book', en ? 'Quiz' : 'কুইজ', en ? 'Take part in a BBDC quiz' : 'বিবিডিসি কুইজে অংশ নিন')],
        [ml('/zakat', 'book', en ? 'Zakat Calculator' : 'যাকাত ক্যালকুলেটর', en ? 'Work out your Zakat in minutes' : 'মিনিটেই যাকাত হিসাব করুন'), ml('/leave-a-review', 'quote', en ? 'Share Your Experience' : 'আপনার অভিজ্ঞতা শেয়ার করুন', en ? 'Leave a review for BBDC' : 'বিবিডিসির জন্য মতামত দিন'), ml('/find-blood', 'drop', en ? 'Find a Blood Donor' : 'রক্তদাতা খুঁজুন', en ? 'Search donors by blood group' : 'রক্তের গ্রুপ অনুযায়ী দাতা খুঁজুন'), ml('/frames', 'share', en ? 'Profile Frames' : 'প্রোফাইল ফ্রেম', en ? 'Create a campaign profile photo' : 'প্রচারণা প্রোফাইল ছবি তৈরি করুন')],
        [ml('/get-involved', 'users', en ? 'Ways to Help' : 'সাহায্যের উপায়', en ? 'Every way to support BBDC' : 'বিবিডিসিকে সাহায্যের সব উপায়'), ml('/contact', 'share', en ? 'Partner with us' : 'অংশীদার হোন', en ? 'Companies and organisations' : 'কোম্পানি ও সংগঠন'), ml('/events', 'play', en ? 'BBDC Events' : 'বিবিডিসি ইভেন্ট', en ? 'Join an event near you' : 'কাছের ইভেন্টে যোগ দিন'), ml('/shop', 'heart', en ? 'Shop' : 'শপ', en ? 'Buy BBDC products' : 'বিবিডিসি পণ্য কিনুন'), ml('/member', 'users', en ? 'Member Dashboard' : 'সদস্য ড্যাশবোর্ড', en ? 'Your profile and BBDC record' : 'আপনার প্রোফাইল ও বিবিডিসি রেকর্ড')],
      ],
    },
    media: {
      label: en ? 'Media' : 'মিডিয়া',
      desc: en ? 'Stories, photos and videos from BBDC’s work in Barishal.' : 'বরিশালে বিবিডিসির কাজের গল্প, ছবি ও ভিডিও।',
      overview: '/videos', kind: 'cols',
      cols: [
        [ml('/blog', 'book', u.blog, en ? 'Stories and updates from the field' : 'মাঠের গল্প ও আপডেট'), ml('/videos', 'play', en ? 'Video Showcase' : 'ভিডিও প্রদর্শনী', en ? 'Watch BBDC films' : 'বিবিডিসি চলচ্চিত্র দেখুন')], [ml('/news', 'share', en ? 'News and Media Coverage' : 'সংবাদ ও মিডিয়া কভারেজ', en ? 'Publications featuring BBDC' : 'বিবিডিসি নিয়ে প্রকাশনা'), ml('/events', 'play', en ? 'BBDC Events' : 'বিবিডিসি ইভেন্ট', en ? 'Upcoming and past events' : 'আসন্ন ও অতীত ইভেন্ট')],
      ],
    },
  }
  const activeSection = ['/about', '/how-we-work', '/where-we-work', '/impact', '/transparency', '/reports'].includes(path) ? 'about'
    : path.startsWith('/programmes') || path.startsWith('/campaigns') || path === '/sdgs' ? 'programmes'
    : ['/get-involved', '/donate', '/volunteer', '/celebrate', '/zakat', '/leave-a-review'].includes(path) ? 'involved'
    : ['/blog', '/videos', '/news', '/events'].includes(path) || path.startsWith('/blog/') || path.startsWith('/events/') ? 'media'
    : null
  const topItem = (key, to, label) => {
    const active = openMenu === key || activeSection === key
    return <div key={key} className={`nav-top ${openMenu === key ? 'open' : ''}`} onMouseEnter={() => setOpenMenu(key)}>
      <a href={hrefFor(to)} className={active ? 'active' : ''} aria-haspopup="true" aria-expanded={openMenu === key} onFocus={() => setOpenMenu(key)}>{label}<Icon name="chev" size={14} /></a>
    </div>
  }
  const megaLinkEl = (l) => <a key={l.to} href={hrefFor(l.to)} className={`mega-link ${path === l.to || path.startsWith(l.to + '/') ? 'active' : ''}`}><span className="mega-ic"><Icon name={l.icon} size={18} /></span><span><b>{l.title}</b>{l.desc ? <i>{l.desc}</i> : null}</span></a>
  const renderMega = () => {
    if (!openMenu) return null
    const m = MENUS[openMenu]
    return <div className="mega-wrap"><div className={`mega-panel ${openMenu === 'media' ? 'mega-panel-compact' : ''}`}>
      <div className="mega-intro"><span className="mega-label">- {m.label}</span><p>{m.desc}</p><a href={hrefFor(m.overview)} className="mega-overview">{en ? 'Overview' : 'সংক্ষেপে'} <Icon name="arrow" size={16} /></a></div>
      {m.kind === 'focus' ? <>
        <div className="mega-focus"><span className="mega-head">{en ? 'FOCUS AREAS' : 'কর্মক্ষেত্র'}</span><div className="mega-grid2">{m.focus.map(megaLinkEl)}</div></div>
        <div className="mega-explore"><span className="mega-head">{en ? 'EXPLORE' : 'আরও দেখুন'}</span><div className="mega-list">{m.explore.map(megaLinkEl)}</div></div>
      </> : <div className={`mega-cols mega-cols-${m.cols.length}`}>{m.cols.map((col, i) => <div key={i} className="mega-col">{col.map(megaLinkEl)}</div>)}</div>}
    </div></div>
  }
  return (
    <div className={`site-header-bar ${stuck ? 'stuck' : ''}`} style={{ top: stuck ? 0 : topBarH + 12 }} onMouseLeave={() => setOpenMenu(null)}>
      <div className="container-x"><header className="nav-card">
        <a href={hrefFor('/')} className="logo" aria-label="BBDC home"><img src={LOGO_URL} alt="BBDC - Beyond Boundaries for Development and Change" className="logo-img" onError={e => { e.currentTarget.style.display = 'none'; const t = e.currentTarget.nextSibling; if (t) t.style.display = 'inline' }} /><span className="logo-text">BBDC</span></a>
        <nav className="main" aria-label="Main">
          <div className="nav-pill">
            {topItem('about', '/about', u.about)}
            {topItem('programmes', '/programmes', en ? 'What we do' : 'আমরা যা করি')}
            {link('/find-blood', en ? 'Find Blood' : 'রক্ত খুঁজুন')}
            {topItem('involved', '/get-involved', en ? 'Get Involved' : 'যুক্ত হোন')}
            {topItem('media', '/videos', en ? 'Media' : 'মিডিয়া')}
            {link('/contact', u.contact)}
          </div>
        </nav>
        <div className="actions">
          <a href={hrefFor('/volunteer')} className="btn btn-secondary btn-sm">{lang === 'bn' ? 'যোগ দিন' : 'Join us'}</a>
          <a href={hrefFor('/donate')} className="btn btn-primary btn-sm">{u.donate}</a>
          <button className="iconbtn burger" aria-label={mobile ? (en ? 'Close menu' : 'মেনু বন্ধ করুন') : (en ? 'Open menu' : 'মেনু খুলুন')} aria-expanded={mobile} aria-controls="mobile-menu" onClick={() => setMobile(!mobile)}><Icon name={mobile ? 'close' : 'menu'} /></button>
        </div>
      </header>
      <div id="mobile-menu" className={`mobile-menu ${mobile ? 'open' : ''}`}>
        <div style={{ display: 'flex', gap: 10 }}><a href={hrefFor('/donate')} className="btn btn-primary" style={{ flex: 1 }}>{u.donate}</a><a href={hrefFor('/volunteer')} className="btn btn-secondary" style={{ flex: 1 }}>{u.join}</a></div>
        <div style={{ marginTop: 10 }}><button onClick={() => { setLang(lang === 'en' ? 'bn' : 'en') }}>{lang === 'en' ? 'বাংলা' : 'English'}</button></div>
        <a href={hrefFor('/')}>{u.home}</a>
        {[['about', u.about], ['programmes', en ? 'What we do' : 'আমরা যা করি'], ['involved', en ? 'Get Involved' : 'যুক্ত হোন'], ['media', en ? 'Media' : 'মিডিয়া']].map(([key, label]) => { const m = MENUS[key]; const links = m.kind === 'focus' ? [...m.focus, ...m.explore] : m.cols.flat(); const open = mobileSub === key; return <div key={key} className="mobile-submenu"><button type="button" className="mobile-submenu-toggle" aria-expanded={open} onClick={() => setMobileSub(open ? null : key)}><span>{label}</span><Icon name="chev" size={16} /></button>{open && <div className="mobile-submenu-links"><a href={hrefFor(m.overview)}>{en ? 'Overview' : 'সংক্ষেপে'}</a>{links.map(l => <a key={l.to} href={hrefFor(l.to)}>{l.title}</a>)}</div>}</div> })}
        <a href={hrefFor('/find-blood')}>{en ? 'Find Blood' : 'রক্ত খুঁজুন'}</a>
        <a href={hrefFor('/contact')}>{u.contact}</a>
        <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid #e3e8f2', fontSize: 13, color: '#5b6478', textAlign: 'center' }}><div className="social-row" style={{ justifyContent: 'center' }}>{SOCIALS.map(s => <a key={s.id} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}><Icon name={s.id} size={18} /></a>)}</div><p style={{ marginTop: 12 }}>{REGISTRATION}</p></div>
      </div>
      </div>
      {renderMega()}
    </div>
  )
}

export function Footer() {
  const { lang } = useSite(); const u = t(null, lang); const en = lang !== 'bn'
  return <footer className="site"><div className="wrap footgrid">
    <div><div className="logo"><img src={LOGO_URL} alt="BBDC - Beyond Boundaries for Development and Change" className="logo-img foot-logo" onError={e => { e.currentTarget.style.display = 'none' }} /></div><p className="muted" style={{ marginTop: 16 }}>{en ? 'A volunteer organisation in Barishal, Bangladesh, since 2012.' : 'বরিশালের একটি স্বেচ্ছাসেবী সংগঠন, ২০১২ সাল থেকে।'}</p><div style={{ display: 'flex', gap: 10, marginTop: 8 }}><a href={hrefFor('/donate')} className="btn btn-primary btn-sm">{u.donate}</a><a href={hrefFor('/volunteer')} className="btn btn-outline-light btn-sm">{u.volunteer}</a></div><div className="social-row">{SOCIALS.map(s => <a key={s.id} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}><Icon name={s.id} size={18} /></a>)}</div></div>
    <div><b>{en ? 'Explore' : 'ঘুরে দেখুন'}</b><a href={hrefFor('/about')}>{u.about}</a><a href={hrefFor('/how-we-work')}>{en ? 'How BBDC Works' : 'বিবিডিসি কীভাবে কাজ করে'}</a><a href={hrefFor('/where-we-work')}>{en ? 'Where BBDC Works' : 'বিবিডিসি কোথায় কাজ করে'}</a><a href={hrefFor('/impact')}>{en ? 'The Change We Make' : 'আমরা যে পরিবর্তন আনি'}</a><a href={hrefFor('/programmes')}>{en ? 'What we do' : 'আমরা যা করি'}</a><a href={hrefFor('/campaigns')}>{u.campaigns}</a><a href={hrefFor('/blog')}>{u.blog}</a><a href={hrefFor('/videos')}>{en ? 'Video Showcase' : 'ভিডিও প্রদর্শনী'}</a><a href={hrefFor('/news')}>{en ? 'News and Media Coverage' : 'সংবাদ ও মিডিয়া কভারেজ'}</a><a href={hrefFor('/events')}>{en ? 'BBDC Events' : 'বিবিডিসি ইভেন্ট'}</a></div>
    <div><b>{en ? 'Get Involved' : 'যুক্ত হোন'}</b><a href={hrefFor('/get-involved')}>{en ? 'Ways to Help' : 'সাহায্যের উপায়'}</a><a href={hrefFor('/donate')}>{u.donate}</a><a href={hrefFor('/volunteer')}>{u.volunteer}</a><a href={hrefFor('/celebrate')}>{u.celebrate}</a><a href={hrefFor('/zakat')}>{en ? 'Zakat Calculator' : 'যাকাত ক্যালকুলেটর'}</a><a href={hrefFor('/find-blood')}>{en ? 'Find a Blood Donor' : 'রক্তদাতা খুঁজুন'}</a><a href={hrefFor('/leave-a-review')}>{en ? 'Share Your Experience' : 'আপনার অভিজ্ঞতা শেয়ার করুন'}</a><a href={hrefFor('/quiz')}>{en ? 'Quiz' : 'কুইজ'}</a><a href={hrefFor('/frames')}>{en ? 'Profile Frames' : 'প্রোফাইল ফ্রেম'}</a><a href={hrefFor('/shop')}>{en ? 'Shop' : 'শপ'}</a><a href={hrefFor('/member')}>{en ? 'Member Dashboard' : 'সদস্য ড্যাশবোর্ড'}</a><a href={hrefFor('/contact')}>{en ? 'Partner with us' : 'অংশীদার হোন'}</a></div>
    <div><b>{u.ourWork}</b><a href={hrefFor('/programmes/health-camps')}>{en ? 'Health Camps' : 'স্বাস্থ্য ক্যাম্প'}</a><a href={hrefFor('/programmes/education')}>{en ? 'Education' : 'শিক্ষা'}</a><a href={hrefFor('/programmes/food-relief')}>{en ? 'Food & Relief' : 'খাদ্য ও ত্রাণ'}</a><a href={hrefFor('/programmes/livelihoods')}>{en ? 'Livelihoods' : 'জীবিকা'}</a><a href={hrefFor('/sdgs')}>{en ? 'Global Goals' : 'বৈশ্বিক লক্ষ্য'}</a><a href={hrefFor('/reports')}>{en ? 'Our Reports' : 'আমাদের প্রতিবেদন'}</a></div>
    <div><b>{u.contact}</b><a href="https://facebook.com/BBDCaid" target="_blank" rel="noreferrer">{en ? 'BBDC on Facebook' : 'ফেসবুকে বিবিডিসি'}</a><a href={hrefFor('/contact')}>Barishal, Bangladesh</a><a href={hrefFor('/contact')}>{en ? 'Send us a message' : 'আমাদের বার্তা পাঠান'}</a></div>
  </div><div className="foot-bottom"><div className="wrap"><span>© {new Date().getFullYear()} BBDC - Beyond Boundaries for Development and Change</span><span>{REGISTRATION}</span><span className="foot-legal"><a href={hrefFor('/privacy-policy')}>{en ? 'Privacy Policy' : 'গোপনীয়তা নীতি'}</a> · <a href={hrefFor('/terms-and-conditions')}>{en ? 'Terms' : 'শর্তাবলী'}</a> · <a href={hrefFor('/refund-policy')}>{en ? 'Refund Policy' : 'ফেরত নীতি'}</a></span></div></div></footer>
}
export function Progress({ raised, goal }) {
  const pct = Math.min(100, Math.round(raised / goal * 100))
  return <div className="camp-progress">
    <div className="camp-progress-top"><span><b>৳{raised.toLocaleString()}</b> raised of ৳{goal.toLocaleString()}</span><span>{pct}% funded</span></div>
    <div className="progress"><i style={{ width: pct + '%' }} /></div>
  </div>
}
export function Faq({ q, a, defaultOpen }) {
  const [o, setO] = useState(!!defaultOpen)
  return <div className="faq"><button type="button" aria-expanded={o} onClick={() => setO(!o)}>{q}<span aria-hidden="true">{o ? '−' : '+'}</span></button>{o && <div>{a}</div>}</div>
}
/* Donation type ids stay language-neutral; labels are rendered per language. */
export const TYPE_LABELS = { 'one-time': ['One-time', 'একবার'], monthly: ['Monthly', 'প্রতি মাসে'], ramadan: ['Ramadan', 'রমজান'], emergency: ['Emergency', 'জরুরি'] }
export function DonateWidget({ initialFund, lockedFund, categoryLabel, submitSignal = 0 }) {
  const { lang, donateFund, setDonateFund, donateAmount, setDonateAmount, donateCustom, setDonateCustom, donateType, setDonateType, donatePay, setDonatePay } = useSite(); const u = t(null, lang); const en = lang !== 'bn'
  const [done, setDone] = useState(false)
  const [donor, setDonor] = useState({ name: '', phone: '', email: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const fund = lockedFund || donateFund
  useEffect(() => { if (lockedFund) setDonateFund(lockedFund); else if (initialFund) setDonateFund(initialFund) }, [initialFund, lockedFund])
  const amt = donateCustom ? Number(donateCustom) || 0 : donateAmount
  /* The gift-summary card on the Take Action row calls onDonate, which bumps
     submitSignal; the form then completes without a second submit button. */
  useEffect(() => { if (submitSignal > 0) startDonation() }, [submitSignal])
  async function startDonation() {
    setError('')
    if (!donor.name || !/^01[3-9][0-9]{8}$/.test(donor.phone) || !donor.email || amt < 10) { setError(en ? 'Please enter your name, a valid Bangladeshi mobile number, email and at least ৳10.' : 'দয়া করে আপনার নাম, সঠিক বাংলাদেশি মোবাইল নম্বর, ইমেইল এবং কমপক্ষে ৳১০ দিন।'); return }
    setLoading(true)
    try {
      const result = await initiateDonation({ fundSlug: fund, donorName: donor.name, donorPhone: donor.phone, donorEmail: donor.email, amount: Math.round(amt), donationType: donateType === 'monthly' ? 'monthly' : 'one_time', message: categoryLabel ? `${donatePay} | ${categoryLabel}` : donatePay })
      window.location.href = result.paymentUrl
    } catch (err) { setError(err.message); setLoading(false) }
  }
  if (done) return <div className="ok"><b>{en ? 'Thank you!' : 'ধন্যবাদ!'}</b><p>{en ? `Your donation summary for ${amt ? '৳' + amt.toLocaleString() : ''} is saved.` : `আপনার ${amt ? '৳' + amt.toLocaleString() : ''} দানের বিবরণ সংরক্ষিত হয়েছে।`} {u.paymentNote}</p><button className="btn btn-outline" onClick={() => setDone(false)}>{en ? 'Give again' : 'আবার দিন'}</button></div>
  return <div>
    <h3 style={{ marginTop: 0 }}>{en ? 'Make a donation' : 'দান করুন'}</h3>
    <p className="muted">{en ? 'Your contribution, big or small, helps a family in Barishal.' : 'আপনার ছোট বা বড় যেকোনো অবদান বরিশালের একটি পরিবারকে সাহায্য করে।'}</p>
    <label>{en ? 'Choose amount' : 'পরিমাণ বেছে নিন'}</label>
    <div className="chips">{[500, 1000, 2500, 5000, 10000].map(a => <button key={a} type="button" className={`chip ${!donateCustom && donateAmount === a ? 'on' : ''}`} aria-pressed={!donateCustom && donateAmount === a} onClick={() => { setDonateAmount(a); setDonateCustom('') }}>৳{a.toLocaleString()}</button>)}</div>
    <label>{en ? 'Or enter your own amount (BDT)' : 'অথবা নিজের পরিমাণ লিখুন (টাকা)'}</label>
    <div style={{ display: 'flex', alignItems: 'center' }}><span style={{ height: 52, display: 'inline-flex', alignItems: 'center', padding: '0 14px', border: '1px solid #cdd5e4', borderRight: 0, borderRadius: '10px 0 0 10px', background: '#eef1f9' }}>৳</span><input className="field" style={{ borderRadius: '0 10px 10px 0' }} type="number" min="1" placeholder={en ? 'Custom amount' : 'নিজের পরিমাণ'} value={donateCustom || donateAmount} onChange={e => { setDonateCustom(e.target.value); if (e.target.value) setDonateAmount(Number(e.target.value) || 0) }} /></div>
    <div className="grid2" style={{ gap: 12 }}>
      <div><label>{en ? 'Full name' : 'আপনার নাম'} *</label><input className="field" name="name" autoComplete="name" aria-label={en ? 'Full name' : 'আপনার নাম'} placeholder={en ? 'Your full name' : 'আপনার নাম'} value={donor.name} onChange={e => setDonor({ ...donor, name: e.target.value })} /></div>
      <div><label>{en ? 'Phone number' : 'ফোন নম্বর'} *</label><input className="field" name="phone" autoComplete="tel" aria-label={en ? 'Phone number' : 'ফোন নম্বর'} type="tel" placeholder="01700000000" value={donor.phone} onChange={e => setDonor({ ...donor, phone: e.target.value })} /></div>
    </div>
    <label>Email</label>
    <input className="field" name="email" autoComplete="email" aria-label="Email" type="email" placeholder="Email" value={donor.email} onChange={e => setDonor({ ...donor, email: e.target.value })} />
    <label>{en ? 'Give to' : 'কোথায় দেবেন'}</label>
    {lockedFund ? <div className="locked-fund"><Icon name="check" size={18} /><span>{categoryLabel || (FUNDS.find(f => f.id === lockedFund)?.[lang === 'bn' ? 'bn' : 'en'])}</span></div> : <div className="chips">{FUNDS.map(f => <button key={f.id} type="button" className={`chip ${fund === f.id ? 'on' : ''}`} aria-pressed={fund === f.id} onClick={() => setDonateFund(f.id)}>{f[lang === 'bn' ? 'bn' : 'en']}</button>)}</div>}
    <label>{en ? 'Donation type' : 'দানের ধরন'}</label>
    <div className="chips">{Object.entries(TYPE_LABELS).map(([id, labels]) => <button key={id} type="button" className={`chip ${donateType === id ? 'on' : ''}`} aria-pressed={donateType === id} onClick={() => setDonateType(id)}>{labels[lang === 'bn' ? 1 : 0]}</button>)}</div>
    <label>{en ? 'Payment method' : 'পেমেন্ট মাধ্যম'}</label>
    <div className="chips">{['bKash', 'Nagad', 'Rocket', 'Card', 'Bank'].map(p => <button key={p} type="button" className={`chip ${donatePay === p ? 'on' : ''}`} aria-pressed={donatePay === p} onClick={() => setDonatePay(p)}>{p}</button>)}</div>
    {error && <p role="alert" style={{ color: '#b42318', fontSize: 14 }}>{error}</p>}<button className="btn btn-primary" style={{ marginTop: 20, width: '100%' }} disabled={loading} onClick={startDonation}>{u.donate} {amt ? `৳${amt.toLocaleString()}` : ''} {donatePay ? `· ${donatePay}` : ''}</button>
    <p className="muted" style={{ fontSize: 13, marginTop: 12, textAlign: 'center' }}>{u.paymentNote}</p>
  </div>
}
export function ZakatCard() {
  const { lang, setDonateAmount, setDonateCustom } = useSite(); const en = lang !== 'bn'
  const [assets, setAssets] = useState(100000)
  const zakat = Math.round(assets * 0.025)
  return <div className="zakat-card">
    <h3>{en ? 'Zakat calculator' : 'যাকাত ক্যালকুলেটর'}</h3>
    <label>{en ? 'Total zakatable assets (BDT)' : 'মোট যাকাতযোগ্য সম্পদ (টাকা)'}</label>
    <input className="field" name="zakatable-assets" aria-label={en ? 'Total zakatable assets in BDT' : 'মোট যাকাতযোগ্য সম্পদ টাকায়'} type="number" min="0" value={assets} onChange={e => setAssets(Number(e.target.value) || 0)} />
    <div className="zakat-est"><span>{en ? 'Estimated Zakat (2.5%)' : 'আনুমানিক যাকাত (২.৫%)'}</span><b>৳{zakat.toLocaleString()}</b></div>
    <button className="btn btn-outline" style={{ width: '100%', marginTop: 16 }} onClick={() => { setDonateAmount(zakat); setDonateCustom('') }}>{en ? 'Use this as my gift' : 'এটি আমার উপহার হিসেবে ব্যবহার করুন'}</button>
  </div>
}
/* The dark "Your gift" summary beside the donation form. It reads the same
   shared donation state as DonateWidget, so the figure always matches the
   form. Amounts are chosen by the donor, no unit-cost figures are shown. */
export function impactLine(fundId, amt, en) {
  const food = Math.floor(amt / 1000)
  const kit = Math.floor(amt / 1500)
  const machine = Math.floor(amt / 12000)
  if (fundId === 'food') return food >= 1 ? (en ? `Covers ${food} family food pack${food === 1 ? '' : 's'} (৳1,000 each).` : `${food}টি পরিবারের খাদ্য প্যাক হবে (প্রতিটি ৳১,০০০)।`) : (en ? 'Goes towards a family food pack (৳1,000 each).' : 'একটি পরিবারের খাদ্য প্যাকের দিকে যাবে (প্রতিটি ৳১,০০০)।')
  if (fundId === 'education') return kit >= 1 ? (en ? `Covers ${kit} school kit${kit === 1 ? '' : 's'} (৳1,500 each).` : `${kit}টি স্কুল কিট হবে (প্রতিটি ৳১,৫০০)।`) : (en ? 'Goes towards a school kit (৳1,500 each).' : 'একটি স্কুল কিটের দিকে যাবে (প্রতিটি ৳১,৫০০)।')
  if (fundId === 'livelihood') return machine >= 1 ? (en ? `Fully funds ${machine} sewing machine${machine === 1 ? '' : 's'} (৳12,000 each).` : `${machine}টি সেলাই মেশিন সম্পূর্ণ হবে (প্রতিটি ৳১২,০০০)।`) : (en ? 'Goes towards a sewing machine (৳12,000).' : 'একটি সেলাই মেশিনের দিকে যাবে (৳১২,০০০)।')
  if (fundId === 'health') return en ? 'Helps run free health camps in Barishal.' : 'বরিশালে বিনামূল্যে স্বাস্থ্য ক্যাম্প পরিচালনায় সাহায্য করে।'
  if (fundId === 'zakat') return en ? 'Your Zakat, given to those who need it most.' : 'আপনার যাকাত, যাদের সবচেয়ে বেশি প্রয়োজন তাদের কাছে।'
  if (fundId === 'celebrate') return en ? 'Turns a special day into support for a family in Barishal.' : 'একটি বিশেষ দিনকে বরিশালের একটি পরিবারের সহায়তায় পরিণত করে।'
  return en ? 'Goes where the need is greatest, right now.' : 'এই মুহূর্তে যেখানে সবচেয়ে বেশি প্রয়োজন, সেখানে যায়।'
}
export function DonateSummary({ onDonate, categoryLabel }) {
  const { lang, donateFund, donateAmount, donateCustom, donateType, donatePay } = useSite(); const u = t(null, lang); const en = lang !== 'bn'
  const amt = donateCustom ? Number(donateCustom) || 0 : donateAmount
  const fund = FUNDS.find(f => f.id === donateFund) || FUNDS[0]
  const typeLabel = (TYPE_LABELS[donateType] || TYPE_LABELS['one-time'])[lang === 'bn' ? 1 : 0]
  return <div className="gift-card">
    <span className="gc-label">{en ? 'Your gift' : 'আপনার উপহার'}</span>
    <div className="gc-amount">৳{amt.toLocaleString()}</div>
    <div className="gc-meta">{categoryLabel || fund[lang === 'bn' ? 'bn' : 'en']}</div>
    <div className="gc-meta">{typeLabel} · {donatePay}</div>
    <p className="gc-impact">{impactLine(donateFund, amt, en)}</p>
    {onDonate && <button className="btn btn-primary" onClick={onDonate}>{en ? `Donate ৳${amt.toLocaleString()}` : `৳${amt.toLocaleString()} দান করুন`}</button>}
    <p className="gc-note">{u.paymentNote}</p>
  </div>
}
const PROG_COLORS = [
  { bg: 'rgba(180,35,24,.10)', fg: '#b42318', icon: '#b42318' },
  { bg: 'rgba(37,99,235,.12)', fg: '#1d4ed8', icon: '#2563eb' },
  { bg: 'rgba(244,184,64,.24)', fg: '#0b1e3a', icon: '#0b1e3a' },
  { bg: 'rgba(14,152,119,.13)', fg: '#0b1e3a', icon: '#0E9877' },
]
const CAMP_COLORS = [
  { bg: 'linear-gradient(135deg,#b42318,#912018)', fg: '#ffffff' },
  { bg: 'linear-gradient(135deg,#2563eb,#1d4ed8)', fg: '#ffffff' },
  { bg: 'linear-gradient(135deg,#F4B840,#F4B840)', fg: '#0b1e3a' },
  { bg: 'linear-gradient(135deg,#0E9877,#0E9877)', fg: '#ffffff' },
]
/* Programme card: pastel body, icon in a white rounded square. `color` is an
   explicit {bg, fg} from the caller; `i` falls back to the palette order. */
export function ProgCard({ p, i = 0, color }) {
  const { lang } = useSite()
  const c = color || PROG_COLORS[i % PROG_COLORS.length]
  return <div className="prog-card" style={{ background: c.bg }}><div className="prog-icon" style={{ color: c.icon || c.fg }}><Icon name={p.icon} size={32} /></div><div className="prog-body"><span className="prog-tagline" style={{ color: c.fg }}>{p.tag} · Barishal</span><h3>{pick(lang, p.en, p.bn)}</h3><p>{pick(lang, p.desc_en, p.desc_bn)}</p><a className="support-link" href={hrefFor(`/programmes/${p.slug}`)}>{lang === 'bn' ? 'এই ক্ষেত্রের প্রচারণা' : 'Campaigns for this area'} <Icon name="arrow" size={16} /></a></div></div>
}
/* Campaign card: gradient top panel with a Running pill and icon, body with a
   fund tag, a title linking to the detail page, compact progress and a
   full-width Support button. */
export function CampaignCard({ c, i = 0, color }) {
  const { lang } = useSite()
  const col = color || CAMP_COLORS[i % CAMP_COLORS.length]
  const fund = c.fund ? FUNDS.find(f => f.id === c.fund) : null
  return <div className="camp-card"><div className="camp-top" style={{ background: col.bg, color: col.fg }}><span className="camp-status">{lang === 'bn' ? 'চলমান' : 'Running'}</span><Icon name={c.icon || 'heart'} size={56} /></div><div className="camp-body">{fund && <span className="prog-tagline">{fund[lang === 'bn' ? 'bn' : 'en']}</span>}<h3><a href={hrefFor(`/campaigns/${c.slug}`)}>{pick(lang, c.en, c.bn)}</a></h3><p>{pick(lang, c.desc_en, c.desc_bn)}</p><Progress raised={c.raised} goal={c.goal} /><div className="camp-actions"><a className="btn btn-primary" href={hrefFor(`/donate/${donationPageForFund(c.fund).slug}`)}>{lang === 'bn' ? 'এই প্রচারণায় সহায়তা করুন' : 'Support this campaign'}</a></div></div></div>
}
export function PartnersCarousel() {
  const { lang } = useSite()
  const en = lang !== 'bn'
  const [partners, setPartners] = useState(PARTNERS)
  useEffect(() => {
    getPublishedContent('partner').then(data => {
      const items = (data.items || []).map(item => ({ name: pick(lang, item.titleEn || item.nameEn || item.name, item.titleBn || item.nameBn), logo: item.imageUrl || item.metadata?.logoUrl || item.metadata?.logo })).filter(p => p.name && p.logo)
      if (items.length) setPartners(items)
    }).catch(() => {})
  }, [lang])
  /* Two identical sets; the track slides by exactly one set (-50%), so the
     loop is seamless. Items carry their own right margin (no track gap) so
     -50% lands exactly on the second set. */
  const tiles = [...partners, ...partners]
  return <div><div className="carousel partners-carousel"><div className="carousel-track fast">{tiles.map((p, i) => <div key={i} className="partner-tile" title={p.name}><img src={p.logo} alt={`${p.name} logo`} className="partner-logo" loading="lazy" decoding="async" referrerPolicy="no-referrer" /><span>{p.name}</span></div>)}</div></div><p className="muted" style={{ fontSize: 13, marginTop: 12 }}>{en ? 'UNICEF logo from UNICEF’s official brand artwork. The government partners share one official mark, the Government of Bangladesh seal, the same mark their own gov.bd sites display. Each partner’s name is shown under its mark.' : 'ইউনিসেফ লোগো ইউনিসেফের অফিসিয়াল ব্র্যান্ড আর্টওয়ার্ক থেকে। সরকারি অংশীদারদের সবার একই অফিসিয়াল চিহ্ন, গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের সিল, যা তাদের নিজস্ব gov.bd সাইটেও দেখানো হয়। প্রতিটি অংশীদারের নাম তার চিহ্নের নিচে দেখানো হয়েছে।'}</p></div>
}
export function WhatsAppCTA() {
  const { lang } = useSite(); const en = lang !== 'bn'
  const [form, setForm] = useState({ name: '', phone: '', bloodGroup: '' })
  const [state, setState] = useState('idle')
  const [error, setError] = useState('')
  async function onSubmit(e) {
    e.preventDefault()
    const phone = form.phone.replace(/[\s-]/g, '')
    if (!/^01[3-9][0-9]{8}$/.test(phone)) {
      setError(en ? 'Please enter a valid Bangladeshi WhatsApp number, for example 01700000000.' : 'দয়া করে সঠিক বাংলাদেশি হোয়াটসঅ্যাপ নম্বর দিন, যেমন 01700000000।')
      return
    }
    setState('sending'); setError('')
    try {
      await submitForm('contact', {
        name: form.name.trim() || 'WhatsApp alert signup',
        phone,
        subject: 'WhatsApp alert signup',
        message: `WhatsApp alert signup${form.bloodGroup ? `, blood group ${form.bloodGroup}` : ''}. Consent to receive WhatsApp messages for urgent blood needs, volunteer calls and community drives.`,
        payload: { source: 'whatsapp-alerts', bloodGroup: form.bloodGroup || null, consent: true },
        website: '',
      })
      setState('done')
    } catch {
      setState('idle')
      setError(en ? 'We could not save your number just now. Please try again, or message BBDC on Facebook.' : 'এখন আপনার নম্বর সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন, অথবা ফেসবুকে বিবিডিসিকে মেসেজ করুন।')
    }
  }
  return <div className="whatsapp-cta">
    <div className="whatsapp-copy">
      <span className="whatsapp-kicker"><Icon name="whatsapp" size={18} />{en ? 'WhatsApp alerts' : 'হোয়াটসঅ্যাপ সতর্কবার্তা'}</span>
      <h2>{en ? 'Get BBDC alerts on WhatsApp' : 'হোয়াটসঅ্যাপে বিবিডিসির সতর্কবার্তা পান'}</h2>
      <p className="lead">{en ? 'Urgent blood requests, volunteer calls and community drives in Barishal, sent only when help is really needed. No spam.' : 'বরিশালে জরুরি রক্তের প্রয়োজন, স্বেচ্ছাসেবক ডাক ও কমিউনিটি ড্রাইভের খবর, শুধু সত্যিই সাহায্য দরকার হলেই পাঠানো হবে। স্প্যাম নয়।'}</p>
      <div className="whatsapp-chat" aria-hidden="true">
        <div className="whatsapp-chat-head"><span className="whatsapp-avatar"><Icon name="whatsapp" size={20} /></span><span><b>BBDC</b><i>{en ? 'Barishal volunteers' : 'বরিশালের স্বেচ্ছাসেবকরা'}</i></span><span className="whatsapp-online" /></div>
        <div className="whatsapp-bubble whatsapp-bubble-in"><span className="whatsapp-urgent">{en ? 'Urgent blood needed' : 'জরুরি রক্ত প্রয়োজন'}</span><p>{en ? 'A patient in Barishal needs help today. Can you respond?' : 'বরিশালে একজন রোগীর আজ সাহায্য প্রয়োজন। আপনি কি সাড়া দিতে পারবেন?'}</p><time>09:41</time></div>
        <div className="whatsapp-bubble whatsapp-bubble-out"><p>{en ? 'Yes, I am nearby. Please share the details.' : 'হ্যাঁ, আমি কাছেই আছি। বিস্তারিত পাঠান।'}</p><time>09:42 ✓✓</time></div>
        <div className="whatsapp-bubble whatsapp-bubble-note"><p>{en ? 'Volunteer call this Friday, community drive in Barishal.' : 'এই শুক্রবার স্বেচ্ছাসেবক ডাক, বরিশালে কমিউনিটি ড্রাইভ।'}</p><time>09:43</time></div>
      </div>
      <a className="whatsapp-fb" href="https://www.facebook.com/BBDCaid" target="_blank" rel="noreferrer"><Icon name="facebook" size={18} />{en ? 'Follow or message BBDC on Facebook' : 'ফেসবুকে বিবিডিসিকে ফলো বা মেসেজ করুন'}</a>
    </div>
    {state === 'done' ? <div className="whatsapp-card whatsapp-ok" role="status"><span className="whatsapp-ok-icon"><Icon name="check" size={28} /></span><h3>{en ? 'Thank you.' : 'ধন্যবাদ।'}</h3><p>{en ? 'Your WhatsApp number is saved. The BBDC team will message you on WhatsApp when an urgent blood need, volunteer call or community drive matches.' : 'আপনার হোয়াটসঅ্যাপ নম্বর সংরক্ষিত হয়েছে। জরুরি রক্তের প্রয়োজন, স্বেচ্ছাসেবক ডাক বা কমিউনিটি ড্রাইভ মিললে বিবিডিসি দল হোয়াটসঅ্যাপে আপনাকে মেসেজ করবে।'}</p></div> : <form className="whatsapp-card whatsapp-form" onSubmit={onSubmit} noValidate>
      <div className="whatsapp-form-head"><span><Icon name="whatsapp" size={24} /></span><div><h3>{en ? 'Join WhatsApp alerts' : 'হোয়াটসঅ্যাপ সতর্কবার্তায় যুক্ত হোন'}</h3><p>{en ? 'Share the number you use on WhatsApp.' : 'আপনি হোয়াটসঅ্যাপে যে নম্বর ব্যবহার করেন সেটি দিন।'}</p></div></div>
      <label>{en ? 'Your name (optional)' : 'আপনার নাম (ঐচ্ছিক)'}<input name="name" autoComplete="name" className="field" placeholder={en ? 'Your name' : 'আপনার নাম'} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></label>
      <label>{en ? 'WhatsApp number' : 'হোয়াটসঅ্যাপ নম্বর'} *<input required name="phone" autoComplete="tel" inputMode="tel" aria-label={en ? 'WhatsApp number' : 'হোয়াটসঅ্যাপ নম্বর'} type="tel" className="field" placeholder="01700000000" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></label>
      <label>{en ? 'Blood group (optional)' : 'রক্তের গ্রুপ (ঐচ্ছিক)'}<select name="bloodGroup" className="field" value={form.bloodGroup} onChange={e => setForm({ ...form, bloodGroup: e.target.value })}><option value="">{en ? 'Select if you know it' : 'জানলে বেছে নিন'}</option>{BLOOD_GROUPS.map(g => <option key={g} value={g}>{g}</option>)}</select></label>
      {error && <p className="whatsapp-error" role="alert">{error}</p>}
      <button className="btn whatsapp-btn" disabled={state === 'sending'}><Icon name="whatsapp" size={20} />{state === 'sending' ? (en ? 'Saving...' : 'সংরক্ষণ হচ্ছে...') : (en ? 'Get WhatsApp alerts' : 'হোয়াটসঅ্যাপ সতর্কবার্তা পান')}</button>
      <p className="whatsapp-note">{en ? 'By submitting, you agree BBDC may message this number on WhatsApp for urgent help requests.' : 'জমা দিলে আপনি সম্মত হচ্ছেন যে জরুরি সাহায্যের প্রয়োজনে বিবিডিসি এই নম্বরে হোয়াটসঅ্যাপে মেসেজ করতে পারবে।'}</p>
    </form>}
  </div>
}
/* BBDC in action: the dark navy video band. BBDC Day 2024 is the one
   real film, shown as a click-to-play poster so mobile gets a full
   16:9 frame before the YouTube iframe loads. */
export function VideoSection() {
  const { lang } = useSite(); const en = lang !== 'bn'
  const [playing, setPlaying] = useState(false)
  const [videos, setVideos] = useState(VIDEOS)
  const [activeId, setActiveId] = useState(VIDEOS[0].id)
  useEffect(() => {
    getPublishedContent('video').then(data => {
      const items = (data.items || []).map(item => {
        const raw = item.metadata?.youtubeId || item.metadata?.videoId || item.metadata?.youtubeUrl || item.metadata?.videoUrl || item.metadata?.url || ''
        const match = String(raw).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/)
        const youtubeId = match ? match[1] : (/^[A-Za-z0-9_-]{6,}$/.test(String(raw)) ? String(raw) : '')
        return { id: item.slug || youtubeId, title: item.titleEn || item.title || 'BBDC video', title_bn: item.titleBn, cat: item.metadata?.category || 'BBDC', cat_bn: item.metadata?.categoryBn || 'বিবিডিসি', excerpt: item.excerptEn, excerpt_bn: item.excerptBn, youtubeId }
      }).filter(v => v.youtubeId)
      if (items.length) { setVideos(items); setActiveId(items[0].id); setPlaying(false) }
    }).catch(() => {})
  }, [])
  const active = videos.find(v => v.id === activeId) || videos[0]
  return <section className="band band-navy video-section" id="video"><div className="container-x">
    <span className="eyebrow eyebrow-dark">{en ? 'BBDC in action' : 'বিবিডিসি কাজে'}</span>
    <h2 style={{ marginTop: 12 }}>{en ? 'Watch BBDC at work in Barishal.' : 'বরিশালে বিবিডিসির কাজ দেখুন।'}</h2>
    <p className="lead">{en ? 'The BBDC Day 2024 film.' : 'বিবিডিসি ডে ২০২৪ চলচ্চিত্র।'}</p>
    <div className="video-main">
      <div className="video-player">
        {playing ? <iframe style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', border: 0 }} src={`https://www.youtube.com/embed/${active.youtubeId || VIDEO_ID}?autoplay=1`} title={pick(lang, active.title, active.title_bn)} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /> : <button type="button" className="video-poster-button" onClick={() => setPlaying(true)} aria-label={en ? 'Play BBDC Day 2024 video' : 'বিবিডিসি ডে ২০২৪ ভিডিও চালান'}><img src={`https://i.ytimg.com/vi/${active.youtubeId || VIDEO_ID}/hqdefault.jpg`} alt="" /><span className="film-play"><Icon name="play" size={28} /></span></button>}
      </div>
      <div className="video-info">
        <span className="pill">{pick(lang, active.cat, active.cat_bn)}</span>
        <h3>{pick(lang, active.title, active.title_bn)}</h3>
        <p>{pick(lang, active.excerpt, active.excerpt_bn) || (en ? 'Watch BBDC at work in Barishal.' : 'বরিশালে বিবিডিসির কাজ দেখুন।')}</p>
        <a className="btn btn-outline-light" href={`https://www.youtube.com/watch?v=${active.youtubeId || VIDEO_ID}`} target="_blank" rel="noreferrer">{en ? 'Watch on YouTube' : 'ইউটিউবে দেখুন'}</a>
      </div>
    </div>
    {videos.length > 1 && <div className="video-thumbs">{videos.slice(0, 5).map(v => <button key={v.id} type="button" className={`video-thumb ${v.id === active.id ? 'on' : ''}`} aria-pressed={v.id === active.id} onClick={() => { setActiveId(v.id); setPlaying(false) }}><span className="vt-play"><Icon name="play" size={16} /></span><span className="vt-cat">{pick(lang, v.cat, v.cat_bn)}</span><span className="vt-title">{pick(lang, v.title, v.title_bn)}</span></button>)}</div>}
    <p style={{ marginTop: 20 }}><a className="btn btn-outline-light" href={hrefFor('/videos')}>{en ? 'View all videos' : 'সব ভিডিও দেখুন'}</a></p>
  </div></section>
}
export function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const onKey = (e) => { if (e.key === 'Escape') { setOpenMenu(null); setMobile(false) } }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey) }
  }, [])
  return <button type="button" className={`to-top ${show ? 'show' : ''}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><Icon name="up" size={20} /></button>
}
