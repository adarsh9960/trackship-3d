// Three.js / R3F Utilities for 3D Components
// Import in components: import { useFrame, useThree } from '@react-three/fiber'

'use client'

import * as THREE from 'three'
import { useFrame, useThree, useLoader } from '@react-three/fiber'
import { DRACOLoader, GLTFLoader } from 'three-stdlib'
import { useEffect, useMemo, useRef, useState } from 'react'

// DRACO compression loader singleton
let _dracoLoader: DRACOLoader | null = null
export function getDracoLoader() {
  if (!_dracoLoader && typeof window !== 'undefined') {
    _dracoLoader = new DRACOLoader()
    _dracoLoader.setDecoderPath('/draco/')
  }
  return _dracoLoader
}

// GLTF loader singleton
let _gltfLoader: GLTFLoader | null = null
export function getGltfLoader() {
  if (!_gltfLoader && typeof window !== 'undefined') {
    _gltfLoader = new GLTFLoader()
    const draco = getDracoLoader()
    if (draco) _gltfLoader.setDRACOLoader(draco)
  }
  return _gltfLoader
}

// Load GLTF with DRACO compression
export function useGLTF(url: string) {
  return useLoader(GLTFLoader, url)
}

// Performance monitoring
export function usePerformanceMonitor() {
  const { gl, performance } = useThree()

  useFrame(() => {
    // Monitor performance factor (performance.current scales between min and max, e.g. 0.5 - 1.0)
    if (performance.current < 1) {
      // Custom performance tracking / degradation response
    }
  })
}

// Instanced mesh helper for repeated geometry
export function createInstancedMesh(
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  count: number
) {
  const mesh = new THREE.InstancedMesh(geometry, material, count)
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  return mesh
}

