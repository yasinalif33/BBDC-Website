import { useEffect, useMemo, useRef, useState } from 'react'
import { useSite, pick } from './context.jsx'
import { VIDEO_ID, VIDEOS, IMG, IMG_ALT } from './data.js'
import { SmartImage, DonateWidget, Icon, t } from './components.jsx'
import { orderStatusCopy } from './payment.js'
import { hrefFor } from './site.js'
import {
  getPublishedContent, getPublishedContentItem, getPublishedPosts,
  getPublicQuizzes, getPublicQuiz, submitQuiz,
  loginMember, getMemberDashboard, createShopOrder,
} from './api.js'

const titleOf = (lang, item) => pick(lang, item?.titleEn || item?.title || item?.nameEn || item?.name, item?.titleBn || item?.nameBn)
const excerptOf = (lang, item) => pick(lang, item?.excerptEn || item?.descriptionEn || item?.description, item?.excerptBn || item?.descriptionBn)
const bodyOf = (lang, item) => pick(lang, item?.bodyEn || item?.body || item?.contentEn || item?.content, item?.bodyBn || item?.contentBn) || ''
const meta = (item) => item?.metadata || {}
const money = (value) => `BDT ${Number(value || 0).toLocaleString('en-US')}`

function useContent(type) {
  const [items, setItems] = useState([])
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    let active = true
    getPublishedContent(type)
      .then(data => { if (active) setItems(data.items || data.content || []) })
      .catch(() => { if (active) setItems([]) })
      .finally(() => { if (active) setLoaded(true) })
    return () => { active = false }
  }, [type])
  return { items, loaded }
}

function EmptyState({ en, titleEn, titleBn, textEn, textBn, image, altEn, altBn }) {
  return <div className="card feature-empty">{image && <div className="card-img"><SmartImage src={image} alt={en ? altEn : altBn} /></div>}<div className="card-body">
    <h3>{en ? titleEn : titleBn}</h3>
    <p className="muted">{en ? textEn : textBn}</p>
  </div></div>
}

function youtubeId(item) {
  const m = meta(item)
  const raw = m.youtubeId || m.videoId || m.youtubeUrl || m.videoUrl || m.url || item?.youtubeId || ''
  const match = String(raw).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/)
  return match ? match[1] : (/^[A-Za-z0-9_-]{6,}$/.test(String(raw)) ? String(raw) : '')
}

function normalizeVideo(item, lang) {
  const id = youtubeId(item)
  return {
    slug: item.slug || id,
    title: titleOf(lang, item) || 'BBDC video',
    imageUrl: item.imageUrl || meta(item).thumbnailUrl || (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : ''),
    youtubeId: id,
    url: meta(item).url || meta(item).videoUrl || (id ? `https://www.youtube.com/watch?v=${id}` : ''),
  }
}

export function VideoCard({ video, en, onPlay }) {
  return <article className="card feature-video-card">
    <button type="button" className="feature-video-thumb" onClick={() => onPlay(video)} aria-label={`${en ? 'Play' : 'চালান'} ${video.title}`}>
      {video.imageUrl ? <SmartImage src={video.imageUrl} alt={video.title} /> : <span className="img-fallback">{video.title}</span>}
      <span className="film-play"><Icon name="play" size={26} /></span>
    </button>
    <div className="card-body"><span className="tag">BBDC</span><h3>{video.title}</h3></div>
  </article>
}

