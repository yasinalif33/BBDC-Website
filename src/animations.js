import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CARD_SELECTOR = [
  '.card', '.prog-card', '.camp-card', '.story-card', '.film-card', '.side-card',
  '.mini-card', '.info-box', '.fund-card', '.take-option', '.donate-panel',
  '.zakat-card', '.gift-card', '.testi-card', '.news-card', '.trust-badge',
  '.donation-page-card', '.feature-card', '.shop-card', '.quiz-card',
  '.frame-card', '.info-card', '.faq',
].join(',')

const ICON_SELECTOR = '.prog-icon, .fund-icon, .to-icon, .camp-top svg, .trust-badge svg, .info-card svg'
const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches
const smallScreen = () => window.matchMedia('(max-width: 760px)').matches

function isExcluded(el) {
  return !el || el.closest('.blog-marquee, .partners-carousel, .mega-panel, .mobile-menu')
}

function animateBatch(elements, options = {}) {
  const fresh = [...new Set(elements)].filter(el => el && !el.dataset.gsapDone && !isExcluded(el))
  if (!fresh.length) return []
  fresh.forEach(el => {
    el.dataset.gsapDone = '1'
    if (el.matches(CARD_SELECTOR)) el.classList.add('gsap-card')
  })
  const distance = smallScreen() ? 18 : 34
  gsap.set(fresh, {
    opacity: 0,
    y: distance,
    rotateX: smallScreen() ? 0 : 5,
    scale: 0.985,
    filter: smallScreen() ? 'blur(0px)' : 'blur(5px)',
    transformPerspective: 900,
    transformOrigin: '50% 100%',
  })
  const reveal = batch => {
    gsap.to(batch, {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      filter: 'blur(0px)',
      duration: options.duration || 0.92,
      ease: 'expo.out',
      stagger: { each: 0.075, from: 'start' },
      overwrite: 'auto',
      clearProps: 'transform,opacity,filter,transformPerspective,transformOrigin',
      onStart: () => {
        batch.forEach(el => {
          const icons = el.querySelectorAll?.(ICON_SELECTOR)
          if (icons?.length) {
            gsap.fromTo(icons, { scale: 0.72, rotate: -8, opacity: 0 }, {
              scale: 1, rotate: 0, opacity: 1, duration: 0.72, ease: 'back.out(1.9)',
              stagger: 0.05, overwrite: 'auto', clearProps: 'transform,opacity',
            })
          }
        })
      },
    })
  }
  ScrollTrigger.batch(fresh, { start: 'top 90%', once: true, onEnter: reveal })
  const inView = fresh.filter(el => el.getBoundingClientRect().top < window.innerHeight * 0.94)
  if (inView.length) reveal(inView)
  return fresh
}

