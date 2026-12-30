import { useEffect, useState } from 'react'
import { useSite, pick } from './context.jsx'
import { PROGRAMMES, CAMPAIGNS, STORIES, IMG, IMG_ALT, REGISTRATION } from './data.js'
import { SmartImage, Progress, Faq, DonateWidget, ZakatCard, ProgCard, CampaignCard, Icon, t } from './components.jsx'
import { hrefFor, currentFund } from './site.js'
import { formPayload, getProgrammes, getPublicFunds, getPublishedContent, getPublishedContentItem, getPublishedPost, getPublishedPosts, submitForm, getPostComments, postPostComment } from './api.js'
import { CampaignBlogSection } from './pagesFeatures.jsx'
import { FUNDS, DONATION_PAGES, donationPageForFund } from './data.js'

export function About() {
  const { lang } = useSite(); const u = t(null, lang); const en = lang !== 'bn'
  return <div className="section gsap-item"><span className="eyebrow">{u.about}</span><h1>{en ? 'Beyond Boundaries for Development and Change' : 'বিয়ন্ড বাউন্ডারিজ ফর ডেভেলপমেন্ট অ্যান্ড চেঞ্জ'}</h1>
    <p className="lead">{en ? 'BBDC began in 2012 as a community of volunteers in Barishal, with a simple mission: to stand beside neighbours in need, in the neighbourhoods its volunteers live in.' : 'বিবিডিসি ২০১২ সালে বরিশালের একদল স্বেচ্ছাসেবক হিসেবে যাত্রা শুরু করে, একটি সহজ লক্ষ্য নিয়ে: প্রয়োজনীয় প্রতিবেশীদের পাশে দাঁড়ানো, যে মহল্লায় এর স্বেচ্ছাসেবকরা থাকেন, সেখানেই।'}</p>
    <div className="split"><div><h2>{en ? 'Our story' : 'আমাদের গল্প'}</h2><p>{en ? 'In its early years BBDC focused on community help close to home. Over time the work expanded into education, climate awareness, disaster management, food assistance, livelihood and self-reliance programmes, and social awareness campaigns.' : 'প্রথম বছরগুলোতে বিবিডিসি ঘরের কাছের কমিউনিটি সহায়তায় মনোযোগ দেয়। সময়ের সঙ্গে কাজ বিস্তৃত হয় শিক্ষা, জলবায়ু সচেতনতা, দুর্যোগ ব্যবস্থাপনা, খাদ্য সহায়তা, জীবিকা ও স্বনির্ভরতা কর্মসূচি এবং সামাজিক সচেতনতা প্রচারণায়।'}</p><p>{en ? 'In 2025 BBDC was reintroduced with a new identity, Beyond Boundaries for Development and Change, while the short name BBDC stayed the same.' : '২০২৫ সালে বিবিডিসি নতুন পরিচয়ে, বিয়ন্ড বাউন্ডারিজ ফর ডেভেলপমেন্ট অ্যান্ড চেঞ্জ, পুনরায় পরিচিত হয়, সংক্ষিপ্ত নাম বিবিডিসি একই থাকে।'}</p><h2>{en ? 'Mission and values' : 'মিশন ও মূল্যবোধ'}</h2><ul><li>{en ? 'Volunteerism first, time, skills and energy given freely.' : 'স্বেচ্ছাসেবা প্রথম, সময়, দক্ষতা ও শক্তি বিনামূল্যে দেওয়া।'}</li><li>{en ? 'Dignity in every gift, help that respects the person receiving it.' : 'প্রতিটি উপহারে মর্যাদা, গ্রহীতাকে সম্মান করে এমন সাহায্য।'}</li><li>{en ? 'Local and practical, Barishal work, done by Barishal volunteers.' : 'স্থানীয় ও ব্যবহারিক, বরিশালের কাজ, বরিশালের স্বেচ্ছাসেবকদের দ্বারা।'}</li></ul></div><div><SmartImage src={IMG.about} alt={en ? IMG_ALT.about[0] : IMG_ALT.about[1]} style={{ height: 300, borderRadius: 10 }} /><div className="card"><div className="card-body"><h3>{en ? 'Timeline' : 'সময়রেখা'}</h3><p><b>2012</b>, {en ? 'BBDC begins in Barishal.' : 'বরিশালে বিবিডিসির যাত্রা শুরু।'}</p><p><b>2012-2025</b>, {en ? 'Health, education, food and livelihood work grows.' : 'স্বাস্থ্য, শিক্ষা, খাদ্য ও জীবিকা কাজ বিস্তৃত হয়।'}</p><p><b>2025</b>, {en ? 'Rebranded as Beyond Boundaries for Development and Change.' : 'বিয়ন্ড বাউন্ডারিজ ফর ডেভেলপমেন্ট অ্যান্ড চেঞ্জ হিসেবে পুনরায় পরিচিত।'}</p></div></div></div></div>
    <h2 style={{ marginTop: 32 }}>{en ? 'Watch: BBDC Day 2024' : 'দেখুন: বিবিডিসি ডে ২০২৪'}</h2>
    <div className="video-embed"><iframe title="BBDC Day 2024 video" src="https://www.youtube-nocookie.com/embed/HEW9Y4mWvW0?rel=0&modestbranding=1" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen /></div>
    <p className="caption">{en ? 'Video: BBDC Day 2024, BBDC’s 12-year celebration.' : 'ভিডিও: বিবিডিসি ডে ২০২৪, বিবিডিসির ১২ বছর পূর্তি অনুষ্ঠান।'}</p>
    <h2 style={{ marginTop: 32 }}>{en ? 'How BBDC works' : 'আমরা কীভাবে কাজ করি'}</h2>
    <div className="grid3" style={{ marginTop: 16 }}><div className="card"><div className="card-body"><span className="step-num">1</span><h3>{en ? 'You offer help' : 'আপনি সাহায্যের প্রস্তাব দেন'}</h3><p className="muted">{en ? 'Choose a fund or sign up as a volunteer. You pick exactly where your help goes.' : 'একটি তহবিল বেছে নিন অথবা স্বেচ্ছাসেবক হিসেবে সাইন আপ করুন। আপনার সাহায্য কোথায় যাবে, তা আপনিই ঠিক করেন।'}</p></div></div><div className="card"><div className="card-body"><span className="step-num">2</span><h3>{en ? 'Volunteers deliver it locally' : 'স্বেচ্ছাসেবকরা স্থানীয়ভাবে তা পৌঁছে দেন'}</h3><p className="muted">{en ? 'Barishal volunteers run the drives, camps and distributions, in the neighbourhoods they live in.' : 'বরিশালের স্বেচ্ছাসেবকরা ড্রাইভ, ক্যাম্প ও বিতরণ পরিচালনা করেন, যে মহল্লায় তারা থাকেন, সেখানেই।'}</p></div></div><div className="card"><div className="card-body"><span className="step-num">3</span><h3>{en ? 'You hear back' : 'আপনি আপডেট পান'}</h3><p className="muted">{en ? 'Your gift is recorded by fund, and blog updates keep you in the loop.' : 'আপনার উপহার তহবিল অনুযায়ী রেকর্ড করা হয়, এবং ব্লগ আপডেট আপনাকে জানিয়ে রাখে।'}</p></div></div></div>
    <h2 style={{ marginTop: 32 }}>{en ? 'Frequently asked questions' : 'সাধারণ প্রশ্ন'}</h2>
    <Faq q={en ? 'Is BBDC a registered organisation?' : 'বিবিডিসি কি একটি নিবন্ধিত সংগঠন?'} a={en ? 'Yes - BBDC’s registration number is Bari - 1836/17, shown in the top bar and footer. Ask BBDC directly via the Contact page if you need registration documents before donating.' : 'হ্যাঁ, বিবিডিসির নিবন্ধন নম্বর বরিশাল - ১৮৩৬/১৭, যা উপরের বার ও ফুটারে দেখানো আছে। দান করার আগে নিবন্ধন কাগজপত্র প্রয়োজন হলে যোগাযোগ পাতার মাধ্যমে সরাসরি বিবিডিসিকে জিজ্ঞাসা করুন।'} />
    <Faq q={en ? 'Where does my donation go?' : 'আমার দান কোথায় যায়?'} a={en ? 'You choose a fund on the Donate page. BBDC records your gift under that fund and publishes activity updates on this site.' : 'দান পাতায় আপনি একটি তহবিল বেছে নেন। বিবিডিসি আপনার উপহার সেই তহবিলে রেকর্ড করে এবং এই সাইটে কার্যক্রমের আপডেট প্রকাশ করে।'} />
  </div>
}
export function ProgrammesIndex() {
  const { lang } = useSite(); const u = t(null, lang)
  const [programmes, setProgrammes] = useState(PROGRAMMES)
  useEffect(() => { getProgrammes().then(items => { if (items.length) setProgrammes(items) }).catch(() => {}) }, [])
  return <div className="section gsap-item"><h1>{u.programmes}</h1><p className="lead">{lang === 'bn' ? 'বরিশালে বিবিডিসির সাতটি কর্মসূচি।' : 'BBDC’s seven programmes in Barishal.'}</p><div className="grid3" style={{ marginTop: 20 }}>{programmes.map((p, i) => <ProgCard key={p.slug} p={p} i={i} />)}</div></div>
}
export function ProgrammeDetail({ slug }) {
  const { lang, setDonateFund } = useSite(); const u = t(null, lang); const en = lang !== 'bn'
  const [programmes, setProgrammes] = useState(PROGRAMMES)
  useEffect(() => { getProgrammes().then(items => { if (items.length) setProgrammes(items) }).catch(() => {}) }, [])
  const p = programmes.find(x => x.slug === slug)
  if (!p) return <div className="section gsap-item"><h1>{en ? 'Programme not found' : 'কর্মসূচি পাওয়া যায়নি'}</h1><a className="text-link" href={hrefFor('/programmes')}>{u.programmes}</a></div>
  return <div className="section gsap-item"><a href={hrefFor('/programmes')}>← {u.programmes}</a><h1>{pick(lang, p.en, p.bn)}</h1>{p.img && <SmartImage priority sizes="100vw" src={p.img} alt={pick(lang, p.en, p.bn)} style={{ height: 340, borderRadius: 10 }} />}<div className="split"><div>{pick(lang, p.body_en, p.body_bn).map((x, i) => <p key={i}>{x}</p>)}<h2>{en ? 'How to help' : 'কীভাবে সাহায্য করবেন'}</h2><p>{en ? 'Join as a volunteer, or donate to this programme.' : 'স্বেচ্ছাসেবক হিসেবে যোগ দিন, অথবা এই কর্মসূচির জন্য দান করুন।'}</p></div><aside className="sidebar"><div className="card"><div className="card-body"><h3>{u.donate}</h3><p className="muted">{u.paymentNote}</p><a className="btn btn-primary" href={hrefFor(`/donate/${donationPageForFund(p.fund || 'general').slug}`)}>{u.donateNow}</a> <a className="btn btn-outline" style={{ marginTop: 8 }} href={hrefFor('/volunteer')}>{u.join}</a></div></div></aside></div><h2 style={{ marginTop: 32 }}>{en ? 'Related programmes' : 'সম্পর্কিত কর্মসূচি'}</h2><div className="grid3">{programmes.filter(x => x.slug !== slug).slice(0, 3).map(x => <a key={x.slug} className="card" href={hrefFor(`/programmes/${x.slug}`)}>{x.img && <div className="card-img"><SmartImage src={x.img} alt={pick(lang, x.en, x.bn)} /></div>}<div className="card-body"><h3>{pick(lang, x.en, x.bn)}</h3></div></a>)}</div></div>
}