export function VideosPage() {
  const { lang } = useSite(); const en = lang !== 'bn'
  const { items, loaded } = useContent('video')
  const videos = useMemo(() => {
    const mapped = items.map(item => normalizeVideo(item, lang)).filter(v => v.youtubeId || v.url)
    return mapped.length ? mapped : VIDEOS.map(v => ({ slug: v.id, title: pick(lang, v.title, v.title_bn), imageUrl: `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`, youtubeId: VIDEO_ID, url: `https://www.youtube.com/watch?v=${VIDEO_ID}` }))
  }, [items, lang, en])
  const [active, setActive] = useState(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => { if (!active && videos.length) setActive(videos[0]) }, [videos, active])
  const play = (video) => { setActive(video); setPlaying(true); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  return <div className="section gsap-item">
    <span className="eyebrow">{en ? 'Video Showcase' : 'ভিডিও প্রদর্শনী'}</span>
    <h1>{en ? 'Watch BBDC at work.' : 'বিবিডিসির কাজ দেখুন।'}</h1>
    <p className="lead">{en ? 'Films and video updates published by BBDC.' : 'বিবিডিসির প্রকাশিত চলচ্চিত্র ও ভিডিও আপডেট।'}</p>
    {active && <div className="video-player feature-video-player">
      {playing && active.youtubeId
        ? <iframe title={active.title} src={`https://www.youtube.com/embed/${active.youtubeId}?autoplay=1`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        : <button type="button" className="video-poster-button" onClick={() => setPlaying(true)} aria-label={`${en ? 'Play' : 'চালান'} ${active.title}`}><img src={active.imageUrl} alt="" loading="lazy" decoding="async" /><span className="film-play"><Icon name="play" size={28} /></span></button>}
    </div>}
    {active && <div className="detail-meta" style={{ marginTop: 16 }}><span className="tag">BBDC</span><strong>{active.title}</strong>{active.url && <a className="text-link" href={active.url} target="_blank" rel="noreferrer">{en ? 'Watch on YouTube' : 'ইউটিউবে দেখুন'}</a>}</div>}
    <h2 style={{ marginTop: 36 }}>{en ? 'All videos' : 'সব ভিডিও'}</h2>
    {!loaded ? <p className="muted">{en ? 'Loading videos...' : 'ভিডিও লোড হচ্ছে...'}</p> : <div className="grid3" style={{ marginTop: 20 }}>{videos.map(video => <VideoCard key={video.slug} video={video} en={en} onPlay={play} />)}</div>}
  </div>
}

export function CampaignBlogSection() {
  const { lang } = useSite(); const en = lang !== 'bn'
  const [posts, setPosts] = useState([])
  const [campaigns, setCampaigns] = useState([])
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    Promise.allSettled([getPublishedPosts(), getPublishedContent('campaign')])
      .then(([postResult, campaignResult]) => {
        if (postResult.status === 'fulfilled') setPosts(postResult.value.items || [])
        if (campaignResult.status === 'fulfilled') setCampaigns(campaignResult.value.items || [])
      })
      .finally(() => setLoaded(true))
  }, [])
  const campaignSlugs = new Set(campaigns.map(c => c.slug))
  const campaignPosts = posts.filter(post => {
    const m = meta(post)
    return m.campaignSlug || m.campaign || campaignSlugs.has(m.campaignSlug) || String(m.category || post.category || '').toLowerCase().includes('campaign')
  })
  const shown = (campaignPosts.length ? campaignPosts : posts).slice(0, 6)
  return <section style={{ marginTop: 44 }}>
    <span className="eyebrow">{en ? 'Campaign stories' : 'প্রচারণার গল্প'}</span>
    <h2>{en ? 'Campaign blog posts' : 'প্রচারণা ব্লগ পোস্ট'}</h2>
    <p className="lead">{en ? 'Updates and stories connected with BBDC campaigns.' : 'বিবিডিসি প্রচারণার সঙ্গে যুক্ত আপডেট ও গল্প।'}</p>
    {shown.length ? <div className="grid3" style={{ marginTop: 20 }}>{shown.map(post => <a key={post.slug} className="card" href={hrefFor('/blog-post', { slug: post.slug })}>{post.imageUrl && <div className="card-img"><SmartImage src={post.imageUrl} alt={titleOf(lang, post)} /></div>}<div className="card-body"><span className="tag">{meta(post).campaignSlug || (en ? 'Campaign' : 'প্রচারণা')}</span><h3>{titleOf(lang, post)}</h3></div></a>)}</div>
      : <EmptyState en={en} image={IMG.campaigns} altEn={IMG_ALT.eid[0]} altBn={IMG_ALT.eid[1]} titleEn={loaded ? 'No campaign post is published right now.' : 'Loading campaign posts...'} titleBn={loaded ? 'এখন কোনো প্রচারণা পোস্ট প্রকাশিত নেই।' : 'প্রচারণা পোস্ট লোড হচ্ছে...'} textEn="Campaign stories will appear here when BBDC publishes them." textBn="বিবিডিসি প্রকাশ করলে প্রচারণার গল্প এখানে দেখা যাবে।" />}
  </section>
}

export function NewsPage() {
  const { lang } = useSite(); const en = lang !== 'bn'
  const { items, loaded } = useContent('news')
  return <div className="section gsap-item">
    <span className="eyebrow">{en ? 'News and media' : 'সংবাদ ও মিডিয়া'}</span>
    <h1>{en ? 'News and media coverage.' : 'সংবাদ ও মিডিয়া কভারেজ।'}</h1>
    <p className="lead">{en ? 'News articles, media coverage and publications featuring BBDC.' : 'বিবিডিসি নিয়ে সংবাদ, মিডিয়া কভারেজ ও প্রকাশনা।'}</p>
    {items.length ? <div className="grid3" style={{ marginTop: 24 }}>{items.map(item => {
      const m = meta(item); const url = m.sourceUrl || m.url || m.linkUrl
      const card = <>{item.imageUrl && <div className="card-img"><SmartImage src={item.imageUrl} alt={titleOf(lang, item)} /></div>}<div className="card-body"><span className="tag">{m.source || m.publisher || (en ? 'Media coverage' : 'মিডিয়া কভারেজ')}</span><h3>{titleOf(lang, item)}</h3>{m.publishedDate && <p className="muted">{m.publishedDate}</p>}{url && <span className="text-link">{en ? 'Read coverage' : 'কভারেজ পড়ুন'} →</span>}</div></>
      return url ? <a key={item.slug} className="card" href={url} target="_blank" rel="noreferrer">{card}</a> : <article key={item.slug} className="card">{card}</article>
    })}</div> : <EmptyState en={en} image={IMG.news} altEn={IMG_ALT.research[0]} altBn={IMG_ALT.research[1]} titleEn={loaded ? 'No media coverage is published right now.' : 'Loading media coverage...'} titleBn={loaded ? 'এখন কোনো মিডিয়া কভারেজ প্রকাশিত নেই।' : 'মিডিয়া কভারেজ লোড হচ্ছে...'} textEn="Verified news and publication links will appear here when BBDC adds them." textBn="বিবিডিসি যোগ করলে যাচাই করা সংবাদ ও প্রকাশনার লিঙ্ক এখানে দেখা যাবে।" />}
  </div>
}

