'use client'

import React, { useState } from 'react'
import { ChevronDown, Star, MessageSquare, HelpCircle } from 'lucide-react'

export function TestimonialsFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const faqs = [
    {
      question: 'What services does Trackship Logistics provide?',
      answer: 'Trackship Logistics provides end-to-end courier services, B2B express freight, warehousing, cold chain pharma logistics, last-mile dispatch, and courier point franchise opportunities across 10,000+ pin codes in India.',
    },
    {
      question: 'How can I apply for a Trackship Courier Point Franchise?',
      answer: 'You can apply online through our official website under the Franchise section or by contacting our Mumbai headquarters at +91 9136601185. Initial setup starts at ₹19,999 with zero royalty and complete operational setup within 48 hours.',
    },
    {
      question: 'Does Trackship offer Pan-India coverage?',
      answer: 'Yes, Trackship Logistics operates nationwide pickup and delivery services connecting all major metros (Mumbai, Delhi, Bengaluru, Hyderabad, Chennai, Kolkata, Pune) as well as tier-2 and tier-3 cities across India.',
    },
    {
      question: 'What support does Trackship provide to business partners?',
      answer: 'We provide web & mobile booking software, branded signage & marketing materials, automated AWB tracking API, staff training, and a dedicated account manager.',
    },
    {
      question: 'How can I track my parcel live?',
      answer: 'Simply enter your AWB / Tracking number into the Trackship Parcel Tracker on our website or mobile app for real-time 3D highway location updates and ETA predictions.',
    },
  ]

  const reviews = [
    {
      name: 'Vikas Agarwal',
      role: 'Franchise Partner (Mumbai, Malad)',
      text: 'Starting a Trackship Courier Point was the best business decision. Setup was smooth, software is fast, and monthly parcel volume exceeded 1,500 units in month two!',
      rating: 5,
    },
    {
      name: 'Priya Sundaram',
      role: 'Supply Chain Head (Pharma Enterprise)',
      text: 'Trackship cold chain logistics keeps our vaccine shipments under 4°C with 100% compliance. Their real-time GPS sensors give us total peace of mind.',
      rating: 5,
    },
    {
      name: 'Rohan Mehta',
      role: 'E-Commerce Merchant (Delhi NCR)',
      text: 'B2B shipping rates are unbeatable and COD settlements are deposited right on time. Highly recommended for any growing Indian startup.',
      rating: 5,
    },
  ]

  return (
    <section className="relative py-28 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* FAQ Section */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#005792]/10 border border-[#005792]/20 text-[#005792] text-xs font-bold uppercase tracking-wider mb-4">
              <HelpCircle className="w-3.5 h-3.5" />
              Frequently Asked Questions
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-display tracking-tight mb-4">
              QUESTIONS & ANSWERS
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Everything you need to know about Trackship Logistics services and franchise packages.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white/95 border border-slate-200 shadow-md overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 text-slate-900 font-bold text-base sm:text-lg hover:text-[#ff7300] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 text-[#ff7300] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Testimonials Section */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ff7300]/10 border border-[#ff7300]/30 text-[#ff7300] text-xs font-bold uppercase tracking-wider mb-4">
              <MessageSquare className="w-3.5 h-3.5" />
              Partner Reviews
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-display tracking-tight mb-4">
              WHAT OUR FRANCHISE & B2B PARTNERS SAY
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((rev, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-white/95 border border-slate-200 shadow-xl hover:shadow-2xl hover:border-[#ff7300]/30 flex flex-col justify-between transition-all">
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-4">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 italic mb-6">&quot;{rev.text}&quot;</p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-[#005792] flex items-center justify-center text-white font-bold text-sm shadow-md">
                    {rev.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{rev.name}</h4>
                    <p className="text-xs text-slate-500">{rev.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
