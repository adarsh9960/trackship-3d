'use client'

import { useRef, useEffect, useMemo, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, ContactShadows, useGLTF, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TRUCK_SCENE_CONFIG, truckEnvironment } from '@/lib/three-utils'

gsap.registerPlugin(ScrollTrigger)

interface TruckModelProps {
  position?: [number, number, number]
  rotation?: number
  wheelRotation?: number
  speed?: number
}

// Ultra-realistic procedural truck with PBR materials
function TruckModel({ position = [0, 0.5, 0], rotation = 0, wheelRotation = 0, speed = 0 }: TruckModelProps) {
  const groupRef = useRef<THREE.Group>(null)
  const wheelsRef = useRef<THREE.Mesh[]>([])
  const bodyRef = useRef<THREE.Mesh>(null)
  const trailerRef = useRef<THREE.Mesh>(null)
  const glassRef = useRef<THREE.Mesh>(null)
  const chromeRef = useRef<THREE.Mesh[]>([])

  // Materials created once
  const materials = useMemo(() => {
    // Car paint material - metallic flake
    const paintMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1e3a8a,
      metalness: 0.9,
      roughness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      sheen: 0.5,
      sheenRoughness: 0.3,
      ior: 2.5,
      transmission: 0,
    })

    // Trailer paint - slightly different
    const trailerPaint = new THREE.MeshPhysicalMaterial({
      color: 0x1e3a8a,
      metalness: 0.7,
      roughness: 0.25,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
    })

    // Chrome material
    const chromeMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 1.0,
      roughness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.01,
    })

    // Glass material
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x88aacc,
      metalness: 0.0,
      roughness: 0.0,
      transmission: 0.95,
      thickness: 1.5,
      ior: 1.52,
      clearcoat: 1.0,
      clearcoatRoughness: 0.0,
      envMapIntensity: 1.5,
    })

    // Tire rubber
    const tireMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0a0a0a,
      metalness: 0.0,
      roughness: 0.9,
      clearcoat: 0.3,
      clearcoatRoughness: 0.5,
    })

    // Wheel rim - brushed aluminum
    const rimMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xcccccc,
      metalness: 0.95,
      roughness: 0.15,
      clearcoat: 0.5,
      clearcoatRoughness: 0.2,
    })

    // Headlight lens
    const headlightMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xfff8e7,
      metalness: 0.0,
      roughness: 0.05,
      transmission: 0.9,
      thickness: 0.5,
      ior: 1.47,
      emissive: 0xfff8e7,
      emissiveIntensity: 0.5,
    })

    // Taillight lens
    const taillightMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xff3333,
      metalness: 0.0,
      roughness: 0.1,
      transmission: 0.8,
      thickness: 0.3,
      ior: 1.5,
      emissive: 0xff3333,
      emissiveIntensity: 1.0,
    })

    // Amber accent for logo/lights
    const amberMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b,
      metalness: 0.8,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.3,
    })

    // Black plastic trim
    const blackTrimMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0a0a0a,
      metalness: 0.1,
      roughness: 0.85,
    })

    return {
      paintMaterial,
      trailerPaint,
      chromeMaterial,
      glassMaterial,
      tireMaterial,
      rimMaterial,
      headlightMaterial,
      taillightMaterial,
      amberMaterial,
      blackTrimMaterial,
    }
  }, [])

  const wheelRotationRef = useRef(0)
  const prevPositionRef = useRef(new THREE.Vector3())

  useEffect(() => {
    if (!groupRef.current) return

    const group = groupRef.current
    group.position.set(position[0], position[1], position[2])
    group.rotation.y = rotation

    // Calculate wheel rotation based on distance traveled
    const currentPos = new THREE.Vector3(position[0], position[1], position[2])
    const distanceTraveled = currentPos.distanceTo(prevPositionRef.current)
    prevPositionRef.current.copy(currentPos)

    wheelRotationRef.current += distanceTraveled / 0.5 * (speed > 0 ? 1 : -1)

    return () => { }
  }, [position, rotation, speed])

  return (
    <group ref={groupRef} position={position} rotation={[0, rotation, 0]}>
      {/* CAB */}
      <mesh ref={bodyRef} castShadow receiveShadow name="cab">
        <boxGeometry args={[3.2, 2.6, 2.6]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x1e3a8a}
          metalness={0.9}
          roughness={0.15}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          sheen={0.5}
          sheenRoughness={0.3}
          ior={2.5}
        />
      </mesh>

      {/* Cab roof - slightly raised */}
      <mesh castShadow receiveShadow position={[0, 1.3, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[3.2, 0.4, 2.6]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x1e3a8a}
          metalness={0.9}
          roughness={0.15}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* WINDSHIELD */}
      <mesh position={[-1.3, 1.8, 0]} name="windshield">
        <boxGeometry args={[0.08, 1.4, 2.2]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x88aacc}
          metalness={0.0}
          roughness={0.0}
          transmission={0.95}
          thickness={1.5}
          ior={1.52}
          clearcoat={1.0}
          clearcoatRoughness={0.0}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* SIDE WINDOWS */}
      <mesh position={[-2.8, 1.6, 1.25]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.2, 1.0]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x88aacc}
          metalness={0.0}
          roughness={0.0}
          transmission={0.95}
          thickness={0.5}
          ior={1.52}
          side={THREE.DoubleSide}
          envMapIntensity={1.5}
        />
      </mesh>
      <mesh position={[-2.8, 1.6, -1.25]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[1.2, 1.0]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x88aacc}
          metalness={0.0}
          roughness={0.0}
          transmission={0.95}
          thickness={0.5}
          ior={1.52}
          side={THREE.DoubleSide}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* TRAILER */}
      <mesh ref={trailerRef} castShadow receiveShadow position={[3.5, 1.5, 0]} name="trailer">
        <boxGeometry args={[10, 3.2, 2.5]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x1e3a8a}
          metalness={0.7}
          roughness={0.25}
          clearcoat={0.8}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* TRAILER LOGO PANEL - emissive */}
      <mesh position={[3.5, 2.0, 1.36]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[4, 1.5]} />
        <meshPhysicalMaterial
          attach="material"
          color={0xf59e0b}
          metalness={0.8}
          roughness={0.2}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          emissive={0xf59e0b}
          emissiveIntensity={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* REAR TRAILER DOORS */}
      <mesh castShadow receiveShadow position={[8.5, 1.5, 0]}>
        <boxGeometry args={[0.15, 3.2, 2.5]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x1e3a8a}
          metalness={0.7}
          roughness={0.25}
          clearcoat={0.8}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* WHEELS - 6 wheels (3 axles) */}
      {[-5.5, 1.5, 6].map((x, axleIndex) => (
        <group key={`axle-${axleIndex}`}>
          {/* Left wheel */}
          <group position={[x, 0.5, 1.4]} rotation={[0, 0, Math.PI / 2]}>
            {/* Tire */}
            <mesh castShadow receiveShadow name={`wheel-${axleIndex * 2}`}>
              <cylinderGeometry args={[0.52, 0.52, 0.35, 24]} />
              <meshPhysicalMaterial
                attach="material"
                color={0x0a0a0a}
                metalness={0.0}
                roughness={0.9}
                clearcoat={0.3}
                clearcoatRoughness={0.5}
              />
            </mesh>
            {/* Rim */}
            <mesh castShadow receiveShadow position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.38, 0.38, 0.38, 20]} />
              <meshPhysicalMaterial
                attach="material"
                color={0xcccccc}
                metalness={0.95}
                roughness={0.15}
                clearcoat={0.5}
                clearcoatRoughness={0.2}
              />
            </mesh>
            {/* Hub cap */}
            <mesh position={[0, 0, 0.19]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.15, 0.15, 0.05, 12]} />
              <meshPhysicalMaterial
                attach="material"
                color={0xffffff}
                metalness={0.98}
                roughness={0.02}
                clearcoat={1.0}
                clearcoatRoughness={0.01}
              />
            </mesh>
          </group>

          {/* Right wheel */}
          <group position={[x, 0.5, -1.4]} rotation={[0, 0, Math.PI / 2]}>
            <mesh castShadow receiveShadow name={`wheel-${axleIndex * 2 + 1}`}>
              <cylinderGeometry args={[0.52, 0.52, 0.35, 24]} />
              <meshPhysicalMaterial
                attach="material"
                color={0x0a0a0a}
                metalness={0.0}
                roughness={0.9}
                clearcoat={0.3}
                clearcoatRoughness={0.5}
              />
            </mesh>
            <mesh castShadow receiveShadow position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.38, 0.38, 0.38, 20]} />
              <meshPhysicalMaterial
                attach="material"
                color={0xcccccc}
                metalness={0.95}
                roughness={0.15}
                clearcoat={0.5}
                clearcoatRoughness={0.2}
              />
            </mesh>
            <mesh position={[0, 0, 0.19]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.15, 0.15, 0.05, 12]} />
              <meshPhysicalMaterial
                attach="material"
                color={0xffffff}
                metalness={0.98}
                roughness={0.02}
                clearcoat={1.0}
                clearcoatRoughness={0.01}
              />
            </mesh>
          </group>
        </group>
      ))}

      {/* HEADLIGHTS - with emissive glow */}
      <group position={[-6.2, 1.0, 0]}>
        {/* Left headlight */}
        <mesh position={[0, 0, 1.1]} name="headlight-left">
          <sphereGeometry args={[0.18, 24, 24]} />
          <meshPhysicalMaterial
            attach="material"
            color={0xfff8e7}
            metalness={0.0}
            roughness={0.02}
            transmission={0.9}
            thickness={0.5}
            ior={1.47}
            emissive={0xfff8e7}
            emissiveIntensity={2.0}
          />
        </mesh>
        {/* Right headlight */}
        <mesh position={[0, 0, -1.1]} name="headlight-right">
          <sphereGeometry args={[0.18, 24, 24]} />
          <meshPhysicalMaterial
            attach="material"
            color={0xfff8e7}
            metalness={0.0}
            roughness={0.02}
            transmission={0.9}
            thickness={0.5}
            ior={1.47}
            emissive={0xfff8e7}
            emissiveIntensity={2.0}
          />
        </mesh>

        {/* LED DRL strip */}
        <mesh position={[-0.5, 0.8, 1.2]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.5, 0.08]} />
          <meshStandardMaterial
            attach="material"
            color={0xffffff}
            transparent
            opacity={0.9}
            side={THREE.DoubleSide}
            emissive={0xffffff}
            emissiveIntensity={1.5}
          />
        </mesh>
      </group>

      {/* TAILLIGHTS */}
      <group position={[8.5, 1.5, 0]}>
        {/* Left taillight */}
        <mesh position={[0.08, 0, 1.35]} name="taillight-left">
          <boxGeometry args={[0.12, 0.5, 0.35]} />
          <meshPhysicalMaterial
            attach="material"
            color={0xff3333}
            metalness={0.0}
            roughness={0.05}
            transmission={0.85}
            thickness={0.3}
            ior={1.5}
            emissive={0xff3333}
            emissiveIntensity={2.0}
          />
        </mesh>
        {/* Right taillight */}
        <mesh position={[0.08, 0, -1.35]} name="taillight-right">
          <boxGeometry args={[0.12, 0.5, 0.35]} />
          <meshPhysicalMaterial
            attach="material"
            color={0xff3333}
            metalness={0.0}
            roughness={0.05}
            transmission={0.85}
            thickness={0.3}
            ior={1.5}
            emissive={0xff3333}
            emissiveIntensity={2.0}
          />
        </mesh>

        {/* Reverse lights */}
        <mesh position={[0.08, -0.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.8, 0.2]} />
          <meshStandardMaterial
            attach="material"
            color={0xffffff}
            transparent
            opacity={0.9}
            side={THREE.DoubleSide}
            emissive={0xffffff}
            emissiveIntensity={1.5}
          />
        </mesh>
      </group>

      {/* MIRRORS */}
      <group position={[-2.5, 2.0, 0]}>
        {/* Left mirror */}
        <group position={[0, 0, 1.6]}>
          <mesh castShadow receiveShadow position={[0.15, 0, 0]}>
            <boxGeometry args={[0.12, 0.3, 0.25]} />
            <meshPhysicalMaterial
              attach="material"
              color={0x0a0a0a}
              metalness={0.1}
              roughness={0.85}
            />
          </mesh>
          <mesh position={[0, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[0.2, 0.25]} />
            <meshPhysicalMaterial
              attach="material"
              color={0x88aacc}
              metalness={0.0}
              roughness={0.0}
              transmission={0.95}
              thickness={0.2}
              ior={1.52}
              side={THREE.DoubleSide}
              envMapIntensity={1.5}
            />
          </mesh>
        </group>

        {/* Right mirror */}
        <group position={[0, 0, -1.6]}>
          <mesh castShadow receiveShadow position={[0.15, 0, 0]}>
            <boxGeometry args={[0.12, 0.3, 0.25]} />
            <meshPhysicalMaterial
              attach="material"
              color={0x0a0a0a}
              metalness={0.1}
              roughness={0.85}
            />
          </mesh>
          <mesh position={[0, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[0.2, 0.25]} />
            <meshPhysicalMaterial
              attach="material"
              color={0x88aacc}
              metalness={0.0}
              roughness={0.0}
              transmission={0.95}
              thickness={0.2}
              ior={1.52}
              side={THREE.DoubleSide}
              envMapIntensity={1.5}
            />
          </mesh>
        </group>
      </group>

      {/* EXHAUST STACKS */}
      <group position={[0.5, 0.2, 0]}>
        <mesh position={[0, 1.5, 1.0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.12, 0.1, 2.5, 12]} />
          <meshPhysicalMaterial
            attach="material"
            color={0x333333}
            metalness={0.9}
            roughness={0.2}
            clearcoat={0.5}
            clearcoatRoughness={0.1}
          />
        </mesh>
        <mesh position={[0, 1.5, -1.0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.12, 0.1, 2.5, 12]} />
          <meshPhysicalMaterial
            attach="material"
            color={0x333333}
            metalness={0.9}
            roughness={0.2}
            clearcoat={0.5}
            clearcoatRoughness={0.1}
          />
        </mesh>
      </group>

      {/* AIR INTAKE ON HOOD */}
      <mesh position={[-4.8, 1.8, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.15, 0.3, 0.8]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x1a1a2e}
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>

      {/* GRILLE */}
      <mesh position={[-6.2, 1.2, 0]}>
        <boxGeometry args={[0.1, 0.8, 1.5]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x0a0a0a}
          metalness={0.1}
          roughness={0.85}
        />
      </mesh>

      {/* CHROME ACCENTS - door handles, trim */}
      <mesh position={[-2.0, 1.0, 1.45]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
        <meshPhysicalMaterial
          attach="material"
          color={0xffffff}
          metalness={1.0}
          roughness={0.02}
          clearcoat={1.0}
          clearcoatRoughness={0.01}
        />
      </mesh>
      <mesh position={[-2.0, 1.0, -1.45]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
        <meshPhysicalMaterial
          attach="material"
          color={0xffffff}
          metalness={1.0}
          roughness={0.02}
          clearcoat={1.0}
          clearcoatRoughness={0.01}
        />
      </mesh>
      <mesh position={[2.0, 1.0, 1.45]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
        <meshPhysicalMaterial
          attach="material"
          color={0xffffff}
          metalness={1.0}
          roughness={0.02}
          clearcoat={1.0}
          clearcoatRoughness={0.01}
        />
      </mesh>
      <mesh position={[2.0, 1.0, -1.45]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
        <meshPhysicalMaterial
          attach="material"
          color={0xffffff}
          metalness={1.0}
          roughness={0.02}
          clearcoat={1.0}
          clearcoatRoughness={0.01}
        />
      </mesh>
      <mesh position={[5.5, 1.0, 1.45]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
        <meshPhysicalMaterial
          attach="material"
          color={0xffffff}
          metalness={1.0}
          roughness={0.02}
          clearcoat={1.0}
          clearcoatRoughness={0.01}
        />
      </mesh>
      <mesh position={[5.5, 1.0, -1.45]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
        <meshPhysicalMaterial
          attach="material"
          color={0xffffff}
          metalness={1.0}
          roughness={0.02}
          clearcoat={1.0}
          clearcoatRoughness={0.01}
        />
      </mesh>

      {/* STEP BARS */}
      <mesh position={[-3.5, 0.15, 1.5]} castShadow receiveShadow>
        <boxGeometry args={[3.0, 0.1, 0.15]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x1a1a2e}
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>
      <mesh position={[0.5, 0.15, 1.5]} castShadow receiveShadow>
        <boxGeometry args={[5.0, 0.1, 0.15]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x1a1a2e}
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>
      <mesh position={[0.5, 0.15, -1.5]} castShadow receiveShadow>
        <boxGeometry args={[5.0, 0.1, 0.15]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x1a1a2e}
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>

      {/* LICENSE PLATE */}
      <mesh position={[8.55, 0.8, 0]} rotation={[0, 0, 0]}>
        <planeGeometry args={[0.4, 0.15]} />
        <meshPhysicalMaterial
          attach="material"
          color={0xffffff}
          metalness={0.0}
          roughness={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* REFLECTORS */}
      <mesh position={[8.55, 0.4, 1.35]} rotation={[0, 0, 0]}>
        <planeGeometry args={[0.15, 0.1]} />
        <meshStandardMaterial
          attach="material"
          color={0xff6600}
          side={THREE.DoubleSide}
          emissive={0xff6600}
          emissiveIntensity={0.5}
        />
      </mesh>
      <mesh position={[8.55, 0.4, -1.35]} rotation={[0, 0, 0]}>
        <planeGeometry args={[0.15, 0.1]} />
        <meshStandardMaterial
          attach="material"
          color={0xff6600}
          side={THREE.DoubleSide}
          emissive={0xff6600}
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  )
}

// Photorealistic Ground with PBR
function Ground() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[200, 200, 50, 50]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x2d3a4a}
          metalness={0.0}
          roughness={0.95}
          clearcoat={0.0}
        />
      </mesh>
    </>
  )
}

// Photorealistic Asphalt Road with tire wear patterns
function Road() {
  return (
    <group>
      {/* Base asphalt */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <planeGeometry args={[24, 300, 60, 100]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x1a1a2e}
          metalness={0.0}
          roughness={0.98}
        />
      </mesh>

      {/* Tire wear tracks - darker strips */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.5, 0.021, 0]} receiveShadow>
        <planeGeometry args={[1.2, 300]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x0d0d1a}
          metalness={0.0}
          roughness={0.98}
          opacity={0.5}
          transparent
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.5, 0.021, 0]} receiveShadow>
        <planeGeometry args={[1.2, 300]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x0d0d1a}
          metalness={0.0}
          roughness={0.98}
          opacity={0.5}
          transparent
        />
      </mesh>

      {/* Lane markings - thermoplastic style */}
      {Array.from({ length: 30 }, (_, i) => (
        <group key={i} position={[0, 0.025, i * 10 - 150]}>
          {/* Center dashed line */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.026, 0]}>
            <planeGeometry args={[0.15, 3]} />
            <meshPhysicalMaterial
              attach="material"
              color={0xffffee}
              metalness={0.0}
              roughness={0.3}
              emissive={0xffffee}
              emissiveIntensity={0.3}
              transparent
              opacity={0.95}
            />
          </mesh>
        </group>
      ))}

      {/* Edge lines */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[3.6, 0.026, 0]} receiveShadow>
        <planeGeometry args={[0.12, 300]} />
        <meshPhysicalMaterial
          attach="material"
          color={0xffffee}
          metalness={0.0}
          roughness={0.3}
          emissive={0xffffee}
          emissiveIntensity={0.2}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-3.6, 0.026, 0]} receiveShadow>
        <planeGeometry args={[0.12, 300]} />
        <meshPhysicalMaterial
          attach="material"
          color={0xffffee}
          metalness={0.0}
          roughness={0.3}
          emissive={0xffffee}
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Cat's eye reflectors */}
      {Array.from({ length: 60 }, (_, i) => (
        <mesh
          key={i}
          position={[-3.3, 0.03, i * 5 - 150]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.05, 0.05, 0.02, 12]} />
          <meshPhysicalMaterial
            attach="material"
            color={0xfff8e7}
            metalness={0.0}
            roughness={0.05}
            emissive={0xfff8e7}
            emissiveIntensity={0.8}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
      {Array.from({ length: 60 }, (_, i) => (
        <mesh
          key={`right-${i}`}
          position={[3.3, 0.03, i * 5 - 150]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.05, 0.05, 0.02, 12]} />
          <meshPhysicalMaterial
            attach="material"
            color={0xff4444}
            metalness={0.0}
            roughness={0.05}
            emissive={0xff4444}
            emissiveIntensity={0.8}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
    </group>
  )
}

// Highway environment with guardrails, signs, vegetation
function HighwayEnvironment() {
  return (
    <group>
      {/* Guardrails */}
      {Array.from({ length: 2 }, (_, side) => {
        const x = side === 0 ? -10 : 10
        return (
          <group key={side}>
            {Array.from({ length: 60 }, (_, i) => (
              <group key={i} position={[x, 0.4, i * 5 - 150]}>
                {/* Post */}
                <mesh castShadow receiveShadow position={[0, 0.5, 0]}>
                  <cylinderGeometry args={[0.08, 0.08, 1.0, 8]} />
                  <meshPhysicalMaterial
                    attach="material"
                    color={0x4a4a4a}
                    metalness={0.8}
                    roughness={0.3}
                    clearcoat={0.3}
                    clearcoatRoughness={0.2}
                  />
                </mesh>
                {/* Rail */}
                <mesh castShadow receiveShadow position={[0, 0.85, 0]}>
                  <boxGeometry args={[0.12, 0.2, 5]} />
                  <meshPhysicalMaterial
                    attach="material"
                    color={0x666666}
                    metalness={0.7}
                    roughness={0.4}
                    clearcoat={0.2}
                    clearcoatRoughness={0.3}
                  />
                </mesh>
                {/* Reflector on post */}
                <mesh position={[0, 0.85, 2.5]} rotation={[0, Math.PI / 2, 0]}>
                  <planeGeometry args={[0.08, 0.08]} />
                  <meshPhysicalMaterial
                    attach="material"
                    color={0xffffee}
                    metalness={0.0}
                    roughness={0.05}
                    emissive={0xffffee}
                    emissiveIntensity={0.5}
                    side={THREE.DoubleSide}
                  />
                </mesh>
              </group>
            ))}
          </group>
        )
      })}

      {/* Distance fog planes for atmospheric depth */}
      <mesh position={[0, 0, -200]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[100, 50]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x87ceeb}
          metalness={0.0}
          roughness={1.0}
          transparent
          opacity={0.15}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 0, 200]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[100, 50]} />
        <meshPhysicalMaterial
          attach="material"
          color={0x87ceeb}
          metalness={0.0}
          roughness={1.0}
          transparent
          opacity={0.15}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}

// Photorealistic Sky with Sun
function Sky() {
  return (
    <group>
      {/* Sun disk */}
      <mesh position={[100, 80, -50]}>
        <sphereGeometry args={[15, 32, 32]} />
        <meshBasicMaterial
          attach="material"
          color={0xfff8e7}
          transparent
          opacity={0.9}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Sun glow */}
      <mesh position={[100, 80, -50]}>
        <sphereGeometry args={[25, 32, 32]} />
        <meshBasicMaterial
          attach="material"
          color={0xffd700}
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Cloud layers */}
      {Array.from({ length: 12 }, (_, i) => {
        const x = (Math.random() - 0.5) * 300
        const y = 40 + Math.random() * 40
        const z = (Math.random() - 0.5) * 200
        const scale = 5 + Math.random() * 10
        return (
          <group key={i} position={[x, y, z]}>
            {Array.from({ length: 5 }, (_, j) => (
              <mesh
                key={j}
                position={[(Math.random() - 0.5) * scale, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * scale]}
                scale={scale * 0.5}
              >
                <sphereGeometry args={[1, 8, 8]} />
                <meshPhysicalMaterial
                  attach="material"
                  color={0xffffff}
                  metalness={0.0}
                  roughness={1.0}
                  transparent
                  opacity={0.3 + Math.random() * 0.3}
                  transmission={0.1}
                  thickness={0.5}
                />
              </mesh>
            ))}
          </group>
        )
      })}
    </group>
  )
}