function quizQuestions(quiz) {
  const raw = quiz?.questions || meta(quiz).questions || []
  if (!Array.isArray(raw)) return []
  return raw.map((q, index) => ({
    id: q.id || q.key || String(index),
    text: q.text || q.question || q.title || '',
    textBn: q.textBn || q.questionBn || '',
    options: (q.options || q.choices || []).map((option, optionIndex) => typeof option === 'string'
      ? { id: String(optionIndex), text: option }
      : { id: String(option.id ?? option.value ?? optionIndex), text: option.text || option.label || option.title || '', textBn: option.textBn || option.labelBn || '' }),
  })).filter(q => q.text && q.options.length)
}

export function QuizPage() {
  const { lang } = useSite(); const en = lang !== 'bn'
  const slug = new URLSearchParams(window.location.search).get('slug') || ''
  const [quizzes, setQuizzes] = useState([])
  const [quiz, setQuiz] = useState(null)
  const [loaded, setLoaded] = useState(false)
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  useEffect(() => {
    let active = true
    const load = slug ? getPublicQuiz(slug) : getPublicQuizzes()
    load.then(data => {
      if (!active) return
      if (slug) setQuiz(data.item || data.quiz || data)
      else setQuizzes(data.items || data.quizzes || [])
    }).catch(err => { if (active) setError(err.message) }).finally(() => { if (active) setLoaded(true) })
    return () => { active = false }
  }, [slug])
  if (!slug) return <div className="section gsap-item">
    <span className="eyebrow">{en ? 'Quiz' : 'কুইজ'}</span><h1>{en ? 'BBDC quizzes.' : 'বিবিডিসি কুইজ।'}</h1>
    <p className="lead">{en ? 'Choose a quiz and test your knowledge.' : 'একটি কুইজ বেছে নিয়ে আপনার জ্ঞান যাচাই করুন।'}</p>
    {quizzes.length ? <div className="grid3" style={{ marginTop: 24 }}>{quizzes.map(item => <a key={item.slug || item.id} className="card" href={hrefFor('/quiz', { slug: item.slug })}>{item.imageUrl && <div className="card-img"><SmartImage src={item.imageUrl} alt={titleOf(lang, item)} /></div>}<div className="card-body"><span className="tag">{meta(item).topic || 'Quiz'}</span><h3>{titleOf(lang, item)}</h3><span className="text-link">{en ? 'Start quiz' : 'কুইজ শুরু করুন'} →</span></div></a>)}</div>
      : <EmptyState en={en} image={IMG.quiz} altEn={IMG_ALT.education[0]} altBn={IMG_ALT.education[1]} titleEn={loaded ? 'No quiz is published right now.' : 'Loading quizzes...'} titleBn={loaded ? 'এখন কোনো কুইজ প্রকাশিত নেই।' : 'কুইজ লোড হচ্ছে...'} textEn={error || 'Published quizzes will appear here.'} textBn="প্রকাশিত কুইজ এখানে দেখা যাবে।" />}
  </div>
  const questions = quizQuestions(quiz)
  async function onSubmit(event) {
    event.preventDefault(); setError(''); setSubmitting(true)
    const values = Object.fromEntries(new FormData(event.currentTarget).entries())
    try {
      const data = await submitQuiz(slug, { name: values.name, email: values.email || null, phone: values.phone || null, answers })
      setResult(data.result || data)
    } catch (err) { setError(err.message) } finally { setSubmitting(false) }
  }
  return <div className="section gsap-item">
    <a className="text-link" href={hrefFor('/quiz')}>← {en ? 'All quizzes' : 'সব কুইজ'}</a>
    {!quiz ? <><h1>{loaded ? (en ? 'Quiz not found' : 'কুইজ পাওয়া যায়নি') : (en ? 'Loading quiz...' : 'কুইজ লোড হচ্ছে...')}</h1>{error && <p role="alert" className="feature-error">{error}</p>}</>
      : <><h1>{titleOf(lang, quiz)}</h1><p className="lead">{excerptOf(lang, quiz)}</p>
        {result ? <div className="ok feature-result"><h2>{en ? 'Thank you for taking part.' : 'অংশগ্রহণের জন্য ধন্যবাদ।'}</h2>{result.score !== undefined && <p><strong>{en ? 'Your score' : 'আপনার স্কোর'}: {result.score}{result.total !== undefined ? ` / ${result.total}` : ''}</strong></p>}{result.message && <p>{result.message}</p>}</div>
          : <form className="card feature-form" onSubmit={onSubmit}><div className="card-body">
            <div className="grid2 feature-form-grid">
              <div><label>{en ? 'Your name' : 'আপনার নাম'} *</label><input required name="name" className="field" autoComplete="name" /></div>
              <div><label>{en ? 'Phone' : 'ফোন'}</label><input name="phone" className="field" autoComplete="tel" type="tel" /></div>
            </div>
            <label>Email</label><input name="email" className="field" autoComplete="email" type="email" />
            {questions.length ? questions.map((question, index) => <fieldset key={question.id} className="feature-question">
              <legend>{index + 1}. {pick(lang, question.text, question.textBn)}</legend>
              {question.options.map(option => <label key={option.id} className="feature-option"><input required type="radio" name={`question-${question.id}`} value={option.id} checked={answers[question.id] === option.id} onChange={() => setAnswers({ ...answers, [question.id]: option.id })} /> <span>{pick(lang, option.text, option.textBn)}</span></label>)}
            </fieldset>) : <p className="muted">{en ? 'This quiz has no published questions yet.' : 'এই কুইজে এখনো প্রকাশিত প্রশ্ন নেই।'}</p>}
            {error && <p role="alert" className="feature-error">{error}</p>}
            <button className="btn btn-primary" disabled={submitting || !questions.length}>{submitting ? (en ? 'Submitting...' : 'জমা হচ্ছে...') : (en ? 'Submit answers' : 'উত্তর জমা দিন')}</button>
          </div></form>}
      </>}
  </div>
}

