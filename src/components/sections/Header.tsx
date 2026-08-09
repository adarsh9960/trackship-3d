'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { Search, Phone, Menu, X, ArrowRight } from 'lucide-react'
import { MagneticButton } from '@/components/ui/MagneticButton'

interface HeaderProps {
  onOpenTracker: () => void
  onOpenPromptInspector: () => void
}

const NAV_LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#network', label: 'Network' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#why-us', label: 'Why Us' },
  { href: '#contact', label: 'Contact' },
]

export function Header({ onOpenTracker }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-dark border-b border-white/10 py-3 shadow-2xl shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <a href="#hero" className="flex items-center gap-3 group" aria-label="Trackship Home">
            <div className="relative">
              <div className="absolute inset-0 rounded-xl bg-[#ff7300]/25 blur-lg group-hover:bg-[#ff7300]/40 transition-all" />
              <div className="relative w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shadow-lg overflow-hidden p-1 backdrop-blur-xl group-hover:scale-105 transition-transform">
                <Image src="/logo.png" alt="Trackship Logo" width={44} height={44} className="w-full h-full object-contain" />
              </div>
            </div>
            <div>
              <div className="font-display font-black text-xl tracking-tight text-white">
                TRACK<span className="text-gradient-primary">SHIP</span>
              </div>
              <p className="text-[9px] font-semibold tracking-[0.25em] text-slate-500 uppercase">
                Courier &amp; Logistics
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 font-medium text-sm text-slate-300" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative group hover:text-white transition-colors py-1"
              >
                {link.label}
                <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-gradient-to-r from-[#ff7300] to-[#38bdf8] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <MagneticButton
              onClick={onOpenTracker}
              className="btn-secondary !px-4 !py-2.5 text-xs"
              ariaLabel="Track parcel"
            >
              <Search className="w-4 h-4" />
              <span>Track Parcel</span>
            </MagneticButton>

            <MagneticButton
              href="tel:+919136601185"
              className="btn-primary !px-4 !py-2.5 text-xs"
              ariaLabel="Call helpline"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden xl:inline">+91 91366 01185</span>
              <span className="xl:hidden">Call</span>
            </MagneticButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-white/5 text-slate-200 border border-white/10 hover:bg-white/10 transition-colors"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-dark border-b border-white/10 px-6 py-6 space-y-4 shadow-2xl">
          <nav className="flex flex-col gap-3 font-medium text-slate-200" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-white/5 hover:text-[#ff7300] transition-colors flex items-center justify-between group"
              >
                {link.label}
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#ff7300]" />
              </a>
            ))}
          </nav>
          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                onOpenTracker()
                setMobileMenuOpen(false)
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl btn-primary text-xs"
            >
              <Search className="w-4 h-4" />
              <span>Track Parcel Live</span>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