export function CampaignsIndex() {
  const { lang } = useSite(); const u = t(null, lang); const en = lang !== 'bn'
  const [items, setItems] = useState([])
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { getPublishedContent('campaign').then(data => setItems(data.items || [])).catch(() => setItems([])).finally(() => setLoaded(true)) }, [])
  return <div className="section gsap-item"><h1>{u.campaigns}</h1><p className="lead">{en ? 'Current BBDC campaigns. Choose one and support the work directly.' : 'বিবিডিসির চলমান প্রচারণা। একটি বেছে নিয়ে সরাসরি কাজে সহায়তা করুন।'}</p>{items.length > 0 ? <div className="grid3" style={{ marginTop: 20 }}>{items.map(c => <div key={c.slug} className="card">{c.imageUrl && <div className="card-img"><SmartImage src={c.imageUrl} alt={pick(lang, c.titleEn, c.titleBn)} /></div>}<div className="card-body"><h3>{pick(lang, c.titleEn, c.titleBn)}</h3>{c.goalAmount > 0 && <p><b>BDT {Number(c.raisedAmount || 0).toLocaleString('en-US')}</b> / BDT {Number(c.goalAmount).toLocaleString('en-US')}</p>}<a className="btn btn-primary" href={hrefFor('/donate')}>{u.donateNow}</a></div></div>)}</div> : <div className="card" style={{ marginTop: 20 }}><div className="card-img"><SmartImage src={IMG.campaigns} alt={en ? IMG_ALT.eid[0] : IMG_ALT.eid[1]} /></div><div className="card-body"><h3>{loaded ? (en ? 'No campaign is published right now.' : 'এখন কোনো প্রচারণা প্রকাশিত নেই।') : (en ? 'Loading campaigns...' : 'প্রচারণা লোড হচ্ছে...')}</h3><p className="muted">{en ? 'You can still support BBDC through a fund.' : 'আপনি এখনো একটি তহবিলের মাধ্যমে বিবিডিসিকে সহায়তা করতে পারেন।'}</p><a className="btn btn-primary" href={hrefFor('/donate')}>{u.donateNow}</a></div></div>}<CampaignBlogSection /></div>
}
export function CampaignDetail({ slug }) {
  const { lang } = useSite(); const u = t(null, lang); const en = lang !== 'bn'
  const [item, setItem] = useState(null); const [checked, setChecked] = useState(false)
  useEffect(() => { getPublishedContentItem('campaign', slug).then(data => setItem(data.item || null)).catch(() => setItem(null)).finally(() => setChecked(true)) }, [slug])
  if (!item) return <div className="section gsap-item"><h1>{checked ? (en ? 'Campaign not found' : 'প্রচারণা পাওয়া যায়নি') : (en ? 'Loading...' : 'লোড হচ্ছে...')}</h1><a className="text-link" href={hrefFor('/campaigns')}>{u.campaigns}</a></div>
  const title = pick(lang, item.titleEn, item.titleBn); const body = pick(lang, item.bodyEn, item.bodyBn) || ''
  return <div className="section gsap-item"><a href={hrefFor('/campaigns')}>← {u.campaigns}</a><h1>{title}</h1>{item.imageUrl && <SmartImage priority sizes="100vw" src={item.imageUrl} alt={title} style={{ height: 340, borderRadius: 10 }} />}<div className="split"><div>{body.split(/\n\n+/).map((x, i) => <p key={i}>{x}</p>)}</div><aside className="sidebar"><div className="card"><div className="card-body"><h3>{u.donate}</h3><a className="btn btn-primary" href={hrefFor('/donate')}>{u.donateNow}</a></div></div></aside></div></div>
}