function ContentDetail({ type, slug, eyebrowEn, eyebrowBn, children }) {
  const { lang } = useSite(); const en = lang !== 'bn'
  const [item, setItem] = useState(null); const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    if (!slug) { setLoaded(true); return }
    getPublishedContentItem(type, slug).then(data => setItem(data.item || data)).catch(() => setItem(null)).finally(() => setLoaded(true))
  }, [type, slug])
  if (!item) return <div className="section gsap-item"><span className="eyebrow">{en ? eyebrowEn : eyebrowBn}</span><h1>{loaded ? (en ? 'Page not found' : 'পৃষ্ঠা পাওয়া যায়নি') : (en ? 'Loading...' : 'লোড হচ্ছে...')}</h1><a className="btn btn-primary" href={hrefFor('/')}>{en ? 'Go to home' : 'হোমে যান'}</a></div>
  const title = titleOf(lang, item); const body = bodyOf(lang, item)
  return <div className="section gsap-item">
    <span className="eyebrow">{en ? eyebrowEn : eyebrowBn}</span><h1>{title}</h1>
    {excerptOf(lang, item) && <p className="lead">{excerptOf(lang, item)}</p>}
    {item.imageUrl && <SmartImage src={item.imageUrl} alt={title} style={{ height: 380, borderRadius: 10 }} />}
    <div className="split" style={{ marginTop: 28 }}>
      <div>{body.split(/\n\n+/).filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
      <aside className="sidebar">{children ? children(item) : null}</aside>
    </div>
  </div>
}

export function LandingPage() {
  const { lang, setDonateFund, setDonateAmount, setDonateCustom } = useSite(); const en = lang !== 'bn'
  const slug = new URLSearchParams(window.location.search).get('slug') || ''
  return <ContentDetail type="landing" slug={slug} eyebrowEn="BBDC campaign" eyebrowBn="বিবিডিসি প্রচারণা">
    {(item) => {
      const m = meta(item); const fund = m.fundSlug || m.fund || 'general'
      return <div className="card"><div className="card-body">
        <DonateWidget initialFund={fund} />
        {m.suggestedAmount && <button type="button" className="btn btn-outline" style={{ width: '100%', marginTop: 12 }} onClick={() => { setDonateFund(fund); setDonateAmount(Number(m.suggestedAmount)); setDonateCustom('') }}>{en ? 'Use suggested amount' : 'প্রস্তাবিত পরিমাণ ব্যবহার করুন'}: {money(m.suggestedAmount)}</button>}
        {m.thankYouSlug && <p className="muted" style={{ marginTop: 12 }}>{en ? 'After payment, BBDC will confirm your gift.' : 'পেমেন্টের পর বিবিডিসি আপনার উপহার নিশ্চিত করবে।'}</p>}
      </div></div>
    }}
  </ContentDetail>
}