// Ultra-realistic lighting for day mode
function DayLighting() {
  return (
    <>
      {/* Sun - main directional light */}
      <directionalLight
        position={[100, 150, 50]}
        color="#fffef0"
        intensity={3.5}
        castShadow
        shadow-mapSize-width={4096}
        shadow-mapSize-height={4096}
        shadow-camera-near={1}
        shadow-camera-far={500}
        shadow-camera-left={-100}
        shadow-camera-right={100}
        shadow-camera-top={100}
        shadow-camera-bottom={-100}
        shadow-bias={-0.0001}
        shadow-normalBias={0.02}
      />

      {/* Fill light - sky bounce */}
      <directionalLight
        position={[-50, 80, -50]}
        color="#87ceeb"
        intensity={1.2}
      />

      {/* Ground bounce */}
      <directionalLight
        position={[0, -20, 0]}
        color="#e8dcc8"
        intensity={0.8}
      />

      {/* Hemisphere for ambient */}
      <hemisphereLight
        color="#fffef0"
        groundColor="#c8d4e8"
        intensity={1.0}
      />

      {/* Ambient for shadows */}
      <ambientLight color="#ffffff" intensity={0.3} />

      {/* Sun glare - spot light for dramatic effect */}
      <spotLight
        position={[100, 120, 50]}
        color="#fffef0"
        intensity={2.0}
        angle={0.8}
        penumbra={0.3}
        decay={2}
        distance={500}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
    </>
  )
}

