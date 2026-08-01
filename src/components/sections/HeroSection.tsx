'use client'

import React, { useState } from 'react'
import { Search, Eye, Sparkles, Navigation, Lightbulb, Package, ArrowRight } from 'lucide-react'
import { CameraMode } from '../canvas/CameraRig'

interface HeroSectionProps {
  cameraMode: CameraMode
  setCameraMode: (mode: CameraMode) => void
  headlightsOn: boolean
  setHeadlightsOn: (on: boolean | ((prev: boolean) => boolean)) => void
  onSearchAWB: (awb: string) => void
}

export function HeroSection({
  cameraMode,
  setCameraMode,
  headlightsOn,
  setHeadlightsOn,
  onSearchAWB,
}: HeroSectionProps) {
  const [inputAwb, setInputAwb] = useState('')

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputAwb.trim()) {
      onSearchAWB(inputAwb.trim())
    } else {
      onSearchAWB('TRK-984210')
    }
  }

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex flex-col justify-between pointer-events-none">
      {/* Hero Central Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pointer-events-auto z-10">
        <div className="max-w-2xl">
          {/* Text Container with Background */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/90 shadow-xl mb-6">
            {/* Live Network Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ff7300]/10 border border-[#ff7300]/30 text-[#ff7300] text-xs font-bold uppercase tracking-wider mb-5 shadow-sm backdrop-blur-md">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff7300] animate-ping" />
              <span>Pan-India Logistics & Courier Point Network</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 font-display leading-[1.1] mb-5">
              DELIVERING <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff7300] via-[#e66000] to-[#005792]">SPEED & TRUST</span> ACROSS INDIA
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Empowering businesses, enterprises, and courier franchises with nationwide B2B logistics, last-mile dispatch, and automated 3D shipment tracking.
            </p>
          </div>

          {/* Live Parcel Tracking Search Card */}
          <div className="p-2 sm:p-3 rounded-2xl bg-white/95 border border-slate-200 shadow-xl mb-6 max-w-xl">
            <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-center gap-2">
              <div className="relative flex-1 w-full">
                <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={inputAwb}
                  onChange={(e) => setInputAwb(e.target.value)}
                  placeholder="Enter AWB / Tracking No. (e.g. TRK-984210)"
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 rounded-xl text-sm font-medium text-slate-900 placeholder-slate-400 border border-slate-200 focus:outline-none focus:border-[#ff7300] focus:ring-2 focus:ring-[#ff7300]/20 transition-all"
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-[#ff7300] to-[#e66000] text-white font-bold text-sm hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-lg shadow-[#ff7300]/25 shrink-0"
              >
                <span>Track Package</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Demo Tracking Pill Chips */}
            <div className="flex items-center gap-2 mt-3 px-1 text-xs text-slate-600 flex-wrap">
              <span className="font-semibold text-slate-700">Try Demo AWBs:</span>
              <button
                type="button"
                onClick={() => onSearchAWB('TRK-984210')}
                className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-[#005792] font-mono font-bold border border-slate-200 transition-colors"
              >
                TRK-984210 (In-Transit)
              </button>
              <button
                type="button"
                onClick={() => onSearchAWB('TRK-741902')}
                className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-emerald-600 font-mono font-bold border border-slate-200 transition-colors"
              >
                TRK-741902 (Delivered)
              </button>
            </div>
          </div>

          {/* Quick Metrics Pills */}
          <div className="grid grid-cols-3 gap-3 max-w-lg">
            <div className="p-3 rounded-xl bg-white/90 border border-slate-200 text-center shadow-md">
              <div className="text-xl sm:text-2xl font-black text-slate-900 font-display">10,000+</div>
              <div className="text-[11px] text-slate-600 font-medium">Pin Codes Covered</div>
            </div>
            <div className="p-3 rounded-xl bg-white/90 border border-slate-200 text-center shadow-md">
              <div className="text-xl sm:text-2xl font-black text-[#ff7300] font-display">500+</div>
              <div className="text-[11px] text-slate-600 font-medium">Courier Outlets</div>
            </div>
            <div className="p-3 rounded-xl bg-white/90 border border-slate-200 text-center shadow-md">
              <div className="text-xl sm:text-2xl font-black text-[#005792] font-display">99.4%</div>
              <div className="text-[11px] text-slate-600 font-medium">On-Time SLA</div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive 3D Canvas Controller Toolbar (Fixed at Bottom) */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pointer-events-auto z-10">
        <div className="p-3 rounded-2xl bg-white/95 border border-slate-200 flex flex-wrap items-center justify-between gap-4 shadow-xl">
          {/* Camera Angles Toolbar */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider px-2">3D Camera:</span>
            {[
              { id: 'orbit', label: '3D Orbit', icon: Eye },
              { id: 'dash', label: 'Driver Dash', icon: Navigation },
              { id: 'chase', label: 'Highway Chase', icon: Sparkles },
              { id: 'drone', label: 'Drone View', icon: Package },
            ].map((cam) => {
              const Icon = cam.icon
              const active = cameraMode === cam.id
              return (
                <button
                  key={cam.id}
                  onClick={() => setCameraMode(cam.id as CameraMode)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#005792] text-white border border-[#005792] shadow-md scale-105'
                      : 'bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cam.label}</span>
                </button>
              )
            })}
          </div>

          {/* Interactive Truck Controls */}
          <div className="flex items-center gap-2">
            {/* Headlights Toggle */}
            <button
              onClick={() => setHeadlightsOn((prev) => !prev)}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                headlightsOn
                  ? 'bg-amber-100 text-amber-900 border-amber-300 shadow-sm'
                  : 'bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              <Lightbulb className="w-4 h-4 text-amber-500" />
              <span>Lights {headlightsOn ? 'ON' : 'OFF'}</span>
            </button>

            {/* Scroll Hint */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600">
              <span className="w-2 h-2 rounded-full bg-[#ff7300] animate-bounce" />
              <span>Scroll down to drive 3D truck</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
