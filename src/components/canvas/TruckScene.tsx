'use client'

import React, { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import { LogisticsTruck } from './LogisticsTruck'
import { LogisticsHighway } from './LogisticsHighway'
import { CameraRig, CameraMode } from './CameraRig'

interface TruckSceneProps {
  cameraMode?: CameraMode
  headlightsOn?: boolean
  doorsOpen?: boolean
  onScrollProgress?: (p: number) => void
}

function Loader() {
  return (
    <mesh position={[0, 1.5, 0]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#ff7300" roughness={0.3} />
    </mesh>
  )
}

export function TruckScene({
  cameraMode = 'orbit',
  headlightsOn = true,
  doorsOpen = false,
  onScrollProgress,
}: TruckSceneProps) {
  const [scrollSpeed, setScrollSpeed] = useState(1)

  const handleScrollProgress = (p: number) => {
    onScrollProgress?.(p)
    setScrollSpeed(1 + p * 2)
  }

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
      <Canvas
        shadows
        camera={{ position: [5, 3, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        {/* Bright Crisp Daylight Sky */}
        <color attach="background" args={['#e0f2fe']} />
        <fog attach="fog" args={['#e0f2fe', 25, 140]} />

        {/* Ambient Daylight Shading */}
        <ambientLight intensity={0.9} color="#f8fafc" />

        {/* Sun Directional Light */}
        <directionalLight
          position={[35, 45, 25]}
          intensity={3.2}
          color="#fffdf0"
          castShadow
          shadow-mapSize-width={4096}
          shadow-mapSize-height={4096}
          shadow-camera-near={0.5}
          shadow-camera-far={120}
          shadow-camera-left={-25}
          shadow-camera-right={25}
          shadow-camera-top={25}
          shadow-camera-bottom={-25}
          shadow-bias={-0.0001}
        />

        {/* Sky Fill Light */}
        <directionalLight position={[-30, 25, -20]} intensity={1.4} color="#7dd3fc" />

        {/* Ground Bounce Light */}
        <directionalLight position={[0, -10, 0]} intensity={0.8} color="#f1f5f9" />

        {/* Sun Mesh in Sky */}
        <mesh position={[70, 90, 50]}>
          <sphereGeometry args={[8, 32, 32]} />
          <meshBasicMaterial color="#fffbeb" />
        </mesh>

        {/* Camera Controller */}
        <CameraRig cameraMode={cameraMode} onScrollProgress={handleScrollProgress} />

        {/* 3D Photorealistic Scene */}
        <Suspense fallback={<Loader />}>
          <LogisticsTruck
            headlightsOn={headlightsOn}
            doorsOpen={doorsOpen}
            speed={scrollSpeed}
          />
          <LogisticsHighway speed={scrollSpeed} />

          {/* Realistic Ground Contact Shadow */}
          <ContactShadows
            position={[0, 0.01, 0]}
            opacity={0.5}
            scale={25}
            blur={1.8}
            far={12}
            color="#0f172a"
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
