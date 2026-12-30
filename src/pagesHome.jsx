import { useEffect, useState } from 'react'
import { useSite, pick } from './context.jsx'
import { PROGRAMMES, DONATION_PAGES, REGISTRATION, IMG, IMG_ALT, eventImage } from './data.js'
import { getProgrammes, getPublicStats, getPublishedContent, getPublishedPosts } from './api.js'
import { Icon, DonateWidget, DonateSummary, ZakatCard, WhatsAppCTA, PartnersCarousel, ProgCard, CampaignCard, VideoSection, SmartImage, t } from './components.jsx'
import { hrefFor } from './site.js'

const AREA_COLORS = [
  { bg: 'rgba(180,35,24,.10)', fg: '#b42318', icon: '#b42318' },
  { bg: 'rgba(37,99,235,.12)', fg: '#1d4ed8', icon: '#2563eb' },
  { bg: 'rgba(244,184,64,.24)', fg: '#0b1e3a', icon: '#0b1e3a' },
  { bg: 'rgba(14,152,119,.13)', fg: '#0b1e3a', icon: '#0E9877' },
]

/* Featured film poster: sunset over the river, a sailboat on the water.
   No blood imagery anywhere on the frontend. */
export function Home() {
  const { lang } = useSite(); const u = t(null, lang); const en = lang !== 'bn'
  const [submitSignal, setSubmitSignal] = useState(0)
  const [posts, setPosts] = useState([])
  const [events, setEvents] = useState([])
  const [stats, setStats] = useState(null)
  const [programmes, setProgrammes] = useState(PROGRAMMES)
  useEffect(() => { getPublishedPosts().then(d => setPosts(d.items || [])).catch(() => {}); getPublishedContent('event').then(d => setEvents(d.items || [])).catch(() => {}); getPublicStats().then(d => setStats(d.stats || null)).catch(() => {}); getProgrammes().then(items => { if (items.length) setProgrammes(items) }).catch(() => {}) }, [])
  return <>
    <section className="band hero-photo" style={{ backgroundImage: `linear-gradient(180deg, rgba(11,30,58,.08) 0%, rgba(11,30,58,.28) 45%, rgba(11,30,58,.82) 100%), url(${IMG.hero})` }}><div className="container-x">
      <div className="hero-bottom">
        <div className="hero-bottom-left">
          <span className="hero-pill"><span className="dot" />{en ? 'Volunteer-led since 2012 · Barishal' : '২০১২ সাল থেকে স্বেচ্ছাসেবকদের নেতৃত্বে · বরিশাল'}</span>
          <h1>{(en ? 'When Barishal needs help, neighbours show up.' : 'বরিশালের প্রয়োজনে, প্রতিবেশীরা এগিয়ে আসে।').split(' ').map((word, i) => <span className="hero-word-mask" key={`${word}-${i}`}><span className="hero-word">{word}</span>{' '}</span>)}</h1>
        </div>
        <div className="hero-bottom-right">
          <p className="hero-photo-lead">{en ? 'Beyond Boundaries for Development and Change is a volunteer organisation founded in Barishal in 2012. Give food, give a livelihood, or simply give your time.' : 'বিয়ন্ড বাউন্ডারিজ ফর ডেভেলপমেন্ট অ্যান্ড চেঞ্জ বরিশালে ২০১২ সালে প্রতিষ্ঠিত একটি স্বেচ্ছাসেবী সংগঠন। খাদ্য দিন, জীবিকা দিন, অথবা আপনার সময় দিন।'}</p>
          <div className="hero-cta">
            <a className="btn btn-white-solid" href={hrefFor('/donate')}>{u.donateNow}</a>
            <a className="btn btn-outline-white" href={hrefFor('/programmes')}>{en ? 'Explore our work' : 'আমাদের কাজ দেখুন'}</a>
          </div>
        </div>
      </div>
    </div></section>

    <section className="band band-white"><div className="container-x"><div className="split">
      <div><span className="eyebrow">{u.about}</span><h2 style={{ marginTop: 12 }}>{en ? 'A volunteer organisation in Barishal, since 2012.' : 'বরিশালের একটি স্বেচ্ছাসেবী সংগঠন, ২০১২ সাল থেকে।'}</h2><p className="lead">{en ? 'BBDC began in 2012 as a community of volunteers in Barishal. Today it works across health, education, food and livelihoods, in the neighbourhoods its volunteers live in.' : 'বিবিডিসি ২০১২ সালে বরিশালের একদল স্বেচ্ছাসেবক হিসেবে যাত্রা শুরু করে। আজ এটি স্বাস্থ্য, শিক্ষা, খাদ্য ও জীবিকার ক্ষেত্রে কাজ করে, যে মহল্লায় এর স্বেচ্ছাসেবকরা থাকেন, সেখানেই।'}</p><p className="muted" style={{ fontSize: 14 }}>{REGISTRATION}</p><a className="btn btn-secondary" href={hrefFor('/about')}>{en ? 'More about BBDC' : 'বিবিডিসি সম্পর্কে আরও জানুন'} →</a></div>
      <div><SmartImage src={IMG.intro} alt={en ? IMG_ALT.intro[0] : IMG_ALT.intro[1]} style={{ height: 300, borderRadius: 10, marginBottom: 16, objectPosition: 'center 35%' }} /><div className="info-boxes">
        <div className="info-box"><span className="ib-label">{en ? 'Founded' : 'প্রতিষ্ঠিত'}</span><div className="ib-value">2012, Barishal</div></div>
        <div className="info-box"><span className="ib-label">{en ? 'Led by' : 'নেতৃত্বে'}</span><div className="ib-value">{en ? 'Volunteers' : 'স্বেচ্ছাসেবক'}</div></div>
        <div className="info-box"><span className="ib-label">{en ? 'Programme areas' : 'কর্মসূচি ক্ষেত্র'}</span><div className="ib-value">{en ? '4 areas' : '৪টি ক্ষেত্র'}</div></div>
        <div className="info-box"><span className="ib-label">{en ? 'Activity calendar' : 'কার্যক্রমের ক্যালেন্ডার'}</span><div className="ib-value">{stats ? `${stats.events} ${en ? 'events' : 'ইভেন্ট'}` : (en ? 'Backend connected' : 'ব্যাকএন্ড যুক্ত')}</div></div>
      </div></div>
    </div></div></section>

    <section className="band band-cream"><div className="container-x"><div className="section-head"><div><span className="eyebrow">{u.programmes}</span><h2>{u.programmesTitle}</h2></div><a className="view-all" href={hrefFor('/programmes')}>{en ? 'View all programmes' : 'সব কর্মসূচি দেখুন'} →</a></div><div className="grid4">{programmes.slice(0, 4).map((p, i) => <ProgCard key={p.slug} p={p} i={i} color={AREA_COLORS[i]} />)}</div></div></section>

    <section className="band band-white"><div className="container-x"><div className="section-head"><div><span className="eyebrow">{en ? 'Events' : 'ইভেন্ট'}</span><h2>{en ? 'BBDC activity calendar' : 'বিবিডিসি কার্যক্রমের ক্যালেন্ডার'}</h2></div><a className="view-all" href={hrefFor('/events')}>{en ? 'View all events' : 'সব ইভেন্ট দেখুন'} →</a></div><div className="grid3">{events.slice(0, 3).map(e => <div key={e.slug} className="card"><div className="card-img"><SmartImage src={eventImage(e)} alt={pick(lang, e.titleEn, e.titleBn)} /></div><div className="card-body"><span className="tag">BBDC</span><h3>{pick(lang, e.titleEn, e.titleBn)}</h3><p className="muted">{e.startsAt ? new Date(e.startsAt).toLocaleDateString(en ? 'en-GB' : 'bn-BD') : ''}{e.metadata?.location ? ` - ${e.metadata.location}` : ''}</p></div></div>)}</div></div></section>

    <VideoSection />

    <section className="band band-white"><div className="container-x"><div className="section-head"><div><span className="eyebrow">{u.blog}</span><h2>{u.latest}</h2></div><a className="view-all" href={hrefFor('/blog')}>{en ? 'Read the blog' : 'ব্লগ পড়ুন'} →</a></div><div className="blog-marquee"><div className="blog-marquee-track">{[...posts.slice(0, 6), ...posts.slice(0, 6)].map((post, index) => <a key={`${post.slug}-${index}`} className="card" href={hrefFor('/blog-post', { slug: post.slug })}>{post.imageUrl && <div className="card-img"><SmartImage src={post.imageUrl} alt={pick(lang, post.titleEn, post.titleBn)} /></div>}<div className="card-body"><span className="tag">BBDC</span><h3>{pick(lang, post.titleEn, post.titleBn)}</h3></div></a>)}</div></div></div></section>

    <section className="band band-cream" id="partners"><div className="container-x"><div className="section-head"><div><span className="eyebrow">{en ? 'Our partners' : 'আমাদের অংশীদার'}</span><h2>{en ? 'We have worked with' : 'আমরা যাদের সঙ্গে কাজ করেছি'}</h2></div></div><PartnersCarousel /></div></section>

    <section className="band band-white"><div className="container-x"><div className="section-head"><div><span className="eyebrow">{en ? 'Donation categories' : 'দানের বিভাগ'}</span><h2>{en ? 'Choose where your gift goes' : 'আপনার উপহার কোথায় যাবে বেছে নিন'}</h2></div><a className="view-all" href={hrefFor('/donate')}>{en ? 'Make a donation' : 'দান করুন'} →</a></div><div className="fund-grid">{DONATION_PAGES.map((f, i) => { const c = AREA_COLORS[i % AREA_COLORS.length]; return <a key={f.slug} className="fund-card" href={hrefFor(`/donate/${f.slug}`)}><span className="fund-card-img"><SmartImage src={f.img} alt={f[lang === 'bn' ? 'bn' : 'en']} style={{ objectPosition: f.imgPosition || 'center' }} /></span><span className="fund-icon" style={{ background: c.bg, color: c.icon || c.fg }}><Icon name={f.icon} size={26} /></span><h3>{f[lang === 'bn' ? 'bn' : 'en']}</h3><p>{pick(lang, f.desc_en, f.desc_bn)}</p><span className="view-all">{en ? 'Open donation page' : 'অনুদানের পাতা খুলুন'} →</span></a> })}</div></div></section>

    <section className="band take-action band-white"><div className="container-x"><div className="section-head"><div><span className="eyebrow">{en ? 'Take action' : 'পদক্ষেপ নিন'}</span><h2>{en ? 'Choose how you want to help' : 'কীভাবে সাহায্য করতে চান বেছে নিন'}</h2></div></div><div className="take-grid">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <a className="take-option" href={hrefFor('/volunteer')}><span className="to-icon"><Icon name="users" size={22} /></span><div><h3>{en ? 'Become a volunteer' : 'স্বেচ্ছাসেবক হোন'}</h3><p>{en ? 'Teach, mentor, run drives or share your skills in Barishal.' : 'বরিশালে পড়ান, পরামর্শ দিন, ড্রাইভ পরিচালনা করুন বা আপনার দক্ষতা ভাগ করুন।'}</p></div></a>
        <a className="take-option" href={hrefFor('/celebrate')}><span className="to-icon"><Icon name="sun" size={22} /></span><div><h3>{en ? 'Celebrate With BBDC' : 'বিবিডিসির সঙ্গে উদযাপন'}</h3><p>{en ? 'Turn a birthday, wedding or graduation into a gift for a family.' : 'জন্মদিন, বিয়ে বা গ্র্যাজুয়েশনকে একটি পরিবারের উপহারে পরিণত করুন।'}</p></div></a>
        <a className="take-option" href={hrefFor('/contact')}><span className="to-icon"><Icon name="heart" size={22} /></span><div><h3>{en ? 'Partner with us' : 'আমাদের অংশীদার হোন'}</h3><p>{en ? 'Work with BBDC on a programme, a campaign or a community drive.' : 'একটি কর্মসূচি, প্রচারণা বা কমিউনিটি ড্রাইভে বিবিডিসির সঙ্গে কাজ করুন।'}</p></div></a>
      </div>
      <div className="donate-panel"><DonateWidget submitSignal={submitSignal} /></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}><DonateSummary onDonate={() => setSubmitSignal(s => s + 1)} /><ZakatCard /></div>
    </div></div></section>

    <section className="band band-white"><div className="container-x"><WhatsAppCTA /></div></section>
  </>
}
