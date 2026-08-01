'use client'

import React from 'react'
import { Store, Truck, Plane, Snowflake, Zap, Building2, ArrowUpRight, Check } from 'lucide-react'

export function ServicesSection() {
  const services = [
    {
      icon: Store,
      title: 'Courier Point Franchise',
      tag: 'POPULAR BUSINESS PACKAGE',
      description: 'Start your own Trackship Courier Outlet with low initial investment (₹19,999), full software access, marketing materials, and high profit margins.',
      features: ['Turnkey Setup in 48 Hours', 'Pan-India Booking Software', 'High Per-Parcel Commission', 'Dedicated Account Manager'],
      color: 'from-[#ff7300] to-amber-500',
      badgeColor: 'bg-[#ff7300]/10 text-[#ff7300] border-[#ff7300]/30',
    },
    {
      icon: Truck,
      title: 'B2B Freight & Bulk Supply',
      tag: 'ENTERPRISE SOLUTIONS',
      description: 'Customized heavy cargo and surface logistics for manufacturers, wholesalers, and SMEs with dedicated truck fleets and guaranteed SLA delivery.',
      features: ['Full Truck Load (FTL)', 'Part Truck Load (PTL)', 'GST & E-Waybill Support', 'Real-Time GPS Fleet Tracking'],
      color: 'from-blue-600 to-[#005792]',
      badgeColor: 'bg-[#005792]/10 text-[#005792] border-[#005792]/30',
    },
    {
      icon: Plane,
      title: 'Pan-India Express Air Shipping',
      tag: 'FASTEST TRANSIT',
      description: 'Same-day & next-day air cargo dispatch connecting top commercial hubs and remote locations across 10,000+ pin codes in India.',
      features: ['24-Hour Doorstep Pick', 'High Priority Aircraft Routing', 'Temperature-Sensitive Handling', 'Digital Proof of Delivery'],
      color: 'from-emerald-600 to-teal-500',
      badgeColor: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/30',
    },
    {
      icon: Snowflake,
      title: 'Cold Chain & Pharma Logistics',
      tag: 'TEMPERATURE CONTROLLED',
      description: 'Refrigerated trucks and cold storage facilities for pharmaceuticals, perishables, and bio-samples requiring strict 2°C to 8°C thermal integrity.',
      features: ['Real-Time Thermal Sensors', 'Vaccine & Pharma Compliant', 'Multi-Zone Refrigeration', '24/7 Temperature Alerts'],
      color: 'from-sky-600 to-blue-500',
      badgeColor: 'bg-sky-500/10 text-sky-700 border-sky-500/30',
    },
    {
      icon: Zap,
      title: 'Last-Mile Smart Dispatch',
      tag: 'HYPERLOCAL SPEED',
      description: 'AI-routed urban delivery network ensuring high-speed last-mile fulfillment with live SMS tracking links for end-customers.',
      features: ['Automated Route Batching', 'Digital OTP Delivery Check', 'Instant COD Settlement', 'Zero Damage Guarantee'],
      color: 'from-purple-600 to-indigo-500',
      badgeColor: 'bg-purple-500/10 text-purple-700 border-purple-500/30',
    },
    {
      icon: Building2,
      title: 'Warehousing & 3PL Storage',
      tag: 'SMART METRO HUBS',
      description: 'Strategic micro-fulfillment centers in Mumbai, Delhi, Bengaluru, and major metro hubs with automated inventory scanning and order pick-pack.',
      features: ['WMS Software Integration', 'Flexible Space Leasing', 'Inventory Security Guard', 'Same-Day Dispatch Service'],
      color: 'from-amber-600 to-[#ff7300]',
      badgeColor: 'bg-amber-500/10 text-amber-700 border-amber-500/30',
    },
  ]

  return (
    <section id="services" className="relative py-28 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#005792]/10 border border-[#005792]/20 text-[#005792] text-xs font-bold uppercase tracking-wider mb-4">
            Our Core Logistics Offerings
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-display tracking-tight mb-4">
            COMPREHENSIVE LOGISTICS & COURIER SERVICES
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Engineered for reliability, speed, and business growth across every pin code in India.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <div
                key={idx}
                className="group relative rounded-3xl p-6 sm:p-8 bg-white/95 border border-slate-200 shadow-xl hover:shadow-2xl hover:border-[#ff7300]/40 flex flex-col justify-between overflow-hidden transition-all duration-300"
              >
                {/* Background Accent Glow on Hover */}
                <div className={`absolute -right-20 -bottom-20 w-48 h-48 rounded-full bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500`} />

                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${service.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${service.badgeColor}`}>
                      {service.tag}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-slate-900 font-display mb-3 group-hover:text-[#ff7300] transition-colors flex items-center justify-between">
                    <span>{service.title}</span>
                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity text-[#ff7300]" />
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Feature Checkmarks */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom CTA Action Button */}
                <a
                  href="#contact"
                  className="w-full py-2.5 rounded-xl bg-slate-100 group-hover:bg-[#005792] text-slate-800 group-hover:text-white border border-slate-200 text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <span>Enquire for {service.title.split(' ')[0]}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
