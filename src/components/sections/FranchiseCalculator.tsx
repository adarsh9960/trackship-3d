'use client'

import React, { useState } from 'react'
import { Store, Calculator, CheckCircle2, ShieldCheck, Send } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { useScrollReveal } from '@/lib/use-scroll-reveal'

export function FranchiseCalculator() {
  const [dailyParcels, setDailyParcels] = useState(50)
  const [avgTicketSize, setAvgTicketSize] = useState(120)
  const ref = useScrollReveal({ stagger: 0.1, y: 36 })

  // Calculated estimates
  const monthlyParcels = dailyParcels * 30
  const monthlyRevenue = monthlyParcels * avgTicketSize
  const netCommission = Math.round(monthlyRevenue * 0.35) // 35% commission
  const initialSetupFee = 19999
  const paybackMonths = (initialSetupFee / (netCommission || 1)).toFixed(1)

  const [formSubmitted, setFormSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')

  const handleFranchiseSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name && phone) {
      setFormSubmitted(true)
    }
  }

  return (
    <section id="franchise" className="relative py-24 sm:py-32 z-10 overflow-hidden">
      <div className="orb w-[460px] h-[460px] bg-[#fbbf24]/8 top-20 -left-56" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Franchise Opportunity Package (₹19,999 Only)"
          title="Start Your Courier Point"
          highlight="Franchise"
          subtitle="Become a Trackship Logistics partner with low capital, full software access, marketing assets, and high recurring profit margins."
        />

        {/* Calculator + Form */}
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Interactive ROI Calculator */}
          <div data-reveal className="lg:col-span-7 rounded-3xl p-6 sm:p-8 glass-dark border border-white/10 shadow-2xl shadow-black/40 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ff7300] to-[#e66000] flex items-center justify-center text-white font-bold shadow-lg shadow-[#ff7300]/25">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-white">Interactive ROI Profit Estimator</h3>
                  <p className="text-xs text-slate-500">Calculate your estimated monthly earnings</p>
                </div>
              </div>
              <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                35% Avg Commission
              </span>
            </div>

            {/* Slider 1 */}
            <div>
              <div className="flex justify-between text-sm font-bold mb-2.5">
                <span className="text-slate-400">Estimated Daily Bookings:</span>
                <span className="text-[#ff7300] text-base font-display font-black">{dailyParcels} Parcels / Day</span>
              </div>
              <input
                type="range"
                min="10"
                max="300"
                step="5"
                value={dailyParcels}
                onChange={(e) => setDailyParcels(Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[#ff7300]"
                aria-label="Daily parcel volume"
              />
              <div className="flex justify-between text-[10px] text-slate-600 mt-1.5">
                <span>10 Parcels</span>
                <span>150 Parcels</span>
                <span>300 Parcels</span>
              </div>
            </div>

            {/* Slider 2 */}
            <div>
              <div className="flex justify-between text-sm font-bold mb-2.5">
                <span className="text-slate-400">Average Parcel Shipping Fee:</span>
                <span className="text-[#38bdf8] text-base font-display font-black">₹{avgTicketSize} / Parcel</span>
              </div>
              <input
                type="range"
                min="50"
                max="350"
                step="10"
                value={avgTicketSize}
                onChange={(e) => setAvgTicketSize(Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[#38bdf8]"
                aria-label="Average parcel fee"
              />
              <div className="flex justify-between text-[10px] text-slate-600 mt-1.5">
                <span>₹50</span>
                <span>₹200</span>
                <span>₹350</span>
              </div>
            </div>

            {/* Live Outputs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10">
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                <span className="text-[11px] text-slate-500 font-medium">Monthly Volume</span>
                <p className="font-display font-bold text-lg text-white mt-1">{monthlyParcels.toLocaleString('en-IN')} Parcels</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                <span className="text-[11px] text-slate-500 font-medium">Total Monthly Revenue</span>
                <p className="font-display font-bold text-lg text-[#38bdf8] mt-1">₹{monthlyRevenue.toLocaleString('en-IN')}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#ff7300]/10 border border-[#ff7300]/30 col-span-2 sm:col-span-1 shadow-lg shadow-[#ff7300]/5">
                <span className="text-[11px] text-[#ff7300] font-bold uppercase">Est. Monthly Profit</span>
                <p className="font-display font-black text-xl text-[#ff7300] mt-1">₹{netCommission.toLocaleString('en-IN')}</p>
              </div>
            </div>

            {/* Offer Box */}
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between flex-wrap gap-4">
              <div>
                <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">Turnkey Investment Package</span>
                <div className="font-display font-black text-2xl text-white">
                  ₹19,999 <span className="text-xs font-normal text-slate-500">(One-Time Setup)</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-500">Estimated Payback Period</span>
                <div className="text-base font-bold text-emerald-400">{paybackMonths} Months</div>
              </div>
            </div>
          </div>

          {/* Franchise Application Form */}
          <div data-reveal className="lg:col-span-5 rounded-3xl p-6 sm:p-8 glass-dark border border-white/10 shadow-2xl shadow-black/40 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#ff7300] text-xs font-bold uppercase mb-2">
                <Store className="w-4 h-4" />
                <span>Apply for Franchise</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-white mb-2">Join Trackship Network</h3>
              <p className="text-xs text-slate-500 mb-6">
                Fill out the quick form to receive the official Trackship Courier Point Franchise Starter Kit &amp; Callback.
              </p>

              {formSubmitted ? (
                <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h4 className="font-bold text-lg text-white">Application Received!</h4>
                  <p className="text-xs text-slate-300">
                    Thank you, <span className="text-white font-bold">{name}</span>. Our franchise team will contact you at{' '}
                    <span className="text-[#38bdf8] font-bold">{phone}</span> within 2 hours.
                  </p>
                  <MagneticButton
                    onClick={() => setFormSubmitted(false)}
                    className="btn-secondary text-xs !px-5 !py-2.5 mt-3"
                    ariaLabel="Submit another inquiry"
                  >
                    Submit Another Inquiry
                  </MagneticButton>
                </div>
              ) : (
                <form onSubmit={handleFranchiseSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="fr-name" className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name *</label>
                    <input
                      id="fr-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Adarsh Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff7300] focus:ring-2 focus:ring-[#ff7300]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="fr-phone" className="block text-xs font-semibold text-slate-300 mb-1.5">Phone / WhatsApp Number *</label>
                    <input
                      id="fr-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 9876543210"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff7300] focus:ring-2 focus:ring-[#ff7300]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="fr-city" className="block text-xs font-semibold text-slate-300 mb-1.5">Proposed City / Location</label>
                    <input
                      id="fr-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Mumbai, Malad West"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff7300] focus:ring-2 focus:ring-[#ff7300]/20 transition-all"
                    />
                  </div>

                  <MagneticButton type="submit" className="btn-primary w-full !py-3.5 text-sm" ariaLabel="Get franchise kit">
                    <Send className="w-4 h-4" />
                    <span>Get Franchise Kit &amp; Callback</span>
                  </MagneticButton>
                </form>
              )}
            </div>

            <div className="pt-6 border-t border-white/10 text-[11px] text-slate-500 flex items-center gap-2 mt-6">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Official Package by Trackship Logistics Services (Mumbai HQ)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
