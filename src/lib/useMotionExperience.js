import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

const cardGrids = '.destinations-grid, .packages-grid, .services-grid, .moments-grid, .values-grid, .reviews-grid, .highlights-grid, .service-feature-grid, .hotels-grid, .gallery-grid, .about-purpose'
const maskedImages = '.destination-card img, .package-image img, .service-card-image img, .moments-grid img, .hotel-card > img, .gallery-item img'
const parallaxImages = '.about-photo img, .philosophy-main, .detail-hero > img'

export default function useMotionExperience(mainRef, pathname) {
  const lenisRef = useRef(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let dispose = () => {}

    const configure = () => {
      dispose()
      if (!finePointer.matches || reducedMotion.matches) return

      const lenis = new Lenis({
        duration: 1.1,
        anchors: true,
        smoothWheel: true,
        syncTouch: false,
      })
      lenisRef.current = lenis
      const tick = (time) => lenis.raf(time * 1000)
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      const syncScrollLock = () => {
        if (document.body.style.overflow === 'hidden') lenis.stop()
        else lenis.start()
      }
      const bodyObserver = new MutationObserver(syncScrollLock)
      bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['style'] })
      syncScrollLock()

      dispose = () => {
        bodyObserver.disconnect()
        gsap.ticker.remove(tick)
        lenis.off('scroll', ScrollTrigger.update)
        lenis.destroy()
        if (lenisRef.current === lenis) lenisRef.current = null
      }
    }

    configure()
    finePointer.addEventListener('change', configure)
    reducedMotion.addEventListener('change', configure)
    return () => {
      finePointer.removeEventListener('change', configure)
      reducedMotion.removeEventListener('change', configure)
      dispose()
    }
  }, [])

  useLayoutEffect(() => {
    const main = mainRef.current
    if (!main) return undefined

    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)

    const media = gsap.matchMedia()
    media.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 761px)' }, ({ conditions }) => {
      if (!conditions.motion) return undefined

      const context = gsap.context(() => {
        const entrance = main.querySelectorAll('.page-heading > .eyebrow, .page-heading h1, .page-heading > p, .detail-back, .detail-hero .eyebrow, .detail-hero h1, .detail-hero p, .not-found > .eyebrow, .not-found h1, .not-found p')
        if (entrance.length) {
          gsap.from(entrance, { autoAlpha: 0, y: 32, duration: 0.95, stagger: 0.12, ease: 'power3.out', clearProps: 'all' })
        }

        main.querySelectorAll('section:not(.hero) .eyebrow, section:not(.hero) h2, section:not(.hero) .detail-lead, section:not(.hero) .featured-quote blockquote, section:not(.hero) .section-heading p').forEach((element) => {
          const heading = element.matches('h2')
          gsap.fromTo(element, {
            autoAlpha: 0, y: 28,
            ...(heading ? { clipPath: 'inset(0 0 100% 0)' } : {}),
          }, {
            autoAlpha: 1, y: 0,
            ...(heading ? { clipPath: 'inset(0 0 0% 0)' } : {}),
            duration: conditions.desktop ? 0.9 : 0.65,
            ease: 'power3.out',
            clearProps: 'all',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          })
        })

        main.querySelectorAll(cardGrids).forEach((grid) => {
          const cards = Array.from(grid.children)
          if (!cards.length) return
          gsap.from(cards, {
            autoAlpha: 0,
            y: conditions.desktop ? 34 : 20,
            duration: conditions.desktop ? 0.8 : 0.55,
            stagger: conditions.desktop ? 0.1 : 0.055,
            ease: 'power3.out',
            clearProps: 'all',
            scrollTrigger: { trigger: grid, start: 'top 88%', once: true },
          })
        })

        main.querySelectorAll(maskedImages).forEach((image) => {
          gsap.fromTo(image,
            { clipPath: 'inset(0 0 100% 0)', scale: 1.08 },
            {
              clipPath: 'inset(0 0 0% 0)', scale: 1,
              duration: conditions.desktop ? 1.1 : 0.7,
              ease: 'power3.out', clearProps: 'clipPath,transform',
              scrollTrigger: { trigger: image, start: 'top 92%', once: true },
            })
        })

        if (conditions.desktop) {
          main.querySelectorAll(parallaxImages).forEach((image) => {
            gsap.fromTo(image,
              { yPercent: -4, scale: 1.12 },
              { yPercent: 4, scale: 1.12, ease: 'none', scrollTrigger: { trigger: image.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.8 } })
          })
        }

        const cta = main.querySelector('.final-cta')
        if (cta) {
          gsap.from(cta.querySelectorAll(':scope > div:not(.cta-orbit), :scope > .button'), {
            autoAlpha: 0, y: 26, duration: 0.85, stagger: 0.16, ease: 'power3.out', clearProps: 'all',
            scrollTrigger: { trigger: cta, start: 'top 83%', once: true },
          })
        }
      }, main)

      let refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh())
      const observer = new MutationObserver(() => {
        cancelAnimationFrame(refreshFrame)
        refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh())
      })
      observer.observe(main, { childList: true, subtree: true })
      return () => {
        observer.disconnect()
        cancelAnimationFrame(refreshFrame)
        context.revert()
      }
    })

    return () => media.revert()
  }, [mainRef, pathname])

  return lenisRef
}
