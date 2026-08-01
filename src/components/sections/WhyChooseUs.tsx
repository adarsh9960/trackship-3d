'use client'

import React from 'react'
import { ShieldCheck, Cpu, Clock, DollarSign } from 'lucide-react'

export function WhyChooseUs() {
  const stats = [
    { value: '15M+', label: 'Successful Deliveries', sub: 'Across 28 Indian States' },
    { value: '10,000+', label: 'Pin Codes Served', sub: 'Urban & Rural Connectivity' },
    { value: '500+', label: 'Franchise Outlets', sub: 'Growing Partner Network' },
    { value: '99.4%', label: 'On-Time SLA Record', sub: 'Strict Delivery Timelines' },
  ]

  const pillars = [
    {
      icon: DollarSign,
      title: 'Lowest Entry Franchise Package',
      description: 'Start your courier point for just ₹19,999 with zero royalties, turnkey branding, and instant booking portal access.',
    },
    {
      icon: Cpu,
      title: 'Advanced 3D & AI Dispatching',
      description: 'Automated package routing and live 3D highway tracking to minimize transit delays and maximize transparency.',
    },
    {
      icon: ShieldCheck,
      title: '100% Parcel Safety Guarantee',
      description: 'End-to-end cargo insurance, tamper-proof security seals, and digital OTP proof-of-delivery for every package.',
    },
    {
      icon: Clock,
      title: 'Guaranteed SLA & Express Dispatch',
      description: 'Same-day metro dispatch, dedicated air cargo slots, and 24-hour turnaround for urgent business shipments.',
    },
  ]

  return (
    <section id="why-us" className="relative py-28 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Animated Stat Counters Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-3xl bg-white/95 border border-slate-200 text-center shadow-xl relative overflow-hidden group hover:border-[#ff7300]/40 transition-all"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#ff7300]/10 rounded-full blur-xl group-hover:bg-[#ff7300]/20 transition-all" />
              <div className="text-3xl sm:text-5xl font-black text-slate-900 font-display mb-2 group-hover:text-[#ff7300] transition-colors">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-slate-800">{stat.label}</div>
              <div className="text-xs text-slate-500 mt-1">{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#005792]/10 border border-[#005792]/20 text-[#005792] text-xs font-bold uppercase tracking-wider mb-4">
            The Trackship Advantage
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-display tracking-tight mb-4">
            WHY STARTUPS & ENTERPRISES TRUST TRACKSHIP
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            We combine high-tech logistics software with localized franchise delivery hubs across India.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-white/95 border border-slate-200 shadow-xl flex items-start gap-6 hover:shadow-2xl hover:border-[#ff7300]/30 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#ff7300] to-amber-500 flex items-center justify-center text-white shrink-0 shadow-lg shadow-[#ff7300]/20">
                  <Icon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 font-display mb-2">{pillar.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
