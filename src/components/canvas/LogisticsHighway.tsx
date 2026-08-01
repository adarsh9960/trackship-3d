'use client'

import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface LogisticsHighwayProps {
  speed?: number
}

export function LogisticsHighway({ speed = 1 }: LogisticsHighwayProps) {
  const roadLinesRef = useRef<THREE.Group>(null)
  const treesRef = useRef<THREE.Group>(null)

  // Move road lines and environment props to simulate forward truck movement
  useFrame((_, delta) => {
    const moveDistance = delta * 18 * Math.max(0.2, speed)
    if (roadLinesRef.current) {
      roadLinesRef.current.position.z += moveDistance
      if (roadLinesRef.current.position.z > 10) {
        roadLinesRef.current.position.z = 0
      }
    }
    if (treesRef.current) {
      treesRef.current.position.z += moveDistance
      if (treesRef.current.position.z > 20) {
        treesRef.current.position.z = 0
      }
    }
  })

  // Overhead Telemetry Canvas Texture (Daylight Version)
  const archSignTexture = useMemo(() => {
    if (typeof window === 'undefined') return null
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 128
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.fillStyle = '#005792'
      ctx.fillRect(0, 0, 512, 128)
      ctx.strokeStyle = '#ff7300'
      ctx.lineWidth = 6
      ctx.strokeRect(10, 10, 492, 108)

      ctx.fillStyle = '#ffffff'
      ctx.font = '800 24px sans-serif'
      ctx.fillText('TRACKSHIP PAN-INDIA LOGISTICS HIGHWAY', 25, 45)

      ctx.fillStyle = '#f59e0b'
      ctx.font = '600 18px monospace'
      ctx.fillText('ACTIVE HUB: MUMBAI MALAD WEST', 25, 80)

    }
    const tex = new THREE.CanvasTexture(canvas)
    tex.needsUpdate = true
    return tex
  }, [])

  // Procedural Tree Data Generator
  const treePositions = useMemo(() => {
    const trees: Array<{ x: number; z: number; scale: number; type: number }> = []
    for (let i = -120; i <= 120; i += 8) {
      // Right side trees
      trees.push({
        x: 13 + Math.random() * 8,
        z: i + (Math.random() - 0.5) * 3,
        scale: 0.8 + Math.random() * 0.5,
        type: Math.floor(Math.random() * 3),
      })
      // Left side trees
      trees.push({
        x: -13 - Math.random() * 8,
        z: i + (Math.random() - 0.5) * 3,
        scale: 0.8 + Math.random() * 0.5,
        type: Math.floor(Math.random() * 3),
      })
    }
    return trees
  }, [])

  // Building Positions Generator
  const buildingPositions = useMemo(() => {
    const buildings: Array<{
      x: number
      z: number
      width: number
      height: number
      depth: number
      isWarehouse: boolean
    }> = []

    const zOffsets = [-100, -65, -30, 5, 40, 75, 110]
    zOffsets.forEach((z) => {
      // Right Side Buildings
      buildings.push({
        x: 28 + Math.random() * 5,
        z: z,
        width: 14 + Math.random() * 8,
        height: 12 + Math.random() * 16,
        depth: 16 + Math.random() * 10,
        isWarehouse: Math.random() > 0.5,
      })
      // Left Side Buildings
      buildings.push({
        x: -28 - Math.random() * 5,
        z: z + 15,
        width: 14 + Math.random() * 8,
        height: 12 + Math.random() * 16,
        depth: 16 + Math.random() * 10,
        isWarehouse: Math.random() > 0.5,
      })
    })

    return buildings
  }, [])

  return (
    <group position={[0, 0, 0]}>
      {/* Landscape Grass Field Ground (Left & Right) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <planeGeometry args={[250, 300]} />
        <meshStandardMaterial color="#22c55e" roughness={0.95} metalness={0.0} />
      </mesh>

      {/* Main Asphalt Highway Surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[18, 300]} />
        <meshStandardMaterial color="#334155" roughness={0.75} metalness={0.1} />
      </mesh>

      {/* Highway Concrete Shoulders */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[8.5, 0, 0]} receiveShadow>
        <planeGeometry args={[1.2, 300]} />
        <meshStandardMaterial color="#64748b" roughness={0.6} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-8.5, 0, 0]} receiveShadow>
        <planeGeometry args={[1.2, 300]} />
        <meshStandardMaterial color="#64748b" roughness={0.6} />
      </mesh>

      {/* Concrete Highway Guardrails / Barriers */}
      <mesh position={[9.1, 0.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.3, 0.8, 300]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.3} roughness={0.5} />
      </mesh>
      <mesh position={[-9.1, 0.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.3, 0.8, 300]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.3} roughness={0.5} />
      </mesh>

      {/* Solid Yellow Edge Markings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[7.8, 0.01, 0]}>
        <planeGeometry args={[0.2, 300]} />
        <meshBasicMaterial color="#f59e0b" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-7.8, 0.01, 0]}>
        <planeGeometry args={[0.2, 0.01, 0]} />
        <meshBasicMaterial color="#f59e0b" />
      </mesh>

      {/* Moving Dashed Lane Lines */}
      <group ref={roadLinesRef}>
        {Array.from({ length: 30 }).map((_, i) => (
          <React.Fragment key={i}>
            {/* Center Dashed Line */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, i * 10 - 140]}>
              <planeGeometry args={[0.25, 4]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            {/* Left Lane Line */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-3.8, 0.015, i * 10 - 140]}>
              <planeGeometry args={[0.2, 3.5]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
            </mesh>
            {/* Right Lane Line */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[3.8, 0.015, i * 10 - 140]}>
              <planeGeometry args={[0.2, 3.5]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
            </mesh>
          </React.Fragment>
        ))}
      </group>

      {/* 3D Trees & Vegetation Along Highway */}
      <group ref={treesRef}>
        {treePositions.map((tree, idx) => (
          <group key={idx} position={[tree.x, 0, tree.z]} scale={[tree.scale, tree.scale, tree.scale]}>
            {/* Tree Trunk */}
            <mesh position={[0, 1.2, 0]} castShadow>
              <cylinderGeometry args={[0.2, 0.35, 2.4, 8]} />
              <meshStandardMaterial color="#451a03" roughness={0.9} />
            </mesh>

            {/* Tree Canopy Layer 1 (Base Foliage) */}
            <mesh position={[0, 3.0, 0]} castShadow>
              {tree.type === 0 ? (
                <coneGeometry args={[1.8, 3.2, 8]} />
              ) : tree.type === 1 ? (
                <sphereGeometry args={[1.5, 8, 8]} />
              ) : (
                <coneGeometry args={[2.0, 2.8, 8]} />
              )}
              <meshStandardMaterial
                color={tree.type === 0 ? '#15803d' : tree.type === 1 ? '#16a34a' : '#22c55e'}
                roughness={0.8}
              />
            </mesh>

            {/* Tree Canopy Layer 2 (Top Foliage) */}
            <mesh position={[0, 4.2, 0]} castShadow>
              {tree.type === 0 ? (
                <coneGeometry args={[1.3, 2.4, 8]} />
              ) : (
                <sphereGeometry args={[1.1, 8, 8]} />
              )}
              <meshStandardMaterial
                color={tree.type === 0 ? '#16a34a' : '#22c55e'}
                roughness={0.7}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Photorealistic Buildings & Logistics Center Architecture */}
      {buildingPositions.map((b, idx) => (
        <group key={idx} position={[b.x, 0, b.z]}>
          {/* Main Building Structure */}
          <mesh position={[0, b.height / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[b.width, b.height, b.depth]} />
            <meshStandardMaterial
              color={b.isWarehouse ? '#f1f5f9' : '#e2e8f0'}
              metalness={0.3}
              roughness={0.4}
            />
          </mesh>

          {/* Glass Windows / Facade Grid */}
          {!b.isWarehouse && (
            <mesh position={[0, b.height / 2, b.depth / 2 + 0.05]} castShadow>
              <planeGeometry args={[b.width * 0.85, b.height * 0.85]} />
              <meshPhysicalMaterial
                color="#0284c7"
                metalness={0.9}
                roughness={0.1}
                transmission={0.6}
                clearcoat={1.0}
              />
            </mesh>
          )}

          {/* Warehouse Loading Dock Doors & Accents */}
          {b.isWarehouse && (
            <>
              {/* Warehouse Red/Orange Brand Accent Stripe */}
              <mesh position={[0, b.height - 1.5, b.depth / 2 + 0.06]}>
                <planeGeometry args={[b.width, 1.2]} />
                <meshStandardMaterial color="#ff7300" metalness={0.5} roughness={0.2} />
              </mesh>
              {/* Shutter Loading Doors */}
              <mesh position={[0, 2.5, b.depth / 2 + 0.06]}>
                <planeGeometry args={[b.width * 0.7, 3.5]} />
                <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.4} />
              </mesh>
            </>
          )}

          {/* Rooftop HVAC Units */}
          <mesh position={[0, b.height + 0.5, 0]} castShadow>
            <boxGeometry args={[b.width * 0.4, 1.0, b.depth * 0.4]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.8} />
          </mesh>
        </group>
      ))}

      {/* Overhead Telemetry Arch Gantry */}
      <group position={[0, 0, -40]}>
        <mesh position={[-9, 4.5, 0]} castShadow>
          <boxGeometry args={[0.6, 9, 0.6]} />
          <meshStandardMaterial color="#005792" metalness={0.8} />
        </mesh>
        <mesh position={[9, 4.5, 0]} castShadow>
          <boxGeometry args={[0.6, 9, 0.6]} />
          <meshStandardMaterial color="#005792" metalness={0.8} />
        </mesh>
        <mesh position={[0, 8.8, 0]} castShadow>
          <boxGeometry args={[18.6, 0.8, 0.6]} />
          <meshStandardMaterial color="#005792" metalness={0.8} />
        </mesh>
        {archSignTexture && (
          <mesh position={[0, 7.5, 0.35]}>
            <planeGeometry args={[10, 2.2]} />
            <meshBasicMaterial map={archSignTexture} />
          </mesh>
        )}
      </group>
    </group>
  )
}
