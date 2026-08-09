'use client'

import React from 'react'
import { ArrowRight, Phone, Rocket } from 'lucide-react'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { useScrollReveal } from '@/lib/use-scroll-reveal'

/**
 * CTASection — animated gradient CTA band with floating orbs
 * and magnetic buttons.
 */
export function CTASection() {
  const ref = useScrollReveal({ y: 40, scale: 0.97 })

  return (
    <section className="relative py-24 sm:py-32 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          data-reveal
          className="relative rounded-[2rem] overflow-hidden px-6 sm:px-16 py-16 sm:py-24 text-center border border-white/10"
        >
          {/* Animated gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#ff7300]/20 via-[#0b0f1a] to-[#005792]/30" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,115,0,0.12),transparent_60%)]" />

          {/* Floating orbs */}
          <div className="orb w-72 h-72 bg-[#ff7300]/20 top-10 left-10 animate-float" />
          <div className="orb w-56 h-56 bg-[#38bdf8]/15 bottom-10 right-16 animate-float" style={{ animationDelay: '1.2s' }} />
          <div className="orb w-40 h-40 bg-[#fbbf24]/10 top-1/2 left-1/2 animate-float" style={{ animationDelay: '2s' }} />

          {/* Grid overlay */}
          <div className="absolute inset-0 grid-overlay opacity-60" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 text-[#38bdf8] text-xs font-bold uppercase tracking-widest mb-8 backdrop-blur-md">
              <Rocket className="w-3.5 h-3.5" />
              Ready When You Are
            </div>

            <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.1] mb-6">
              Move Your Business
              <br />
              <span className="text-gradient-hero">Faster With Trackship</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-12 leading-relaxed">
              Get a custom quote for B2B freight, launch your courier franchise in 48 hours,
              or start tracking shipments live — all with zero setup hassle.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <MagneticButton href="#contact" className="btn-primary text-sm !px-8 !py-4" ariaLabel="Get a free quote">
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton href="tel:+919136601185" className="btn-secondary text-sm !px-8 !py-4" ariaLabel="Call now">
                <Phone className="w-4 h-4" />
                <span>Call +91 91366 01185</span>
              </MagneticButton>
            </div>

            <p className="text-xs text-slate-500 mt-8 font-mono">
              ⚡ Avg. response time: under 2 hours · 24/7 support
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
