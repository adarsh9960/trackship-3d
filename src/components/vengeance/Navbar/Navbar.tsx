'use client'

import { forwardRef, useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Menu, X, Truck } from 'lucide-react'

interface NavbarProps {
  className?: string
  logo?: React.ReactNode
  links: Array<{ href: string; label: string }>
  cta?: React.ReactNode
}

export const Navbar = forwardRef<HTMLElement, NavbarProps>(
  ({ className, logo, links, cta }, ref) => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 20)
      }
      window.addEventListener('scroll', handleScroll)
      return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
      <motion.nav
        ref={ref}
        className={cn(
          'w-full transition-all duration-300',
          isScrolled ? 'bg-brand-background/90 backdrop-blur-xl border-b border-brand-surface/20' : 'bg-transparent',
          className
        )}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="#home" className="flex items-center gap-2 z-10" aria-label="Trackship Home">
              {logo || (
                <>
                  <Image src="/logo.png" alt="Trackship Logo" width={32} height={32} className="w-8 h-8 object-contain" />
                  <span className="font-display text-xl font-bold text-gradient-primary hidden sm:block">Trackship</span>
                </>
              )}
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {links.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="font-body text-sm font-medium text-brand-text-secondary/80 hover:text-brand-primary transition-colors duration-200 relative"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.05, duration: 0.4 }}
                  whileHover={{ y: -2 }}
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary scale-x-0 origin-center transition-transform duration-300 group-hover:scale-x-100" />
                </motion.a>
              ))}
              {cta && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 0.4 }}>
                  {cta}
                </motion.div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden z-10 p-2 rounded-lg text-brand-text-secondary hover:text-brand-primary hover:bg-brand-surface transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="lg:hidden fixed inset-0 z-40 bg-brand-background/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 p-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
            >
              {links.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="font-display text-2xl font-medium text-brand-text-primary"
                  onClick={() => setIsMobileMenuOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.08, duration: 0.4 }}
                >
                  {link.label}
                </motion.a>
              ))}
              {cta && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 + links.length * 0.08, duration: 0.4 }}
                >
                  {cta}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    )
  }
)

Navbar.displayName = 'Navbar'