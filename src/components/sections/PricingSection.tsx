'use client'

import React, { useState } from 'react'
import { Check, Crown, Store, Building2, ArrowRight, Sparkles, Truck as TruckIcon, Zap } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { useScrollReveal } from '@/lib/use-scroll-reveal'

type BillingCycle = 'franchise' | 'b2b'

const PLANS = {
  franchise: [
    {
      icon: Store,
      name: 'Starter Point',
      tagline: 'For individual entrepreneurs',
      price: '₹19,999',
      period: 'one-time setup',
      features: [
        'Complete 48-hour turnkey setup',
        'Pan-India booking software access',
        'Standard per-parcel commission',
        'Branded signage & marketing kit',
        'WhatsApp business support',
      ],
      featured: false,
      cta: 'Start a Franchise',
    },
    {
      icon: Crown,
      name: 'Elite Hub',
      tagline: 'For high-volume partners',
      price: '₹49,999',
      period: 'one-time setup',
      features: [
        'Everything in Starter Point',
        '2.5x higher per-parcel commission',
        'Priority air cargo allocation',
        'Dedicated account manager',
        'Cold-chain ready infrastructure',
        'Advanced analytics dashboard',
      ],
      featured: true,
      cta: 'Become an Elite Hub',
    },
    {
      icon: Building2,
      name: 'City Master',
      tagline: 'Multi-outlet city operators',
      price: '₹99,999',
      period: 'one-time setup',
      features: [
        'Everything in Elite Hub',
        'Up to 5 outlets in one city',
        'Zero royalty on all volume',
        'Co-marketing & local ad budget',
        'Regional dispatch priority',
        'Quarterly business reviews',
      ],
      featured: false,
      cta: 'Own a City',
    },
  ],
  b2b: [
    {
      icon: TruckIcon,
      name: 'Starter',
      tagline: 'For growing D2C brands',
      price: '₹49',
      period: 'per parcel, volume pricing',
      features: [
        'Pan-India surface delivery',
        'COD with instant settlement',
        'SMS/WhatsApp tracking updates',
        'Standard 48h SLA',
        'Web dashboard & reports',
      ],
      featured: false,
      cta: 'Start Shipping',
    },
    {
      icon: Zap,
      name: 'Growth',
      tagline: 'For scaling e-commerce',
      price: '₹39',
      period: 'per parcel, volume pricing',
      features: [
        'Everything in Starter',
        'Air + surface mixed routing',
        'Priority 24h metro SLA',
        'Free reverse pickup',
        'API & plugin integrations',
        'Dedicated success manager',
      ],
      featured: true,
      cta: 'Scale Faster',
    },
    {
      icon: Building2,
      name: 'Enterprise',
      tagline: 'Custom logistics at scale',
      price: 'Custom',
      period: 'annual contracts',
      features: [
        'Dedicated FTL fleet',
        'Cold chain & pharma compliance',
        'Warehousing + 3PL',
        'Custom SLAs & NDA',
        'On-site integration team',
        'Quarterly business reviews',
      ],
      featured: false,
      cta: 'Talk to Sales',
    },
  ],
}

export function PricingSection() {
  const [cycle, setCycle] = useState<BillingCycle>('franchise')
  const ref = useScrollReveal({ stagger: 0.12, y: 44 })

  return (
    <section id="pricing" className="relative py-24 sm:py-32 z-10 overflow-hidden">
      <div className="orb w-[500px] h-[500px] bg-[#ff7300]/8 top-0 left-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Plans & Pricing"
          title="Choose Your"
          highlight="Growth Track"
          subtitle="Franchise packages for entrepreneurs, volume pricing for businesses. Transparent. No hidden fees."
        />

        {/* Toggle */}
        <div className="flex items-center justify-center mb-14">
          <div className="relative inline-flex p-1.5 rounded-2xl glass-dark border border-white/10" role="tablist" aria-label="Pricing plans">
            <span
              className="absolute top-1.5 bottom-1.5 rounded-xl bg-gradient-to-r from-[#ff7300] to-[#e66000] shadow-lg shadow-[#ff7300]/30 transition-all duration-400 ease-out"
              style={{
                width: 'calc(50% - 6px)',
                left: cycle === 'franchise' ? '6px' : 'calc(50% + 0px)',
              }}
            />
            <button
              role="tab"
              aria-selected={cycle === 'franchise'}
              onClick={() => setCycle('franchise')}
              className={`relative z-10 px-6 sm:px-10 py-3 rounded-xl text-sm font-bold transition-colors ${
                cycle === 'franchise' ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <Store className="w-4 h-4" />
                Franchise
              </span>
            </button>
            <button
              role="tab"
              aria-selected={cycle === 'b2b'}
              onClick={() => setCycle('b2b')}
              className={`relative z-10 px-6 sm:px-10 py-3 rounded-xl text-sm font-bold transition-colors ${
                cycle === 'b2b' ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                B2B Shipping
              </span>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {PLANS[cycle].map((plan, idx) => {
            const Icon = plan.icon
            return (
              <div
                key={`${cycle}-${idx}`}
                data-reveal
                className={`relative rounded-3xl p-7 sm:p-8 flex flex-col transition-all duration-500 ${
                  plan.featured
                    ? 'bg-gradient-to-b from-[#ff7300]/[0.12] via-white/[0.05] to-white/[0.02] border border-[#ff7300]/40 shadow-2xl shadow-[#ff7300]/10 md:-translate-y-3 backdrop-blur-xl'
                    : 'bg-gradient-to-b from-white/[0.05] to-white/[0.02] border border-white/10 hover:border-white/20 backdrop-blur-xl hover:-translate-y-1'
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#ff7300] to-[#e66000] text-white text-[10px] font-black tracking-widest uppercase shadow-lg shadow-[#ff7300]/40 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${
                    plan.featured
                      ? 'bg-gradient-to-tr from-[#ff7300] to-amber-500 text-white shadow-lg shadow-[#ff7300]/30'
                      : 'bg-white/5 border border-white/10 text-[#38bdf8]'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-white">{plan.name}</h3>
                  <p className="text-xs text-slate-400 mt-1">{plan.tagline}</p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display font-black text-4xl text-white">{plan.price}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 uppercase tracking-wider">{plan.period}</p>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-[13px] text-slate-300">
                      <span className={`w-4.5 h-4.5 min-w-[18px] min-h-[18px] rounded-full mt-0.5 flex items-center justify-center ${
                        plan.featured ? 'bg-[#ff7300]/20 border border-[#ff7300]/40' : 'bg-white/5 border border-white/15'
                      }`}>
                        <Check className="w-2.5 h-2.5 text-[#ff7300]" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <MagneticButton
                  href="#contact"
                  className={`w-full py-3.5 rounded-xl text-sm font-bold text-center ${
                    plan.featured
                      ? 'btn-primary'
                      : 'bg-white/5 border border-white/15 text-white hover:bg-white/10'
                  }`}
                  ariaLabel={plan.cta}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            )
          })}
        </div>

        <p className="text-center text-xs text-slate-500 mt-10">
          All franchise packages include GST invoice, training, and lifetime software support. Volume pricing applies above 500 parcels/month.
        </p>
      </div>
    </section>
  )
}