function animateHeadings(scope = document) {
  const heads = gsap.utils.toArray('.section-head', scope).filter(el => !el.dataset.gsapHead && !isExcluded(el))
  heads.forEach(head => {
    head.dataset.gsapHead = '1'
    const eyebrow = head.querySelector('.eyebrow')
    const title = head.querySelector('h2, h1')
    const viewAll = head.querySelector('.view-all')
    const tl = gsap.timeline({
      scrollTrigger: { trigger: head, start: 'top 88%', once: true },
      defaults: { ease: 'expo.out' },
    })
    if (eyebrow) {
      tl.fromTo(eyebrow, { opacity: 0, x: -18, '--line-scale': 0 }, {
        opacity: 1, x: 0, '--line-scale': 1, duration: 0.72, clearProps: 'transform,opacity',
      }, 0)
    }
    if (title) {
      tl.fromTo(title, { opacity: 0, y: 34, clipPath: 'inset(0 0 100% 0)', filter: smallScreen() ? 'blur(0px)' : 'blur(6px)' }, {
        opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)', filter: 'blur(0px)',
        duration: 1.02, clearProps: 'transform,opacity,clipPath,filter',
      }, 0.08)
    }
    if (viewAll) {
      tl.fromTo(viewAll, { opacity: 0, x: 22 }, {
        opacity: 1, x: 0, duration: 0.72, clearProps: 'transform,opacity',
      }, 0.22)
    }
  })

  const interiors = gsap.utils.toArray('.gsap-item > .eyebrow, .gsap-item > h1, .gsap-item > .lead, .donation-hero-copy > *', scope)
    .filter(el => !el.dataset.gsapIntro && !isExcluded(el))
  interiors.forEach((el, i) => {
    el.dataset.gsapIntro = '1'
    gsap.fromTo(el, {
      opacity: 0,
      y: 30,
      clipPath: el.tagName === 'H1' ? 'inset(0 0 100% 0)' : 'inset(0 0 0% 0)',
      filter: smallScreen() ? 'blur(0px)' : 'blur(5px)',
    }, {
      opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)', filter: 'blur(0px)',
      duration: 0.96, delay: Math.min(i, 5) * 0.09, ease: 'expo.out',
      clearProps: 'transform,opacity,clipPath,filter',
    })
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
  const numberStart = text.replace(/,/g, '').indexOf(match[1])
  const prefix = text.slice(0, numberStart)
  const suffix = text.slice(numberStart + match[1].length)
  const state = { value: 0 }
  gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
    .to(state, {
      value: target,
      duration: 1.55,
      ease: 'power4.out',
      onUpdate: () => { el.textContent = `${prefix}${Math.round(state.value).toLocaleString('en-US')}${suffix}` },
      onComplete: () => { el.textContent = text },
    })
    .fromTo(el, { scale: 1 }, { scale: 1.045, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out', clearProps: 'transform' }, '-=0.12')
}

function addPointerFx(elements, cleanups) {
  if (!finePointer() || smallScreen()) return
  ;[...new Set(elements)].filter(el => el && !el.dataset.gsapPointer && !isExcluded(el)).forEach(el => {
    el.dataset.gsapPointer = '1'
    el.classList.add('gsap-card')
    const rotateXTo = gsap.quickTo(el, 'rotationX', { duration: 0.45, ease: 'power3.out' })
    const rotateYTo = gsap.quickTo(el, 'rotationY', { duration: 0.45, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })
    gsap.set(el, { transformPerspective: 950, transformStyle: 'preserve-3d' })
    const onMove = event => {
      const rect = el.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width
      const py = (event.clientY - rect.top) / rect.height
      el.style.setProperty('--mx', `${px * 100}%`)
      el.style.setProperty('--my', `${py * 100}%`)
      rotateYTo((px - 0.5) * 5.5)
      rotateXTo((0.5 - py) * 5.5)
      yTo(-5)
    }
    const onLeave = () => { rotateXTo(0); rotateYTo(0); yTo(0) }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    cleanups.push(() => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      gsap.set(el, { clearProps: 'transform,transformPerspective,transformStyle' })
    })
  })
}

function addMagnetic(elements, cleanups) {
  if (!finePointer() || smallScreen()) return
  ;[...new Set(elements)].filter(el => el && !el.dataset.gsapMagnetic && !el.closest('.mega-panel, .mobile-menu')).forEach(el => {
    el.dataset.gsapMagnetic = '1'
    const xTo = gsap.quickTo(el, 'x', { duration: 0.38, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.38, ease: 'power3.out' })
    const scaleTo = gsap.quickTo(el, 'scale', { duration: 0.38, ease: 'power3.out' })
    const onMove = event => {
      const rect = el.getBoundingClientRect()
      xTo((event.clientX - rect.left - rect.width / 2) * 0.16)
      yTo((event.clientY - rect.top - rect.height / 2) * 0.22 - 2)
      scaleTo(1.025)
    }
    const onLeave = () => { xTo(0); yTo(0); scaleTo(1) }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    cleanups.push(() => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      gsap.set(el, { clearProps: 'transform' })
    })
  })
}

