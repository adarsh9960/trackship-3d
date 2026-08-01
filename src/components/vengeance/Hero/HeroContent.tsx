'use client'

import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface HeroContentProps {
  title: string
  subtitle: string
  description: string
  primaryCTA: {
    label: string
    href: string
    external?: boolean
  }
  secondaryCTA: {
    label: string
    href: string
  }
  className?: string
  animationDelay?: number
}

export const HeroContent = forwardRef<HTMLDivElement, HeroContentProps>(
  ({ title, subtitle, description, primaryCTA, secondaryCTA, className, animationDelay = 0 }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn('hero-content', className)}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          ease: [0.25, 0.1, 0.25, 1],
          delay: animationDelay,
        }}
      >
        <motion.h1
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 text-gradient-primary"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: animationDelay + 0.1, duration: 0.6 }}
        >
          {title}
        </motion.h1>
        
        <motion.p
          className="font-body text-xl md:text-2xl lg:text-3xl text-brand-text-secondary mb-8 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: animationDelay + 0.2, duration: 0.6 }}
        >
          {subtitle}
        </motion.p>

        <motion.p
          className="font-body text-lg md:text-xl text-brand-text-secondary/80 mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: animationDelay + 0.3, duration: 0.6 }}
        >
          {description}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: animationDelay + 0.4, duration: 0.6 }}
        >
          <motion.a
            href={primaryCTA.href}
            target={primaryCTA.external ? '_blank' : undefined}
            rel={primaryCTA.external ? 'noopener noreferrer' : undefined}
            className="btn-primary group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {primaryCTA.label}
            {primaryCTA.external && (
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            )}
          </motion.a>
          
          <motion.a
            href={secondaryCTA.href}
            className="btn-secondary"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {secondaryCTA.label}
          </motion.a>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          className="mt-16 flex flex-wrap items-center justify-center gap-8 text-brand-text-secondary/50 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: animationDelay + 0.5, duration: 0.6 }}
        >
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Real-time Tracking
          </span>
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            24/7 Support
          </span>
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Same-Day Delivery
          </span>
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Easy Upgrade
          </span>
        </motion.div>
      </motion.div>
    )
  }
)

HeroContent.displayName = 'HeroContent'