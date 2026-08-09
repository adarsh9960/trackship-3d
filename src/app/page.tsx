'use client'

import React, { useEffect, useState, Suspense, lazy } from 'react'
import dynamic from 'next/dynamic'
import { CameraMode } from '@/components/canvas/CameraRig'
import { Header } from '@/components/sections/Header'
import { HeroSection } from '@/components/sections/HeroSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { PanIndiaNetwork } from '@/components/sections/PanIndiaNetwork'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { StatsSection } from '@/components/sections/StatsSection'
import { WhyChooseUs } from '@/components/sections/WhyChooseUs'
import { FranchiseCalculator } from '@/components/sections/FranchiseCalculator'
import { PricingSection } from '@/components/sections/PricingSection'
import { TestimonialsFaq } from '@/components/sections/TestimonialsFaq'
import { CTASection } from '@/components/sections/CTASection'
import { ContactFooter } from '@/components/sections/ContactFooter'
import { TrackingModal } from '@/components/sections/TrackingModal'
import { PromptInspectorModal } from '@/components/sections/PromptInspectorModal'
import { Preloader } from '@/components/ui/Preloader'
import { CursorGlow } from '@/components/ui/CursorGlow'
import { initSmoothScroll } from '@/lib/gsap-utils'

// Lazy-load the heavy 3D scene — only rendered on capable devices
const TruckScene = dynamic(() => import('@/components/canvas/TruckScene').then((m) => m.TruckScene), {
  ssr: false,
  loading: () => null,
})

// Detect if device can handle WebGL / high-end 3D
function useDeviceCapability() {
  const [capable, setCapable] = useState<'checking' | 'high' | 'low' | 'none'>('checking')

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    const isMobile = window.innerWidth < 768
    const isLowEnd = isTouch || isMobile

    // Quick WebGL support check
    let webgl = false
    try {
      const canvas = document.createElement('canvas')
      webgl = !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
    } catch {
      webgl = false
    }

    if (!webgl) setCapable('none')
    else if (isLowEnd) setCapable('low')
    else setCapable('high')
  }, [])

  return capable
}

export default function Home() {
  const [cameraMode, setCameraMode] = useState<CameraMode>('orbit')
  const [headlightsOn, setHeadlightsOn] = useState(true)
  const [doorsOpen, setDoorsOpen] = useState(false)
  const [activeAwb, setActiveAwb] = useState('TRK-984210')
  const [isTrackerOpen, setIsTrackerOpen] = useState(false)
  const [isPromptInspectorOpen, setIsPromptInspectorOpen] = useState(false)
  const [preloaderDone, setPreloaderDone] = useState(false)
  const capability = useDeviceCapability()

  useEffect(() => {
    // Initialize Lenis smooth scroll after preloader
    if (preloaderDone) {
      initSmoothScroll()
    }
  }, [preloaderDone])

  const handleSearchAWB = (awb: string) => {
    setActiveAwb(awb)
    setIsTrackerOpen(true)
  }

  const show3D = capability === 'high'

  return (
    <>
      <Preloader onComplete={() => setPreloaderDone(true)} />
      <CursorGlow />

      <main className="noise relative min-h-screen w-full bg-[#05070d] text-white overflow-x-hidden">
        {/* 3D WebGL Night Highway Canvas (desktop capable devices only) */}
        {show3D && (
          <Suspense fallback={null}>
            <TruckScene
              cameraMode={cameraMode}
              headlightsOn={headlightsOn}
              doorsOpen={doorsOpen}
              quality="high"
            />
          </Suspense>
        )}

        {/* Header */}
        <Header
          onOpenTracker={() => setIsTrackerOpen(true)}
          onOpenPromptInspector={() => setIsPromptInspectorOpen(true)}
        />

        {/* Main Content Sections */}
        <div className="relative z-10">
          <HeroSection
            cameraMode={cameraMode}
            setCameraMode={setCameraMode}
            headlightsOn={headlightsOn}
            setHeadlightsOn={setHeadlightsOn}
            onSearchAWB={handleSearchAWB}
          />

          <ServicesSection />

          <PanIndiaNetwork />

          <HowItWorks />

          <StatsSection />

          <WhyChooseUs />

          <FranchiseCalculator />

          <PricingSection />

          <TestimonialsFaq />

          <CTASection />

          <ContactFooter />
        </div>

        {/* Live Parcel Tracker Modal */}
        <TrackingModal
          isOpen={isTrackerOpen}
          onClose={() => setIsTrackerOpen(false)}
          trackingNo={activeAwb}
        />

        {/* Prompt Inspector Modal */}
        <PromptInspectorModal
          isOpen={isPromptInspectorOpen}
          onClose={() => setIsPromptInspectorOpen(false)}
        />
      </main>
    </>
  )
}
