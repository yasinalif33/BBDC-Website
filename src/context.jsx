import { createContext, useContext, useEffect, useState } from 'react'
import { getPublicSettings } from './api.js'
import { EMPTY_MENU_CONFIG, normalizeMenuConfig } from './menus.js'
import { paymentModeFromSettings } from './payment.js'
const Ctx = createContext(null)
const MENU_CACHE_KEY = 'bbdc-website-menus'
function cachedMenuConfig() {
  try {
    const raw = sessionStorage.getItem(MENU_CACHE_KEY)
    return raw ? normalizeMenuConfig(JSON.parse(raw)) : null
  } catch { return null }
}
export function SiteProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('bbdc-lang') || 'en')
  const [donateFund, setDonateFund] = useState('general')
  // Donation state lives here so the form, the Zakat card ("use this as my
  // gift") and the live gift summary all read and change the same values.
  const [donateAmount, setDonateAmount] = useState(1000)
  const [donateCustom, setDonateCustom] = useState('')
  const [donateType, setDonateType] = useState('one-time')
  const [donatePay, setDonatePay] = useState('bKash')
  // Website menus overlay from Admin. Cached config applies immediately;
  // a fresh copy is fetched once per page load. Any failure keeps defaults.
  const [menuConfig, setMenuConfig] = useState(() => cachedMenuConfig() || EMPTY_MENU_CONFIG)
  const [paymentMode, setPaymentMode] = useState('unknown')
  const [menuReady, setMenuReady] = useState(() => !!cachedMenuConfig())
  useEffect(() => { localStorage.setItem('bbdc-lang', lang); document.documentElement.lang = lang === 'bn' ? 'bn' : 'en' }, [lang])
  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 2500)
    getPublicSettings(controller.signal)
      .then((data) => {
        const config = normalizeMenuConfig(data?.settings?.['website.menus'])
        setMenuConfig(config)
        setPaymentMode(paymentModeFromSettings(data?.settings))
        try { sessionStorage.setItem(MENU_CACHE_KEY, JSON.stringify(config)) } catch {}
      })
      .catch(() => {})
      .finally(() => { clearTimeout(timer); setMenuReady(true) })
    return () => { clearTimeout(timer); controller.abort() }
  }, [])
  return <Ctx.Provider value={{ lang, setLang, donateFund, setDonateFund, donateAmount, setDonateAmount, donateCustom, setDonateCustom, donateType, setDonateType, donatePay, setDonatePay, menuConfig, menuReady, paymentMode }}>{children}</Ctx.Provider>
}
export function useSite() { return useContext(Ctx) }
export function pick(lang, en, bn) { return lang === 'bn' && bn ? bn : en }