const sharedScrollProgress = { current: 0 }

// Main Truck Scene with Scroll Animation
function TruckScene() {
  const truckRef = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (!truckRef.current) return

    const progress = sharedScrollProgress.current
    const path = TRUCK_SCENE_CONFIG.truckPath
    const mapping = TRUCK_SCENE_CONFIG.scrollMapping

    let currentSegment = 0
    let segmentProgress = 0

    if (progress <= mapping.hero.end) {
      currentSegment = 0
      segmentProgress = progress / mapping.hero.end
    } else if (progress <= mapping.services.end) {
      currentSegment = 1
      segmentProgress = (progress - mapping.services.start) / (mapping.services.end - mapping.services.start)
    } else if (progress <= mapping.about.end) {
      currentSegment = 2
      segmentProgress = (progress - mapping.about.start) / (mapping.about.end - mapping.about.start)
    } else if (progress <= mapping.stats.end) {
      currentSegment = 3
      segmentProgress = (progress - mapping.stats.start) / (mapping.stats.end - mapping.stats.start)
    } else {
      currentSegment = 4
      segmentProgress = (progress - mapping.cta.start) / (mapping.cta.end - mapping.cta.start)
    }

    if (currentSegment < path.length - 1) {
      const start = path[currentSegment]
      const end = path[currentSegment + 1]

      const easedProgress = gsap.parseEase('power2.inOut')(segmentProgress)

      truckRef.current.position.x = THREE.MathUtils.lerp(start.x, end.x, easedProgress)
      truckRef.current.position.z = THREE.MathUtils.lerp(start.z, end.z, easedProgress)
      truckRef.current.rotation.y = THREE.MathUtils.lerp(start.rotation, end.rotation, easedProgress)

      // Update wheel rotation via event
      const distance = Math.sqrt(
        Math.pow(end.x - start.x, 2) + Math.pow(end.z - start.z, 2)
      ) * segmentProgress
      const wheelRotation = distance / 0.5

      truckRef.current.traverse((child) => {
        if (child.name?.startsWith('wheel-')) {
          child.rotation.x = wheelRotation
        }
      })
    }
  })

  const initialPos = TRUCK_SCENE_CONFIG.truckPath[0]

  return (
    <group ref={truckRef} position={[initialPos.x, initialPos.y, initialPos.z]}>
      <TruckModel position={[0, 0.5, 0]} rotation={initialPos.rotation} />
    </group>
  )
}

