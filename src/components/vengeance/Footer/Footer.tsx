'use client'

import { forwardRef, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { Truck, Facebook, Twitter, Linkedin, MessageSquare, MapPin, Phone, Mail, ChevronUp } from 'lucide-react'

interface FooterBrand {
  name: string
  logo: React.ReactNode
  description: string
}

interface FooterLinks {
  company: Array<{ label: string; href: string }>
  services: Array<{ label: string; href: string }>
  support: Array<{ label: string; href: string }>
  legal: Array<{ label: string; href: string }>
}

interface FooterContact {
  address: string
  phone: string
  email: string
}

interface FooterSocial {
  label: string
  href: string
  icon: string
}

interface FooterProps {
  brand: FooterBrand
  links: FooterLinks
  contact: FooterContact
  social: FooterSocial[]
  className?: string
}

const socialIconMap: Record<string, React.ReactNode> = {
  facebook: <Facebook className="w-5 h-5" />,
  twitter: <Twitter className="w-5 h-5" />,
  linkedin: <Linkedin className="w-5 h-5" />,
  'message-square': <MessageSquare className="w-5 h-5" />,
}

export const Footer = forwardRef<HTMLElement, FooterProps>(
  ({ brand, links, contact, social, className }, ref) => {
    const [showBackToTop, setShowBackToTop] = useState(false)

    useEffect(() => {
      const handleScroll = () => {
        setShowBackToTop(window.scrollY > 300)
      }
      window.addEventListener('scroll', handleScroll)
      return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
      <motion.footer
        ref={ref}
        className={cn('bg-brand-surface/50 border-t border-brand-surface/20', className)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Back to Top Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              onClick={scrollToTop}
              className="fixed bottom-8 right-8 z-50 p-3 rounded-full bg-brand-primary text-brand-background shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              aria-label="Back to top"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronUp className="w-6 h-6" />
            </motion.button>
          )}
        </AnimatePresence>

        <div className="relative overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/5 via-transparent to-transparent" aria-hidden="true" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
              {/* Brand Column */}
              <motion.div className="lg:col-span-2" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Link href="#home" className="inline-flex items-center gap-3 mb-6" aria-label={`${brand.name} Home`}>
                  {brand.logo}
                </Link>
                <motion.p className="font-body text-brand-text-secondary/80 text-lg leading-relaxed mb-8 max-w-xs" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.5 }}>
                  {brand.description}
                </motion.p>
                
                {/* Social Links */}
                <motion.div className="flex gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
                  {social.map((item, index) => (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-brand-background/50 border border-brand-surface/20 text-brand-text-secondary hover:text-brand-primary hover:border-brand-primary/50 hover:bg-brand-primary/10 transition-all duration-300"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      aria-label={item.label}
                    >
                      {socialIconMap[item.icon] || socialIconMap['message-square']}
                    </motion.a>
                  ))}
                </motion.div>
              </motion.div>

              {/* Company Links */}
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}>
                <motion.h3 className="font-display text-lg font-bold text-brand-text-primary mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>Company</motion.h3>
                <nav className="space-y-4" aria-label="Company links">
                  {links.company.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      className="font-body text-brand-text-secondary/80 hover:text-brand-primary transition-colors duration-200 block"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.05, duration: 0.4 }}
                      whileHover={{ x: 4 }}
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </nav>
              </motion.div>

              {/* Services Links */}
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }}>
                <motion.h3 className="font-display text-lg font-bold text-brand-text-primary mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>Services</motion.h3>
                <nav className="space-y-4" aria-label="Services links">
                  {links.services.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      className="font-body text-brand-text-secondary/80 hover:text-brand-primary transition-colors duration-200 block"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.05, duration: 0.4 }}
                      whileHover={{ x: 4 }}
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </nav>
              </motion.div>

              {/* Support Links */}
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
                <motion.h3 className="font-display text-lg font-bold text-brand-text-primary mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>Support</motion.h3>
                <nav className="space-y-4" aria-label="Support links">
                  {links.support.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      className="font-body text-brand-text-secondary/80 hover:text-brand-primary transition-colors duration-200 block"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.05, duration: 0.4 }}
                      whileHover={{ x: 4 }}
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </nav>
              </motion.div>

              {/* Legal Links */}
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.6 }}>
                <motion.h3 className="font-display text-lg font-bold text-brand-text-primary mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>Legal</motion.h3>
                <nav className="space-y-4" aria-label="Legal links">
                  {links.legal.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      className="font-body text-brand-text-secondary/80 hover:text-brand-primary transition-colors duration-200 block"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.05, duration: 0.4 }}
                      whileHover={{ x: 4 }}
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </nav>
              </motion.div>

              {/* Contact Info */}
              <motion.div className="lg:col-span-2" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
                <motion.h3 className="font-display text-lg font-bold text-brand-text-primary mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>Contact Us</motion.h3>
                
                <div className="space-y-4">
                  <motion.a href={`tel:${contact.phone}`} className="flex items-center gap-3 font-body text-brand-text-secondary/80 hover:text-brand-primary transition-colors duration-200 group" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.4 }} whileHover={{ x: 4 }}>
                    <motion.div className="p-3 rounded-xl bg-brand-primary/10 text-brand-primary group-hover:scale-110 transition-transform" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}>
                      <Phone className="w-5 h-5" />
                    </motion.div>
                    <span className="font-body text-brand-text-primary">{contact.phone}</span>
                  </motion.a>

                  <motion.a href={`mailto:${contact.email}`} className="flex items-center gap-3 font-body text-brand-text-secondary/80 hover:text-brand-primary transition-colors duration-200 group" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, duration: 0.4 }} whileHover={{ x: 4 }}>
                    <motion.div className="p-3 rounded-xl bg-brand-primary/10 text-brand-primary group-hover:scale-110 transition-transform" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}>
                      <Mail className="w-5 h-5" />
                    </motion.div>
                    <span className="font-body text-brand-text-primary">{contact.email}</span>
                  </motion.a>

                  <motion.div className="flex items-start gap-3" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.4 }}>
                    <motion.div className="p-3 rounded-xl bg-brand-primary/10 text-brand-primary flex-shrink-0 mt-1" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.4, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}>
                      <MapPin className="w-5 h-5" />
                    </motion.div>
                    <address className="font-body text-brand-text-secondary/80 not-italic leading-relaxed">{contact.address}</address>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bottom Bar */}
          <motion.div className="relative mt-16 pt-8 border-t border-brand-surface/20" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.6 }}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <motion.p className="font-body text-sm text-brand-text-secondary/60" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, duration: 0.4 }}>
                © {new Date().getFullYear()} {brand.name}. All rights reserved.
              </motion.p>
              
              <motion.div className="flex items-center gap-6" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.4 }}>
                <span className="font-body text-sm text-brand-text-secondary/60">Built with precision</span>
                <Truck className="w-5 h-5 text-brand-primary" />
                <span className="font-body text-sm text-brand-text-secondary/60">for logistics</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.footer>
    )
  }
)

Footer.displayName = 'Footer'