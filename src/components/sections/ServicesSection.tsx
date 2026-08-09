'use client'

import React from 'react'
import { Store, Truck, Plane, Snowflake, Zap, Building2, ArrowUpRight, Check } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useScrollReveal } from '@/lib/use-scroll-reveal'

export function ServicesSection() {
  const ref = useScrollReveal({ stagger: 0.12, y: 40 })

  const services = [
    {
      icon: Store,
      title: 'Courier Point Franchise',
      tag: 'POPULAR BUSINESS PACKAGE',
      description: 'Start your own Trackship Courier Outlet with low initial investment (₹19,999), full software access, marketing materials, and high profit margins.',
      features: ['Turnkey Setup in 48 Hours', 'Pan-India Booking Software', 'High Per-Parcel Commission', 'Dedicated Account Manager'],
      gradient: 'from-[#ff7300] to-amber-500',
      glow: 'group-hover:shadow-[#ff7300]/20',
      border: 'group-hover:border-[#ff7300]/40',
      iconBg: 'bg-gradient-to-tr from-[#ff7300] to-amber-500',
    },
    {
      icon: Truck,
      title: 'B2B Freight & Bulk Supply',
      tag: 'ENTERPRISE SOLUTIONS',
      description: 'Customized heavy cargo and surface logistics for manufacturers, wholesalers, and SMEs with dedicated truck fleets and guaranteed SLA delivery.',
      features: ['Full Truck Load (FTL)', 'Part Truck Load (PTL)', 'GST & E-Waybill Support', 'Real-Time GPS Fleet Tracking'],
      gradient: 'from-blue-500 to-[#005792]',
      glow: 'group-hover:shadow-[#38bdf8]/20',
      border: 'group-hover:border-[#38bdf8]/40',
      iconBg: 'bg-gradient-to-tr from-blue-500 to-[#005792]',
    },
    {
      icon: Plane,
      title: 'Pan-India Express Air Shipping',
      tag: 'FASTEST TRANSIT',
      description: 'Same-day & next-day air cargo dispatch connecting top commercial hubs and remote locations across 10,000+ pin codes in India.',
      features: ['24-Hour Doorstep Pick', 'High Priority Aircraft Routing', 'Temperature-Sensitive Handling', 'Digital Proof of Delivery'],
      gradient: 'from-emerald-500 to-teal-500',
      glow: 'group-hover:shadow-emerald-500/20',
      border: 'group-hover:border-emerald-500/40',
      iconBg: 'bg-gradient-to-tr from-emerald-500 to-teal-500',
    },
    {
      icon: Snowflake,
      title: 'Cold Chain & Pharma Logistics',
      tag: 'TEMPERATURE CONTROLLED',
      description: 'Refrigerated trucks and cold storage facilities for pharmaceuticals, perishables, and bio-samples requiring strict 2°C to 8°C thermal integrity.',
      features: ['Real-Time Thermal Sensors', 'Vaccine & Pharma Compliant', 'Multi-Zone Refrigeration', '24/7 Temperature Alerts'],
      gradient: 'from-sky-500 to-blue-500',
      glow: 'group-hover:shadow-sky-500/20',
      border: 'group-hover:border-sky-500/40',
      iconBg: 'bg-gradient-to-tr from-sky-500 to-blue-500',
    },
    {
      icon: Zap,
      title: 'Last-Mile Smart Dispatch',
      tag: 'HYPERLOCAL SPEED',
      description: 'AI-routed urban delivery network ensuring high-speed last-mile fulfillment with live SMS tracking links for end-customers.',
      features: ['Automated Route Batching', 'Digital OTP Delivery Check', 'Instant COD Settlement', 'Zero Damage Guarantee'],
      gradient: 'from-purple-500 to-indigo-500',
      glow: 'group-hover:shadow-purple-500/20',
      border: 'group-hover:border-purple-500/40',
      iconBg: 'bg-gradient-to-tr from-purple-500 to-indigo-500',
    },
    {
      icon: Building2,
      title: 'Warehousing & 3PL Storage',
      tag: 'SMART METRO HUBS',
      description: 'Strategic micro-fulfillment centers in Mumbai, Delhi, Bengaluru, and major metro hubs with automated inventory scanning and order pick-pack.',
      features: ['WMS Software Integration', 'Flexible Space Leasing', 'Inventory Security Guard', 'Same-Day Dispatch Service'],
      gradient: 'from-amber-500 to-[#ff7300]',
      glow: 'group-hover:shadow-amber-500/20',
      border: 'group-hover:border-amber-500/40',
      iconBg: 'bg-gradient-to-tr from-amber-500 to-[#ff7300]',
    },
  ]

  return (
    <section id="services" className="relative py-24 sm:py-32 z-10 overflow-hidden">
      {/* Ambient */}
      <div className="orb w-[420px] h-[420px] bg-[#ff7300]/8 top-40 -left-52" />
      <div className="orb w-[420px] h-[420px] bg-[#005792]/15 bottom-40 -right-52" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Core Logistics Offerings"
          title="Comprehensive Logistics &"
          highlight="Courier Services"
          subtitle="Engineered for reliability, speed, and business growth across every pin code in India."
        />

        {/* 6 Services Grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <article
                key={idx}
                data-reveal
                className="group relative rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/10 backdrop-blur-xl hover:-translate-y-1.5 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-xl shadow-black/30 hover:shadow-2xl"
              >
                {/* Hover Glow */}
                <div className={`absolute -right-20 -bottom-20 w-56 h-56 rounded-full bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-15 blur-2xl transition-opacity duration-700`} />

                {/* Top border gradient line on hover */}
                <div className={`absolute top-0 left-6 right-6 h-px bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative">
                  {/* Icon & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl ${service.iconBg} flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/10 bg-white/5 text-slate-300 group-hover:text-[#ff7300] group-hover:border-[#ff7300]/30 transition-colors">
                      {service.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white font-display mb-3 flex items-center justify-between">
                    <span className="group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-[#ff7300] transition-all duration-300">
                      {service.title}
                    </span>
                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all text-[#ff7300] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Feature Checkmarks */}
                  <ul className="space-y-2.5 mb-6">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5 text-xs text-slate-300">
                        <span className="w-4 h-4 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 text-emerald-400" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  className="w-full py-3 rounded-xl bg-white/5 group-hover:bg-gradient-to-r group-hover:from-[#ff7300] group-hover:to-[#e66000] text-slate-300 group-hover:text-white border border-white/10 group-hover:border-transparent text-xs font-bold flex items-center justify-center gap-2 transition-all duration-300 shadow-sm"
                >
                  <span>Enquire for {service.title.split(' ')[0]}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
