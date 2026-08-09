'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * useScrollReveal — applies fade-up / stagger reveals to a container's
 * [data-reveal] children on scroll. Respects reduced motion.
 *
 * Usage:
 *   const ref = useScrollReveal({ stagger: 0.12, y: 48 })
 *   <div ref={ref}>
 *     <div data-reveal>...</div>
 *   </div>
 */
export function useScrollReveal(options: {
  stagger?: number
  y?: number
  x?: number
  scale?: number
  delay?: number
  start?: string
} = {}) {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.querySelectorAll('[data-reveal]').forEach((node) => {
        ;(node as HTMLElement).style.opacity = '1'
        ;(node as HTMLElement).style.transform = 'none'
      })
      return
    }

    const targets = el.querySelectorAll('[data-reveal]')
    if (!targets.length) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        {
          opacity: 0,
          y: options.y ?? 44,
          x: options.x ?? 0,
          scale: options.scale ?? 1,
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: options.stagger ?? 0.1,
          delay: options.delay ?? 0,
          scrollTrigger: {
            trigger: el,
            start: options.start ?? 'top 82%',
            once: true,
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [options.stagger, options.y, options.x, options.scale, options.delay, options.start])

  return ref
}

/**
 * Parallax helper — applies translateY parallax to an element based on scroll.
 */
export function useParallax(speed = 0.35) {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: -100 * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, el)

    return () => ctx.revert()
  }, [speed])

  return ref
}
