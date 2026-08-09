'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, EffectFade } from 'swiper/modules'
import { Search, Eye, Navigation, Sparkles, Package, Lightbulb, ArrowRight, ShieldCheck, Zap, Globe2, ChevronDown } from 'lucide-react'
import { CameraMode } from '../canvas/CameraRig'
import { MagneticButton } from '@/components/ui/MagneticButton'

interface HeroSectionProps {
  cameraMode: CameraMode
  setCameraMode: (mode: CameraMode) => void
  headlightsOn: boolean
  setHeadlightsOn: (on: boolean | ((prev: boolean) => boolean)) => void
  onSearchAWB: (awb: string) => void
}

const HERO_SLIDES = [
  {
    badge: 'Pan-India Logistics Network',
    title: 'DELIVERING',
    highlight: 'SPEED & TRUST',
    rest: 'ACROSS INDIA',
    description:
      'Empowering businesses, enterprises, and courier franchises with nationwide B2B logistics, last-mile dispatch, and automated 3D shipment tracking.',
    cta: 'Explore Services',
    ctaHref: '#services',
  },
  {
    badge: 'Real-Time 3D Tracking',
    title: 'WATCH YOUR PARCEL',
    highlight: 'MOVE LIVE',
    rest: 'ON THE HIGHWAY',
    description:
      'Interactive 3D highway tracking with GPS-accurate location, ETA predictions, and live delivery milestones for every shipment.',
    cta: 'Track Now',
    ctaHref: '#tracker',
  },
  {
    badge: 'Courier Point Franchise',
    title: 'START YOUR OWN',
    highlight: 'COURIER BUSINESS',
    rest: 'FROM ₹19,999',
    description:
      'Turnkey franchise setup in 48 hours, zero royalty, full software access and high per-parcel commissions. Join 500+ partners.',
    cta: 'View Franchise Plans',
    ctaHref: '#pricing',
  },
]

