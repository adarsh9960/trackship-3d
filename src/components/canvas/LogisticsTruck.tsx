'use client'

import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface LogisticsTruckProps {
  headlightsOn?: boolean
  doorsOpen?: boolean
  speed?: number
  accentColor?: string
}

export function LogisticsTruck({
  headlightsOn = true,
  doorsOpen = false,
  speed = 1,
  accentColor = '#ff7300',
}: LogisticsTruckProps) {
  const truckRef = useRef<THREE.Group>(null)
  const leftDoorRef = useRef<THREE.Group>(null)
  const rightDoorRef = useRef<THREE.Group>(null)
  const wheelsRef = useRef<THREE.Mesh[]>([])

  // Wheel rotation on frame
  useFrame((_, delta) => {
    wheelsRef.current.forEach((wheel) => {
      if (wheel) {
        wheel.rotation.x += delta * 8 * Math.max(0.2, speed)
      }
    })

    // Animate cargo doors if toggled
    if (leftDoorRef.current && rightDoorRef.current) {
      const targetLeft = doorsOpen ? -Math.PI * 0.65 : 0
      const targetRight = doorsOpen ? Math.PI * 0.65 : 0
      leftDoorRef.current.rotation.y = THREE.MathUtils.lerp(leftDoorRef.current.rotation.y, targetLeft, 0.1)
      rightDoorRef.current.rotation.y = THREE.MathUtils.lerp(rightDoorRef.current.rotation.y, targetRight, 0.1)
    }
  })

  // Canvas texture for Trackship Logo on Trailer sides (Neon Night Edition)
  const logoTexture = useMemo(() => {
    if (typeof window === 'undefined') return null
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 256
    const ctx = canvas.getContext('2d')
    if (ctx) {
      // Dark Metallic Trailer Background
      ctx.fillStyle = '#0f172a'
      ctx.fillRect(0, 0, 512, 256)

      // Neon Orange Border Glow
      ctx.strokeStyle = '#ff7300'
      ctx.lineWidth = 8
      ctx.shadowColor = '#ff7300'
      ctx.shadowBlur = 18
      ctx.strokeRect(15, 15, 482, 226)
      ctx.shadowBlur = 0

      // Gradient accent stripe (neon)
      const grad = ctx.createLinearGradient(0, 0, 512, 0)
      grad.addColorStop(0, '#ff7300')
      grad.addColorStop(1, '#38bdf8')
      ctx.fillStyle = grad
      ctx.shadowColor = '#38bdf8'
      ctx.shadowBlur = 12
      ctx.fillRect(25, 200, 462, 18)
      ctx.shadowBlur = 0

      // Text: TRACKSHIP (neon white)
      ctx.fillStyle = '#ffffff'
      ctx.shadowColor = '#38bdf8'
      ctx.shadowBlur = 16
      ctx.font = '900 48px sans-serif'
      ctx.fillText('TRACKSHIP', 40, 100)
      ctx.shadowBlur = 0

      // Text: LOGISTICS SERVICES (orange)
      ctx.fillStyle = '#ff7300'
      ctx.shadowColor = '#ff7300'
      ctx.shadowBlur = 10
      ctx.font = '700 32px sans-serif'
      ctx.fillText('LOGISTICS SERVICES', 40, 145)
      ctx.shadowBlur = 0

      // Tagline
      ctx.fillStyle = '#64748b'
      ctx.font = '600 18px sans-serif'
      ctx.fillText('DELIVERING SPEED & TRUST ACROSS INDIA', 40, 180)
    }
    const tex = new THREE.CanvasTexture(canvas)
    tex.needsUpdate = true
    return tex
  }, [])

  return (
    <group ref={truckRef} position={[0, 0, 0]}>
      {/* --- TRUCK CABIN --- */}
      <group position={[0, 0.2, -2.8]}>
        {/* Main Cabin Body (Metallic Clearcoat Paint) */}
        <mesh position={[0, 1.4, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.4, 2.2, 2.2]} />
          <meshPhysicalMaterial
            color="#1e3a8a"
            metalness={0.92}
            roughness={0.12}
            clearcoat={1.0}
            clearcoatRoughness={0.03}
            sheen={0.5}
          />
        </mesh>

        {/* Cabin Top Fairing / Roof Spoiler */}
        <mesh position={[0, 2.7, -0.2]} castShadow receiveShadow>
          <boxGeometry args={[2.3, 0.6, 1.8]} />
          <meshPhysicalMaterial
            color="#ff7300"
            metalness={0.7}
            roughness={0.2}
            clearcoat={0.9}
          />
        </mesh>

        {/* Front Windshield (Dark Night Glass) */}
        <mesh position={[0, 1.7, -1.11]}>
          <planeGeometry args={[2.1, 1.1]} />
          <meshPhysicalMaterial
            color="#0f172a"
            roughness={0.05}
            metalness={0.4}
            transmission={0.75}
            thickness={0.6}
            clearcoat={1.0}
            transparent
            opacity={0.92}
            ior={1.5}
          />
        </mesh>

        {/* Side Windows */}
        <mesh position={[1.21, 1.7, -0.1]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[1.2, 0.9]} />
          <meshPhysicalMaterial
            color="#e0f2fe"
            roughness={0.05}
            transmission={0.88}
            clearcoat={1.0}
            transparent
            opacity={0.95}
          />
        </mesh>
        <mesh position={[-1.21, 1.7, -0.1]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[1.2, 0.9]} />
          <meshPhysicalMaterial
            color="#e0f2fe"
            roughness={0.05}
            transmission={0.88}
            clearcoat={1.0}
            transparent
            opacity={0.95}
          />
        </mesh>

        {/* Polished Chrome Front Grille */}
        <mesh position={[0, 0.8, -1.11]}>
          <planeGeometry args={[2.0, 0.9]} />
          <meshPhysicalMaterial
            color="#ffffff"
            metalness={1.0}
            roughness={0.05}
            clearcoat={1.0}
          />
        </mesh>

        {/* Front Chrome Bumper */}
        <mesh position={[0, 0.3, -1.15]} castShadow receiveShadow>
          <boxGeometry args={[2.5, 0.4, 0.3]} />
          <meshPhysicalMaterial
            color="#ffffff"
            metalness={0.98}
            roughness={0.05}
            clearcoat={1.0}
          />
        </mesh>

        {/* Side Rearview Mirrors */}
        <mesh position={[1.4, 1.7, -0.9]} castShadow receiveShadow>
          <boxGeometry args={[0.3, 0.5, 0.15]} />
          <meshPhysicalMaterial color="#ffffff" metalness={0.95} roughness={0.1} />
        </mesh>
        <mesh position={[-1.4, 1.7, -0.9]} castShadow receiveShadow>
          <boxGeometry args={[0.3, 0.5, 0.15]} />
          <meshPhysicalMaterial color="#ffffff" metalness={0.95} roughness={0.1} />
        </mesh>

        {/* Headlight Assemblies */}
        <mesh position={[0.8, 0.4, -1.2]}>
          <boxGeometry args={[0.45, 0.25, 0.1]} />
          <meshPhysicalMaterial
            color={headlightsOn ? '#fffbeb' : '#94a3b8'}
            emissive={headlightsOn ? '#fff8e7' : '#000000'}
            emissiveIntensity={headlightsOn ? 1.5 : 0}
          />
        </mesh>
        <mesh position={[-0.8, 0.4, -1.2]}>
          <boxGeometry args={[0.45, 0.25, 0.1]} />
          <meshPhysicalMaterial
            color={headlightsOn ? '#fffbeb' : '#94a3b8'}
            emissive={headlightsOn ? '#fff8e7' : '#000000'}
            emissiveIntensity={headlightsOn ? 1.5 : 0}
          />
        </mesh>

        {/* Headlight Beams */}
        {headlightsOn && (
          <>
            <spotLight
              position={[0.8, 0.4, -1.2]}
              color="#fffbeb"
              intensity={3.5}
              angle={0.4}
              penumbra={0.4}
              distance={30}
              castShadow
            />
            <spotLight
              position={[-0.8, 0.4, -1.2]}
              color="#fffbeb"
              intensity={3.5}
              angle={0.4}
              penumbra={0.4}
              distance={30}
              castShadow
            />
          </>
        )}
      </group>

      {/* --- TRUCK CHASSIS / FRAME --- */}
      <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 0.35, 7.5]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.4} />
      </mesh>

      {/* Chrome Fuel Tanks */}
      <mesh position={[1.1, 0.4, -1.2]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.35, 0.35, 1.8, 16]} />
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0.98}
          roughness={0.03}
          clearcoat={1.0}
        />
      </mesh>
      <mesh position={[-1.1, 0.4, -1.2]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.35, 0.35, 1.8, 16]} />
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0.98}
          roughness={0.03}
          clearcoat={1.0}
        />
      </mesh>

      {/* --- CARGO CONTAINER TRAILER --- */}
      <group position={[0, 2.15, 0.8]}>
        {/* Main Cargo Container Body */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.55, 2.8, 5.2]} />
          <meshStandardMaterial color="#ffffff" metalness={0.7} roughness={0.2} />
        </mesh>

        {/* Accent Striping around Container Top */}
        <mesh position={[0, 1.38, 0]}>
          <boxGeometry args={[2.58, 0.12, 5.22]} />
          <meshStandardMaterial color="#ff7300" metalness={0.6} roughness={0.2} />
        </mesh>

        {/* Trackship Branding Side Decals */}
        {logoTexture && (
          <>
            {/* Right Side */}
            <mesh position={[1.285, 0.1, 0]} rotation={[0, Math.PI / 2, 0]}>
              <planeGeometry args={[4.8, 2.2]} />
              <meshBasicMaterial map={logoTexture} />
            </mesh>
            {/* Left Side */}
            <mesh position={[-1.285, 0.1, 0]} rotation={[0, -Math.PI / 2, 0]}>
              <planeGeometry args={[4.8, 2.2]} />
              <meshBasicMaterial map={logoTexture} />
            </mesh>
          </>
        )}

        {/* Cargo Container Rear Doors */}
        <group position={[0, 0, 2.61]}>
          {/* Left Door Pivot */}
          <group ref={leftDoorRef} position={[-0.62, 0, 0]}>
            <mesh position={[0.31, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.62, 2.6, 0.08]} />
              <meshStandardMaterial color="#005792" metalness={0.6} roughness={0.3} />
            </mesh>
          </group>

          {/* Right Door Pivot */}
          <group ref={rightDoorRef} position={[0.62, 0, 0]}>
            <mesh position={[-0.31, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.62, 2.6, 0.08]} />
              <meshStandardMaterial color="#005792" metalness={0.6} roughness={0.3} />
            </mesh>
          </group>

          {/* Door Lock Bars */}
          <mesh position={[-0.3, 0, 0.05]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 2.4, 8]} />
            <meshPhysicalMaterial color="#ffffff" metalness={0.98} roughness={0.05} />
          </mesh>
          <mesh position={[0.3, 0, 0.05]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 2.4, 8]} />
            <meshPhysicalMaterial color="#ffffff" metalness={0.98} roughness={0.05} />
          </mesh>
        </group>

        {/* Inside Cargo Box Preview (visible when doors open) */}
        {doorsOpen && (
          <group position={[0, -0.5, 1.2]}>
            <mesh position={[0.4, 0.3, 0]} castShadow>
              <boxGeometry args={[0.7, 0.7, 0.7]} />
              <meshStandardMaterial color="#d97706" roughness={0.8} />
            </mesh>
            <mesh position={[-0.4, 0.25, 0.4]} castShadow>
              <boxGeometry args={[0.6, 0.6, 0.6]} />
              <meshStandardMaterial color="#b45309" roughness={0.8} />
            </mesh>
            <mesh position={[0, 0.8, -0.5]} castShadow>
              <boxGeometry args={[0.9, 0.6, 0.8]} />
              <meshStandardMaterial color="#d97706" roughness={0.8} />
            </mesh>
          </group>
        )}

        {/* Rear Red Taillights */}
        <mesh position={[1.0, -1.2, 2.62]}>
          <boxGeometry args={[0.35, 0.15, 0.05]} />
          <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[-1.0, -1.2, 2.62]}>
          <boxGeometry args={[0.35, 0.15, 0.05]} />
          <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* --- WHEELS (6-Wheeler Freight Axles) --- */}
      {[
        { x: 1.15, y: 0.4, z: -2.8 },
        { x: -1.15, y: 0.4, z: -2.8 },
        { x: 1.15, y: 0.4, z: 1.2 },
        { x: -1.15, y: 0.4, z: 1.2 },
        { x: 1.15, y: 0.4, z: 2.6 },
        { x: -1.15, y: 0.4, z: 2.6 },
      ].map((pos, idx) => (
        <group key={idx} position={[pos.x, pos.y, pos.z]}>
          {/* Tire */}
          <mesh
            ref={(el) => {
              if (el) wheelsRef.current[idx] = el
            }}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
          >
            <cylinderGeometry args={[0.42, 0.42, 0.35, 24]} />
            <meshStandardMaterial color="#0f172a" roughness={0.85} metalness={0.05} />
          </mesh>
          {/* Polished Alloy Rim */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.24, 0.24, 0.36, 12]} />
            <meshPhysicalMaterial
              color="#ffffff"
              metalness={0.98}
              roughness={0.05}
              clearcoat={1.0}
            />
          </mesh>
        </group>
      ))}

      {/* Chrome Exhaust Pipe */}
      <mesh position={[-1.15, 1.8, -1.8]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 2.2, 12]} />
        <meshPhysicalMaterial color="#ffffff" metalness={0.98} roughness={0.05} clearcoat={1.0} />
      </mesh>
    </group>
  )
}