// Camera that smoothly follows the truck
function ScrollCamera() {
  const { camera } = useThree()

  useFrame(() => {
    const progress = sharedScrollProgress.current
    const mapping = TRUCK_SCENE_CONFIG.scrollMapping
    const positions = TRUCK_SCENE_CONFIG.cameraPositions

    if (progress <= mapping.hero.end) {
      camera.position.lerp(new THREE.Vector3(positions.hero.x, positions.hero.y, positions.hero.z), 0.05)
      camera.lookAt(0, 2, 0)
    } else if (progress <= mapping.services.end) {
      camera.position.lerp(new THREE.Vector3(positions.services.x, positions.services.y, positions.services.z), 0.03)
      camera.lookAt(5, 1.5, -5)
    } else if (progress <= mapping.about.end) {
      camera.position.lerp(new THREE.Vector3(positions.about.x, positions.about.y, positions.about.z), 0.03)
      camera.lookAt(10, 1.5, -10)
    } else if (progress <= mapping.stats.end) {
      camera.position.lerp(new THREE.Vector3(positions.stats.x, positions.stats.y, positions.stats.z), 0.03)
      camera.lookAt(10, 1.5, -20)
    } else {
      camera.position.lerp(new THREE.Vector3(positions.cta.x, positions.cta.y, positions.cta.z), 0.05)
      camera.lookAt(0, 1.5, -30)
    }
  })

  return null
}

