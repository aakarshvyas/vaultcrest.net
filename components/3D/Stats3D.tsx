'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Box } from '@react-three/drei'
import * as THREE from 'three'

interface Stats3DProps {
  position: [number, number, number]
  number: string
  label: string
  color: string
}

export default function Stats3D({ position, number, label, color }: Stats3DProps) {
  const groupRef = useRef<THREE.Group>(null)
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (groupRef.current) {
      // Floating animation
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.2
      
      // Gentle rotation
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
    
    if (meshRef.current) {
      // Pulsing scale
      meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 3) * 0.05)
    }
  })

  return (
    <group ref={groupRef} position={position}>
      {/* Background glow */}
      <Box 
        args={[2, 2, 0.1]} 
        position={[0, 0, -0.1]}
      >
        <meshStandardMaterial 
          color={color}
          transparent
          opacity={0.2}
          emissive={color}
          emissiveIntensity={0.3}
        />
      </Box>
      
      {/* Main card */}
      <Box 
        ref={meshRef}
        args={[1.8, 1.8, 0.2]}
      >
        <meshStandardMaterial 
          color={color}
          transparent
          opacity={0.8}
          metalness={0.3}
          roughness={0.2}
        />
      </Box>
      
      {/* Number */}
      <Text
        position={[0, 0.3, 0.11]}
        fontSize={0.8}
        color="white"
        anchorX="center"
        anchorY="middle"
        font="/fonts/SpaceGrotesk-Bold.woff"
      >
        {number}
      </Text>
      
      {/* Label */}
      <Text
        position={[0, -0.3, 0.11]}
        fontSize={0.2}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.5}
        textAlign="center"
      >
        {label}
              </Text>
    </group>
  )
}