export function ThankYouPage() {
  const { lang } = useSite(); const en = lang !== 'bn'
  const slug = new URLSearchParams(window.location.search).get('slug') || ''
  if (!slug) return <div className="section gsap-item" style={{ textAlign: 'center', paddingBlock: 72 }}>
    <span className="eyebrow">{en ? 'Thank you' : 'ধন্যবাদ'}</span>
    <h1>{en ? 'Thank you for standing with BBDC.' : 'বিবিডিসির পাশে থাকার জন্য ধন্যবাদ।'}</h1>
    <p className="lead" style={{ marginInline: 'auto' }}>{en ? 'Your support helps neighbours in Barishal. If you have just made a payment, BBDC confirms it once the payment is verified.' : 'আপনার সহায়তা বরিশালের প্রতিবেশীদের সাহায্য করে। সদ্য পেমেন্ট করে থাকলে, পেমেন্ট যাচাই হলে বিবিডিসি তা নিশ্চিত করে।'}</p>
    <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 24 }}>
      <a className="btn btn-primary" href={hrefFor('/payment-status')}>{en ? 'Check a payment' : 'পেমেন্ট যাচাই করুন'}</a>
      <a className="btn btn-outline" href={hrefFor('/')}>{en ? 'Go to home' : 'হোমে যান'}</a>
    </div>
  </div>
  return <ContentDetail type="thankyou" slug={slug} eyebrowEn="Thank you" eyebrowBn="ধন্যবাদ">
    {() => <div className="card"><div className="card-body"><h3>BBDC</h3><p className="muted">Barishal, Bangladesh</p><a className="btn btn-primary" href={hrefFor('/')}>BBDC</a></div></div>}
  </ContentDetail>
}

export function FramesPage() {
  const { lang } = useSite(); const en = lang !== 'bn'
  const { items, loaded } = useContent('frame')
  const [selected, setSelected] = useState(null)
  const [photoUrl, setPhotoUrl] = useState('')
  const [error, setError] = useState('')
  const canvasRef = useRef(null)
  useEffect(() => { if (!selected && items.length) setSelected(items[0]) }, [items, selected])
  const frameUrl = selected ? (meta(selected).frameUrl || meta(selected).overlayUrl || selected.imageUrl) : ''
  function onPhoto(event) {
    const file = event.target.files?.[0]
    if (!file) return
    setError(''); setPhotoUrl(URL.createObjectURL(file))
  }
  async function download() {
    setError('')
    if (!photoUrl || !frameUrl) { setError(en ? 'Choose a frame and upload your photo first.' : 'প্রথমে একটি ফ্রেম বেছে নিয়ে আপনার ছবি আপলোড করুন।'); return }
    try {
      const load = (src, cors) => new Promise((resolve, reject) => { const img = new Image(); if (cors) img.crossOrigin = 'anonymous'; img.onload = () => resolve(img); img.onerror = reject; img.src = src })
      const [photo, frame] = await Promise.all([load(photoUrl, false), load(frameUrl, true)])
      const canvas = canvasRef.current; const size = 1080; canvas.width = size; canvas.height = size
      const ctx = canvas.getContext('2d')
      const scale = Math.max(size / photo.width, size / photo.height)
      const width = photo.width * scale; const height = photo.height * scale
      ctx.drawImage(photo, (size - width) / 2, (size - height) / 2, width, height)
      ctx.drawImage(frame, 0, 0, size, size)
      const link = document.createElement('a'); link.download = 'bbdc-profile-frame.png'; link.href = canvas.toDataURL('image/png'); link.click()
    } catch {
      setError(en ? 'Download could not be prepared. The frame image may block browser export.' : 'ডাউনলোড প্রস্তুত করা যায়নি। ফ্রেম ছবি ব্রাউজার রপ্তানি আটকাতে পারে।')
    }
  }
  return <div className="section gsap-item">
    <span className="eyebrow">{en ? 'Profile frames' : 'প্রোফাইল ফ্রেম'}</span>
    <h1>{en ? 'Create your BBDC profile frame.' : 'আপনার বিবিডিসি প্রোফাইল ফ্রেম তৈরি করুন।'}</h1>
    <p className="lead">{en ? 'Choose a campaign frame, add your photo, then download the finished image.' : 'একটি প্রচারণা ফ্রেম বেছে নিন, আপনার ছবি যোগ করুন, তারপর তৈরি ছবি ডাউনলোড করুন।'}</p>
    {items.length ? <div className="split" style={{ marginTop: 24 }}>
      <div>
        <div className="grid3 feature-frame-grid">{items.map(item => <button key={item.slug} type="button" className={`card feature-frame-choice ${selected?.slug === item.slug ? 'on' : ''}`} onClick={() => setSelected(item)}><div className="card-img small"><SmartImage src={meta(item).frameUrl || meta(item).overlayUrl || item.imageUrl} alt={titleOf(lang, item)} /></div><div className="card-body"><h3>{titleOf(lang, item)}</h3></div></button>)}</div>
      </div>
      <aside className="sidebar"><div className="card"><div className="card-body">
        <h2>{en ? 'Your photo' : 'আপনার ছবি'}</h2>
        <div className="feature-frame-preview">
          {photoUrl ? <img decoding="async" src={photoUrl} alt={en ? 'Your uploaded profile' : 'আপনার আপলোড করা প্রোফাইল'} /> : <span>{en ? 'Upload a photo to preview' : 'প্রিভিউয়ের জন্য ছবি আপলোড করুন'}</span>}
          {frameUrl && <img className="feature-frame-overlay" src={frameUrl} alt="" loading="lazy" decoding="async" />}
        </div>
        <label>{en ? 'Upload photo' : 'ছবি আপলোড করুন'}</label>
        <input className="field" type="file" accept="image/*" onChange={onPhoto} />
        {error && <p role="alert" className="feature-error">{error}</p>}
        <button type="button" className="btn btn-primary" style={{ width: '100%', marginTop: 16 }} onClick={download}>{en ? 'Download framed photo' : 'ফ্রেমসহ ছবি ডাউনলোড করুন'}</button>
        <canvas ref={canvasRef} hidden />
      </div></div></aside>
    </div> : <EmptyState en={en} image={IMG.frames} altEn={IMG_ALT.mehendi[0]} altBn={IMG_ALT.mehendi[1]} titleEn={loaded ? 'No profile frame is published right now.' : 'Loading profile frames...'} titleBn={loaded ? 'এখন কোনো প্রোফাইল ফ্রেম প্রকাশিত নেই।' : 'প্রোফাইল ফ্রেম লোড হচ্ছে...'} textEn="Campaign and occasion frames will appear here when BBDC publishes them." textBn="বিবিডিসি প্রকাশ করলে প্রচারণা ও উপলক্ষের ফ্রেম এখানে দেখা যাবে।" />}
  </div>
}

