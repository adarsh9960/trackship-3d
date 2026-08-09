'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ArrowUpRight, Instagram, Linkedin, Youtube, Facebook } from 'lucide-react'
import { MagneticButton } from '@/components/ui/MagneticButton'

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

  const socials = [
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' },
    { icon: Facebook, label: 'Facebook', href: '#' },
  ]

  return (
    <footer id="contact" className="relative z-10 pt-24 sm:pt-32 pb-10 border-t border-white/10 bg-gradient-to-b from-transparent to-[#030408]">
      {/* Ambient glow */}
      <div className="orb w-[500px] h-[500px] bg-[#ff7300]/6 -bottom-64 left-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Contact Header + Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="section-badge mb-5">
                Get In Touch
              </div>
              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white mb-5 leading-tight">
                Talk To Our
                <br />
                <span className="text-gradient-primary">Logistics Experts</span>
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Have questions about B2B freight, courier point franchise packages, or pan-India
                shipment pickup? Reach out to our central team in Mumbai.
              </p>
            </div>

            <div className="space-y-4">
              {/* Address */}
              <div className="p-4 rounded-2xl glass-dark border border-white/10 flex items-start gap-4 hover:border-[#ff7300]/25 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ff7300] to-[#e66000] flex items-center justify-center text-white shrink-0 mt-0.5 shadow-lg shadow-[#ff7300]/25">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Head Office Address</h4>
                  <p className="text-sm font-semibold text-slate-200 mt-1 leading-snug">
                    411, 4th Floor, Lotus Business Park Premises, Near HP Petrol Pump, SV Road, Malad West, Mumbai, Maharashtra - 400064, India
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="p-4 rounded-2xl glass-dark border border-white/10 flex items-center gap-4 hover:border-[#ff7300]/25 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#38bdf8] to-[#005792] flex items-center justify-center text-white shrink-0 shadow-lg shadow-[#38bdf8]/25">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">24/7 Customer Helpline</h4>
                  <a href="tel:+919136601185" className="text-lg font-black text-[#ff7300] font-display hover:underline">
                    +91 9136601185
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="p-4 rounded-2xl glass-dark border border-white/10 flex items-center gap-4 hover:border-[#ff7300]/25 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#38bdf8] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Official Email Support</h4>
                  <a href="mailto:support@trackshiplogistics.com" className="text-sm font-bold text-[#38bdf8] hover:underline">
                    support@trackshiplogistics.com
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="p-4 rounded-2xl glass-dark border border-white/10 flex items-center gap-4 hover:border-[#ff7300]/25 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Operational Hours</h4>
                  <p className="text-xs font-bold text-slate-300">Monday – Sunday: 09:00 AM – 09:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Inquiry Form */}
          <div className="lg:col-span-7 rounded-3xl p-6 sm:p-8 glass-dark border border-white/10 shadow-2xl shadow-black/40">
            <h3 className="font-display font-bold text-2xl text-white mb-2">Send Us a Direct Message</h3>
            <p className="text-xs text-slate-500 mb-6">Fill in details below and our logistics coordinator will connect with you.</p>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4">
                <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
                <h4 className="text-xl font-bold text-white">Message Sent Successfully!</h4>
                <p className="text-sm text-slate-300">
                  Thank you, <span className="text-white font-bold">{formData.name}</span>. We have received your inquiry regarding{' '}
                  <span className="text-[#ff7300] font-bold">{formData.service}</span>.
                </p>
                <MagneticButton
                  onClick={() => setSubmitted(false)}
                  className="btn-secondary text-xs !px-6 !py-2.5"
                  ariaLabel="Send another inquiry"
                >
                  Send Another Inquiry
                </MagneticButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cf-name" className="block text-xs font-semibold text-slate-300 mb-1.5">Your Full Name *</label>
                    <input
                      id="cf-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ramesh Patel"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff7300] focus:ring-2 focus:ring-[#ff7300]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="cf-phone" className="block text-xs font-semibold text-slate-300 mb-1.5">Phone Number *</label>
                    <input
                      id="cf-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 9876543210"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff7300] focus:ring-2 focus:ring-[#ff7300]/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cf-email" className="block text-xs font-semibold text-slate-300 mb-1.5">Email Address</label>
                    <input
                      id="cf-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="ramesh@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff7300] focus:ring-2 focus:ring-[#ff7300]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="cf-service" className="block text-xs font-semibold text-slate-300 mb-1.5">Interested Service</label>
                    <select
                      id="cf-service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff7300] transition-all"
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
                  <label htmlFor="cf-msg" className="block text-xs font-semibold text-slate-300 mb-1.5">Message / Business Details</label>
                  <textarea
                    id="cf-msg"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your daily parcel volume, origin, destination or franchise location..."
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff7300] focus:ring-2 focus:ring-[#ff7300]/20 transition-all resize-none"
                  />
                </div>

                <MagneticButton type="submit" className="btn-primary w-full !py-4 text-sm" ariaLabel="Submit inquiry">
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry to Trackship Team</span>
                </MagneticButton>
              </form>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden p-1">
              <Image src="/logo.png" alt="Trackship Logo" width={28} height={28} className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="font-bold text-white">Trackship Logistics Services</div>
              <div>© {new Date().getFullYear()} All Rights Reserved.</div>
            </div>
          </div>

          <div className="flex items-center gap-5">
            {socials.map((s) => {
              const Icon = s.icon
              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-[#ff7300]/40 hover:bg-[#ff7300]/10 hover:-translate-y-0.5 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              )
            })}
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#ff7300] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#ff7300] transition-colors">Terms of Service</a>
            <a href="https://trackshiplogistics.com" target="_blank" rel="noopener noreferrer" className="text-[#38bdf8] hover:underline font-semibold flex items-center gap-1">
              Official Website <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
