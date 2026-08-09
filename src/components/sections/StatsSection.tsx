'use client'

import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Package, MapPin, Store, Clock3, ArrowRight } from 'lucide-react'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { SectionHeading } from '@/components/ui/SectionHeading'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const STATS = [
  { icon: Package, end: 15, suffix: 'M+', label: 'Successful Deliveries', sub: 'Across 28 Indian States' },
  { icon: MapPin, end: 10000, suffix: '+', label: 'Pin Codes Served', sub: 'Urban & Rural Connectivity' },
  { icon: Store, end: 500, suffix: '+', label: 'Franchise Outlets', sub: 'Growing Partner Network' },
  { icon: Clock3, end: 99.4, suffix: '%', label: 'On-Time SLA Record', sub: 'Strict Delivery Timelines', decimals: 1 },
]

const SHOWCASE_ITEMS = [
  {
    title: 'Surface Freight',
    desc: 'FTL & PTL trucking with live GPS fleet visibility and guaranteed SLA lanes.',
    accent: '#ff7300',
  },
  {
    title: 'Air Express',
    desc: 'Same-day & next-day air cargo across metro hubs and remote pin codes.',
    accent: '#38bdf8',
  },
  {
    title: 'Cold Chain',
    desc: '2°C–8°C thermal integrity with real-time sensor alerts for pharma.',
    accent: '#22d3ee',
  },
  {
    title: 'Last-Mile',
    desc: 'AI-routed hyperlocal dispatch with OTP-verified digital POD.',
    accent: '#a78bfa',
  },
  {
    title: 'Warehousing',
    desc: '3PL micro-fulfillment with WMS integration and same-day dispatch.',
    accent: '#fbbf24',
  },
  {
    title: 'Franchise',
    desc: 'Turnkey courier points from ₹19,999 with zero royalty forever.',
    accent: '#ff7300',
  },
]

/**
 * StatsSection — scroll-triggered count-up KPIs (GSAP).
 * ShowcaseStrip — pinned horizontal scroll of service capabilities.
 */
export function StatsSection() {
  const statsRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      // Stats stagger entrance
      gsap.fromTo(
        '.stat-card',
        { opacity: 0, y: 48, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      )

      // Horizontal scroll pinned section
      const track = trackRef.current
      const strip = stripRef.current
      if (track && strip && window.innerWidth >= 768) {
        const getAmount = () => track.scrollWidth - window.innerWidth
        gsap.to(track, {
          x: () => -getAmount(),
          ease: 'none',
          scrollTrigger: {
            trigger: strip,
            start: 'top top',
            end: () => `+=${getAmount() + 200}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* ===== KPI STATS ===== */}
      <section id="stats" className="relative py-24 sm:py-28 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {STATS.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <div
                  key={idx}
                  className="stat-card group relative rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/10 backdrop-blur-xl text-center overflow-hidden hover:border-[#ff7300]/30 transition-colors duration-500"
                >
                  <div className="absolute -top-10 -right-10 w-28 h-28 bg-[#ff7300]/10 rounded-full blur-2xl group-hover:bg-[#ff7300]/20 transition-all duration-500" />
                  <Icon className="w-5 h-5 text-[#ff7300] mx-auto mb-3 opacity-80" />
                  <div className="text-3xl sm:text-5xl font-black text-white font-display mb-2 bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">
                    <AnimatedCounter
                      end={stat.end}
                      suffix={stat.suffix}
                      decimals={stat.decimals ?? 0}
                    />
                  </div>
                  <div className="text-sm font-bold text-slate-200">{stat.label}</div>
                  <div className="text-[11px] text-slate-500 mt-1">{stat.sub}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ===== HORIZONTAL SCROLL SHOWCASE ===== */}
      <section ref={stripRef} className="relative z-10 overflow-hidden">
        <div className="absolute top-16 left-0 right-0 z-10 pointer-events-none">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Capabilities"
              title="One Network."
              highlight="Every Solution."
              subtitle="Scroll → explore what the Trackship network can move for you."
            />
          </div>
        </div>

        <div className="h-screen flex items-center">
          <div ref={trackRef} className="flex gap-6 pl-0 md:pl-[calc((100vw-80rem)/2+2.5rem)] pr-16 w-max">
            {SHOWCASE_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="group w-[78vw] sm:w-[420px] md:w-[460px] h-[420px] shrink-0 rounded-3xl p-8 flex flex-col justify-between bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/10 backdrop-blur-xl relative overflow-hidden"
              >
                <div
                  className="absolute top-0 left-8 right-8 h-px opacity-60"
                  style={{ background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)` }}
                />
                <div
                  className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"
                  style={{ background: item.accent }}
                />
                <div>
                  <div className="font-mono text-5xl font-black text-white/5 mb-6 select-none">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-4">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                    {item.desc}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold" style={{ color: item.accent }}>
                  <span>EXPLORE CAPABILITY</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
