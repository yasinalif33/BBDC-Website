import { useEffect, useState } from 'react'
import { useSite } from './context.jsx'
import { t, Faq, Icon, SmartImage, VideoSection } from './components.jsx'
import { IMG, IMG_ALT, donationPageForFund } from './data.js'
import { hrefFor } from './site.js'
import { formPayload, getPublicFunds, getPublicMedia, getPublicStats, submitForm } from './api.js'

/* Media: videos only, plus a photo gallery. No text articles here, those
   live on the Blog. The video band is the same shared VideoSection the home
   page uses, so both pages show the same player. */
export function MediaPage() {
  const { lang } = useSite(); const en = lang !== 'bn'
  const [photos, setPhotos] = useState([])
  useEffect(() => { getPublicMedia().then(d => setPhotos((d.items || []).filter(photo => !/scaled_1000000020|barb-q-spacial/i.test(photo.filename || photo.url || '')))).catch(() => setPhotos([])) }, [])
  return <>
    <div className="section gsap-item"><h1>{en ? 'Media' : 'মিডিয়া'}</h1><p className="lead">{en ? 'Videos and photos from BBDC.' : 'বিবিডিসির ভিডিও ও ছবি।'}</p></div>
    <VideoSection />
    <div className="section gsap-item"><h2>{en ? 'Photos' : 'ছবি'}</h2>{photos.length > 0 ? <div className="grid3" style={{ marginTop: 20 }}>{photos.slice(0, 24).map(photo => <div key={photo.id}><SmartImage src={photo.url} alt={en ? (photo.altEn || 'BBDC photo') : (photo.altBn || photo.altEn || 'বিবিডিসির ছবি')} style={{ height: 220, borderRadius: 10 }} /></div>)}</div> : <p className="muted">{en ? 'No photo is published right now.' : 'এখন কোনো ছবি প্রকাশিত নেই।'}</p>}</div>
  </>
}
export function VolunteerPage() {
  const { lang } = useSite(); const u = t(null, lang); const en = lang !== 'bn'; const [done, setDone] = useState(false)
  const roles = en ? [['Community drives', 'Help run camps and community events.'], ['Health camps', 'Welcome families and support camp days.'], ['Education', 'Support school kits and awareness sessions.'], ['Food & relief', 'Pack and distribute food and essentials.'], ['Environment', 'Join cleanliness and tree-planting drives.'], ['Media & skills', 'Photos, writing, design or IT help.']] : [['কমিউনিটি ড্রাইভ', 'ক্যাম্প ও কমিউনিটি ইভেন্ট পরিচালনায় সাহায্য।'], ['স্বাস্থ্য ক্যাম্প', 'পরিবারকে স্বাগত জানানো ও ক্যাম্প দিবসে সহায়তা।'], ['শিক্ষা', 'স্কুল কিট ও সচেতনতা সেশনে সহায়তা।'], ['খাদ্য ও ত্রাণ', 'খাদ্য ও প্রয়োজনীয় সামগ্রী প্যাক ও বিতরণ।'], ['পরিবেশ', 'পরিচ্ছন্নতা ও বৃক্ষরোপণ অভিযানে যোগদান।'], ['মিডিয়া ও দক্ষতা', 'ছবি, লেখা, ডিজাইন বা আইটি সহায়তা।']]
  return <div className="section gsap-item"><h1>{u.volunteer}</h1><SmartImage src={IMG.volunteer} alt={en ? IMG_ALT.volunteer[0] : IMG_ALT.volunteer[1]} style={{ height: 340, borderRadius: 10, objectPosition: 'center 38%' }} /><p className="lead">{en ? 'BBDC runs on volunteers. Join a role, learn on the job, and work in your own neighbourhood in Barishal.' : 'বিবিডিসি স্বেচ্ছাসেবকদের উপর চলে। একটি ভূমিকায় যোগ দিন, কাজের মাধ্যমে শিখুন, এবং বরিশালে আপনার নিজের মহল্লায় কাজ করুন।'}</p>
    <div className="grid3 volunteer-roles" style={{ marginTop: 20 }}>{roles.map(([a, b]) => <div key={a} className="card volunteer-role-card"><div className="card-body"><h3>{a}</h3><p className="muted">{b}</p></div></div>)}</div>
    <div className="card" style={{ marginTop: 24 }}><div className="card-body"><h2>{en ? 'Join BBDC' : 'বিবিডিসিতে যোগ দিন'}</h2>{done ? <p className="ok">{en ? 'Thank you, your volunteer application is saved. BBDC will be in touch.' : 'ধন্যবাদ, আপনার স্বেচ্ছাসেবক আবেদন সংরক্ষিত হয়েছে।'}</p> : <form onSubmit={async e => { e.preventDefault(); try { await submitForm('volunteer', formPayload(e.currentTarget)) } catch {} setDone(true) }}><label>{en ? 'Name' : 'নাম'}</label><input required name="name" autoComplete="name" aria-label={en ? 'Name' : 'নাম'} className="field" /><label>{en ? 'Phone / Facebook' : 'ফোন / ফেসবুক'}</label><input required name="contact" autoComplete="tel" aria-label={en ? 'Phone or Facebook' : 'ফোন বা ফেসবুক'} className="field" /><label>{en ? 'Role you are interested in' : 'আগ্রহী ভূমিকা'}</label><select name="role" aria-label={en ? 'Role you are interested in' : 'আগ্রহী ভূমিকা'} className="field">{roles.map(([a]) => <option key={a}>{a}</option>)}</select><label>{en ? 'Tell us briefly why you want to join' : 'কেন যোগ দিতে চান, সংক্ষেপে জানান'}</label><textarea name="reason" aria-label={en ? 'Why you want to join' : 'কেন যোগ দিতে চান'} className="field" rows="4" /><button className="btn btn-primary" style={{ marginTop: 14 }}>{u.join}</button></form>}</div></div>
    <div className="faq-sec"><span className="eyebrow">{en ? 'FAQ' : 'সাধারণ প্রশ্ন'}</span><h2 style={{ textAlign: 'center' }}>{en ? 'Questions about volunteering' : 'স্বেচ্ছাসেবা নিয়ে প্রশ্ন'}</h2><div className="faq-list">
      <Faq q={en ? 'Who can volunteer with BBDC?' : 'বিবিডিসির সঙ্গে কে স্বেচ্ছাসেবক হতে পারেন?'} a={en ? 'Anyone in Barishal who can give time and wants to help neighbours. There is no age limit for most roles, and BBDC welcomes students, professionals and retirees.' : 'বরিশালের যে কেউ যিনি সময় দিতে পারেন এবং প্রতিবেশীদের সাহায্য করতে চান। বেশিরভাগ ভূমিকায় বয়সের সীমা নেই, এবং বিবিডিসি শিক্ষার্থী, পেশাজীবী ও অবসরপ্রাপ্তদের স্বাগত জানায়।'} defaultOpen />
      <Faq q={en ? 'How much time does it take?' : 'কত সময় লাগে?'} a={en ? 'It depends on the role. Some volunteers help at one camp or event, others give a few hours a week. Tell BBDC how much time you have in the form above.' : 'এটি ভূমিকার উপর নির্ভর করে। কেউ একটি ক্যাম্প বা ইভেন্টে সাহায্য করেন, কেউ সপ্তাহে কয়েক ঘণ্টা দেন। উপরের ফর্মে আপনার কত সময় আছে তা জানান।'} />
      <Faq q={en ? 'Do I need experience?' : 'আমার কি অভিজ্ঞতা দরকার?'} a={en ? 'No. BBDC pairs new volunteers with experienced ones, and you learn on the job. If you have a skill to share, such as teaching, photography or IT, mention it in the form.' : 'না। বিবিডিসি নতুন স্বেচ্ছাসেবকদের অভিজ্ঞদের সঙ্গে জুড়ে দেয়, এবং আপনি কাজের মাধ্যমে শিখবেন। যদি আপনার কোনো দক্ষতা থাকে, যেমন পড়ানো, ফটোগ্রাফি বা আইটি, ফর্মে উল্লেখ করুন।'} />
      <Faq q={en ? 'How do I apply?' : 'আমি কীভাবে আবেদন করব?'} a={en ? 'Fill in the Join form on this page, or message BBDC on Facebook. BBDC will be in touch about the next step.' : 'এই পাতায় যোগদানের ফর্মটি পূরণ করুন, অথবা ফেসবুকে বিবিডিসিকে বার্তা পাঠান। বিবিডিসি পরবর্তী ধাপ সম্পর্কে যোগাযোগ করবে।'} />
    </div></div>
  </div>
}
export function TransparencyPage() {
  const { lang } = useSite(); const u = t(null, lang); const en = lang !== 'bn'
  const [funds, setFunds] = useState([]); const [stats, setStats] = useState(null)
  useEffect(() => { getPublicFunds().then(d => setFunds(d.items || [])).catch(() => {}); getPublicStats().then(d => setStats(d.stats || null)).catch(() => {}) }, [])
  return <div className="section gsap-item"><h1>{u.transparency}</h1><SmartImage src={IMG.transparency} alt={en ? IMG_ALT.transparency[0] : IMG_ALT.transparency[1]} style={{ height: 320, borderRadius: 10, objectPosition: 'center 35%' }} /><p className="lead">{en ? 'What BBDC does with gifts, how it reports back, and what to ask before you give.' : 'বিবিডিসি উপহার দিয়ে কী করে, কীভাবে প্রতিবেদন দেয়, এবং দেওয়ার আগে কী জিজ্ঞাসা করবেন।'}</p>
    {stats && <div className="grid3" style={{ marginTop: 20 }}><div className="card"><div className="card-body"><h3>BDT {Number(stats.donationTotal || 0).toLocaleString('en-US')}</h3><p className="muted">{en ? 'Recorded paid donations' : 'রেকর্ড করা পরিশোধিত অনুদান'}</p></div></div><div className="card"><div className="card-body"><h3>{Number(stats.donors || 0).toLocaleString('en-US')}</h3><p className="muted">{en ? 'Registered blood donors' : 'নিবন্ধিত রক্তদাতা'}</p></div></div><div className="card"><div className="card-body"><h3>{Number(stats.volunteers || 0).toLocaleString('en-US')}</h3><p className="muted">{en ? 'Volunteers' : 'স্বেচ্ছাসেবক'}</p></div></div></div>}
    <h2 style={{ marginTop: 32 }}>{en ? 'Funds' : 'তহবিল'}</h2><div className="grid3" style={{ marginTop: 16 }}>{funds.map(fund => <div key={fund.slug} className="card"><div className="card-body"><h3>{en ? fund.nameEn : (fund.nameBn || fund.nameEn)}</h3><a className="btn btn-outline" href={hrefFor(`/donate/${donationPageForFund(fund.slug).slug}`)}>{u.donate}</a></div></div>)}</div>
    <h2 style={{ marginTop: 32 }}>{en ? 'Reporting' : 'প্রতিবেদন'}</h2><ul><li>{en ? 'Every donation is recorded by fund, so BBDC can report how gifts were used.' : 'প্রতিটি অনুদান তহবিল অনুযায়ী রেকর্ড করা হয়, যাতে বিবিডিসি উপহারের ব্যবহার জানাতে পারে।'}</li><li>{en ? 'Activity updates are published as blog posts on this site.' : 'কার্যক্রমের আপডেট এই সাইটে ব্লগ পোস্ট হিসেবে প্রকাশিত হয়।'}</li><li>{en ? 'Questions about a donation can be sent through the Contact page or Facebook.' : 'অনুদান নিয়ে প্রশ্ন যোগাযোগ পাতা বা ফেসবুকের মাধ্যমে পাঠানো যায়।'}</li></ul>
  </div>
}
export function ContactPage() {
  const { lang } = useSite(); const u = t(null, lang); const en = lang !== 'bn'; const [done, setDone] = useState(false)
  const faqs = en ? [
    ['What is BBDC?', 'BBDC is a volunteer-led organisation in Barishal, Bangladesh, working since 2012 on health, education, food relief, livelihoods and more.'],
    ['Is BBDC registered?', 'Yes. BBDC is a registered volunteer organisation, Registration No: Bari - 1836/17.'],
    ['How can I volunteer?', 'Fill in the Join form on this site, or message BBDC on Facebook. Volunteers work in Barishal in health camps, education, food distribution and community events.'],
    ['How are donations used?', 'Donations go to the fund you choose. BBDC records every gift by fund and publishes campaign updates on this site.'],
  ] : [
    ['বিবিডিসি কী?', 'বিবিডিসি বরিশাল, বাংলাদেশের একটি স্বেচ্ছাসেবী সংগঠন, ২০১২ সাল থেকে স্বাস্থ্য, শিক্ষা, খাদ্য ত্রাণ, জীবিকা ও আরও অনেক কিছু নিয়ে কাজ করছে।'],
    ['বিবিডিসি কি নিবন্ধিত?', 'হ্যাঁ। বিবিডিসি একটি নিবন্ধিত স্বেচ্ছাসেবী সংগঠন, নিবন্ধন নং: Bari - 1836/17।'],
    ['আমি কীভাবে স্বেচ্ছাসেবক হতে পারি?', 'এই সাইটে যোগদানের ফর্মটি পূরণ করুন, অথবা ফেসবুকে বিবিডিসিকে বার্তা পাঠান। স্বেচ্ছাসেবকরা বরিশালে স্বাস্থ্য ক্যাম্প, শিক্ষা, খাদ্য বিতরণ ও কমিউনিটি ইভেন্টে কাজ করেন।'],
    ['অনুদান কীভাবে ব্যবহৃত হয়?', 'অনুদান আপনার নির্বাচিত তহবিলে যায়। বিবিডিসি প্রতিটি উপহার তহবিল অনুযায়ী রেকর্ড করে এবং এই সাইটে প্রচারণার আপডেট প্রকাশ করে।'],
  ]
  return <div className="section gsap-item">
    <p className="crumb"><a href={hrefFor('/')}>{u.home}</a> <span>›</span> {u.contact}</p>
    <h1>{en ? 'Contact Us' : 'যোগাযোগ করুন'}</h1>
    <p className="lead">{en ? 'Questions, partnership ideas, or a wish to volunteer? Send BBDC a message, we read every one.' : 'প্রশ্ন, অংশীদারিত্বের ধারণা, বা স্বেচ্ছাসেবক হওয়ার ইচ্ছা? বিবিডিসিকে বার্তা পাঠান, আমরা প্রতিটি বার্তা পড়ি।'}</p>
    <div className="contact-grid">
      <div>
        <h2>{en ? 'Contact Information' : 'যোগাযোগের তথ্য'}</h2>
        <div className="info-cards">
          <a className="info-card" href="https://facebook.com/BBDCaid" target="_blank" rel="noreferrer"><span className="mega-ic"><Icon name="facebook" size={18} /></span><span><b>Facebook</b><i>facebook.com/BBDCaid</i></span></a>
          <a className="info-card" href="https://instagram.com/bbdcaid" target="_blank" rel="noreferrer"><span className="mega-ic"><Icon name="instagram" size={18} /></span><span><b>Instagram</b><i>instagram.com/bbdcaid</i></span></a>
          <div className="info-card"><span className="mega-ic"><Icon name="pin" size={18} /></span><span><b>{en ? 'Barishal, Bangladesh' : 'বরিশাল, বাংলাদেশ'}</b><i>{en ? 'BBDC is rooted in Barishal' : 'বিবিডিসি বরিশালে প্রতিষ্ঠিত'}</i></span></div>
        </div>
        <p className="muted" style={{ marginTop: 16 }}>{en ? 'Partnership enquiries are welcome, use this form and mention your organisation.' : 'অংশীদারিত্বের অনুসন্ধান স্বাগতম, এই ফর্মটি ব্যবহার করুন এবং আপনার সংগঠনের নাম উল্লেখ করুন।'}</p>
      </div>
      <div className="card"><div className="card-body"><h2>{en ? 'Send a Message' : 'বার্তা পাঠান'}</h2><p className="muted">{en ? 'Fill in the form and BBDC will get back to you.' : 'ফর্মটি পূরণ করুন, বিবিডিসি আপনার সঙ্গে যোগাযোগ করবে।'}</p>{done ? <p className="ok">{en ? 'Thank you, your message is saved.' : 'ধন্যবাদ, আপনার বার্তা সংরক্ষিত হয়েছে।'}</p> : <form onSubmit={async e => { e.preventDefault(); try { await submitForm('contact', formPayload(e.currentTarget)) } catch {} setDone(true) }}><label>{en ? 'Full Name' : 'পুরো নাম'}</label><input required name="name" autoComplete="name" aria-label={en ? 'Full Name' : 'পুরো নাম'} className="field" /><div className="form-row"><div><label>Email</label><input required name="email" autoComplete="email" aria-label="Email" type="email" className="field" /></div><div><label>{en ? 'Phone Number' : 'ফোন নম্বর'}</label><input name="phone" autoComplete="tel" aria-label={en ? 'Phone Number' : 'ফোন নম্বর'} type="tel" className="field" placeholder="+880" /></div></div><label>{en ? 'Message' : 'বার্তা'}</label><textarea required name="message" aria-label={en ? 'Message' : 'বার্তা'} className="field" rows="5" /><button className="btn btn-primary" style={{ marginTop: 14 }}>{en ? 'Send Message' : 'বার্তা পাঠান'}</button></form>}</div></div>
    </div>
    <div className="faq-sec"><span className="eyebrow">{en ? 'FAQ' : 'সাধারণ প্রশ্ন'}</span><h2 style={{ textAlign: 'center' }}>{en ? 'Frequently asked questions' : 'প্রায়শই জিজ্ঞাসিত প্রশ্ন'}</h2><p className="muted" style={{ textAlign: 'center' }}>{en ? 'Quick answers to the questions BBDC hears most.' : 'বিবিডিসি সবচেয়ে বেশি শোনা প্রশ্নের সংক্ষিপ্ত উত্তর।'}</p><div className="faq-list">{faqs.map(([q, a], i) => <Faq key={q} q={q} a={a} defaultOpen={i === 0} />)}</div></div>
    <div className="vol-cta"><div className="vol-cta-img"><SmartImage src={IMG.contact} alt={en ? IMG_ALT.contact[0] : IMG_ALT.contact[1]} /><span className="vol-badge">{en ? 'Since 2012' : '২০১২ থেকে'}</span></div><div className="vol-cta-body"><h2>{en ? 'Give your time with BBDC' : 'বিবিডিসির সঙ্গে আপনার সময় দিন'}</h2><p>{en ? 'BBDC runs on volunteers. Join a local team and help where it matters most in Barishal.' : 'বিবিডিসি স্বেচ্ছাসেবকদের উপর চলে। স্থানীয় দলে যোগ দিন এবং বরিশালে যেখানে সবচেয়ে বেশি প্রয়োজন সেখানে সাহায্য করুন।'}</p><ul className="tick-list"><li>{en ? 'Help at health camps and food distributions' : 'স্বাস্থ্য ক্যাম্প ও খাদ্য বিতরণে সাহায্য করুন'}</li><li>{en ? 'Teach and mentor children in Barishal' : 'বরিশালে শিশুদের পড়ান ও পরামর্শ দিন'}</li><li>{en ? 'Share a professional skill with the team' : 'দলের সঙ্গে পেশাগত দক্ষতা ভাগ করুন'}</li><li>{en ? 'Join a local volunteer group near you' : 'কাছের স্থানীয় স্বেচ্ছাসেবক দলে যোগ দিন'}</li></ul><div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}><a href={hrefFor('/volunteer')} className="btn btn-primary">{en ? 'Join BBDC' : 'বিবিডিসিতে যোগ দিন'}</a><a href={hrefFor('/volunteer')} className="btn btn-outline">{en ? 'See what volunteers do' : 'স্বেচ্ছাসেবকরা কী করেন দেখুন'}</a></div></div></div>
  </div>
}

