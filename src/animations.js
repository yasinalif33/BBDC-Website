import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CARD_SELECTOR = [
  '.card', '.prog-card', '.camp-card', '.story-card', '.film-card', '.side-card',
  '.mini-card', '.info-box', '.fund-card', '.take-option', '.donate-panel',
  '.zakat-card', '.gift-card', '.testi-card', '.news-card', '.partner-tile',
  '.tl-item', '.faq', '.info-card', '.trust-badge', '.donation-page-card',
  '.feature-card', '.shop-card', '.quiz-card', '.frame-card',
].join(',')

const HEAD_SELECTOR = '.section-head, .gsap-item > .eyebrow, .gsap-item > h1, .gsap-item > .lead, .donation-hero-copy > *'

function animateBatch(elements) {
  const fresh = elements.filter(el => el && !el.dataset.gsapDone && !el.closest('.blog-marquee, .partners-carousel, .mega-panel, .mobile-menu'))
  if (!fresh.length) return
  fresh.forEach(el => { el.dataset.gsapDone = '1' })
  gsap.set(fresh, { opacity: 0, y: 28 })
  ScrollTrigger.batch(fresh, {
    start: 'top 88%',
    once: true,
    onEnter: batch => gsap.to(batch, {
      opacity: 1,
      y: 0,
      duration: 0.75,
      ease: 'power3.out',
      stagger: 0.08,
      overwrite: true,
      clearProps: 'transform,opacity',
    }),
  })
  // Anything already in view on load should not wait for a scroll event.
  fresh.forEach(el => {
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92) {
      gsap.to(el, { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out', overwrite: true, clearProps: 'transform,opacity' })
    }
  })
}

function countUp(el) {
  if (el.dataset.gsapCounted) return
  const text = el.textContent || ''
  const match = text.replace(/,/g, '').match(/(\d+(?:\.\d+)?)/)
  if (!match) return
  const target = Number(match[1])
  if (!Number.isFinite(target) || target < 10 || target === 2012) return
  el.dataset.gsapCounted = '1'
  const prefix = text.slice(0, text.indexOf(match[1][0]))
  const suffix = text.slice(text.indexOf(match[1][0]) + match[1].length)
  const state = { value: 0 }
  gsap.to(state, {
    value: target,
    duration: 1.4,
    ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    onUpdate: () => { el.textContent = `${prefix}${Math.round(state.value).toLocaleString('en-US')}${suffix}` },
    onComplete: () => { el.textContent = text },
  })
}

export function initAnimations() {
  if (typeof window === 'undefined') return () => {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const ctx = gsap.context(() => {
    document.documentElement.classList.add('gsap-on')

    // Header and utility bar settle in first.
    gsap.from('.utility-bar', { opacity: 0, y: -12, duration: 0.55, ease: 'power2.out', clearProps: 'transform,opacity' })
    gsap.from('.site-header-bar', { opacity: 0, y: -22, duration: 0.75, ease: 'power3.out', delay: 0.08, clearProps: 'transform,opacity' })

    // Home hero entrance timeline.
    const heroBits = gsap.utils.toArray('.hero-photo .hero-pill, .hero-photo h1, .hero-photo-lead, .hero-photo .hero-cta > *')
    if (heroBits.length) {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from(heroBits, { opacity: 0, y: 34, duration: 0.9, stagger: 0.12, clearProps: 'transform,opacity' })
      gsap.to('.hero-photo', {
        backgroundPosition: '50% 62%',
        ease: 'none',
        scrollTrigger: { trigger: '.hero-photo', start: 'top top', end: 'bottom top', scrub: true },
      })
    }

    // Interior page headings and section headings.
    animateBatch(gsap.utils.toArray(HEAD_SELECTOR))

    // Cards and panels all over the site, staggered as they enter.
    animateBatch(gsap.utils.toArray(CARD_SELECTOR))

    // Footer and newsletter reveal.
    animateBatch(gsap.utils.toArray('.newsletter-strip, footer.site .foot-grid > div, footer.site .foot-bottom'))

    // Subtle image parallax inside cards and detail heroes. Transform only.
    gsap.utils.toArray('.card-img img, .donation-hero-img img, .about-photo img, .vol-cta-img img').forEach(img => {
      gsap.fromTo(img, { scale: 1.06, y: -8 }, {
        scale: 1.06,
        y: 8,
        ease: 'none',
        scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })

    // Video section gentle scale-in.
    gsap.utils.toArray('.video-player, .video-section, .feature-video-thumb').forEach(el => {
      if (el.dataset.gsapDone) return
      el.dataset.gsapDone = '1'
      gsap.from(el, {
        opacity: 0,
        scale: 0.97,
        y: 24,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })

    // Stats count up where a plain number is present.
    gsap.utils.toArray('.ib-value, .stat-value').forEach(countUp)

    // Button and nav micro-interactions. Pointer only, transform only.
    if (window.matchMedia('(hover: hover)').matches) {
      gsap.utils.toArray('.btn, .chip, .fund-card, .prog-card, .camp-card, .take-option').forEach(el => {
        el.addEventListener('mouseenter', () => gsap.to(el, { y: -2, duration: 0.22, ease: 'power2.out', overwrite: 'auto' }))
        el.addEventListener('mouseleave', () => gsap.to(el, { y: 0, duration: 0.28, ease: 'power2.out', overwrite: 'auto', clearProps: 'transform' }))
      })
      gsap.utils.toArray('nav.main a, .mega-link').forEach(el => {
        el.addEventListener('mouseenter', () => gsap.fromTo(el, { x: 0 }, { x: 2, duration: 0.18, ease: 'power2.out', overwrite: 'auto' }))
        el.addEventListener('mouseleave', () => gsap.to(el, { x: 0, duration: 0.2, ease: 'power2.out', overwrite: 'auto', clearProps: 'transform' }))
      })
    }
  })

  // API-loaded cards arrive after first paint. Animate new nodes too,
  // without touching the blog marquee or partner carousel tracks.
  let refreshTimer = 0
  const observer = new MutationObserver(mutations => {
    const added = []
    mutations.forEach(m => m.addedNodes.forEach(node => {
      if (node.nodeType !== 1) return
      if (node.matches?.(CARD_SELECTOR)) added.push(node)
      node.querySelectorAll?.(CARD_SELECTOR).forEach(el => added.push(el))
      node.querySelectorAll?.('.ib-value, .stat-value').forEach(countUp)
    }))
    if (added.length) {
      animateBatch(added)
      window.clearTimeout(refreshTimer)
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120)
    }
  })
  observer.observe(document.body, { childList: true, subtree: true })

  const onLoad = () => ScrollTrigger.refresh()
  window.addEventListener('load', onLoad)

  return () => {
    observer.disconnect()
    window.removeEventListener('load', onLoad)
    window.clearTimeout(refreshTimer)
    ctx.revert()
    ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    document.documentElement.classList.remove('gsap-on')
  }
}
