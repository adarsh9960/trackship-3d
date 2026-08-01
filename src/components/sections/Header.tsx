'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { Search, Code, Phone, Menu, X } from 'lucide-react'

interface HeaderProps {
  onOpenTracker: () => void
  onOpenPromptInspector: () => void
}

export function Header({ onOpenTracker, onOpenPromptInspector }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 py-3 shadow-md' : 'bg-transparent py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-md shadow-[#ff7300]/15 group-hover:scale-105 transition-transform overflow-hidden p-1">
              <Image src="/logo.png" alt="Trackship Logo" width={44} height={44} className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-2xl tracking-tight text-slate-900 font-display">TRACKSHIP</span>
              </div>
              <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">COURIER & LOGISTICS</p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 font-semibold text-sm text-slate-700">
            <a href="#hero" className="hover:text-[#ff7300] transition-colors">Home</a>
            <a href="#services" className="hover:text-[#ff7300] transition-colors">Services</a>
            <a href="#network" className="hover:text-[#ff7300] transition-colors">City Network</a>
            <a href="#franchise" className="hover:text-[#ff7300] transition-colors">Franchise</a>
            <a href="#why-us" className="hover:text-[#ff7300] transition-colors">Why Trackship</a>
            <a href="#contact" className="hover:text-[#ff7300] transition-colors">Contact</a>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">

            {/* Parcel Tracker Launcher Button */}
            <button
              onClick={onOpenTracker}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#005792] hover:bg-[#004270] text-white transition-all hover:scale-105 shadow-md shadow-[#005792]/25"
            >
              <Search className="w-4 h-4" />
              <span>Track Parcel</span>
            </button>

            {/* Helpline Call CTA */}
            <a
              href="tel:+919136601185"
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#ff7300] to-[#e66000] text-white transition-all hover:scale-105 shadow-lg shadow-[#ff7300]/25"
            >
              <Phone className="w-4 h-4" />
              <span>+91 9136601185</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-xl border-b border-slate-200 px-6 py-6 space-y-4 shadow-xl">
          <div className="flex flex-col gap-3 font-medium text-slate-800">
            <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-slate-100">Home</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-slate-100">Services</a>
            <a href="#network" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-slate-100">City Network</a>
            <a href="#franchise" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-slate-100">Franchise Package</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-slate-100">Contact</a>
          </div>
          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => { onOpenTracker(); setMobileMenuOpen(false); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-[#005792] text-white shadow-md"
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
