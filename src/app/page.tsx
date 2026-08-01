'use client'

import React, { useEffect, useState } from 'react'
import { TruckScene } from '@/components/canvas/TruckScene'
import { CameraMode } from '@/components/canvas/CameraRig'
import { Header } from '@/components/sections/Header'
import { HeroSection } from '@/components/sections/HeroSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { PanIndiaNetwork } from '@/components/sections/PanIndiaNetwork'
import { WhyChooseUs } from '@/components/sections/WhyChooseUs'
import { FranchiseCalculator } from '@/components/sections/FranchiseCalculator'
import { TestimonialsFaq } from '@/components/sections/TestimonialsFaq'
import { ContactFooter } from '@/components/sections/ContactFooter'
import { TrackingModal } from '@/components/sections/TrackingModal'
import { PromptInspectorModal } from '@/components/sections/PromptInspectorModal'
import { initSmoothScroll } from '@/lib/gsap-utils'

export default function Home() {
  const [cameraMode, setCameraMode] = useState<CameraMode>('orbit')
  const [headlightsOn, setHeadlightsOn] = useState(true)
  const [doorsOpen, setDoorsOpen] = useState(false)
  const [activeAwb, setActiveAwb] = useState('TRK-984210')
  const [isTrackerOpen, setIsTrackerOpen] = useState(false)
  const [isPromptInspectorOpen, setIsPromptInspectorOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    // Initialize Lenis smooth scroll
    initSmoothScroll()
  }, [])

  // Open tracker with specific AWB
  const handleSearchAWB = (awb: string) => {
    setActiveAwb(awb)
    setIsTrackerOpen(true)
  }

  return (
    <main className="relative min-h-screen w-full bg-[#f8fafc] text-slate-900 overflow-x-hidden">
      {/* 3D WebGL Canvas Background (Truck & Highway Scene) */}
      <TruckScene
        cameraMode={cameraMode}
        headlightsOn={headlightsOn}
        doorsOpen={doorsOpen}
        onScrollProgress={(p) => setScrollProgress(p)}
      />

      {/* Header Bar */}
      <Header
        onOpenTracker={() => setIsTrackerOpen(true)}
        onOpenPromptInspector={() => setIsPromptInspectorOpen(true)}
      />

      {/* Main Content Sections Layer */}
      <div className="relative z-10 space-y-12">
        <HeroSection
          cameraMode={cameraMode}
          setCameraMode={setCameraMode}
          headlightsOn={headlightsOn}
          setHeadlightsOn={setHeadlightsOn}
          onSearchAWB={handleSearchAWB}
        />

        <ServicesSection />

        <PanIndiaNetwork />

        <WhyChooseUs />

        <FranchiseCalculator />

        <TestimonialsFaq />

        <ContactFooter />
      </div>

      {/* Live Parcel Tracker Modal / Drawer */}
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
  )
}