import { useEffect } from 'react'

/**
 * Wires up the page-wide cinematic chrome:
 * scroll-reveal, lazy background videos, scroll progress bar,
 * back-to-top button, the film frame counter, and the interactive
 * flourishes (hero parallax, scroll-reactive marquee, focus-reticle cursor).
 *
 * Runs against the whole document after mount, so it works regardless
 * of how the sections are split into components.
 */
export function useCinematicEffects() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const cleanups: Array<() => void> = []

    // ---- scroll reveal ----
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    cleanups.push(() => io.disconnect())

    // ---- in-page anchors: smooth-scroll on every click ----
    // Native `#hash` links do nothing when the URL already points at that hash
    // (e.g. clicking "Contact" a second time). Handling the click ourselves makes
    // every anchor scroll on every click, and re-reads the target's live position
    // so lazy-loaded content below can't leave it landing short.
    const onAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
      const id = a?.getAttribute('href')?.slice(1)
      if (!id) return
      const target = document.getElementById(id)
      if (!target) return
      e.preventDefault()
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      history.pushState(null, '', `#${id}`)
    }
    document.addEventListener('click', onAnchorClick)
    cleanups.push(() => document.removeEventListener('click', onAnchorClick))

    // ---- scroll-spy: highlight the nav link for the section in view ----
    const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.nav-links a[href^="#"]')]
    const linkForSection = new Map<Element, HTMLAnchorElement>()
    navLinks.forEach((a) => {
      const el = document.getElementById(a.getAttribute('href')!.slice(1))
      if (el) linkForSection.set(el, a)
    })
    if (linkForSection.size) {
      // Active link = the last section whose top has scrolled past a line ~35%
      // down the viewport. Position-based (not an IntersectionObserver band) so
      // short sections and link-less sections in between never leave a gap, and
      // positions are re-read live to survive lazy-loaded layout shifts.
      const spied = [...linkForSection.entries()] // [section, link]
      const onSpy = () => {
        const line = window.scrollY + window.innerHeight * 0.35
        let current: HTMLAnchorElement | null = null
        for (const [el, link] of spied) {
          if (el.getBoundingClientRect().top + window.scrollY <= line) current = link
        }
        navLinks.forEach((a) => a.classList.toggle('active', a === current))
      }
      window.addEventListener('scroll', onSpy, { passive: true })
      window.addEventListener('resize', onSpy, { passive: true })
      onSpy()
      cleanups.push(() => {
        window.removeEventListener('scroll', onSpy)
        window.removeEventListener('resize', onSpy)
      })
    }

    // ---- lazy video: load + play near viewport, pause off-screen ----
    const vio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement
          if (e.isIntersecting) {
            if (!reduce) v.play().catch(() => {})
          } else {
            v.pause()
          }
        })
      },
      { rootMargin: '200px 0px' },
    )
    document.querySelectorAll<HTMLVideoElement>('video[data-lazy]').forEach((v) => vio.observe(v))
    cleanups.push(() => vio.disconnect())

    // ---- scroll progress + back to top ----
    const prog = document.getElementById('progress')
    const toTop = document.getElementById('toTop')
    const onScrollUi = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      const p = h > 0 ? (window.scrollY / h) * 100 : 0
      if (prog) prog.style.width = p + '%'
      if (toTop) toTop.classList.toggle('show', window.scrollY > 600)
    }
    window.addEventListener('scroll', onScrollUi, { passive: true })
    onScrollUi()
    cleanups.push(() => window.removeEventListener('scroll', onScrollUi))

    const goTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
    toTop?.addEventListener('click', goTop)
    cleanups.push(() => toTop?.removeEventListener('click', goTop))

    // ---- film frame counter (jumps ahead while scrolling for a film-scrub feel) ----
    const frame = document.getElementById('frame')
    let f = 0
    const pad = (n: number) => String(n).padStart(6, '0')
    const bump = () => {
      f = (f + 7) % 999999
    }
    if (!reduce && frame) {
      const timer = window.setInterval(() => {
        f = (f + 1) % 999999
        frame.textContent = pad(f)
      }, 70)
      window.addEventListener('scroll', bump, { passive: true })
      cleanups.push(() => {
        window.clearInterval(timer)
        window.removeEventListener('scroll', bump)
      })
    } else if (frame) {
      frame.textContent = '000000'
    }

    // ===== interactive flourishes (skipped entirely under reduced-motion) =====
    if (!reduce) {
      // ---- B. marquee reacts to scroll velocity (shear toward scroll direction) ----
      const marquees = document.querySelectorAll<HTMLElement>('.marquee')
      if (marquees.length) {
        let lastY = window.scrollY
        let vel = 0
        let raf = 0
        const onScrollVel = () => {
          const y = window.scrollY
          vel += y - lastY
          lastY = y
        }
        const tick = () => {
          vel *= 0.85 // decay
          const skew = Math.max(-5, Math.min(5, vel * 0.12)) // clamp ±5deg
          marquees.forEach((m) => m.style.setProperty('--mq-skew', skew.toFixed(2) + 'deg'))
          raf = requestAnimationFrame(tick)
        }
        window.addEventListener('scroll', onScrollVel, { passive: true })
        raf = requestAnimationFrame(tick)
        cleanups.push(() => {
          window.removeEventListener('scroll', onScrollVel)
          cancelAnimationFrame(raf)
        })
      }

      // ---- D. focus-reticle cursor (desktop / fine pointer only) ----
      if (finePointer) {
        const dot = document.createElement('div')
        dot.className = 'reticle'
        dot.setAttribute('aria-hidden', 'true')
        document.body.appendChild(dot)
        document.body.classList.add('cursor-on')

        let mx = window.innerWidth / 2
        let my = window.innerHeight / 2
        let rx = mx
        let ry = my
        let raf = 0
        const onMove = (e: PointerEvent) => {
          mx = e.clientX
          my = e.clientY
        }
        const onOver = (e: Event) => {
          const el = e.target as Element
          if (el.closest('a,button,input,.crow,.v-item,.p-card')) dot.classList.add('hot')
        }
        const onOut = (e: Event) => {
          const el = e.target as Element
          if (el.closest('a,button,input,.crow,.v-item,.p-card')) dot.classList.remove('hot')
        }
        const tick = () => {
          rx += (mx - rx) * 0.2
          ry += (my - ry) * 0.2
          dot.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`
          raf = requestAnimationFrame(tick)
        }
        window.addEventListener('pointermove', onMove, { passive: true })
        document.addEventListener('pointerover', onOver, true)
        document.addEventListener('pointerout', onOut, true)
        raf = requestAnimationFrame(tick)
        cleanups.push(() => {
          window.removeEventListener('pointermove', onMove)
          document.removeEventListener('pointerover', onOver, true)
          document.removeEventListener('pointerout', onOut, true)
          cancelAnimationFrame(raf)
          dot.remove()
          document.body.classList.remove('cursor-on')
        })
      }
    }

    return () => cleanups.forEach((fn) => fn())
  }, [])
}
