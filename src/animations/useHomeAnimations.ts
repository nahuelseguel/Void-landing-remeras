import type { RefObject } from 'react'
import { gsap, useGSAP, MOTION_OK } from './gsap'

/** Entrada del hero, parallax y oscurecimiento mientras la capa siguiente lo tapa. */
export function useHeroAnimation(scope: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .fromTo('[data-curtain]', { scaleY: 1 }, { scaleY: 0, duration: 1.1, ease: 'power4.inOut' })
        .from('[data-line]', { yPercent: 110, duration: 1, stagger: 0.14 }, '-=0.5')
        .from('[data-late]', { opacity: 0, y: 20, stagger: 0.15 }, '-=0.4')
      const scrollTrigger = { trigger: scope.current, start: 'top top', end: '+=100%', scrub: true }
      gsap.to('[data-photo]', { yPercent: 8, scale: 1.18, ease: 'none', scrollTrigger })
      gsap.to('[data-shade]', { opacity: 0.8, ease: 'none', scrollTrigger: { ...scrollTrigger } })
    })
  }, { scope })
}

export function useRevealAnimation(scope: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.from('[data-word]', {
        yPercent: 105, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: scope.current, start: 'top 75%', end: 'top 15%', scrub: 0.6 },
      })
    })
    mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
      gsap.fromTo('[data-parallax]', { yPercent: -8 }, {
        yPercent: 8, ease: 'none',
        scrollTrigger: { trigger: scope.current, scrub: true },
      })
    })
  }, { scope })
}