export function HeroSection({
  cameraMode,
  setCameraMode,
  headlightsOn,
  setHeadlightsOn,
  onSearchAWB,
}: HeroSectionProps) {
  const [inputAwb, setInputAwb] = useState('')
  const swiperRef = useRef<{ swiper: { slideNext: () => void } } | null>(null)

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearchAWB(inputAwb.trim() || 'TRK-984210')
  }

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between pointer-events-none overflow-hidden">
      {/* Ambient orbs */}
      <div className="orb w-[500px] h-[500px] bg-[#ff7300]/10 -top-40 -left-40" />
      <div className="orb w-[600px] h-[600px] bg-[#005792]/20 top-1/3 -right-52" />
      <div className="grid-overlay absolute inset-0" />

      {/* Hero Central Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-32 pb-8 pointer-events-auto z-10 flex-1 flex flex-col justify-center">
        {/* Swiper Hero Slider */}
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          speed={900}
          autoplay={{ delay: 6500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="max-w-3xl !pb-12"
          aria-label="Trackship highlights"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <SwiperSlide key={idx}>
              <div className="p-6 sm:p-10 rounded-3xl glass-dark border border-white/10 shadow-2xl shadow-black/50">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ff7300]/10 border border-[#ff7300]/30 text-[#ff7300] text-[11px] font-bold uppercase tracking-wider mb-6 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-[#ff7300] animate-pulse" />
                  <span>{slide.badge}</span>
                </div>

                {/* Title */}
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white font-display leading-[1.08] mb-6">
                  {slide.title}{' '}
                  <span className="text-gradient-hero">{slide.highlight}</span>{' '}
                  <span className="text-white/80">{slide.rest}</span>
                </h1>

                <p className="text-base sm:text-lg text-slate-400 leading-relaxed mb-8 max-w-xl">
                  {slide.description}
                </p>

                {/* Slide CTA */}
                <div className="flex flex-wrap items-center gap-4">
                  <MagneticButton href={slide.ctaHref} className="btn-primary text-sm" ariaLabel={slide.cta}>
                    <span>{slide.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                  <MagneticButton href="#tracker" className="btn-secondary text-sm" ariaLabel="Track a parcel now">
                    <Search className="w-4 h-4" />
                    <span>Track a Parcel</span>
                  </MagneticButton>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Live Parcel Tracking Search Card */}
        <div id="tracker" className="p-2 sm:p-3 rounded-2xl glass-dark border border-white/10 shadow-2xl shadow-black/40 mb-8 max-w-xl scroll-mt-32">
          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-center gap-2">
            <div className="relative flex-1 w-full">
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={inputAwb}
                onChange={(e) => setInputAwb(e.target.value)}
                placeholder="Enter AWB / Tracking No. (e.g. TRK-984210)"
                aria-label="Tracking number"
                className="w-full pl-11 pr-4 py-3 bg-white/5 rounded-xl text-sm font-medium text-white placeholder-slate-500 border border-white/10 focus:outline-none focus:border-[#ff7300] focus:ring-2 focus:ring-[#ff7300]/20 transition-all"
              />
            </div>
            <MagneticButton type="submit" className="btn-primary text-sm w-full sm:w-auto">
              <span>Track Package</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </form>

          {/* Quick Demo AWBs */}
          <div className="flex items-center gap-2 mt-3 px-1 text-xs text-slate-400 flex-wrap">
            <span className="font-semibold text-slate-300">Try Demo AWBs:</span>
            <button
              type="button"
              onClick={() => onSearchAWB('TRK-984210')}
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 text-[#38bdf8] font-mono font-bold border border-white/10 transition-colors"
            >
              TRK-984210 (In-Transit)
            </button>
            <button
              type="button"
              onClick={() => onSearchAWB('TRK-741902')}
              className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 text-emerald-400 font-mono font-bold border border-white/10 transition-colors"
            >
              TRK-741902 (Delivered)
            </button>
          </div>
        </div>

        {/* Trust Metrics */}
        <div className="grid grid-cols-3 gap-3 max-w-lg">
          {[
            { icon: Globe2, value: '10,000+', label: 'Pin Codes' },
            { icon: Zap, value: '500+', label: 'Courier Outlets' },
            { icon: ShieldCheck, value: '99.4%', label: 'On-Time SLA' },
          ].map((m, i) => (
            <div key={i} className="p-3.5 rounded-xl glass-dark border border-white/10 text-center backdrop-blur-md">
              <m.icon className="w-4 h-4 text-[#ff7300] mx-auto mb-1.5" />
              <div className="text-lg sm:text-xl font-black text-white font-display">{m.value}</div>
              <div className="text-[10px] text-slate-400 font-medium">{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 3D Camera & Truck Controls */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 mt-4 pointer-events-auto z-10">
        <div className="p-3 rounded-2xl glass-dark border border-white/10 flex flex-wrap items-center justify-between gap-4 shadow-xl">
          {/* Camera Modes */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-1">
              3D Camera
            </span>
            {[
              { id: 'orbit', label: 'Orbit', icon: Eye },
              { id: 'dash', label: 'Dash', icon: Navigation },
              { id: 'chase', label: 'Chase', icon: Sparkles },
              { id: 'drone', label: 'Drone', icon: Package },
            ].map((cam) => {
              const Icon = cam.icon
              const active = cameraMode === cam.id
              return (
                <button
                  key={cam.id}
                  onClick={() => setCameraMode(cam.id as CameraMode)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-semibold transition-all ${
                    active
                      ? 'bg-gradient-to-r from-[#ff7300] to-[#e66000] text-white shadow-lg shadow-[#ff7300]/30 scale-105'
                      : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
                  }`}
                  aria-pressed={active}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cam.label}</span>
                </button>
              )
            })}
          </div>

          {/* Truck Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setHeadlightsOn((prev) => !prev)}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-[11px] font-semibold border transition-all ${
                headlightsOn
                  ? 'bg-amber-400/15 text-amber-300 border-amber-400/30 shadow-[0_0_16px_rgba(251,191,36,0.15)]'
                  : 'bg-white/5 text-slate-400 border-white/10'
              }`}
              aria-pressed={headlightsOn}
            >
              <Lightbulb className="w-4 h-4 text-amber-400" />
              <span>Lights {headlightsOn ? 'ON' : 'OFF'}</span>
            </button>

            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[11px] text-slate-400">
              <span className="w-2 h-2 rounded-full bg-[#ff7300] animate-bounce" />
              <span>Scroll to drive the 3D truck</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 text-slate-500 pointer-events-none z-10">
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  )
}
