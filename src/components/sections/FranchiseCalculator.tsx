'use client'

import React, { useState } from 'react'
import { Store, Calculator, CheckCircle2, ShieldCheck, Send } from 'lucide-react'

export function FranchiseCalculator() {
  const [dailyParcels, setDailyParcels] = useState(50)
  const [avgTicketSize, setAvgTicketSize] = useState(120)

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
    <section id="franchise" className="relative py-28 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ff7300]/10 border border-[#ff7300]/30 text-[#ff7300] text-xs font-bold uppercase tracking-wider mb-4">
            Franchise Opportunity Package (₹19,999 Only)
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-display tracking-tight mb-4">
            START YOUR COURIER POINT FRANCHISE
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Become a Trackship Logistics partner with low capital, full software access, marketing assets, and high recurring profit margins.
          </p>
        </div>

        {/* Calculator + Form Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Interactive ROI Calculator (Left 7 Cols) */}
          <div className="lg:col-span-7 rounded-3xl p-6 sm:p-8 bg-white/95 border border-slate-200 shadow-2xl space-y-6 text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#ff7300] flex items-center justify-center text-white font-bold shadow-md">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 font-display">Interactive ROI Profit Estimator</h3>
                  <p className="text-xs text-slate-500">Calculate your estimated monthly earnings</p>
                </div>
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-300">
                35% Avg Commission
              </span>
            </div>

            {/* Slider 1: Daily Parcel Volume */}
            <div>
              <div className="flex justify-between text-sm font-bold mb-2">
                <span className="text-slate-700">Estimated Daily Bookings:</span>
                <span className="text-[#ff7300] text-base font-display font-black">{dailyParcels} Parcels / Day</span>
              </div>
              <input
                type="range"
                min="10"
                max="300"
                step="5"
                value={dailyParcels}
                onChange={(e) => setDailyParcels(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#ff7300]"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>10 Parcels</span>
                <span>150 Parcels</span>
                <span>300 Parcels</span>
              </div>
            </div>

            {/* Slider 2: Average Ticket Size */}
            <div>
              <div className="flex justify-between text-sm font-bold mb-2">
                <span className="text-slate-700">Average Parcel Shipping Fee:</span>
                <span className="text-[#005792] text-base font-display font-black">₹{avgTicketSize} / Parcel</span>
              </div>
              <input
                type="range"
                min="50"
                max="350"
                step="10"
                value={avgTicketSize}
                onChange={(e) => setAvgTicketSize(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#005792]"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>₹50</span>
                <span>₹200</span>
                <span>₹350</span>
              </div>
            </div>

            {/* Live Outputs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[11px] text-slate-500 font-medium">Monthly Volume</span>
                <p className="text-lg font-bold text-slate-900 font-display mt-1">{monthlyParcels.toLocaleString()} Parcels</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[11px] text-slate-500 font-medium">Total Monthly Revenue</span>
                <p className="text-lg font-bold text-[#005792] font-display mt-1">₹{monthlyRevenue.toLocaleString()}</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#005792]/10 border border-[#005792]/30 col-span-2 sm:col-span-1 shadow-sm">
                <span className="text-[11px] text-[#005792] font-bold uppercase">Estimated Monthly Profit</span>
                <p className="text-xl font-black text-[#ff7300] font-display mt-1">₹{netCommission.toLocaleString()}</p>
              </div>
            </div>

            {/* Franchise Offer Box */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between flex-wrap gap-4">
              <div>
                <span className="text-xs text-amber-800 font-bold uppercase tracking-wider">Turnkey Investment Package</span>
                <div className="text-2xl font-black text-slate-900 font-display">₹19,999 <span className="text-xs font-normal text-slate-500">(One-Time Setup)</span></div>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-500">Estimated Payback Period</span>
                <div className="text-base font-bold text-emerald-700">{paybackMonths} Months</div>
              </div>
            </div>
          </div>

          {/* Instant Franchise Application Form (Right 5 Cols) */}
          <div className="lg:col-span-5 rounded-3xl p-6 sm:p-8 bg-white/95 border border-slate-200 shadow-2xl flex flex-col justify-between text-slate-900">
            <div>
              <div className="flex items-center gap-2 text-[#ff7300] text-xs font-bold uppercase mb-2">
                <Store className="w-4 h-4" />
                <span>Apply for Franchise</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 font-display mb-2">Join Trackship Network</h3>
              <p className="text-xs text-slate-600 mb-6">
                Fill out the quick form to receive the official Trackship Courier Point Franchise Starter Kit & Callback.
              </p>

              {formSubmitted ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-lg font-bold text-slate-900">Application Received!</h4>
                  <p className="text-xs text-slate-700">
                    Thank you, <span className="text-slate-900 font-bold">{name}</span>. Our franchise team will contact you at <span className="text-[#005792] font-bold">{phone}</span> within 2 hours.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="mt-4 px-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold text-slate-700 hover:text-slate-900 border border-slate-200"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFranchiseSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Adarsh Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#ff7300]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Phone / WhatsApp Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 9876543210"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#ff7300]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Proposed City / Location</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Mumbai, Malad West"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#ff7300]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#ff7300] to-[#e66000] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#ff7300]/25 hover:scale-[1.02] transition-transform"
                  >
                    <Send className="w-4 h-4" />
                    <span>Get Franchise Kit & Callback</span>
                  </button>
                </form>
              )}
            </div>

            <div className="pt-6 border-t border-slate-200 text-[11px] text-slate-500 flex items-center gap-2 mt-6">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Official Package by Trackship Logistics Services (Mumbai HQ)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
