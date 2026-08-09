'use client'

import React, { Suspense, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Sparkles, Stars } from '@react-three/drei'
import { LogisticsTruck } from './LogisticsTruck'
import { LogisticsHighway } from './LogisticsHighway'
import { CameraRig, CameraMode } from './CameraRig'
import * as THREE from 'three'

interface TruckSceneProps {
  cameraMode?: CameraMode
  headlightsOn?: boolean
  doorsOpen?: boolean
  onScrollProgress?: (p: number) => void
  quality?: 'high' | 'low'
}

function Loader() {
  return (
    <mesh position={[0, 1.5, 0]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#ff7300" roughness={0.3} emissive="#ff7300" emissiveIntensity={0.4} />
    </mesh>
  )
}

export function TruckScene({
  cameraMode = 'orbit',
  headlightsOn = true,
  doorsOpen = false,
  onScrollProgress,
  quality = 'high',
}: TruckSceneProps) {
  const [scrollSpeed, setScrollSpeed] = useState(1)
  const isLow = quality === 'low'

  const handleScrollProgress = (p: number) => {
    onScrollProgress?.(p)
    setScrollSpeed(1 + p * 2)
  }

  // Headlight cone texture (radial gradient)
  const headlightTexture = useMemo(() => {
    if (typeof window === 'undefined') return null
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 256
    const ctx = canvas.getContext('2d')
    if (ctx) {
      const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
      grad.addColorStop(0, 'rgba(255, 245, 220, 0.9)')
      grad.addColorStop(0.4, 'rgba(255, 235, 190, 0.35)')
      grad.addColorStop(1, 'rgba(255, 235, 190, 0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, 256, 256)
    }
    const tex = new THREE.CanvasTexture(canvas)
    tex.needsUpdate = true
    return tex
  }, [])

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0" aria-hidden="true">
      <Canvas
        shadows={!isLow}
        dpr={isLow ? [1, 1.2] : [1, 2]}
        camera={{ position: [5, 3, 8], fov: 45 }}
        gl={{ antialias: !isLow, alpha: true, powerPreference: isLow ? 'default' : 'high-performance' }}
      >
        {/* Night Sky */}
        <color attach="background" args={['#05070d']} />
        <fog attach="fog" args={['#05070d', 30, 110]} />

        {/* Moonlight */}
        <ambientLight intensity={0.25} color="#1e293b" />
        <directionalLight
          position={[-40, 35, -20]}
          intensity={0.9}
          color="#93c5fd"
          castShadow={!isLow}
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-near={0.5}
          shadow-camera-far={120}
          shadow-camera-left={-25}
          shadow-camera-right={25}
          shadow-camera-top={25}
          shadow-camera-bottom={-25}
          shadow-bias={-0.0001}
        />

        {/* Cool fill from buildings */}
        <directionalLight position={[20, 10, 10]} intensity={0.25} color="#38bdf8" />

        {/* Warm ground bounce from road */}
        <directionalLight position={[0, -5, 0]} intensity={0.15} color="#ff7300" />

        {/* Neon ambient glow */}
        <pointLight position={[0, 6, 0]} intensity={18} color="#005792" distance={40} />
        <pointLight position={[10, 3, -20]} intensity={6} color="#ff7300" distance={30} />

        {/* Headlight beam (fake cone pointing forward) */}
        {headlightsOn && headlightTexture && (
          <mesh position={[0, 1.05, -7]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[7, 16]} />
            <meshBasicMaterial map={headlightTexture} transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} />
          </mesh>
        )}

        {/* Stars */}
        <Stars radius={140} depth={40} count={isLow ? 800 : 2000} factor={3} saturation={0} fade speed={0.6} />

        {/* Neon dust particles along road */}
        <Sparkles count={isLow ? 40 : 120} scale={[28, 8, 80]} position={[0, 2.5, 0]} size={1.6} speed={0.35} color="#ffb066" opacity={0.5} />

        {/* Moon */}
        <mesh position={[-60, 55, -60]}>
          <sphereGeometry args={[6, 24, 24]} />
          <meshBasicMaterial color="#e2e8f0" />
        </mesh>

        {/* Camera Controller */}
        <CameraRig cameraMode={cameraMode} onScrollProgress={handleScrollProgress} />

        {/* Scene */}
        <Suspense fallback={<Loader />}>
          <LogisticsTruck
            headlightsOn={headlightsOn}
            doorsOpen={doorsOpen}
            speed={scrollSpeed}
          />
          <LogisticsHighway speed={scrollSpeed} />

          {!isLow && (
            <ContactShadows
              position={[0, 0.01, 0]}
              opacity={0.7}
              scale={25}
              blur={2}
              far={12}
              color="#000000"
            />
          )}
        </Suspense>
      </Canvas>
    </div>
  )
}
