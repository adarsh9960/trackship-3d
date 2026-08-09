'use client'

import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Package, Truck, MapPin, BellRing } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const STEPS = [
  {
    icon: Package,
    step: '01',
    title: 'Book Your Shipment',
    description:
      'Create a consignment in seconds via web, mobile app, or API. Get an instant AWB number, automated E-waybill, and scheduled doorstep pickup.',
    detail: 'Average pickup in under 90 minutes',
  },
  {
    icon: Truck,
    step: '02',
    title: 'Smart Route Dispatch',
    description:
      'Our AI routing engine assigns the fastest surface or air route across our 500+ outlet network, optimizing cost, transit time, and carbon footprint.',
    detail: 'AI-optimized routing across 10,000+ pin codes',
  },
  {
    icon: MapPin,
    step: '03',
    title: 'Live 3D Highway Tracking',
    description:
      'Watch your parcel move in real time on the 3D highway map — GPS location, thermal readings for cold chain, and milestone updates at every hub.',
    detail: 'GPS-accurate, updated every 30 seconds',
  },
  {
    icon: BellRing,
    step: '04',
    title: 'Digital Proof of Delivery',
    description:
      'Recipients get OTP-verified delivery with a digital POD, instant SMS/WhatsApp notification, and COD settlement straight to your account.',
    detail: '99.4% on-time SLA with zero-touch POD',
  },
]

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null)
  const stepsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const steps = stepsRef.current
    if (!section || !steps) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      // Progress line grows as user scrolls through steps
      gsap.fromTo(
        '.how-progress-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: steps,
            start: 'top 70%',
            end: 'bottom 60%',
            scrub: 0.6,
          },
        }
      )

      // Each step: fade/slide in with stagger as it enters
      gsap.utils.toArray<HTMLElement>('.how-step').forEach((step) => {
        gsap.fromTo(
          step,
          { opacity: 0, x: -48 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 78%',
              once: true,
            },
          }
        )
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section id="how-it-works" ref={sectionRef} className="relative py-24 sm:py-32 z-10 overflow-hidden">
      <div className="orb w-[480px] h-[480px] bg-[#38bdf8]/8 top-1/3 -right-64" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="How It Works"
          title="From Booking to Delivery in"
          highlight="4 Simple Steps"
          subtitle="A frictionless, fully-tracked shipping experience engineered for businesses of every size."
          badgeVariant="blue"
        />

        <div ref={stepsRef} className="relative max-w-3xl mx-auto">
          {/* Progress line */}
          <div className="absolute left-7 sm:left-8 top-0 bottom-0 w-px bg-white/10 overflow-hidden">
            <div className="how-progress-line w-full h-full origin-top bg-gradient-to-b from-[#ff7300] via-[#fbbf24] to-[#38bdf8] shadow-[0_0_12px_rgba(255,115,0,0.5)]" />
          </div>

          <div className="space-y-14 sm:space-y-16">
            {STEPS.map((s, idx) => {
              const Icon = s.icon
              return (
                <div key={idx} className="how-step relative flex gap-6 sm:gap-10">
                  {/* Node */}
                  <div className="relative z-10 shrink-0">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl glass-dark border border-white/15 flex items-center justify-center shadow-xl shadow-black/40">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#ff7300]" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#ff7300]/15 border border-[#ff7300]/40 flex items-center justify-center font-mono text-[10px] font-bold text-[#ff7300] backdrop-blur-md">
                      {s.step}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-2.5">
                      {s.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-3">
                      {s.description}
                    </p>
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[11px] font-semibold text-[#38bdf8]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
                      {s.detail}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
