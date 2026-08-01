'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react'

export function ContactFooter() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Courier Point Franchise',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.phone) {
      setSubmitted(true)
    }
  }

  return (
    <footer id="contact" className="relative z-10 pt-28 pb-12 bg-slate-50 border-t border-slate-200 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Contact Header + Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Contact Details (Left 5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ff7300]/10 border border-[#ff7300]/30 text-[#ff7300] text-xs font-bold uppercase tracking-wider mb-4">
                Get In Touch
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-display mb-4">
                TALK TO OUR LOGISTICS EXPERTS
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Have questions about B2B freight, courier point franchise packages, or pan-India shipment pickup? Reach out to our central team in Mumbai.
              </p>
            </div>

            <div className="space-y-4">
              {/* Address Card */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#005792] flex items-center justify-center text-white shrink-0 mt-0.5 shadow-md">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase">Head Office Address</h4>
                  <p className="text-sm font-semibold text-slate-900 mt-1 leading-snug">
                    411, 4th Floor, Lotus Business Park Premises, Near HP Petrol Pump, SV Road, Malad West, Mumbai, Maharashtra - 400064, India
                  </p>
                </div>
              </div>

              {/* Phone Helpline Card */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#ff7300] flex items-center justify-center text-white shrink-0 shadow-md">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase">24/7 Customer Helpline</h4>
                  <a href="tel:+919136601185" className="text-lg font-black text-[#ff7300] font-display hover:underline">
                    +91 9136601185
                  </a>
                </div>
              </div>

              {/* Email Card */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#005792] flex items-center justify-center text-white shrink-0 shadow-md">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase">Official Email Support</h4>
                  <a href="mailto:support@trackshiplogistics.com" className="text-sm font-bold text-[#005792] hover:underline">
                    support@trackshiplogistics.com
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shrink-0 shadow-md">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase">Operational Hours</h4>
                  <p className="text-xs font-bold text-slate-800">Monday – Sunday: 09:00 AM – 09:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Inquiry Form (Right 7 Cols) */}
          <div className="lg:col-span-7 rounded-3xl p-6 sm:p-8 bg-white border border-slate-200 shadow-2xl">
            <h3 className="text-2xl font-bold text-slate-900 font-display mb-2">Send Us a Direct Message</h3>
            <p className="text-xs text-slate-600 mb-6">Fill in details below and our logistics coordinator will connect with you.</p>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                <h4 className="text-xl font-bold text-slate-900">Message Sent Successfully!</h4>
                <p className="text-sm text-slate-700">
                  Thank you, <span className="text-slate-900 font-bold">{formData.name}</span>. We have received your inquiry regarding <span className="text-[#ff7300] font-bold">{formData.service}</span>.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-slate-100 text-xs font-bold text-slate-700 hover:text-slate-900 border border-slate-200"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ramesh Patel"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#ff7300]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 9876543210"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#ff7300]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="ramesh@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#ff7300]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Interested Service</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#ff7300]"
                    >
                      <option>Courier Point Franchise (₹19,999)</option>
                      <option>B2B Freight & Bulk Transport</option>
                      <option>Pan-India Express Air Shipping</option>
                      <option>Cold Chain Pharma Shipping</option>
                      <option>Warehousing & 3PL</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Message / Business Details</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your daily parcel volume, origin, destination or franchise location..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#ff7300] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#ff7300] to-[#e66000] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#ff7300]/25 hover:scale-[1.01] transition-transform"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry to Trackship Team</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Bottom Branding & Links */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="Trackship Logo" width={28} height={28} className="w-7 h-7 object-contain rounded-lg bg-white border border-slate-200 p-0.5 shadow-sm" />
            <span className="font-bold text-slate-900">Trackship Logistics Services</span>
            <span>© {new Date().getFullYear()} All Rights Reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#ff7300] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#ff7300] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#ff7300] transition-colors">Franchise Portal</a>
            <a href="https://trackshiplogistics.com" target="_blank" rel="noopener noreferrer" className="text-[#005792] hover:underline font-semibold">
              Official Website ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