function dashboardSections(data) {
  const source = data?.dashboard || data || {}
  const sections = [
    ['profile', 'Profile', 'প্রোফাইল'], ['activities', 'Activities', 'কার্যক্রম'], ['contributions', 'Contributions', 'অবদান'],
    ['donations', 'Donations', 'অনুদান'], ['events', 'Events', 'ইভেন্ট'], ['attendance', 'Attendance', 'উপস্থিতি'],
    ['tasks', 'Tasks', 'কাজ'], ['notices', 'Notices', 'নোটিশ'], ['records', 'Records', 'রেকর্ড'],
  ]
  return sections.map(([key, en, bn]) => ({ key, en, bn, value: source[key] })).filter(section => section.value !== undefined && section.value !== null)
}

function RecordList({ value }) {
  if (Array.isArray(value)) {
    if (!value.length) return <p className="muted">No records yet.</p>
    return <div className="feature-record-list">{value.slice(0, 20).map((item, index) => <div key={item.id || index} className="feature-record">
      <strong>{item.title || item.name || item.type || item.status || `Record ${index + 1}`}</strong>
      <span>{[item.status, item.amount ? money(item.amount) : '', item.createdAt ? new Date(item.createdAt).toLocaleDateString() : '', item.date || ''].filter(Boolean).join(' · ')}</span>
      {(item.description || item.message || item.notes) && <p className="muted">{item.description || item.message || item.notes}</p>}
    </div>)}</div>
  }
  if (value && typeof value === 'object') return <dl className="feature-definition-list">{Object.entries(value).filter(([, v]) => ['string', 'number', 'boolean'].includes(typeof v)).map(([key, v]) => <div key={key}><dt>{key}</dt><dd>{String(v)}</dd></div>)}</dl>
  return <p>{String(value)}</p>
}

