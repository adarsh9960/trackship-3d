'use client'

import { forwardRef, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

interface TestimonialItem {
  quote: string
  author: string
  role: string
  avatar: string
}

interface TestimonialCarouselProps {
  items: TestimonialItem[]
  className?: string
  autoPlay?: boolean
  autoPlayInterval?: number
}

export const TestimonialCarousel = forwardRef<HTMLDivElement, TestimonialCarouselProps>(
  ({ items, className, autoPlay = true, autoPlayInterval = 5000 }, ref) => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [direction, setDirection] = useState<'next' | 'prev'>('next')

    useEffect(() => {
      if (!autoPlay) return
      const interval = setInterval(() => {
        setDirection('next')
        setCurrentIndex((prev: number) => (prev + 1) % items.length)
      }, autoPlayInterval)
      return () => clearInterval(interval)
    }, [autoPlay, autoPlayInterval, items.length])

    const goToNext = () => {
      setDirection('next')
      setCurrentIndex((prev: number) => (prev + 1) % items.length)
    }

    const goToPrev = () => {
      setDirection('prev')
      setCurrentIndex((prev: number) => (prev - 1 + items.length) % items.length)
    }

    return (
      <motion.div
        ref={ref}
        className={cn('relative overflow-hidden', className)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Carousel Container */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              className="relative"
              initial={{ opacity: 0, x: direction === 'next' ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction === 'next' ? -50 : 50 }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="max-w-4xl mx-auto text-center px-4">
                {/* Quote */}
                <motion.blockquote
                  className="font-body text-xl md:text-2xl lg:text-3xl text-brand-text-primary leading-relaxed mb-10"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                >
                  &ldquo;{items[currentIndex].quote}&rdquo;
                </motion.blockquote>

                {/* Author */}
                <motion.div
                  className="flex items-center justify-center gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  <motion.img
                    src={items[currentIndex].avatar}
                    alt={items[currentIndex].author}
                    className="w-16 h-16 rounded-full border-2 border-brand-primary/50 object-cover"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                  />
                  <div className="text-left">
                    <motion.p className="font-display text-lg font-bold text-brand-text-primary">
                      {items[currentIndex].author}
                    </motion.p>
                    <motion.p className="font-body text-sm text-brand-text-secondary">
                      {items[currentIndex].role}
                    </motion.p>
                  </div>
                </motion.div>

                {/* Stars */}
                <motion.div
                  className="flex items-center justify-center gap-1 mt-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <motion.span
                      key={star}
                      className="text-brand-accent"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5 + star * 0.05, duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    >
                      <Star className="w-6 h-6 fill-current" />
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrows */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <motion.button
            onClick={goToPrev}
            className="p-3 rounded-full bg-brand-surface border border-brand-surface/20 text-brand-text-secondary hover:text-brand-primary hover:border-brand-primary/50 hover:bg-brand-primary/10 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>

          {/* Dots */}
          <div className="flex gap-2 mx-4">
            {items.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-brand-primary w-8'
                    : 'bg-brand-text-secondary/30 hover:bg-brand-text-secondary/50'
                }`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1 + index * 0.05, duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <motion.button
            onClick={goToNext}
            className="p-3 rounded-full bg-brand-surface border border-brand-surface/20 text-brand-text-secondary hover:text-brand-primary hover:border-brand-primary/50 hover:bg-brand-primary/10 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>
        </div>
      </motion.div>
    )
  }
)

TestimonialCarousel.displayName = 'TestimonialCarousel'