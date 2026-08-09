// GSAP + Lenis Utilities for Scroll Animations
// Import in components: import { gsap, ScrollTrigger, lenis } from '@/lib/gsap-utils'

'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

// Register plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

// Lazily-instantiated Lenis instance (avoid SSR hydration mismatch)
let lenisInstance: Lenis | null = null
let isRunning = false

export function getLenis(): Lenis | null {
  return lenisInstance
}

/**
 * Initialize Lenis smooth scroll. Safe to call multiple times
 * (idempotent). Call after preloader completes.
 */
export function initSmoothScroll() {
  if (typeof window === 'undefined') return
  if (isRunning) return

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) return

  lenisInstance = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    lerp: 0.1,
    smoothWheel: true,
  })

  // Sync Lenis with ScrollTrigger via gsap ticker (single rAF driver)
  lenisInstance.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => {
    lenisInstance?.raf(time * 1000)
  })
  gsap.ticker.lagSmoothing(0)

  isRunning = true
}

// GSAP utility functions
export const scrollAnimations = {
  // Fade up on scroll
  fadeUp: (element: Element | string, options = {}) => {
    return gsap.from(element, {
      opacity: 0,
      y: 60,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
        ...options,
      },
    })
  },

  // Staggered children
  staggerChildren: (container: Element | string, options = {}) => {
    return gsap.from(container, {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.1,
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
        ...options,
      },
    })
  },

  // Parallax
  parallax: (element: Element | string, speed = 0.5) => {
    return gsap.to(element, {
      yPercent: -100 * speed,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })
  },

  // Pin section
  pin: (element: Element | string, options = {}) => {
    return ScrollTrigger.create({
      trigger: element,
      start: 'top top',
      end: '+=200%',
      pin: true,
      pinSpacing: true,
      ...options,
    })
  },

  // Horizontal scroll
  horizontalScroll: (container: Element | string, options = {}) => {
    const elements = gsap.utils.toArray(container)
    return gsap.to(elements, {
      xPercent: -100 * (elements.length - 1),
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: '+=300%',
        pin: true,
        scrub: 1,
        ...options,
      },
    })
  },

  // Scroll-triggered scale/zoom
  scrollScale: (element: Element | string, options = {}) => {
    return gsap.to(element, {
      scale: 1.2,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'top top',
        scrub: 1,
        ...options,
      },
    })
  },

  // Scroll-triggered rotation
  scrollRotate: (element: Element | string, degrees = 360, options = {}) => {
    return gsap.to(element, {
      rotation: degrees,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
        ...options,
      },
    })
  },
}

// ScrollTrigger batch for entrance animations
export function batchEntrance(selector: string, options = {}) {
  ScrollTrigger.batch(selector, {
    onEnter: (elements) => gsap.from(elements, {
      opacity: 0,
      y: 40,
      duration: 0.6,
      ease: 'power3.out',
      stagger: 0.1,
      ...options,
    }),
    once: true,
  })
}

// Cleanup function
export function killAllScrollTriggers() {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
  lenisInstance?.destroy()
  lenisInstance = null
  isRunning = false
}

// Reduced motion check
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Conditional animation helper
export function animateIfAllowed(animation: () => void, fallback?: () => void) {
  if (prefersReducedMotion()) {
    fallback?.()
  } else {
    animation()
  }
}
