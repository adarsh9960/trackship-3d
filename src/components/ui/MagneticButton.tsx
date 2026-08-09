'use client'

import React, { useRef, useEffect, useState, type ReactNode, type MouseEvent } from 'react'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  href?: string
  strength?: number
  ripple?: boolean
  ariaLabel?: string
  type?: 'button' | 'submit'
}

/**
 * Magnetic button with ripple click effect.
 * - Magnetic pull toward cursor (desktop, fine pointers only)
 * - Ripple ink on click
 * - Respects prefers-reduced-motion
 */
export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  strength = 0.35,
  ripple = true,
  ariaLabel,
  type = 'button',
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null)
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([])
  const reduced = useRef(false)

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = ref.current
    if (!el || reduced.current || !window.matchMedia('(pointer: fine)').matches) return

    let raf: number
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left - rect.width / 2) * strength
      const y = (e.clientY - rect.top - rect.height / 2) * strength
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate(${x}px, ${y}px)`
      })
    }
    const onLeave = () => {
      cancelAnimationFrame(raf)
      el.style.transform = 'translate(0, 0)'
    }

    el.addEventListener('mousemove', onMove as unknown as EventListener)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove as unknown as EventListener)
      el.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [strength])

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (ripple && !reduced.current) {
      const rect = e.currentTarget.getBoundingClientRect()
      const id = Date.now()
      setRipples((r) => [
        ...r,
        { id, x: e.clientX - rect.left, y: e.clientY - rect.top },
      ])
      setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 700)
    }
    onClick?.()
  }

  const content = (
    <>
      {children}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute rounded-full bg-white/40"
          style={{
            left: r.x - 12,
            top: r.y - 12,
            width: 24,
            height: 24,
            animation: 'ripple 0.7s ease-out forwards',
          }}
        />
      ))}
      <style jsx>{`
        @keyframes ripple {
          from {
            transform: scale(0);
            opacity: 0.6;
          }
          to {
            transform: scale(6);
            opacity: 0;
          }
        }
      `}</style>
    </>
  )

  if (href) {
    return (
      <a href={href} aria-label={ariaLabel} className={`relative inline-flex overflow-hidden ${className}`}>
        {content}
      </a>
    )
  }

  return (
    <button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      onClick={handleClick}
      className={`relative inline-flex overflow-hidden will-change-transform ${className}`}
    >
      {content}
    </button>
  )
}
