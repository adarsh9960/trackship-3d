'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'

interface PreloaderProps {
  onComplete?: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    // Simulated load progress with easing
    let current = 0
    const interval = setInterval(() => {
      current += Math.random() * 14 + 6
      if (current >= 100) {
        current = 100
        clearInterval(interval)
        setTimeout(() => {
          setDone(true)
          onComplete?.()
          setTimeout(() => setHidden(true), 900)
        }, 350)
      }
      setProgress(Math.floor(current))
    }, 140)

    return () => clearInterval(interval)
  }, [onComplete])

  if (hidden) return null

  return (
    <div className={`preloader ${done ? 'done' : ''}`} role="status" aria-label="Loading Trackship">
      <div className="flex flex-col items-center gap-8">
        {/* Logo with pulse */}
        <div className="relative">
          <div className="absolute inset-0 rounded-2xl bg-[#ff7300]/30 blur-2xl animate-pulse-glow" />
          <div className="relative w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden p-2 backdrop-blur-xl">
            <Image src="/logo.png" alt="Trackship Logo" width={64} height={64} className="w-full h-full object-contain" />
          </div>
        </div>

        {/* Brand name */}
        <div className="text-center">
          <div className="font-display font-black text-2xl tracking-[0.2em] text-white">
            TRACK<span className="text-gradient-primary">SHIP</span>
          </div>
          <div className="text-[10px] font-semibold tracking-[0.35em] text-slate-500 uppercase mt-2">
            Courier &amp; Logistics
          </div>
        </div>

        {/* Progress bar */}
        <div className="preloader-bar">
          <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="font-mono text-xs text-slate-500 tabular-nums">
          {progress}%
        </div>
      </div>
    </div>
  )
}