// Scroll progress tracker
function ScrollProgressTracker() {
  useEffect(() => {
    ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        sharedScrollProgress.current = self.progress
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return null
}

// Main Canvas Component
export function TruckCanvas() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Mobile fallback - show static image
  if (isMobile) {
    return (
      <div className="fixed inset-0 bg-brand-background flex items-center justify-center" aria-hidden="true">
        <div className="text-center p-8">
          <div className="w-64 h-64 mx-auto mb-8 bg-gradient-to-r from-brand-primary/20 to-brand-accent/20 rounded-2xl flex items-center justify-center">
            <svg className="w-32 h-32 text-brand-primary mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 0l3-3m0 0l3 3m-3-3h18" />
            </svg>
          </div>
          <p className="text-brand-text-secondary text-lg">Scroll experience available on desktop</p>
        </div>
      </div>
    )
  }

  const initialHeroPos = TRUCK_SCENE_CONFIG.cameraPositions.hero

  return (
    <div className="fixed inset-0" aria-hidden="true">
      <Canvas
        camera={{ position: [initialHeroPos.x, initialHeroPos.y, initialHeroPos.z], fov: 45 }}
        shadows={true}
        gl={{
          antialias: true,
          alpha: true,
          preserveDrawingBuffer: false,
          precision: 'highp',
          powerPreference: 'high-performance'
        }}
        style={{ touchAction: 'none' }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#e8f0f8']} />
        <fog attach="fog" args={['#e8f0f8', 50, 300]} />

        {/* Photorealistic Day Lighting */}
        <DayLighting />

        {/* Sky with Sun */}
        <Sky />

        {/* Environment */}
        <Ground />
        <Road />
        <HighwayEnvironment />

        {/* Truck Scene */}
        <TruckScene />

        {/* Camera Controller */}
        <ScrollCamera />

        {/* Scroll Progress Tracker */}
        <ScrollProgressTracker />

        {/* Orbit Controls for interaction */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minZoom={15}
          maxZoom={80}
          maxPolarAngle={Math.PI / 2 - 0.05}
          minPolarAngle={0.1}
          enableDamping={true}
          dampingFactor={0.05}
        />
      </Canvas>
    </div>
  )
}