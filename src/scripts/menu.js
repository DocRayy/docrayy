import gsap from 'gsap'

export function initMenu(toggleBtn, closeBtn, overlay) {
  let isOpen = false
  let focusBeforeOpen = null

  const links = overlay.querySelectorAll('[data-menu-link]')
  const lenis = window.__lenis

  const openMenu = () => {
    if (isOpen) return
    isOpen = true
    focusBeforeOpen = document.activeElement

    overlay.classList.add('pointer-events-auto')
    overlay.setAttribute('aria-hidden', 'false')
    toggleBtn.setAttribute('aria-expanded', 'true')

    if (lenis) lenis.stop()

    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline()
      tl.to(overlay, { opacity: 1, duration: 0.5, ease: 'power2.inOut' })
      tl.from(
        links,
        {
          y: 100,
          opacity: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out',
        },
        0.2
      )
    })

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      overlay.style.opacity = '1'
    }

    closeBtn.focus()
  }

  const closeMenu = () => {
    if (!isOpen) return
    isOpen = false

    overlay.setAttribute('aria-hidden', 'true')
    toggleBtn.setAttribute('aria-expanded', 'false')

    if (lenis) lenis.start()

    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.inOut',
        onComplete: () => {
          overlay.classList.remove('pointer-events-auto')
        },
      })
    })

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      overlay.style.opacity = '0'
      overlay.classList.remove('pointer-events-auto')
    }

    if (focusBeforeOpen) {
      focusBeforeOpen.focus()
      focusBeforeOpen = null
    }
  }

  toggleBtn.addEventListener('click', openMenu)
  closeBtn.addEventListener('click', closeMenu)

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      closeMenu()
    }
  })

  links.forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu()
    })
  })

  // Focus trap
  overlay.addEventListener('keydown', (e) => {
    if (!isOpen || e.key !== 'Tab') return

    const focusable = overlay.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  })
}
