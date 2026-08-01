'use client'

import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface FeatureItem {
  icon: string
  title: string
  description: string
  link?: string
}

interface FeatureGridProps {
  items: FeatureItem[]
  columns?: 2 | 3 | 4
  className?: string
}

const iconMap: Record<string, React.ReactNode> = {
  truck: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 0l3-3m0 0l3 3m-3-3h18" />
    </svg>
  ),
  package: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  building: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  sun: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1m4 4-1.5 1.5m-10.5-10.5-1.5 1.5m15 15-1.5-1.5m-15 1.5 1.5" />
      <circle cx="12" cy="12" r="5" />
    </svg>
  ),
  cpu: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 17h8M8 17v-4M16 17v-4" />
    </svg>
  ),
  'message-square': (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  ),
}

export const FeatureGrid = forwardRef<HTMLDivElement, FeatureGridProps>(
  ({ items, columns = 3, className }, ref) => {
    const columnClasses = {
      2: 'grid-cols-1 md:grid-cols-2',
      3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    }

    return (
      <motion.div
        ref={ref}
        className={cn('grid gap-8', columnClasses[columns], className)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {items.map((item, index) => (
          <motion.article
            key={item.title}
            className="card-premium group relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
            whileHover={{ y: -8, boxShadow: '0 25px 50px -12px rgba(30, 58, 138, 0.3)' }}
          >
            {/* Gradient border animation */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-brand-primary/50 to-brand-accent/50 opacity-0 group-hover:opacity-100 rounded-2xl blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            
            <div className="relative z-10 p-6 md:p-8">
              {/* Icon */}
              <motion.div
                className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-primary/10 text-brand-primary mb-6"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                {iconMap[item.icon] || iconMap.package}
              </motion.div>

              {/* Title */}
              <motion.h3
                className="font-display text-xl md:text-2xl font-bold mb-4 text-brand-text-primary"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
              >
                {item.title}
              </motion.h3>

              {/* Description */}
              <motion.p
                className="font-body text-brand-text-secondary/80 mb-6 leading-relaxed"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
              >
                {item.description}
              </motion.p>

              {/* Link */}
              {item.link && (
                <motion.a
                  href={item.link}
                  className="inline-flex items-center gap-2 font-body font-semibold text-brand-primary hover:text-brand-secondary transition-colors group"
                  whileHover={{ x: 4 }}
                >
                  Learn More
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.a>
              )}
            </div>
          </motion.article>
        ))}
      </motion.div>
    )
  }
)

FeatureGrid.displayName = 'FeatureGrid'