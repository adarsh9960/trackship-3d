'use client'

import React, { useEffect, useRef } from 'react'

/**
 * Custom cursor glow dot that follows the pointer.
 * Only enabled on fine-pointer devices (no touch) and when
 * the user hasn't requested reduced motion.
 */
export function CursorGlow() {
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const dot = dotRef.current
    if (!dot) return

    let raf = 0
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let tx = x
    let ty = y

    const onMove = (e: MouseEvent) => {
      tx = e.clientX
      ty = e.clientY
    }

    const loop = () => {
      x += (tx - x) * 0.18
      y += (ty - y) * 0.18
      dot.style.transform = `translate(${x - 4}px, ${y - 4}px)`
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <div ref={dotRef} className="cursor-dot hidden md:block" aria-hidden="true" />
}