export function DonatePage() {
  const { lang, setDonateFund } = useSite(); const u = t(null, lang); const en = lang !== 'bn'
  const fundFromState = currentFund()
  const [recordedFunds, setRecordedFunds] = useState([])
  useEffect(() => { getPublicFunds().then(data => setRecordedFunds(data.items || data.funds || [])).catch(() => {}) }, [])
  const fundCards = DONATION_PAGES.map(page => ({ ...page, name: pick(lang, page.en, page.bn), desc: pick(lang, page.desc_en, page.desc_bn) }))
  useEffect(() => { if (fundFromState) setDonateFund(fundFromState) }, [fundFromState])
  const faqs = en ? [
    ['Is my payment secure?', 'Payment is handled by PayStation, a secure payment provider. BBDC does not see or store your card or mobile banking details, and your gift is confirmed once the payment is verified.'],
    ['How are donations used?', 'Donations go to the fund you choose. BBDC publishes campaign updates on this site, so you can see the work your gift supports.'],
    ['Can I give every month?', 'Yes. Choose monthly giving in the form above, and BBDC will keep you updated on the work your gift supports.'],
    ['Do I get a receipt?', 'BBDC confirms gifts through the Contact page or Facebook. A receipt page is not live yet.'],
  ] : [
    ['আমার পেমেন্ট কি নিরাপদ?', 'পেমেন্ট পরিচালনা করে PayStation, একটি নিরাপদ পেমেন্ট প্রদানকারী। বিবিডিসি আপনার কার্ড বা মোবাইল ব্যাংকিংয়ের তথ্য দেখে না বা সংরক্ষণ করে না, এবং পেমেন্ট যাচাই হলে আপনার উপহার নিশ্চিত করা হয়।'],
    ['অনুদান কীভাবে ব্যবহৃত হয়?', 'অনুদান আপনার নির্বাচিত তহবিলে যায়। বিবিডিসি এই সাইটে প্রচারণার আপডেট প্রকাশ করে, যাতে আপনি দেখতে পারেন আপনার উপহার কোন কাজে লাগছে।'],
    ['আমি কি প্রতি মাসে দিতে পারি?', 'হ্যাঁ। উপরের ফর্মে মাসিক অনুদান বেছে নিন, এবং বিবিডিসি আপনার উপহারের কাজ সম্পর্কে আপডেট দেবে।'],
    ['আমি কি রসিদ পাব?', 'বিবিডিসি যোগাযোগ পাতা বা ফেসবুকের মাধ্যমে উপহার নিশ্চিত করে। রসিদের পাতা এখনো চালু নয়।'],
  ]
  return <div className="section gsap-item"><h1>{u.donate}</h1><p className="lead">{lang === 'bn' ? 'একবার বা প্রতি মাসে দিন, আপনার পছন্দের তহবিলে।' : 'Give once or every month, to the fund you choose.'}</p>
  <h2 style={{ marginTop: 32 }}>{en ? 'Donation categories' : 'অনুদানের বিভাগ'}</h2>
  <p className="lead">{en ? 'Choose a category. Each category has its own donation page, so your gift goes to the work you choose.' : 'একটি বিভাগ বেছে নিন। প্রতিটি বিভাগের নিজস্ব অনুদানের পাতা আছে, যাতে আপনার উপহার আপনার বেছে নেওয়া কাজেই যায়।'}</p>
  <div className="fund-grid donate-fund-grid">{fundCards.map(fund => <a key={fund.slug} className={`fund-card ${fundFromState === fund.fund ? 'on' : ''}`} href={hrefFor(`/donate/${fund.slug}`)}><span className="fund-icon"><Icon name={fund.icon} size={26} /></span><h3>{fund.name}</h3><p>{fund.desc}</p><span className="view-all">{en ? 'Open donation page' : 'অনুদানের পাতা খুলুন'} →</span></a>)}</div>
  <div className="trust-row"><span className="trust-badge"><Icon name="shield" size={16} /> {en ? 'Secure payment' : 'নিরাপদ পেমেন্ট'}</span><span className="trust-badge"><Icon name="mail" size={16} /> {en ? 'Gift confirmation from BBDC' : 'বিবিডিসির পক্ষ থেকে উপহারের নিশ্চয়তা'}</span><span className="trust-badge"><Icon name="heart" size={16} /> {en ? 'Choose your fund' : 'আপনার তহবিল বেছে নিন'}</span></div>
  <div className="split" style={{ marginTop: 24 }}><div><div className="card"><div className="card-body"><DonateWidget initialFund={fundFromState} /></div></div><ZakatCard /></div><aside className="sidebar"><div className="card"><div className="card-body"><h2>{u.beforeGive}</h2><ol><li>{lang === 'bn' ? 'একটি তহবিল বেছে নিন' : 'Choose a fund'}</li><li>{lang === 'bn' ? 'নিরাপদ চেকআউট' : 'Secure checkout'}</li><li>{lang === 'bn' ? 'নিশ্চয়তা পান' : 'Receive confirmation'}</li><li>{lang === 'bn' ? 'মাঠের আপডেট পান' : 'Get a field update'}</li></ol><p className="muted">{u.paymentNote}</p><p className="muted">{lang === 'bn' ? 'প্রশ্ন আছে? যোগাযোগ পাতা বা ফেসবুকের মাধ্যমে জিজ্ঞাসা করুন।' : 'Questions? Ask via the Contact page or Facebook before giving.'}</p></div></div></aside></div>
  <div className="faq-sec"><span className="eyebrow">{en ? 'FAQ' : 'সাধারণ প্রশ্ন'}</span><h2 style={{ textAlign: 'center' }}>{en ? 'Questions about giving' : 'অনুদান নিয়ে প্রশ্ন'}</h2><div className="faq-list">{faqs.map(([q, a], i) => <Faq key={q} q={q} a={a} defaultOpen={i === 0} />)}</div></div>
  </div>
}

