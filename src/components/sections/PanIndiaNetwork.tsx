'use client'

import React, { useState } from 'react'
import { MapPin, Navigation, Building, Clock, ShieldCheck, ArrowRight, Phone } from 'lucide-react'

export function PanIndiaNetwork() {
  const [selectedCity, setSelectedCity] = useState('mumbai')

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
    <section id="network" className="relative py-28 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ff7300]/10 border border-[#ff7300]/30 text-[#ff7300] text-xs font-bold uppercase tracking-wider mb-4">
            Nationwide Logistics Infrastructure
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-display tracking-tight mb-4">
            PAN-INDIA HUB NETWORK & CITIES
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Direct freight routes connecting 10,000+ pin codes across all states and union territories.
          </p>
        </div>

        {/* Network Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* City Selection Tabs (Left 5 Cols) */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1 mb-2">
              Select Strategic Hub City:
            </h3>
            {cities.map((city) => {
              const active = selectedCity === city.id
              return (
                <button
                  key={city.id}
                  onClick={() => setSelectedCity(city.id)}
                  className={`w-full p-4 rounded-2xl text-left transition-all flex items-center justify-between border ${
                    active
                      ? 'bg-[#005792] border-[#005792] text-white shadow-xl scale-[1.02]'
                      : 'bg-white/90 border-slate-200 text-slate-800 hover:bg-slate-100 shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${
                      active ? 'bg-white text-[#005792]' : 'bg-slate-100 text-[#ff7300]'
                    }`}>
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{city.name}</h4>
                      <p className={`text-[11px] ${active ? 'text-cyan-100' : 'text-slate-500'}`}>{city.outlets}</p>
                    </div>
                  </div>
                  <ArrowRight className={`w-4 h-4 transition-transform ${active ? 'translate-x-1 text-white' : 'text-slate-400'}`} />
                </button>
              )
            })}
          </div>

          {/* City Detail Card (Right 7 Cols) */}
          <div className="lg:col-span-7 rounded-3xl p-6 sm:p-8 bg-white/95 border border-slate-200 shadow-2xl relative overflow-hidden text-slate-900">
            {/* Background Map Grid Silhouette */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-[#ff7300]/10 to-transparent blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between flex-wrap gap-4 mb-6 pb-6 border-b border-slate-200">
              <div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#ff7300]/10 text-[#ff7300] border border-[#ff7300]/30">
                  {current.tag}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-display mt-2">{current.name}</h3>
              </div>
              <span className="text-xs font-bold px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-700 border border-emerald-300 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                {current.status}
              </span>
            </div>

            {/* City Hub Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
                  <Clock className="w-4 h-4 text-[#ff7300]" />
                  <span>Transit SLA Performance</span>
                </div>
                <p className="text-sm font-bold text-slate-900">{current.sla}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
                  <Building className="w-4 h-4 text-[#005792]" />
                  <span>Franchise & Delivery Outlets</span>
                </div>
                <p className="text-sm font-bold text-slate-900">{current.outlets}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
                  <Navigation className="w-4 h-4 text-emerald-600" />
                  <span>GPS Hub Coordinates</span>
                </div>
                <p className="text-xs font-mono font-bold text-emerald-700">{current.coordinates}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
                  <ShieldCheck className="w-4 h-4 text-purple-600" />
                  <span>Pin Code Range</span>
                </div>
                <p className="text-xs font-bold text-slate-800">{current.pinCodes}</p>
              </div>
            </div>

            {/* Address & Direct Helpline */}
            <div className="p-5 rounded-2xl bg-slate-100 border border-slate-200 mb-6">
              <span className="text-xs font-bold text-[#005792] uppercase tracking-wider">Official Hub Address:</span>
              <p className="text-sm text-slate-800 mt-1 leading-relaxed">{current.address}</p>
            </div>

            <div className="flex items-center justify-between flex-wrap gap-4 pt-2">
              <a
                href={`tel:${current.phone}`}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#ff7300] to-[#e66000] text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-[#ff7300]/25 hover:scale-105 transition-transform"
              >
                <Phone className="w-4 h-4" />
                <span>Call Hub Manager ({current.phone})</span>
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-2 border border-slate-300 transition-colors shadow-sm"
              >
                <span>Book Pickup in {current.name.split(' ')[0]}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
