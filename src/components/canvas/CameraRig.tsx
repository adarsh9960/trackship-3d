'use client'

import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export type CameraMode = 'orbit' | 'dash' | 'chase' | 'drone'

interface CameraRigProps {
  cameraMode: CameraMode
  onScrollProgress?: (progress: number) => void
}

export function CameraRig({ cameraMode, onScrollProgress }: CameraRigProps) {
  const { camera } = useThree()
  const scrollProgressRef = useRef(0)
  const targetPos = useRef(new THREE.Vector3(0, 4, 10))
  const targetLookAt = useRef(new THREE.Vector3(0, 1.8, 0))

  useEffect(() => {
    if (typeof window === 'undefined') return

    const trigger = ScrollTrigger.create({
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.8,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress
        onScrollProgress?.(self.progress)
      },
    })

    return () => {
      trigger.kill()
    }
  }, [onScrollProgress])

  useFrame((_, delta) => {
    const p = scrollProgressRef.current

    // Determine target positions based on cameraMode & scroll progress
    if (cameraMode === 'dash') {
      // Driver Dash View (Inside Cabin looking forward)
      targetPos.current.set(0, 1.8, -2.8)
      targetLookAt.current.set(0, 1.8, -20)
    } else if (cameraMode === 'chase') {
      // Highway Chase View (Behind truck, low angle)
      targetPos.current.set(0, 2.5, 9)
      targetLookAt.current.set(0, 2.2, -4)
    } else if (cameraMode === 'drone') {
      // Top-Down Drone View
      targetPos.current.set(0, 16, 1)
      targetLookAt.current.set(0, 0, 0)
    } else {
      // Default Orbit / Dynamic Scroll-Driven Camera Path
      if (p < 0.2) {
        // Hero Section: Side 3/4 Perspective
        targetPos.current.set(
          THREE.MathUtils.lerp(5.5, 4.5, p / 0.2),
          THREE.MathUtils.lerp(3.2, 2.5, p / 0.2),
          THREE.MathUtils.lerp(7.5, 6.0, p / 0.2)
        )
        targetLookAt.current.set(0, 1.8, 0)
      } else if (p < 0.45) {
        // Services Section: Low Angle Wide View
        const localP = (p - 0.2) / 0.25
        targetPos.current.set(
          THREE.MathUtils.lerp(-6.0, -4.5, localP),
          THREE.MathUtils.lerp(2.2, 3.5, localP),
          THREE.MathUtils.lerp(5.0, 8.0, localP)
        )
        targetLookAt.current.set(0, 2.0, 0.5)
      } else if (p < 0.7) {
        // Pan-India Network / Stats: Top-Down Dynamic Pan
        const localP = (p - 0.45) / 0.25
        targetPos.current.set(
          THREE.MathUtils.lerp(0, 6.5, localP),
          THREE.MathUtils.lerp(12, 4.5, localP),
          THREE.MathUtils.lerp(2, 6, localP)
        )
        targetLookAt.current.set(0, 1.5, 0)
      } else {
        // Franchise & Contact: Dramatic Hero Angle
        const localP = (p - 0.7) / 0.3
        targetPos.current.set(
          THREE.MathUtils.lerp(6.5, 3.8, localP),
          THREE.MathUtils.lerp(4.5, 2.2, localP),
          THREE.MathUtils.lerp(6, 6.5, localP)
        )
        targetLookAt.current.set(0, 1.8, -0.5)
      }
    }

    // Smooth Lerp Camera position & rotation
    camera.position.lerp(targetPos.current, delta * 3.5)
    
    // LookAt interpolation
    const currentLookAt = new THREE.Vector3()
    camera.getWorldDirection(currentLookAt)
    const targetDirection = targetLookAt.current.clone().sub(camera.position).normalize()
    
    currentLookAt.lerp(targetDirection, delta * 4)
    camera.lookAt(camera.position.clone().add(currentLookAt))
  })

  return null
}
