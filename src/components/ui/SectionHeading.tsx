'use client'

import React from 'react'

interface SectionHeadingProps {
  badge?: string
  title: string
  highlight?: string
  subtitle?: string
  align?: 'center' | 'left'
  badgeVariant?: 'orange' | 'blue'
}

/**
 * Reusable premium section heading with eyebrow badge,
 * gradient highlight and subtitle.
 */
export function SectionHeading({
  badge,
  title,
  highlight,
  subtitle,
  align = 'center',
  badgeVariant = 'orange',
}: SectionHeadingProps) {
  const badgeClass = badgeVariant === 'orange' ? 'section-badge' : 'section-badge-blue'
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <div className={`max-w-3xl ${alignClass} mb-14 sm:mb-20`}>
      {badge && (
        <div className={`${badgeClass} ${align === 'center' ? 'justify-center' : ''} mb-5`}>
          {badge}
        </div>
      )}
      <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-[1.12]">
        {title}{' '}
        {highlight && <span className="text-gradient-primary">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-base sm:text-lg text-slate-400 leading-relaxed ${align === 'center' ? '' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