export function initAnimations() {
  if (typeof window === 'undefined') return () => {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const cleanups = []
  let progressBar = null
  let amountObserver = null

  const ctx = gsap.context(() => {
    document.documentElement.classList.add('gsap-on')

    progressBar = document.createElement('div')
    progressBar.className = 'gsap-progress'
    progressBar.setAttribute('aria-hidden', 'true')
    document.body.appendChild(progressBar)
    gsap.to(progressBar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.25 },
    })

    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .from('.utility-bar', { opacity: 0, y: -16, duration: 0.62, clearProps: 'transform,opacity' }, 0)
      .from('.site-header-bar', { opacity: 0, y: -30, scale: 0.992, duration: 0.92, clearProps: 'transform,opacity' }, 0.08)
      .from('.site-header-bar .logo, .site-header-bar nav.main a, .site-header-bar .actions > *', {
        opacity: 0, y: -12, duration: 0.62, stagger: 0.035, clearProps: 'transform,opacity',
      }, 0.28)

    const hero = document.querySelector('.hero-photo')
    if (hero) {
      const words = gsap.utils.toArray('.hero-photo .hero-word')
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      if (!smallScreen()) tl.fromTo(hero, { backgroundSize: '112% auto' }, { backgroundSize: '104% auto', duration: 2.1, ease: 'power3.out' }, 0)
        .from('.hero-photo .hero-pill', { opacity: 0, y: 22, scale: 0.94, duration: 0.72, clearProps: 'transform,opacity' }, 0.18)
      if (words.length) {
        tl.fromTo(words, { yPercent: 118, rotate: 2.5, opacity: 0, filter: smallScreen() ? 'blur(0px)' : 'blur(7px)' }, {
          yPercent: 0, rotate: 0, opacity: 1, filter: 'blur(0px)', duration: 1.08,
          stagger: 0.075, clearProps: 'transform,opacity,filter',
        }, 0.3)
      } else {
        tl.from('.hero-photo h1', { opacity: 0, y: 42, duration: 1, clearProps: 'transform,opacity' }, 0.3)
      }
      tl.from('.hero-photo-lead', { opacity: 0, y: 30, filter: smallScreen() ? 'blur(0px)' : 'blur(5px)', duration: 0.92, clearProps: 'transform,opacity,filter' }, 0.72)
        .from('.hero-photo .hero-cta > *', { opacity: 0, y: 24, scale: 0.96, duration: 0.78, stagger: 0.1, clearProps: 'transform,opacity' }, 0.88)

      gsap.to(hero, {
        backgroundPosition: '50% 66%',
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero-bottom', {
        y: smallScreen() ? -18 : -46,
        opacity: 0.72,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 35%', scrub: true },
      })
    }

    animateHeadings()
    animateBatch(gsap.utils.toArray(CARD_SELECTOR))
    animateBatch(gsap.utils.toArray('.whatsapp-cta, footer.site .footgrid > div, footer.site .foot-bottom'), { duration: 1.02 })
    addPointerFx(gsap.utils.toArray(CARD_SELECTOR), cleanups)
    addMagnetic(gsap.utils.toArray('.btn, .view-all, .support-link'), cleanups)

    gsap.utils.toArray('.card-img img, .donation-hero-img img, .about-photo img, .vol-cta-img img, .media-photo img').forEach(img => {
      if (isExcluded(img)) return
      gsap.fromTo(img, { scale: 1.1, y: -10 }, {
        scale: 1.1, y: 10, ease: 'none',
        scrollTrigger: { trigger: img.closest('.card, .donation-hero-img, .about-photo, .vol-cta-img, .media-photo') || img, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })

    gsap.utils.toArray('.donation-hero-img').forEach(el => {
      gsap.fromTo(el, { clipPath: 'inset(0 0 0 100% round 10px)', scale: 0.985 }, {
        clipPath: 'inset(0 0 0 0% round 10px)', scale: 1, duration: 1.15, ease: 'expo.out',
        clearProps: 'clipPath,transform',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })

    gsap.utils.toArray('.video-player, .feature-video-player').forEach(el => {
      gsap.fromTo(el, { opacity: 0, scale: 0.955, y: 38, clipPath: 'inset(7% 4% 7% 4% round 14px)' }, {
        opacity: 1, scale: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 10px)',
        duration: 1.12, ease: 'expo.out', clearProps: 'transform,opacity,clipPath',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })
    gsap.utils.toArray('.video-section h2, .video-section .lead, .video-info > *').forEach((el, i) => {
      gsap.from(el, {
        opacity: 0, y: 26, duration: 0.85, delay: Math.min(i, 5) * 0.07, ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    })

    gsap.utils.toArray('.ib-value, .stat-value').forEach(countUp)

    const whatsappCta = document.querySelector('.whatsapp-cta')
    if (whatsappCta) {
      gsap.from('.whatsapp-copy > *:not(.whatsapp-chat), .whatsapp-card > *', {
        opacity: 0, y: 26, duration: 0.82, stagger: 0.06, ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: whatsappCta, start: 'top 84%', once: true },
      })
      gsap.from('.whatsapp-chat-head, .whatsapp-bubble', {
        opacity: 0, y: 22, scale: 0.96, duration: 0.68, stagger: 0.16, ease: 'back.out(1.55)',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: whatsappCta, start: 'top 80%', once: true },
      })
      gsap.to('.whatsapp-chat', {
        y: smallScreen() ? 0 : -10, ease: 'none',
        scrollTrigger: { trigger: whatsappCta, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }

    const marqueeShells = gsap.utils.toArray('.blog-marquee, .partners-carousel')
    if (marqueeShells.length && !smallScreen()) {
      const skewTo = marqueeShells.map(el => gsap.quickTo(el, 'skewX', { duration: 0.45, ease: 'power3.out' }))
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: self => {
          const skew = gsap.utils.clamp(-1.15, 1.15, self.getVelocity() / -900)
          skewTo.forEach(fn => fn(skew))
        },
        onScrubComplete: () => skewTo.forEach(fn => fn(0)),
      })
      let skewTimer = 0
      const resetSkew = () => {
        window.clearTimeout(skewTimer)
        skewTimer = window.setTimeout(() => skewTo.forEach(fn => fn(0)), 140)
      }
      window.addEventListener('scroll', resetSkew, { passive: true })
      cleanups.push(() => { window.clearTimeout(skewTimer); window.removeEventListener('scroll', resetSkew) })
    }

    const onChipClick = event => {
      const chip = event.target.closest?.('.chip, .video-thumb')
      if (!chip) return
      gsap.fromTo(chip, { scale: 0.92 }, { scale: 1, duration: 0.48, ease: 'elastic.out(1, 0.55)', clearProps: 'transform' })
      const summary = document.querySelector('.gift-card')
      if (summary) gsap.fromTo(summary, { scale: 0.992 }, { scale: 1, duration: 0.52, ease: 'back.out(1.7)', clearProps: 'transform' })
    }
    document.addEventListener('click', onChipClick)
    cleanups.push(() => document.removeEventListener('click', onChipClick))

    const amountEl = document.querySelector('.gc-amount')
    if (amountEl) {
      let lastAmount = Number((amountEl.textContent || '').replace(/[^0-9.]/g, '')) || 0
      let tweening = false
      amountObserver = new MutationObserver(() => {
        if (tweening) return
        const next = Number((amountEl.textContent || '').replace(/[^0-9.]/g, '')) || 0
        if (!next || next === lastAmount) return
        const state = { value: lastAmount }
        const exact = amountEl.textContent
        tweening = true
        gsap.to(state, {
          value: next,
          duration: 0.62,
          ease: 'power3.out',
          onUpdate: () => { amountEl.textContent = `৳${Math.round(state.value).toLocaleString('en-US')}` },
          onComplete: () => { amountEl.textContent = exact; lastAmount = next; tweening = false },
        })
      })
      amountObserver.observe(amountEl, { childList: true, characterData: true, subtree: true })
    }

    if (finePointer()) {
      gsap.utils.toArray('nav.main a, .mega-link, footer.site a').forEach(el => {
        if (el.dataset.gsapNavFx) return
        el.dataset.gsapNavFx = '1'
        const xTo = gsap.quickTo(el, 'x', { duration: 0.28, ease: 'power3.out' })
        const onEnter = () => xTo(el.closest('footer.site') ? 4 : 2)
        const onLeave = () => xTo(0)
        el.addEventListener('pointerenter', onEnter)
        el.addEventListener('pointerleave', onLeave)
        cleanups.push(() => {
          el.removeEventListener('pointerenter', onEnter)
          el.removeEventListener('pointerleave', onLeave)
          gsap.set(el, { clearProps: 'transform' })
        })
      })
    }
  })

  let refreshTimer = 0
  const observer = new MutationObserver(mutations => {
    const added = []
    mutations.forEach(m => m.addedNodes.forEach(node => {
      if (node.nodeType !== 1) return
      if (node.matches?.(CARD_SELECTOR)) added.push(node)
      node.querySelectorAll?.(CARD_SELECTOR).forEach(el => added.push(el))
      node.querySelectorAll?.('.ib-value, .stat-value').forEach(countUp)
      if (node.matches?.('.section-head') || node.querySelector?.('.section-head')) animateHeadings(node.parentElement || document)
    }))
    if (added.length) {
      animateBatch(added)
      addPointerFx(added, cleanups)
      addMagnetic(added.flatMap(el => [...el.querySelectorAll?.('.btn, .view-all, .support-link') || []]), cleanups)
      window.clearTimeout(refreshTimer)
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 140)
    }
  })
  observer.observe(document.body, { childList: true, subtree: true })

  const onLoad = () => ScrollTrigger.refresh()
  window.addEventListener('load', onLoad)

  return () => {
    observer.disconnect()
    amountObserver?.disconnect()
    window.removeEventListener('load', onLoad)
    window.clearTimeout(refreshTimer)
    cleanups.splice(0).forEach(fn => { try { fn() } catch {} })
    ctx.revert()
    ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    progressBar?.remove()
    document.documentElement.classList.remove('gsap-on')
  }
}
