'use client'

import React from 'react'
import { ShieldCheck, Cpu, Clock, DollarSign } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useScrollReveal } from '@/lib/use-scroll-reveal'

export function WhyChooseUs() {
  const ref = useScrollReveal({ stagger: 0.12, y: 40 })

  const pillars = [
    {
      icon: DollarSign,
      title: 'Lowest Entry Franchise Package',
      description: 'Start your courier point for just ₹19,999 with zero royalties, turnkey branding, and instant booking portal access.',
      accent: 'from-[#ff7300] to-amber-500',
      glow: 'group-hover:shadow-[#ff7300]/20',
    },
    {
      icon: Cpu,
      title: 'Advanced 3D & AI Dispatching',
      description: 'Automated package routing and live 3D highway tracking to minimize transit delays and maximize transparency.',
      accent: 'from-[#38bdf8] to-[#005792]',
      glow: 'group-hover:shadow-[#38bdf8]/20',
    },
    {
      icon: ShieldCheck,
      title: '100% Parcel Safety Guarantee',
      description: 'End-to-end cargo insurance, tamper-proof security seals, and digital OTP proof-of-delivery for every package.',
      accent: 'from-emerald-500 to-teal-500',
      glow: 'group-hover:shadow-emerald-500/20',
    },
    {
      icon: Clock,
      title: 'Guaranteed SLA & Express Dispatch',
      description: 'Same-day metro dispatch, dedicated air cargo slots, and 24-hour turnaround for urgent business shipments.',
      accent: 'from-purple-500 to-indigo-500',
      glow: 'group-hover:shadow-purple-500/20',
    },
  ]

  return (
    <section id="why-us" className="relative py-24 sm:py-32 z-10 overflow-hidden">
      <div className="orb w-[440px] h-[440px] bg-[#ff7300]/8 top-1/2 -left-56" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="The Trackship Advantage"
          title="Why Startups & Enterprises"
          highlight="Trust Trackship"
          subtitle="We combine high-tech logistics software with localized franchise delivery hubs across India."
        />

        {/* 4 Pillars Grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <div
                key={idx}
                data-reveal
                className="group relative p-8 rounded-3xl bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/10 backdrop-blur-xl flex items-start gap-6 hover:-translate-y-1 hover:border-white/20 transition-all duration-500 overflow-hidden"
              >
                <div className={`absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br ${pillar.accent} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-700`} />
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${pillar.accent} flex items-center justify-center text-white shrink-0 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                  <Icon className="w-7 h-7" />
                </div>
                <div className="relative">
                  <h3 className="font-display font-bold text-xl text-white mb-2.5">{pillar.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{pillar.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
