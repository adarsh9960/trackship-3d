'use client'

import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface SectionContainerProps {
  children: React.ReactNode
  className?: string
  id?: string
  ariaLabel?: string
}

export const SectionContainer = forwardRef<HTMLDivElement, SectionContainerProps>(
  ({ children, className, id, ariaLabel }, ref) => {
    return (
      <section
        ref={ref}
        id={id}
        aria-label={ariaLabel}
        className={cn('section-container', className)}
      >
        {children}
      </section>
    )
  }
)

SectionContainer.displayName = 'SectionContainer'