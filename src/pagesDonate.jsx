import { useSite, pick } from './context.jsx'
import { DONATION_PAGES, REGISTRATION } from './data.js'
import { DonateWidget, DonateSummary, Faq, Icon, SmartImage, t } from './components.jsx'
import { hrefFor } from './site.js'

export function DonationCategoryPage({ slug }) {
  const { lang } = useSite()
  const u = t(null, lang)
  const en = lang !== 'bn'
  const page = DONATION_PAGES.find(item => item.slug === slug || item.legacy === slug)
  if (!page) {
    return <div className="section gsap-item"><h1>{en ? 'Donation page not found' : 'অনুদানের পাতা পাওয়া যায়নি'}</h1><a className="btn btn-primary" href={hrefFor('/donate')}>{u.donate}</a></div>
  }
  const title = pick(lang, page.en, page.bn)
  const otherPages = DONATION_PAGES.filter(item => item.slug !== page.slug)
  const faqs = en ? [
    ['Where does my gift go?', `Your gift on this page is recorded for ${page.en} and submitted to the matching BBDC fund.`],
    ['Is my payment secure?', 'Staging test payment is connected through PayStation sandbox. Live payment activates after BBDC approval and production credentials.'],
    ['Can I give every month?', 'Yes. Choose monthly giving in the donation form on this page.'],
    ['Can I choose another category?', 'Yes. Use the other donation categories below. Each category has its own page, like the current WordPress donation products.'],
  ] : [
    ['আমার উপহার কোথায় যাবে?', `এই পাতায় আপনার উপহার ${page.bn} এর জন্য রেকর্ড করা হবে এবং মিল থাকা বিবিডিসি তহবিলে জমা হবে।`],
    ['আমার পেমেন্ট কি নিরাপদ?', 'PayStation sandbox দিয়ে স্টেজিং টেস্ট পেমেন্ট যুক্ত আছে। বিবিডিসির অনুমোদন ও প্রোডাকশন ক্রেডেনশিয়ালের পর লাইভ পেমেন্ট চালু হবে।'],
    ['আমি কি প্রতি মাসে দিতে পারি?', 'হ্যাঁ। এই পাতার অনুদান ফর্মে মাসিক অনুদান বেছে নিন।'],
    ['আমি কি অন্য বিভাগ বেছে নিতে পারি?', 'হ্যাঁ। নিচের অন্য অনুদানের বিভাগগুলো ব্যবহার করুন। প্রতিটি বিভাগের নিজস্ব পাতা আছে, বর্তমান WordPress অনুদান পণ্যের মতো।'],
  ]
  return <div className="section donation-page">
    <div className="detail-meta"><a href={hrefFor('/donate')}>← {u.donate}</a><span className="tag">BBDC</span></div>
    <div className="donation-hero">
      <div className="donation-hero-copy">
        <span className="eyebrow">{en ? 'Donation category' : 'অনুদানের বিভাগ'}</span>
        <h1>{title}</h1>
        <p className="lead">{pick(lang, page.desc_en, page.desc_bn)}</p>
        <p>{pick(lang, page.body_en, page.body_bn)}</p>
        <div className="trust-row">
          <span className="trust-badge"><Icon name="shield" size={16} /> {en ? 'Secure checkout' : 'নিরাপদ চেকআউট'}</span>
          <span className="trust-badge"><Icon name="heart" size={16} /> {title}</span>
          <span className="trust-badge"><Icon name="check" size={16} /> {REGISTRATION}</span>
        </div>
      </div>
      <div className="donation-hero-img"><SmartImage src={page.img} alt={title} style={{ height: 420, borderRadius: 10, objectPosition: 'center 35%' }} /></div>
    </div>

    <div className="split donation-split">
      <div>
        <div className="card donation-page-card"><div className="card-body">
          <h2>{en ? 'What your gift supports' : 'আপনার উপহার যা সহায়তা করে'}</h2>
          <ul className="tick-list">{(en ? page.bullets_en : page.bullets_bn).map(item => <li key={item}>{item}</li>)}</ul>
          <h2 style={{ marginTop: 28 }}>{en ? 'Transparency' : 'স্বচ্ছতা'}</h2>
          <p className="muted">{en ? 'BBDC records donations in its backend by fund and publishes programme and campaign updates on this site. No raised total is shown on this page unless BBDC has verified it for publication.' : 'বিবিডিসি তহবিল অনুযায়ী ব্যাকএন্ডে অনুদান রেকর্ড করে এবং এই সাইটে কর্মসূচি ও প্রচারণার আপডেট প্রকাশ করে। বিবিডিসি প্রকাশের জন্য যাচাই না করলে এই পাতায় কোনো সংগৃহীত মোট দেখানো হয় না।'}</p>
          <p className="muted">{u.paymentNote}</p>
        </div></div>
        <div className="faq-sec">
          <span className="eyebrow">{en ? 'FAQ' : 'সাধারণ প্রশ্ন'}</span>
          <h2 style={{ textAlign: 'center' }}>{en ? 'Questions about this gift' : 'এই উপহার নিয়ে প্রশ্ন'}</h2>
          <div className="faq-list">{faqs.map(([q, a], i) => <Faq key={q} q={q} a={a} defaultOpen={i === 0} />)}</div>
        </div>
      </div>
      <aside className="sidebar donation-sidebar">
        <div className="donate-panel"><DonateWidget lockedFund={page.fund} categoryLabel={title} /></div>
        <DonateSummary categoryLabel={title} />
      </aside>
    </div>

    <h2 style={{ marginTop: 48 }}>{en ? 'Other donation categories' : 'অন্য অনুদানের বিভাগ'}</h2>
    <p className="lead">{en ? 'Each category has its own donation page.' : 'প্রতিটি বিভাগের নিজস্ব অনুদানের পাতা আছে।'}</p>
    <div className="fund-grid">
      {otherPages.map(item => <a key={item.slug} className="fund-card donation-page-card" href={hrefFor(`/donate/${item.slug}`)}>
        <span className="fund-card-img"><SmartImage src={item.img} alt={pick(lang, item.en, item.bn)} /></span><span className="fund-icon"><Icon name={item.icon} size={26} /></span>
        <h3>{pick(lang, item.en, item.bn)}</h3>
        <p>{pick(lang, item.desc_en, item.desc_bn)}</p>
        <span className="view-all">{en ? 'Open donation page' : 'অনুদানের পাতা খুলুন'} →</span>
      </a>)}
    </div>
  </div>
}
