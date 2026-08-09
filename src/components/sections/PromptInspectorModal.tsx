'use client'

import React, { useState } from 'react'
import { X, Code, Copy, Check, Sparkles, Terminal, Layers, Cpu, Compass } from 'lucide-react'

interface PromptInspectorModalProps {
  isOpen: boolean
  onClose: () => void
}

export function PromptInspectorModal({ isOpen, onClose }: PromptInspectorModalProps) {
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  const promptText = `build a premium website with it's prompt and do it all things from your end, and it will be a demo, so i request you to kindly make hero section of trackship logistics like this, prompt where a logistics truck will be there and all content should take from trackshiplogistics.com and it should be based on scroll animation and fully functional 3d website.`

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md animate-fadeIn" role="dialog" aria-modal="true" aria-label="AI generation prompt and 3D engineering specs">
      <div className="relative w-full max-w-3xl rounded-3xl glass-dark border border-white/10 shadow-2xl shadow-black/60 overflow-hidden text-white max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-[#0b1220] to-[#0f172a] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ff7300] to-[#e66000] flex items-center justify-center text-white shadow-lg shadow-[#ff7300]/25">
              <Code className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-lg text-white">AI Generation Prompt & 3D Engineering Specs</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-[#38bdf8] border border-[#38bdf8]/30">
                  DEMO SPECIFICATION
                </span>
              </div>
              <p className="text-xs text-slate-400">Trackship Logistics 3D Website Architecture</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1 text-xs sm:text-sm">
          {/* Prompt Copy Block */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-[#ff7300]" />
                User Prompt Used For Generation:
              </span>

              <button
                onClick={handleCopy}
                className="flex items-center gap-1 px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[#38bdf8] text-xs font-semibold border border-white/15 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied to Clipboard!' : 'Copy Prompt'}</span>
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-black/60 border border-white/10 font-mono text-xs text-cyan-300 leading-relaxed break-words selection:bg-cyan-500/30">
              &quot;{promptText}&quot;
            </div>
          </div>

          {/* Technical Specs Breakdown */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#38bdf8]" />
              Technical Stack & 3D WebGL Implementation:
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1">
                <div className="text-xs font-bold text-[#ff7300] flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5" /> 3D WebGL & R3F Scene
                </div>
                <p className="text-xs text-slate-400">
                  Custom procedural Three.js Heavy-Duty Freight Truck with dual cargo doors, metallic rims, clearcoat paint, neon night lighting, 3D trees, and multistory buildings.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1">
                <div className="text-xs font-bold text-[#38bdf8] flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5" /> Scroll Animation
                </div>
                <p className="text-xs text-slate-400">
                  GSAP ScrollTrigger + Lenis smooth scrolling lerps camera perspective and drives truck motion down the highway as user scrolls past sections.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1">
                <div className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Trackship Content
                </div>
                <p className="text-xs text-slate-400">
                  Directly sourced from <code className="text-emerald-300 font-bold">trackshiplogistics.com</code> including Mumbai Malad West HQ address, ₹19,999 franchise package, and live parcel tracking.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1">
                <div className="text-xs font-bold text-purple-400 flex items-center gap-1">
                  <Code className="w-3.5 h-3.5" /> Interactive UI Modules
                </div>
                <p className="text-xs text-slate-400">
                  Real-time parcel tracker drawer, 3D camera switcher (Orbit, Dash, Chase, Drone), and interactive franchise ROI profit calculator.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-black/30 border-t border-white/10 flex items-center justify-between text-xs text-slate-500">
          <span>Engineered by Antigravity AI Assistant</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#ff7300] to-[#e66000] hover:brightness-110 text-white font-bold text-xs shadow-md shadow-[#ff7300]/25"
          >
            Close & View Demo
          </button>
        </div>
      </div>
    </div>
  )
}