export function BlogIndex() {
  const { lang } = useSite(); const u = t(null, lang); const en = lang !== 'bn'
  const [apiPosts, setApiPosts] = useState([]); const [loaded, setLoaded] = useState(false)
  useEffect(() => { let active = true; getPublishedPosts().then(data => { if (active) setApiPosts(data.items || []) }).catch(() => {}).finally(() => { if (active) setLoaded(true) }); return () => { active = false } }, [])
  return <div className="section gsap-item"><h1>{u.blog}</h1><h2 style={{ marginTop: 24 }}>{en ? 'Latest updates' : 'সর্বশেষ আপডেট'}</h2>{apiPosts.length > 0 ? <div className="grid3" style={{ marginTop: 20 }}>{apiPosts.map(s => <a key={s.slug} className="card" href={hrefFor('/blog-post', { slug: s.slug })}>{s.imageUrl && <div className="card-img"><SmartImage src={s.imageUrl} alt={pick(lang, s.titleEn, s.titleBn)} /></div>}<div className="card-body"><span className="tag">BBDC</span><h3>{pick(lang, s.titleEn, s.titleBn)}</h3></div></a>)}</div> : <p className="muted">{loaded ? (en ? 'No blog post is published right now.' : 'এখন কোনো ব্লগ পোস্ট প্রকাশিত নেই।') : (en ? 'Loading posts...' : 'পোস্ট লোড হচ্ছে...')}</p>}</div>
}

