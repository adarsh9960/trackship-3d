'use client'

import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface StatItem {
  icon: string
  value: string
  label: string
}

interface StatsProps {
  items: StatItem[]
  className?: string
}

const statIconMap: Record<string, React.ReactNode> = {
  building: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  package: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  award: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  users: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),
  truck: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 0l3-3m0 0l3 3m-3-3h18" />
    </svg>
  ),
  map: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 0112 20c-2.98 0-5.657-1.015-7.657-2.343A7.975 7.975 0 016 12c0-1.622.412-3.143 1.137-4.418A8.001 8.001 0 0112 4c2.476 0 4.728.91 6.364 2.387A7.98 7.98 0 0118 12a8 8 0 01-2.343 6.657z" />
    </svg>
  ),
  clock: (
    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  ),
}

export const Stats = forwardRef<HTMLDivElement, StatsProps>(
  ({ items, className }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8', className)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {items.map((item, index) => (
          <motion.article
            key={item.label}
            className="card-premium relative overflow-hidden text-center group"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
            whileHover={{ y: -8, boxShadow: '0 25px 50px -12px rgba(30, 58, 138, 0.3)' }}
          >
            {/* Animated gradient border */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-brand-primary/50 to-brand-accent/50 opacity-0 group-hover:opacity-100 rounded-2xl blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            
            <div className="relative z-10 p-8">
              {/* Icon */}
              <motion.div
                className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-brand-primary/10 text-brand-primary mb-6 mx-auto"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                {statIconMap[item.icon] || statIconMap.package}
              </motion.div>

              {/* Value with count-up animation */}
              <motion.div
                className="mb-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
              >
                <motion.span
                  className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-brand-text-primary"
                >
                  {item.value}
                </motion.span>
              </motion.div>

              {/* Label */}
              <motion.p
                className="font-body text-lg text-brand-text-secondary font-medium"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
              >
                {item.label}
              </motion.p>

              {/* Animated underline */}
              <motion.div
                className="w-16 h-1 bg-gradient-to-r from-brand-primary to-brand-accent mx-auto mt-4 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              />
            </div>
          </motion.article>
        ))}
      </motion.div>
    )
  }
)

Stats.displayName = 'Stats'