'use client'

import React, { useState } from 'react'
import { MapPin, ArrowRight, Phone, ShieldCheck, Navigation, Boxes, Route } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useScrollReveal } from '@/lib/use-scroll-reveal'

export function PanIndiaNetwork() {
  const [selectedCity, setSelectedCity] = useState('mumbai')
  const ref = useScrollReveal({ stagger: 0.08, y: 32 })

  const cities = [
    {
      id: 'mumbai',
      name: 'Mumbai (Headquarters)',
      tag: 'CENTRAL HQ & PAN-INDIA DISPATCH',
      address: '411, 4th Floor, Lotus Business Park Premises, Near HP Petrol Pump, SV Road, Malad West, Mumbai - 400064',
      phone: '+91 9136601185',
      outlets: '85+ Franchise Outlets',
      sla: 'Same-Day Local & 24h Metro Transit',
      pinCodes: '400001 to 400104 (100% Coverage)',
      coordinates: '19.1860° N, 72.8480° E',
      status: 'OPERATIONAL 24/7',
    },
    {
      id: 'delhi',
      name: 'Delhi NCR Hub',
      tag: 'NORTHERN REGION AIR CARGO HUB',
      address: 'Plot 48, Transport Nagar, Phase-2, Near IGI Airport Cargo Complex, New Delhi - 110037',
      phone: '+91 9136601185',
      outlets: '62+ Outlets',
      sla: '24h Express Air Delivery',
      pinCodes: '110001 to 110096',
      coordinates: '28.6139° N, 77.2090° E',
      status: 'OPERATIONAL 24/7',
    },
    {
      id: 'bengaluru',
      name: 'Bengaluru Tech Logistics',
      tag: 'SOUTHERN E-COMMERCE HUB',
      address: 'Building 12, Outer Ring Road Logistics Zone, Whitefield, Bengaluru - 560066',
      phone: '+91 9136601185',
      outlets: '54+ Outlets',
      sla: '24h Metro Transit',
      pinCodes: '560001 to 560100',
      coordinates: '12.9716° N, 77.5946° E',
      status: 'OPERATIONAL 24/7',
    },
    {
      id: 'hyderabad',
      name: 'Hyderabad Pharma Hub',
      tag: 'COLD CHAIN & SPECIALTY FREIGHT',
      address: 'Gachibowli Bio-Pharma Logistics Corridor, Hyderabad - 500032',
      phone: '+91 9136601185',
      outlets: '40+ Outlets',
      sla: 'Strict 2°C-8°C Thermal SLA',
      pinCodes: '500001 to 500090',
      coordinates: '17.3850° N, 78.4867° E',
      status: 'OPERATIONAL 24/7',
    },
    {
      id: 'chennai',
      name: 'Chennai Ocean & Air Port Hub',
      tag: 'PORT & SOUTHERN FREIGHT GATEWAY',
      address: 'Guindy Industrial Estate Freight Terminal, Chennai - 600032',
      phone: '+91 9136601185',
      outlets: '38+ Outlets',
      sla: '24h Air & 48h Surface Transit',
      pinCodes: '600001 to 600095',
      coordinates: '13.0827° N, 80.2707° E',
      status: 'OPERATIONAL 24/7',
    },
    {
      id: 'kolkata',
      name: 'Kolkata East Hub',
      tag: 'EASTERN REGION LOGISTICS CENTER',
      address: 'VIP Road Air Cargo Complex, Salt Lake City, Kolkata - 700091',
      phone: '+91 9136601185',
      outlets: '35+ Outlets',
      sla: '48h Surface & Express Air',
      pinCodes: '700001 to 700100',
      coordinates: '22.5726° N, 88.3639° E',
      status: 'OPERATIONAL 24/7',
    },
    {
      id: 'pune',
      name: 'Pune Industrial Network',
      tag: 'AUTOMOTIVE & HEAVY FREIGHT',
      address: 'Chakan Industrial Logistics Zone, Pune - 410501',
      phone: '+91 9136601185',
      outlets: '30+ Outlets',
      sla: 'Same-Day Mumbai-Pune Shuttle',
      pinCodes: '411001 to 411060',
      coordinates: '18.5204° N, 73.8567° E',
      status: 'OPERATIONAL 24/7',
    },
  ]

  const current = cities.find((c) => c.id === selectedCity) || cities[0]

  return (
    <section id="network" className="relative py-24 sm:py-32 z-10 overflow-hidden">
      <div className="orb w-[520px] h-[520px] bg-[#005792]/15 top-20 -right-56" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Nationwide Logistics Infrastructure"
          title="Pan-India Hub"
          highlight="Network & Cities"
          subtitle="Direct freight routes connecting 10,000+ pin codes across all states and union territories."
        />

        {/* Network Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* City Selection Tabs */}
          <div ref={ref} className="lg:col-span-5 space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1 mb-3 flex items-center gap-2">
              <Navigation className="w-3.5 h-3.5 text-[#ff7300]" />
              Select Strategic Hub City
            </h3>
            {cities.map((city) => {
              const active = selectedCity === city.id
              return (
                <button
                  key={city.id}
                  data-reveal
                  onClick={() => setSelectedCity(city.id)}
                  className={`w-full p-4 rounded-2xl text-left transition-all duration-300 flex items-center justify-between border backdrop-blur-md ${
                    active
                      ? 'bg-gradient-to-r from-[#ff7300]/20 to-transparent border-[#ff7300]/40 shadow-lg shadow-[#ff7300]/10 scale-[1.01]'
                      : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.06] hover:border-white/20'
                  }`}
                  aria-pressed={active}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm transition-all ${
                      active ? 'bg-gradient-to-tr from-[#ff7300] to-[#e66000] text-white shadow-lg shadow-[#ff7300]/30' : 'bg-white/5 border border-white/10 text-[#ff7300]'
                    }`}>
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className={`font-bold text-sm ${active ? 'text-white' : 'text-slate-300'}`}>{city.name}</h4>
                      <p className={`text-[11px] ${active ? 'text-[#ff7300]' : 'text-slate-500'}`}>{city.outlets}</p>
                    </div>
                  </div>
                  <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${active ? 'translate-x-1 text-[#ff7300]' : 'text-slate-600'}`} />
                </button>
              )
            })}
          </div>

          {/* City Detail Card */}
          <div
            key={current.id}
            data-reveal
            className="lg:col-span-7 rounded-3xl p-6 sm:p-8 glass-dark border border-white/10 shadow-2xl shadow-black/40 relative overflow-hidden animate-in"
          >
            {/* Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#ff7300]/10 via-[#38bdf8]/5 to-transparent blur-3xl pointer-events-none" />
            <div className="grid-overlay absolute inset-0 opacity-40" />

            <div className="relative">
              <div className="flex items-center justify-between flex-wrap gap-4 mb-6 pb-6 border-b border-white/10">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold px-3 py-1.5 rounded-full bg-[#ff7300]/10 text-[#ff7300] border border-[#ff7300]/30">
                    <ShieldCheck className="w-3 h-3" />
                    {current.tag}
                  </span>
                  <h3 className="font-display font-black text-2xl sm:text-3xl text-white mt-3">{current.name}</h3>
                  <p className="text-xs text-slate-500 font-mono mt-1">{current.coordinates}</p>
                </div>
                <span className="text-xs font-bold px-3.5 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-2 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  {current.status}
                </span>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                  <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1.5">
                    <Route className="w-3 h-3 text-[#38bdf8]" />
                    SLA Commitment
                  </span>
                  <p className="text-sm font-bold text-white mt-1.5">{current.sla}</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                  <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1.5">
                    <Boxes className="w-3 h-3 text-[#ff7300]" />
                    Pin Code Coverage
                  </span>
                  <p className="text-sm font-bold text-white mt-1.5">{current.pinCodes}</p>
                </div>
              </div>

              {/* Address */}
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 mb-8">
                <span className="text-[11px] text-slate-500 font-medium">Hub Facility Address</span>
                <p className="text-sm text-slate-300 leading-relaxed mt-1.5">{current.address}</p>
              </div>

              {/* Phone CTA */}
              <a
                href={`tel:${current.phone.replace(/\s/g, '')}`}
                className="inline-flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-[#ff7300]/15 to-transparent border border-[#ff7300]/30 text-white text-sm font-bold hover:from-[#ff7300]/25 hover:border-[#ff7300]/50 transition-all"
              >
                <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#ff7300] to-[#e66000] flex items-center justify-center shadow-lg shadow-[#ff7300]/30">
                  <Phone className="w-4 h-4 text-white" />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Hub Helpline</span>
                  {current.phone}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
