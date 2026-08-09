'use client'

import React, { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { ChevronDown, Star, MessageSquare, HelpCircle, Quote } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useScrollReveal } from '@/lib/use-scroll-reveal'

export function TestimonialsFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const ref = useScrollReveal({ stagger: 0.1, y: 36 })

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
      initials: 'VA',
    },
    {
      name: 'Priya Sundaram',
      role: 'Supply Chain Head (Pharma Enterprise)',
      text: 'Trackship cold chain logistics keeps our vaccine shipments under 4°C with 100% compliance. Their real-time GPS sensors give us total peace of mind.',
      rating: 5,
      initials: 'PS',
    },
    {
      name: 'Rohan Mehta',
      role: 'E-Commerce Merchant (Delhi NCR)',
      text: 'B2B shipping rates are unbeatable and COD settlements are deposited right on time. Highly recommended for any growing Indian startup.',
      rating: 5,
      initials: 'RM',
    },
    {
      name: 'Sunita Rao',
      role: 'Franchise Partner (Bengaluru)',
      text: 'The 3D tracking demo sold my customers instantly. They can literally watch their parcels move. Retention and repeat bookings have doubled.',
      rating: 5,
      initials: 'SR',
    },
  ]

  return (
    <section className="relative py-24 sm:py-32 z-10 overflow-hidden">
      <div className="orb w-[460px] h-[460px] bg-[#38bdf8]/8 top-1/4 -left-56" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Testimonials Swiper */}
        <div className="mb-24">
          <SectionHeading
            badge="Partner Reviews"
            title="What Our Franchise & B2B"
            highlight="Partners Say"
            badgeVariant="blue"
          />

          <div ref={ref} className="max-w-4xl mx-auto">
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={24}
              slidesPerView={1}
              breakpoints={{ 768: { slidesPerView: 2 } }}
              autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
              pagination={{ clickable: true }}
              loop
              className="!pb-14"
              aria-label="Customer testimonials"
            >
              {reviews.map((rev, idx) => (
                <SwiperSlide key={idx}>
                  <figure
                    data-reveal
                    className="h-full rounded-3xl p-7 sm:p-8 bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/10 backdrop-blur-xl flex flex-col justify-between min-h-[300px] hover:border-[#38bdf8]/30 transition-colors duration-500"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-1 text-amber-400">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                        <Quote className="w-7 h-7 text-white/10" />
                      </div>
                      <blockquote className="text-sm text-slate-300 leading-relaxed mb-6">
                        &ldquo;{rev.text}&rdquo;
                      </blockquote>
                    </div>
                    <figcaption className="flex items-center gap-3 pt-4 border-t border-white/10">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#ff7300] to-[#38bdf8] flex items-center justify-center text-white font-bold text-sm shadow-lg">
                        {rev.initials}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">{rev.name}</h4>
                        <p className="text-xs text-slate-500">{rev.role}</p>
                      </div>
                    </figcaption>
                  </figure>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            badge="Frequently Asked Questions"
            title="Questions &"
            highlight="Answers"
          />

          <div ref={ref} className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={idx}
                  data-reveal
                  className={`rounded-2xl border backdrop-blur-xl overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? 'bg-white/[0.07] border-[#ff7300]/30 shadow-lg shadow-[#ff7300]/5'
                      : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.05]'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 text-white font-bold text-base sm:text-lg hover:text-[#ff7300] transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#ff7300] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-6 pb-6 text-sm text-slate-400 leading-relaxed border-t border-white/5 pt-4">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
