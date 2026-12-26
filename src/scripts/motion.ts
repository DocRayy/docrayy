import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function initMotion() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.dataset.smoothReady = 'true'
    window.dispatchEvent(new CustomEvent('smooth-scroll:ready'))
    return
  }

  gsap.registerPlugin(ScrollTrigger)

  const lenis = new Lenis({
    anchors: true,
    lerp: 0.1,
    duration: 1.2,
    smoothWheel: true,
  })

  lenis.on('scroll', ScrollTrigger.update)

  const tick = (time: number) => {
    lenis.raf(time * 1000)
  }

  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  // @ts-ignore
  window.__lenis = lenis

  // Sync scroll progress bar if exists
  const bar = document.querySelector<HTMLElement>('.scroll-progress')
  if (bar) {
    lenis.on('scroll', () => {
      const progress = lenis.limit > 0 ? lenis.scroll / lenis.limit : 0
      bar.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`
    })
  }

  // Handle hash links
  document.addEventListener('click', (e) => {
    const anchor = (e.target as Element).closest('a[href^="#"]')
    if (!anchor) return
    const hash = anchor.getAttribute('href')
    if (!hash || hash === '#') return
    const target = document.querySelector(hash)
    if (!target) return
    e.preventDefault()
    lenis.scrollTo(target, { offset: -96, duration: 1.4 })
  })

  const markReady = () => {
    document.documentElement.dataset.smoothReady = 'true'
    window.dispatchEvent(new CustomEvent('smooth-scroll:ready'))
  }

  if (document.documentElement.classList.contains('intro')) {
    lenis.stop()
    window.addEventListener(
      'smooth-scroll:ready',
      () => {
        lenis.start()
        document.documentElement.dataset.smoothReady = 'true'
      },
      { once: true },
    )
  } else {
    markReady()
  }

  // Helper for reveal and parallax
  const setupHelpers = () => {
    const ctx = gsap.context(() => {
      // Reveal
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 30,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        })
      })

      // Parallax
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0.1')
        gsap.to(el, {
          y: (i, target) => -ScrollTrigger.maxScroll(window) * speed,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })

      // Word-by-word scrub reveal (About Me)
      gsap.utils.toArray<HTMLElement>('[data-scrub-words]').forEach((el) => {
        const text = el.textContent || ''
        const keywords = [
          'Software Engineering Technology',
          'Politeknik Negeri Batam',
          'detail-oriented',
          'responsible',
          'integrity',
          'discipline',
          'adaptable',
          'collaborative',
        ]
        
        let html = text
        keywords.forEach((keyword) => {
          const regex = new RegExp(`\\b(${keyword})\\b`, 'gi')
          html = html.replace(regex, '<em class="font-accent italic not-italic text-heading">$1</em>')
        })
        
        el.innerHTML = html
        
        const textNodes: Text[] = []
        const walk = (node: Node) => {
          if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) {
            textNodes.push(node as Text)
          } else {
            node.childNodes.forEach(walk)
          }
        }
        walk(el)
        
        textNodes.forEach((node) => {
          const words = (node.textContent || '').split(' ')
          const parent = node.parentNode!
          words.forEach((word, i) => {
            if (!word) return
            const span = document.createElement('span')
            span.textContent = word
            span.style.display = 'inline-block'
            parent.insertBefore(span, node)
            if (i < words.length - 1) {
              parent.insertBefore(document.createTextNode(' '), node)
            }
          })
          parent.removeChild(node)
        })
        
        const spans = el.querySelectorAll('span')
        gsap.from(spans, {
          autoAlpha: 0,
          y: 20,
          stagger: { each: 0.05, from: 'start' },
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'top 20%',
            scrub: 1,
          },
        })
      })

      // Stats counter animation
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count || 0)
        const suffix = el.dataset.suffix || ''
        gsap.from(el, {
          duration: 2,
          snap: { text: Number },
          onUpdate() {
            el.textContent = Math.floor(Number(el.textContent) || 0) + suffix
          },
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
            onEnter() {
              gsap.fromTo(
                el,
                { text: 0 },
                {
                  text: target,
                  duration: 2,
                  snap: { text: Number },
                  onUpdate() {
                    el.textContent = Math.floor(Number(el.textContent) || 0) + suffix
                  },
                }
              )
            },
          },
        })
      })

      // Photo collage with different parallax speeds
      gsap.utils.toArray<HTMLElement>('[data-photo-collage]').forEach((el, i) => {
        const speed = parseFloat(el.dataset.speed || String((i % 3) * 0.15))
        gsap.to(el, {
          y: (i, target) => -ScrollTrigger.maxScroll(window) * speed,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })
    })

    return ctx
  }

  let ctx = setupHelpers()

  const cleanup = () => {
    ctx.revert()
    gsap.ticker.remove(tick)
    lenis.destroy()
    // @ts-ignore
    window.__lenis = undefined
  }

  window.addEventListener('astro:before-swap', cleanup, { once: true })
  window.addEventListener('pagehide', cleanup, { once: true })

  window.addEventListener('layout:refresh', () => {
    lenis.resize()
    ScrollTrigger.refresh()
  })
}