export function PostDetail({ slug }) {
  const { lang } = useSite(); const u = t(null, lang); const en = lang !== 'bn'
  const [apiPost, setApiPost] = useState(null); const [apiChecked, setApiChecked] = useState(false)
  useEffect(() => { if (!slug) { setApiChecked(true); return } let active = true; getPublishedPost(slug).then(data => { if (active) setApiPost(data.item || null) }).catch(() => {}).finally(() => { if (active) setApiChecked(true) }); return () => { active = false } }, [slug])
  if (!apiPost) return <div className="section gsap-item"><h1>{apiChecked ? (en ? 'Post not found' : 'পোস্ট পাওয়া যায়নি') : (en ? 'Loading...' : 'লোড হচ্ছে...')}</h1><a className="text-link" href={hrefFor('/blog')}>{u.blog}</a></div>
  const title = pick(lang, apiPost.titleEn, apiPost.titleBn); const body = pick(lang, apiPost.bodyEn, apiPost.bodyBn) || ''
  return <div className="section gsap-item"><div className="detail-meta"><a href={hrefFor('/blog')}>← {u.blog}</a></div><h1>{title}</h1>{apiPost.imageUrl && <SmartImage priority sizes="100vw" src={apiPost.imageUrl} alt={title} style={{ height: 340, borderRadius: 10 }} />}<div className="split"><div>{body.split(/\n\n+/).map((x, i) => <p key={i}>{x}</p>)}</div><aside className="sidebar"><ShareComment post={apiPost} title={title} en={en} /></aside></div></div>
}