// Shader utilities for frame-merging (from Cindy Zhu's reel)
export const frameMergeShaders = {
  // Cross-dissolve with displacement
  crossDissolve: {
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D texture1;
      uniform sampler2D texture2;
      uniform sampler2D displacementMap;
      uniform float progress;
      uniform float intensity;
      varying vec2 vUv;
      
      void main() {
        vec2 displacedUv = vUv + (texture2D(displacementMap, vUv).rg - 0.5) * intensity * (1.0 - abs(progress - 0.5) * 2.0);
        vec4 color1 = texture2D(texture1, displacedUv);
        vec4 color2 = texture2D(texture2, displacedUv);
        gl_FragColor = mix(color1, color2, progress);
      }
    `,
    uniforms: {
      texture1: { value: null },
      texture2: { value: null },
      displacementMap: { value: null },
      progress: { value: 0 },
      intensity: { value: 0.1 },
    },
  },

  // Morph transition
  morph: {
    vertexShader: `
      attribute vec3 morphTarget0;
      attribute vec3 morphTarget1;
      uniform float morphProgress;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 morphed = mix(position, morphTarget1, morphProgress);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(morphed, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform sampler2D map;
      void main() {
        gl_FragColor = texture2D(map, vUv);
      }
    `,
    uniforms: {
      map: { value: null },
      morphProgress: { value: 0 },
    },
  },
}

// Mobile fallback helper
export function useMobileFallback() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  return isMobile
}

// 3D asset paths
export const ASSET_PATHS = {
  models: '/3d-assets/models/',
  textures: '/3d-assets/textures/',
  hdri: '/3d-assets/hdri/',
  displacement: '/3d-assets/displacement/',
} as const

// Reduced motion for 3D
export function useReducedMotion3D() {
  const prefersReduced = prefersReducedMotion()
  return {
    disableAnimations: prefersReduced,
    simplifyShaders: prefersReduced,
    staticCamera: prefersReduced,
  }
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Truck-specific utilities for Trackship
export const truckUtils = {
  // Truck model configuration
  truckConfig: {
    // Approximate dimensions for a logistics truck
    dimensions: {
      length: 12,   // meters
      width: 2.5,
      height: 3.5,
    },
    // Wheel configuration
    wheels: {
      count: 6,  // 6-wheeler
      radius: 0.5,
      width: 0.3,
    },
    // Colors matching Trackship brand
    colors: {
      primary: 0x1e3a8a,    // Deep blue
      secondary: 0x0ea5e9,  // Sky blue
      accent: 0xf59e0b,     // Amber
      wheels: 0x1e293b,     // Dark slate
      glass: 0x88aacc,      // Light blue glass
    },
  },

  // Create truck geometry (procedural - no external model needed)
  createTruckGeometry: () => {
    const group = new THREE.Group()

    // Cab
    const cabGeometry = new THREE.BoxGeometry(3, 2.5, 2.5)
    const cabMaterial = new THREE.MeshStandardMaterial({
      color: 0x1e3a8a,
      roughness: 0.3,
      metalness: 0.7,
    })
    const cab = new THREE.Mesh(cabGeometry, cabMaterial)
    cab.position.set(-4.5, 1.8, 0)
    cab.castShadow = true
    cab.receiveShadow = true
    group.add(cab)

    // Cab windshield
    const glassGeometry = new THREE.BoxGeometry(0.1, 1.5, 2.2)
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x88aacc,
      roughness: 0,
      metalness: 0,
      transmission: 0.9,
      thickness: 0.5,
      clearcoat: 1,
      clearcoatRoughness: 0,
    })
    const windshield = new THREE.Mesh(glassGeometry, glassMaterial)
    windshield.position.set(-3, 2, 0)
    group.add(windshield)

    // Trailer
    const trailerGeometry = new THREE.BoxGeometry(9, 3, 2.5)
    const trailerMaterial = new THREE.MeshStandardMaterial({
      color: 0x1e3a8a,
      roughness: 0.4,
      metalness: 0.5,
    })
    const trailer = new THREE.Mesh(trailerGeometry, trailerMaterial)
    trailer.position.set(1.5, 1.5, 0)
    trailer.castShadow = true
    trailer.receiveShadow = true
    group.add(trailer)

    // Wheels (6 wheels)
    const wheelGeometry = new THREE.CylinderGeometry(0.5, 0.5, 0.3, 16)
    const wheelMaterial = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.8,
      metalness: 0.2,
    })

    // Wheel positions (3 axles, 2 wheels each side)
    const wheelPositions = [
      [-5.5, 0.5, 1.4], [-5.5, 0.5, -1.4],  // Front axle
      [1.5, 0.5, 1.4], [1.5, 0.5, -1.4],     // Middle axle
      [6, 0.5, 1.4], [6, 0.5, -1.4],         // Rear axle
    ]

    wheelPositions.forEach((pos, i) => {
      const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial)
      wheel.rotation.z = Math.PI / 2
      wheel.position.set(pos[0], pos[1], pos[2])
      wheel.castShadow = true
      wheel.receiveShadow = true
      wheel.name = `wheel-${i}`
      group.add(wheel)
    })

    // Lights
    const headlightGeometry = new THREE.SphereGeometry(0.15, 16, 16)
    const headlightMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffee,
      transparent: true,
      opacity: 0.9,
    })

    const headlightLeft = new THREE.Mesh(headlightGeometry, headlightMaterial)
    headlightLeft.position.set(-6, 1, 1.2)
    group.add(headlightLeft)

    const headlightRight = new THREE.Mesh(headlightGeometry, headlightMaterial)
    headlightRight.position.set(-6, 1, -1.2)
    group.add(headlightRight)

    // Taillights
    const taillightGeometry = new THREE.BoxGeometry(0.1, 0.4, 0.4)
    const taillightMaterial = new THREE.MeshBasicMaterial({
      color: 0xff3333,
      transparent: true,
      opacity: 0.9,
    })

    const taillightLeft = new THREE.Mesh(taillightGeometry, taillightMaterial)
    taillightLeft.position.set(6, 1.5, 1.3)
    group.add(taillightLeft)

    const taillightRight = new THREE.Mesh(taillightGeometry, taillightMaterial)
    taillightRight.position.set(6, 1.5, -1.3)
    group.add(taillightRight)

    // Trackship logo on trailer (as a plane with emissive material)
    const logoGeometry = new THREE.PlaneGeometry(2, 1)
    const logoMaterial = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
    })
    const logo = new THREE.Mesh(logoGeometry, logoMaterial)
    logo.position.set(1.5, 2, 1.35)
    logo.rotation.y = Math.PI / 2
    group.add(logo)

    return group
  },

  // Animation configurations for scroll-driven truck
  animations: {
    // Drive forward along path
    drive: (truck: THREE.Group, distance: number, duration: number) => {
      return {
        position: { x: truck.position.x + distance },
        duration,
        ease: 'power3.out',
      }
    },

    // Wheel rotation based on distance
    rotateWheels: (truck: THREE.Group, distance: number) => {
      const wheelRadius = 0.5
      const rotation = distance / wheelRadius
      truck.children.forEach(child => {
        if (child.name?.startsWith('wheel-')) {
          child.rotation.x = rotation
        }
      })
    },

    // Suspension bounce
    suspend: (truck: THREE.Group, intensity: number) => {
      truck.children.forEach(child => {
        if (child.name?.startsWith('wheel-')) {
          child.position.y += Math.sin(Date.now() * 0.01) * intensity * 0.1
        }
      })
    },

    // Light trails when moving fast
    lightTrails: (enabled: boolean) => {
      // Would add particle system for light trails
    },
  },
}

// Environment setup for truck scene
export const truckEnvironment = {
  // Ground plane
  createGround: () => {
    const groundGeometry = new THREE.PlaneGeometry(100, 100)
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.9,
      metalness: 0,
    })
    const ground = new THREE.Mesh(groundGeometry, groundMaterial)
    ground.rotation.x = -Math.PI / 2
    ground.position.y = 0
    ground.receiveShadow = true
    return ground
  },

  // Road with lane markings
  createRoad: () => {
    const roadGroup = new THREE.Group()

    // Asphalt
    const roadGeometry = new THREE.PlaneGeometry(20, 200)
    const roadMaterial = new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.95,
      metalness: 0,
    })
    const road = new THREE.Mesh(roadGeometry, roadMaterial)
    road.rotation.x = -Math.PI / 2
    road.position.y = 0.01
    road.receiveShadow = true
    roadGroup.add(road)

    // Lane markings
    for (let i = -50; i < 50; i += 5) {
      const lineGeometry = new THREE.PlaneGeometry(0.2, 3)
      const lineMaterial = new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0.8,
      })
      const line = new THREE.Mesh(lineGeometry, lineMaterial)
      line.rotation.x = -Math.PI / 2
      line.position.set(0, 0.02, i)
      roadGroup.add(line)
    }

    return roadGroup
  },

  // Street lights
  createStreetLights: (count: number, spacing: number) => {
    const lights = new THREE.Group()
    const lightGeometry = new THREE.CylinderGeometry(0.1, 0.15, 8, 8)
    const poleMaterial = new THREE.MeshStandardMaterial({
      color: 0x374151,
      roughness: 0.5,
      metalness: 0.3,
    })
    const lightMaterial = new THREE.MeshBasicMaterial({
      color: 0xfff8e7,
      transparent: true,
      opacity: 0.9,
    })

    for (let i = 0; i < count; i++) {
      const pole = new THREE.Mesh(lightGeometry, poleMaterial)
      pole.position.set(-12, 4, i * spacing - 50)
      pole.castShadow = true
      lights.add(pole)

      // Light bulb
      const bulbGeometry = new THREE.SphereGeometry(0.3, 16, 16)
      const bulb = new THREE.Mesh(bulbGeometry, lightMaterial)
      bulb.position.set(-12, 8.5, i * spacing - 50)
      lights.add(bulb)

      // Point light
      const pointLight = new THREE.PointLight(0xfff8e7, 2, 30)
      pointLight.position.set(-12, 8.5, i * spacing - 50)
      pointLight.castShadow = true
      lights.add(pointLight)
    }

    return lights
  },
}

export const TRUCK_SCENE_CONFIG = {
  // Camera positions for different scroll sections
  cameraPositions: {
    hero: { x: 0, y: 5, z: 15 },
    services: { x: -10, y: 8, z: 20 },
    about: { x: 10, y: 6, z: 18 },
    stats: { x: 0, y: 12, z: 25 },
    cta: { x: 0, y: 4, z: 12 },
  },

  // Truck path waypoints
  truckPath: [
    { x: -20, y: 0.5, z: 0, rotation: 0 },      // Start (off-screen)
    { x: -10, y: 0.5, z: 0, rotation: 0 },      // Enter hero
    { x: 0, y: 0.5, z: 0, rotation: 0 },        // Center hero
    { x: 5, y: 0.5, z: -3, rotation: -0.3 },    // Turn toward services
    { x: 10, y: 0.5, z: -8, rotation: -0.5 },   // Services section
    { x: 15, y: 0.5, z: -15, rotation: -0.4 },  // About section
    { x: 12, y: 0.5, z: -22, rotation: 0.2 },   // Stats section
    { x: 0, y: 0.5, z: -30, rotation: 0 },      // CTA section
  ],

  // Scroll progress mapping (0-1)
  scrollMapping: {
    hero: { start: 0, end: 0.15 },
    services: { start: 0.15, end: 0.35 },
    about: { start: 0.35, end: 0.55 },
    stats: { start: 0.55, end: 0.75 },
    cta: { start: 0.75, end: 1.0 },
  },
}