export function MemberPage() {
  const { lang } = useSite(); const en = lang !== 'bn'
  const [token, setToken] = useState(() => localStorage.getItem('bbdc-member-token') || '')
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  useEffect(() => {
    if (!token) return
    setLoading(true)
    getMemberDashboard(token).then(setData).catch(err => { setError(err.message); setToken(''); localStorage.removeItem('bbdc-member-token') }).finally(() => setLoading(false))
  }, [token])
  async function onLogin(event) {
    event.preventDefault(); setError(''); setLoading(true)
    const values = Object.fromEntries(new FormData(event.currentTarget).entries())
    try {
      const result = await loginMember(values.email, values.password)
      const nextToken = result.token || result.accessToken
      if (!nextToken) throw new Error(en ? 'Login did not return a session token.' : 'লগইন সেশন টোকেন দেয়নি।')
      localStorage.setItem('bbdc-member-token', nextToken); setToken(nextToken); setData(result.dashboard || null)
    } catch (err) { setError(err.message) } finally { setLoading(false) }
  }
  function logout() { localStorage.removeItem('bbdc-member-token'); setToken(''); setData(null) }
  const user = data?.user || data?.profile || data?.dashboard?.profile
  const sections = dashboardSections(data)
  return <div className="section gsap-item">
    <span className="eyebrow">{en ? 'Member dashboard' : 'সদস্য ড্যাশবোর্ড'}</span>
    <h1>{en ? 'Your BBDC record.' : 'আপনার বিবিডিসি রেকর্ড।'}</h1>
    {!token ? <div className="card feature-form feature-narrow"><div className="card-body">
      <h2>{en ? 'Member login' : 'সদস্য লগইন'}</h2>
      <p className="muted">{en ? 'Sign in to view your profile, activities and contributions.' : 'আপনার প্রোফাইল, কার্যক্রম ও অবদান দেখতে সাইন ইন করুন।'}</p>
      <form onSubmit={onLogin}>
        <label>Email *</label><input required name="email" type="email" autoComplete="email" className="field" />
        <label>{en ? 'Password' : 'পাসওয়ার্ড'} *</label><input required name="password" type="password" autoComplete="current-password" className="field" />
        {error && <p role="alert" className="feature-error">{error}</p>}
        <button className="btn btn-primary" style={{ width: '100%', marginTop: 16 }} disabled={loading}>{loading ? (en ? 'Signing in...' : 'সাইন ইন হচ্ছে...') : (en ? 'Sign in' : 'সাইন ইন করুন')}</button>
      </form>
    </div></div> : <>
      <div className="detail-meta"><span className="tag">{en ? 'Signed in' : 'সাইন ইন করা হয়েছে'}</span>{user?.name && <strong>{user.name}</strong>}{user?.email && <span className="muted">{user.email}</span>}<button type="button" className="btn btn-outline btn-sm" onClick={logout}>{en ? 'Sign out' : 'সাইন আউট'}</button></div>
      {loading && <p className="muted">{en ? 'Loading your dashboard...' : 'আপনার ড্যাশবোর্ড লোড হচ্ছে...'}</p>}
      {error && <p role="alert" className="feature-error">{error}</p>}
      {sections.length ? <div className="grid3" style={{ marginTop: 24 }}>{sections.map(section => <section key={section.key} className="card"><div className="card-body"><h2>{en ? section.en : section.bn}</h2><RecordList value={section.value} /></div></section>)}</div>
        : !loading && <EmptyState en={en} titleEn="Your dashboard is ready." titleBn="আপনার ড্যাশবোর্ড প্রস্তুত।" textEn="BBDC activity and contribution records will appear here as they are added." textBn="বিবিডিসি কার্যক্রম ও অবদানের রেকর্ড যোগ হলে এখানে দেখা যাবে।" />}
    </>}
  </div>
}