function ShareComment({ post, title, en }) {
  const legacyPostId = post.metadata?.legacyWordpressId
  const [comments, setComments] = useState([])
  const [done, setDone] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState(false)
  useEffect(() => { if (legacyPostId) getPostComments(legacyPostId).then(d => setComments(d.items || [])).catch(() => {}) }, [legacyPostId])
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const text = encodeURIComponent(title)
  const link = encodeURIComponent(url)
  const shares = [
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${link}`],
    ['WhatsApp', `https://wa.me/?text=${text}%20${link}`],
    ['X', `https://twitter.com/intent/tweet?text=${text}&url=${link}`],
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${link}`],
  ]
  return <div className="card share-comment"><div className="card-body">
    <h3>{en ? 'Share this post' : 'পোস্টটি শেয়ার করুন'}</h3>
    <div className="share-grid">{shares.map(([label, href]) => <a key={label} className="share-btn" href={href} target="_blank" rel="noreferrer">{label}</a>)}
      <button type="button" className="share-btn" onClick={async () => { try { await navigator.clipboard.writeText(url); setCopied(true) } catch {} }}>{copied ? (en ? 'Link copied' : 'লিঙ্ক কপি হয়েছে') : (en ? 'Copy link' : 'লিঙ্ক কপি করুন')}</button>
    </div>
    <h3 style={{ marginTop: 28 }}>{en ? 'Leave a comment' : 'মন্তব্য করুন'}</h3>
    {comments.length > 0 && <div className="comment-list">{comments.map(c => <div key={c.id} className="comment-item"><b>{c.authorName}</b><p>{c.body}</p></div>)}</div>}
    {done ? <p className="ok">{en ? 'Thank you. Your comment is waiting for BBDC approval.' : 'ধন্যবাদ। আপনার মন্তব্য বিবিডিসির অনুমোদনের অপেক্ষায় আছে।'}</p> : <form onSubmit={async e => { e.preventDefault(); setError(false); const data = formPayload(e.currentTarget); try { await postPostComment({ legacyPostId, authorName: data.name, authorEmail: data.email, body: data.comment }); setDone(true) } catch { setError(true) } }}>
      <label>{en ? 'Your name' : 'আপনার নাম'} *</label><input required name="name" autoComplete="name" className="field" />
      <label>Email *</label><input required type="email" name="email" autoComplete="email" className="field" />
      <label>{en ? 'Comment' : 'মন্তব্য'} *</label><textarea required name="comment" rows="4" className="field" />
      {error && <p role="alert" style={{ color: '#b42318' }}>{en ? 'Comment could not be saved. Please try again.' : 'মন্তব্য সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।'}</p>}
      <button className="btn btn-primary" style={{ marginTop: 14 }}>{en ? 'Post comment' : 'মন্তব্য পাঠান'}</button>
      <p className="muted" style={{ fontSize: 13 }}>{en ? 'Comments appear after BBDC approval.' : 'বিবিডিসির অনুমোদনের পর মন্তব্য দেখা যাবে।'}</p>
    </form>}
  </div></div>
}

export function CelebratePage() {
  const { lang } = useSite(); const u = t(null, lang); const en = lang !== 'bn'
  const [done, setDone] = useState(false)
  const [occasion, setOccasion] = useState('Birthday')
  const occasions = en ? ['Birthday', 'Anniversary', 'Wedding', 'Graduation', 'New baby', 'In memory', 'Other special day'] : ['জন্মদিন', 'বিবাহবার্ষিকী', 'বিয়ে', 'গ্র্যাজুয়েশন', 'নতুন শিশু', 'স্মরণে', 'অন্য বিশেষ দিন']
  return <div className="section gsap-item"><span className="eyebrow">{en ? 'Celebrate With BBDC' : 'বিবিডিসির সঙ্গে উদযাপন'}</span><h1>{en ? 'Celebrate your special day with people who need it most.' : 'আপনার বিশেষ দিনটি সবচেয়ে বেশি প্রয়োজন এমন মানুষের সঙ্গে উদযাপন করুন।'}</h1>
    <p className="lead">{en ? 'Tell BBDC about your day, and BBDC’s volunteers will help you turn it into food for families, school kits for children, or a sewing-machine gift, in Barishal, with the people you want to celebrate with.' : 'আপনার দিনটি সম্পর্কে বিবিডিসিকে জানান, এবং বিবিডিসির স্বেচ্ছাসেবকরা তা বরিশালে পরিবারের জন্য খাদ্য, শিশুদের জন্য স্কুল কিট, অথবা সেলাই মেশিন উপহারে পরিণত করতে সাহায্য করবেন, যাদের সঙ্গে আপনি উদযাপন করতে চান, তাদের সঙ্গে।'}</p>
    <SmartImage src={IMG.mehendi} alt={en ? IMG_ALT.mehendi[0] : IMG_ALT.mehendi[1]} style={{ height: 340, borderRadius: 10 }} />
    <h2 style={{ marginTop: 32 }}>{en ? 'How it works' : 'এটি কীভাবে কাজ করে'}</h2>
    <div className="grid3" style={{ marginTop: 16 }}><div className="card"><div className="card-body"><span className="step-num">1</span><h3>{en ? 'Tell us your day' : 'আপনার দিনটি জানান'}</h3><p className="muted">{en ? 'Pick an occasion, a date, and what you would like to share, food, kits, or a gift.' : 'একটি উপলক্ষ, একটি তারিখ, এবং আপনি কী ভাগ করতে চান তা বেছে নিন, খাদ্য, কিট, অথবা উপহার।'}</p></div></div><div className="card"><div className="card-body"><span className="step-num">2</span><h3>{en ? 'BBDC plans it with you' : 'বিবিডিসি আপনার সঙ্গে পরিকল্পনা করে'}</h3><p className="muted">{en ? 'Volunteers plan the distribution around your budget and your date, and confirm the plan with you before anything happens.' : 'স্বেচ্ছাসেবকরা আপনার বাজেট ও তারিখ অনুযায়ী বিতরণ পরিকল্পনা করেন, এবং কিছু হওয়ার আগেই আপনার সঙ্গে পরিকল্পনা নিশ্চিত করেন।'}</p></div></div><div className="card"><div className="card-body"><span className="step-num">3</span><h3>{en ? 'Celebrate, then hear back' : 'উদযাপন করুন, তারপর আপডেট পান'}</h3><p className="muted">{en ? 'Join the day if you can, and receive photos and a field update afterwards. BBDC confirms the celebration with you.' : 'পারলে সেদিন যোগ দিন, এবং পরে ছবি ও মাঠের আপডেট পান। বিবিডিসি আপনার সঙ্গে উদযাপনটি নিশ্চিত করে।'}</p></div></div></div>
    <div className="split" style={{ marginTop: 32 }}><div className="card"><div className="card-body"><h2>{en ? 'Ways to celebrate' : 'উদযাপনের উপায়'}</h2><ul><li>{en ? 'Share a meal: food packs for families in Barishal' : 'একটি খাবার ভাগ করুন: বরিশালের পরিবারের জন্য খাদ্য প্যাক'}</li><li>{en ? 'Gift learning: school kits for children' : 'শেখা উপহার দিন: শিশুদের জন্য স্কুল কিট'}</li><li>{en ? 'Gift a livelihood: a sewing machine for one person' : 'জীবিকা উপহার দিন: একজনের জন্য একটি সেলাই মেশিন'}</li><li>{en ? 'Or simply choose a budget - BBDC will plan the celebration within it' : 'অথবা শুধু একটি বাজেট বেছে নিন, বিবিডিসি তার মধ্যেই উদযাপনের পরিকল্পনা করবে'}</li></ul><p className="muted" style={{ fontSize: 13 }}>{en ? 'BBDC will plan within the budget you choose.' : 'আপনার বেছে নেওয়া বাজেটের মধ্যে বিবিডিসি পরিকল্পনা করবে।'}</p><a className="btn btn-primary" href={hrefFor('/donate/eid-joy')}>{u.donateNow}</a></div></div><div><div className="card"><div className="card-body"><h2>{en ? 'Plan my celebration' : 'আমার উদযাপনের পরিকল্পনা করুন'}</h2>{done ? <p className="ok">{en ? 'Thank you, your celebration request is saved. BBDC will contact you to plan it.' : 'ধন্যবাদ, আপনার উদযাপনের অনুরোধ সংরক্ষিত হয়েছে। বিবিডিসি পরিকল্পনার জন্য আপনার সঙ্গে যোগাযোগ করবে।'}</p> : <form onSubmit={async e => { e.preventDefault(); try { await submitForm('celebrate', formPayload(e.currentTarget, { occasion })) } catch {} setDone(true) }}><label>{en ? 'Your name' : 'আপনার নাম'}</label><input required name="name" autoComplete="name" aria-label={en ? 'Your name' : 'আপনার নাম'} className="field" /><label>{en ? 'Occasion' : 'উপলক্ষ'}</label><div className="chips">{occasions.map(o => <button key={o} type="button" className={`chip ${occasion === o ? 'on' : ''}`} aria-pressed={occasion === o} onClick={() => setOccasion(o)}>{o}</button>)}</div><label>{en ? 'Date of your special day' : 'আপনার বিশেষ দিনের তারিখ'}</label><input name="celebration-date" aria-label={en ? 'Date of your special day' : 'আপনার বিশেষ দিনের তারিখ'} type="date" className="field" /><label>{en ? 'How would you like to celebrate?' : 'আপনি কীভাবে উদযাপন করতে চান?'}</label><select name="celebration-type" aria-label={en ? 'How would you like to celebrate?' : 'আপনি কীভাবে উদযাপন করতে চান?'} className="field" defaultValue={en ? 'Food for families' : 'পরিবারের জন্য খাদ্য'}><option>{en ? 'Food for families' : 'পরিবারের জন্য খাদ্য'}</option><option>{en ? 'School kits for children' : 'শিশুদের জন্য স্কুল কিট'}</option><option>{en ? 'A sewing machine gift' : 'সেলাই মেশিন উপহার'}</option><option>{en ? 'BBDC suggests within my budget' : 'আমার বাজেটের মধ্যে বিবিডিসি পরামর্শ দিক'}</option></select><label>{en ? 'Your budget, if you have one (৳, optional)' : 'আপনার বাজেট, যদি থাকে (৳, ঐচ্ছিক)'}</label><input name="budget" aria-label={en ? 'Your budget in BDT' : 'আপনার বাজেট টাকায়'} type="number" min="1" className="field" /><label>{en ? 'Phone / Facebook / Email' : 'ফোন / ফেসবুক / ইমেইল'}</label><input required name="contact" autoComplete="tel" aria-label={en ? 'Phone, Facebook or Email' : 'ফোন, ফেসবুক বা ইমেইল'} className="field" /><label>{en ? 'A message for the people you celebrate with (optional)' : 'যাদের সঙ্গে উদযাপন করবেন, তাদের জন্য একটি বার্তা (ঐচ্ছিক)'}</label><textarea name="message" aria-label={en ? 'Message' : 'বার্তা'} className="field" rows="4" /><button className="btn btn-primary" style={{ marginTop: 14 }}>{en ? 'Send celebration request' : 'উদযাপনের অনুরোধ পাঠান'}</button><p className="muted" style={{ fontSize: 13, marginTop: 12 }}>{u.paymentNote}</p></form>}</div></div></div></div>
  </div>
}
