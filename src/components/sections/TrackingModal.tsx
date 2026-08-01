'use client'

import React from 'react'
import Image from 'next/image'
import { X, CheckCircle2, Clock, MapPin, ShieldCheck, User, PhoneCall, Copy } from 'lucide-react'

interface TrackingModalProps {
  isOpen: boolean
  onClose: () => void
  trackingNo: string
}

export function TrackingModal({ isOpen, onClose, trackingNo }: TrackingModalProps) {
  if (!isOpen) return null

  // Simulated status details based on trackingNo
  const isDelivered = trackingNo.toUpperCase() === 'TRK-741902'
  const activeAwb = trackingNo || 'TRK-984210'

  const milestones = [
    { title: 'Parcel Picked Up', location: 'Malad West, Mumbai HQ', time: 'Yesterday, 09:30 AM', status: 'done' },
    { title: 'Arrived at Processing Center', location: 'Pune Logistics Hub', time: 'Yesterday, 04:15 PM', status: 'done' },
    { title: 'In-Transit on Express Highway', location: 'Heavy Freight Truck TRK-402', time: 'Today, 06:00 AM', status: isDelivered ? 'done' : 'active' },
    { title: 'Out for Delivery', location: 'Destination Hub', time: isDelivered ? 'Today, 11:20 AM' : 'Expected 03:30 PM', status: isDelivered ? 'done' : 'pending' },
    { title: 'Delivered', location: 'Customer Receiver', time: isDelivered ? 'Today, 01:45 PM' : 'Expected By 05:00 PM', status: isDelivered ? 'done' : 'pending' },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/40 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden text-slate-900 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="p-6 bg-[#005792] border-b border-[#004270] flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center p-1 shadow-md overflow-hidden">
              <Image src="/logo.png" alt="Trackship Logo" width={40} height={40} className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-lg text-white">Parcel Tracking Status</h3>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  isDelivered ? 'bg-emerald-500 text-white' : 'bg-[#ff7300] text-white'
                }`}>
                  {isDelivered ? 'DELIVERED' : 'IN-TRANSIT LIVE'}
                </span>
              </div>
              <p className="text-xs text-cyan-100 font-mono">AWB: {activeAwb}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          {/* Status Summary Banner */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <span className="text-[11px] text-slate-500 font-medium">Estimated Delivery</span>
              <p className="text-sm font-bold text-[#ff7300]">Today by 5:00 PM</p>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-medium">Current Location</span>
              <p className="text-sm font-bold text-slate-900">MH Highway Sector 4</p>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-medium">Shipment Type</span>
              <p className="text-sm font-bold text-[#005792]">B2B Express Cargo</p>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-medium">Courier Service</span>
              <p className="text-sm font-bold text-emerald-600">Trackship Pan-India</p>
            </div>
          </div>

          {/* Timeline Visualizer */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Live Journey Timeline</h4>
            <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {milestones.map((step, idx) => {
                const isDone = step.status === 'done'
                const isActive = step.status === 'active'
                return (
                  <div key={idx} className="relative flex items-start gap-4">
                    {/* Circle Node */}
                    <div
                      className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center border-2 transition-all ${
                        isDone
                          ? 'bg-emerald-500 border-emerald-400 text-white shadow-md'
                          : isActive
                          ? 'bg-[#ff7300] border-amber-300 text-white animate-pulse shadow-md'
                          : 'bg-white border-slate-300 text-slate-400'
                      }`}
                    >
                      {isDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>

                    {/* Step Card Content */}
                    <div className="flex-1 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <h5 className={`text-sm font-bold ${isDone ? 'text-slate-900' : isActive ? 'text-[#ff7300]' : 'text-slate-500'}`}>
                          {step.title}
                        </h5>
                        <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {step.time}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#005792]" />
                        {step.location}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Assigned Driver & Vehicle Details */}
          <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white border border-slate-300 flex items-center justify-center text-[#005792] font-bold shadow-sm">
                <User className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Assigned Logistics Driver</p>
                <h5 className="text-sm font-bold text-slate-900">Rajesh Kumar (Trackship Fleet #402)</h5>
              </div>
            </div>
            <a
              href="tel:+919136601185"
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Contact Driver</span>
            </a>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
          <span className="flex items-center gap-1 text-slate-700">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Verified by Trackship Logistics API
          </span>
          <button
            onClick={() => {
              navigator.clipboard.writeText(`https://trackshiplogistics.com/track?awb=${activeAwb}`)
              alert('Tracking link copied to clipboard!')
            }}
            className="flex items-center gap-1 hover:text-[#005792] transition-colors text-[#005792] font-semibold"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Live Tracking Link</span>
          </button>
        </div>
      </div>
    </div>
  )
}
