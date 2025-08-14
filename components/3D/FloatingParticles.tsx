'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

interface FloatingParticlesProps {
  count?: number
  speed?: number
}

export default function FloatingParticles({ count = 100, speed = 1 }: FloatingParticlesProps) {
  const ref = useRef<THREE.Points>(null)

  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)

  // Generate random positions and colors
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20

    // Use our color palette
    const colorOptions = [
      new THREE.Color('#00d4ff'),
      new THREE.Color('#00f5a0'),
      new THREE.Color('#4a5fff'),
      new THREE.Color('#f97316')
    ]
    const color = colorOptions[Math.floor(Math.random() * colorOptions.length)]
    colors[i * 3] = color.r
    colors[i * 3 + 1] = color.g
    colors[i * 3 + 2] = color.b
  }

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1 * speed) * 0.1
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15 * speed) * 0.1
    }
  })

  return (
    <Points ref={ref} positions={positions} colors={colors}>
      <PointMaterial
        transparent
        vertexColors
        size={0.05}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  )
}
