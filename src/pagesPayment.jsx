import { useEffect, useState } from 'react'
import { useSite } from './context.jsx'
import { Icon } from './components.jsx'
import { hrefFor } from './site.js'
import { getDonationStatus } from './api.js'
import { normalizePaymentStatus, paymentStatusCopy } from './payment.js'

// Payment return and status page. The status shown as paid, failed or
// cancelled comes only from BBDC verification by invoice number; a status
// in the return link on its own is never presented as confirmed.
export function PaymentStatusPage() {
  const { lang } = useSite(); const en = lang !== 'bn'
  const params = new URLSearchParams(window.location.search)
  const invoice = params.get('invoice') || params.get('invoice_number') || ''
  const hinted = normalizePaymentStatus(params.get('payment') || params.get('status') || '')
  const [state, setState] = useState(invoice ? 'checking' : (hinted === 'failed' || hinted === 'cancelled' ? hinted : 'unverified'))
  const [detail, setDetail] = useState(null)
  const [checks, setChecks] = useState(0)

  useEffect(() => {
    if (!invoice) return undefined
    let active = true
    let timer
    let attempts = 0
    const check = () => {
      getDonationStatus(invoice)
        .then((data) => {
          if (!active) return
          const donation = data.donation || data
          const status = normalizePaymentStatus(donation.status)
          setDetail(donation)
          setState(status)
          attempts += 1
          setChecks(attempts)
          if (status === 'pending' && attempts < 6) timer = setTimeout(check, 3000)
        })
        .catch(() => { if (active) setState('unverified') })
    }
    check()
    return () => { active = false; clearTimeout(timer) }
  }, [invoice])

  const copy = paymentStatusCopy(lang, state)
  const icon = state === 'paid' ? 'check' : state === 'pending' || state === 'checking' ? 'moon' : 'shield'
  return <div className="section gsap-item">
    <div className="card feature-form feature-narrow" style={{ marginInline: 'auto' }}><div className="card-body" style={{ textAlign: 'center' }}>
      <span className="eyebrow">{en ? 'Donation payment' : 'অনুদানের পেমেন্ট'}</span>
      <div aria-hidden="true" style={{ margin: '12px auto', color: state === 'paid' ? '#0E9877' : '#0b1e3a' }}><Icon name={icon} size={44} /></div>
      <h1 aria-live="polite">{copy.title}</h1>
      <p className="lead" style={{ marginInline: 'auto' }}>{copy.body}</p>
      {invoice && <p className="muted">{en ? 'Invoice' : 'ইনভয়েস'}: <strong>{invoice}</strong></p>}
      {detail?.amount && <p className="muted">{en ? 'Amount' : 'পরিমাণ'}: <strong>BDT {Number(detail.amount).toLocaleString('en-US')}</strong></p>}
      {state === 'paid' && detail?.receiptNumber && <p className="muted">{en ? 'Receipt' : 'রসিদ'}: <strong>{detail.receiptNumber}</strong></p>}
      {state === 'pending' && checks >= 6 && <p className="muted">{en ? 'Still pending. Please keep your invoice number and contact BBDC if it does not change.' : 'এখনও অপেক্ষমাণ। ইনভয়েস নম্বরটি রেখে দিন, অবস্থা না বদলালে বিবিডিসির সঙ্গে যোগাযোগ করুন।'}</p>}
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 24 }}>
        {(state === 'failed' || state === 'cancelled') && <a className="btn btn-primary" href={hrefFor('/donate')}>{en ? 'Try donating again' : 'আবার দান করার চেষ্টা করুন'}</a>}
        {state === 'paid' && <a className="btn btn-primary" href={hrefFor('/programmes')}>{en ? 'See what your gift supports' : 'আপনার উপহার যা সহায়তা করে দেখুন'}</a>}
        {(state === 'pending' || state === 'unverified') && <a className="btn btn-primary" href={hrefFor('/contact')}>{en ? 'Contact BBDC' : 'বিবিডিসির সঙ্গে যোগাযোগ করুন'}</a>}
        <a className="btn btn-outline" href={hrefFor('/')}>{en ? 'Go to home' : 'হোমে যান'}</a>
      </div>
    </div></div>
  </div>
}