export function ShopPage() {
  const { lang } = useSite(); const en = lang !== 'bn'; const u = t(null, lang)
  const { items, loaded } = useContent('product')
  const [cart, setCart] = useState({})
  const [done, setDone] = useState([])
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const products = items.map(item => ({ ...item, price: Number(meta(item).price || item.price || 0), stock: meta(item).stock ?? item.stock }))
  const cartItems = products.filter(p => cart[p.slug] > 0).map(p => ({ productSlug: p.slug, title: titleOf(lang, p), quantity: cart[p.slug], price: p.price }))
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  async function onOrder(event) {
    event.preventDefault(); setError('')
    if (!cartItems.length) { setError(en ? 'Add at least one product first.' : 'প্রথমে কমপক্ষে একটি পণ্য যোগ করুন।'); return }
    const values = Object.fromEntries(new FormData(event.currentTarget).entries())
    setSubmitting(true)
    // The order endpoint records one product per order, so a cart with
    // several products becomes one order each. Only orders BBDC returns
    // are shown as received, with the status BBDC returned for them.
    const placed = []
    const remaining = { ...cart }
    let failure = ''
    for (const item of cartItems) {
      try {
        const result = await createShopOrder({
          customerName: values.name,
          customerPhone: values.phone,
          customerEmail: values.email || null,
          customerAddress: values.address || null,
          productSlug: item.productSlug,
          quantity: item.quantity,
          paymentMethod: values.paymentMethod || null,
          notes: values.note || null,
        })
        const order = result.item || result.order || result
        if (order.paymentUrl || order.checkoutUrl) { window.location.href = order.paymentUrl || order.checkoutUrl; return }
        placed.push({ ...order, title: item.title })
        delete remaining[item.productSlug]
      } catch (err) { failure = err.message }
    }
    setDone(placed); setCart(remaining)
    if (failure) setError(placed.length
      ? (en ? `Some items could not be ordered: ${failure}` : `কিছু পণ্য অর্ডার করা যায়নি: ${failure}`)
      : failure)
    setSubmitting(false)
  }
  return <div className="section gsap-item">
    <span className="eyebrow">{en ? 'BBDC Shop' : 'বিবিডিসি শপ'}</span>
    <h1>{en ? 'Shop and support BBDC.' : 'কিনুন এবং বিবিডিসিকে সহায়তা করুন।'}</h1>
    <p className="lead">{en ? 'Products from BBDC. Place an order and BBDC will contact you to confirm delivery and payment before anything is charged.' : 'বিবিডিসির পণ্য। অর্ডার করুন, কোনো অর্থ নেওয়ার আগে ডেলিভারি ও পেমেন্ট নিশ্চিত করতে বিবিডিসি আপনার সঙ্গে যোগাযোগ করবে।'}</p>
    {done.length > 0 && <div className="ok feature-result"><h2>{en ? 'Order received.' : 'অর্ডার পাওয়া গেছে।'}</h2>{done.map(order => <p key={order.orderNumber || order.id}>{order.title ? `${order.title} - ` : ''}{order.orderNumber ? `${en ? 'Order reference' : 'অর্ডার রেফারেন্স'}: ${order.orderNumber} - ` : ''}{orderStatusCopy(lang, order).label}{order.totalAmount !== undefined ? ` - ${money(order.totalAmount)}` : ''}</p>)}<p className="muted">{en ? 'Please keep your order reference. BBDC will contact you to confirm delivery and payment.' : 'অর্ডার রেফারেন্সটি রেখে দিন। ডেলিভারি ও পেমেন্ট নিশ্চিত করতে বিবিডিসি আপনার সঙ্গে যোগাযোগ করবে।'}</p></div>}
    {products.length ? <div className="split" style={{ marginTop: 24 }}>
      <div className="grid3 feature-shop-grid">{products.map(product => <article key={product.slug} className="card">
        {product.imageUrl && <div className="card-img"><SmartImage src={product.imageUrl} alt={titleOf(lang, product)} /></div>}
        <div className="card-body"><span className="tag">{meta(product).category || 'BBDC'}</span><h3>{titleOf(lang, product)}</h3>
          <p><strong>{money(product.price)}</strong>{product.stock !== undefined && <span className="muted"> · {en ? 'Stock' : 'মজুত'}: {product.stock}</span>}</p>
          <div className="feature-quantity"><button type="button" className="btn btn-outline btn-sm" aria-label="Decrease quantity" onClick={() => setCart({ ...cart, [product.slug]: Math.max(0, (cart[product.slug] || 0) - 1) })}>-</button><strong>{cart[product.slug] || 0}</strong><button type="button" className="btn btn-outline btn-sm" aria-label="Increase quantity" onClick={() => setCart({ ...cart, [product.slug]: (cart[product.slug] || 0) + 1 })}>+</button></div>
        </div></article>)}</div>
      <aside className="sidebar"><form className="card feature-form" onSubmit={onOrder}><div className="card-body">
        <h2>{en ? 'Place order' : 'অর্ডার করুন'}</h2>
        {cartItems.length ? cartItems.map(item => <p key={item.productSlug}>{item.title} × {item.quantity} <strong>{money(item.price * item.quantity)}</strong></p>) : <p className="muted">{en ? 'Your cart is empty.' : 'আপনার কার্ট খালি।'}</p>}
        <p><strong>{en ? 'Total' : 'মোট'}: {money(total)}</strong></p>
        <label>{en ? 'Your name' : 'আপনার নাম'} *</label><input required name="name" className="field" autoComplete="name" />
        <label>{en ? 'Phone' : 'ফোন'} *</label><input required name="phone" className="field" autoComplete="tel" type="tel" />
        <label>Email</label><input name="email" className="field" autoComplete="email" type="email" />
        <label>{en ? 'Delivery address' : 'ডেলিভারি ঠিকানা'} *</label><textarea required name="address" className="field feature-textarea" rows="3" />
        <label>{en ? 'Preferred payment' : 'পছন্দের পেমেন্ট'}</label>
        <select name="paymentMethod" className="field" defaultValue="cash-on-delivery">
          <option value="cash-on-delivery">{en ? 'Cash on delivery' : 'ডেলিভারিতে নগদ'}</option>
          <option value="bkash">bKash</option>
          <option value="nagad">Nagad</option>
          <option value="rocket">Rocket</option>
          <option value="card">{en ? 'Card' : 'কার্ড'}</option>
        </select>
        <label>{en ? 'Order note' : 'অর্ডার নোট'}</label><textarea name="note" className="field feature-textarea" rows="2" />
        {error && <p role="alert" className="feature-error">{error}</p>}
        <button className="btn btn-primary" style={{ width: '100%', marginTop: 16 }} disabled={submitting}>{submitting ? (en ? 'Placing order...' : 'অর্ডার হচ্ছে...') : (en ? 'Place order' : 'অর্ডার করুন')}</button>
        <p className="muted" style={{ fontSize: 13, marginTop: 12 }}>{en ? 'No payment is taken on this page. BBDC confirms your order, delivery and payment with you first.' : 'এই পাতায় কোনো পেমেন্ট নেওয়া হয় না। বিবিডিসি প্রথমে আপনার অর্ডার, ডেলিভারি ও পেমেন্ট আপনার সঙ্গে নিশ্চিত করে।'}</p>
      </div></form></aside>
    </div> : <EmptyState en={en} image={IMG.shop} altEn={IMG_ALT.livelihood[0]} altBn={IMG_ALT.livelihood[1]} titleEn={loaded ? 'No product is published right now.' : 'Loading products...'} titleBn={loaded ? 'এখন কোনো পণ্য প্রকাশিত নেই।' : 'পণ্য লোড হচ্ছে...'} textEn="BBDC products will appear here when they are published." textBn="বিবিডিসি পণ্য প্রকাশিত হলে এখানে দেখা যাবে।" />}
  </div>
}
