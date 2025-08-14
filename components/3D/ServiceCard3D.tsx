'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Box, Html } from '@react-three/drei'
import * as THREE from 'three'
import { motion } from 'framer-motion'

interface ServiceCard3DProps {
  position: [number, number, number]
  title: string
  description: string
  icon: string
  color: string
  features: string[]
}

export default function ServiceCard3D({
  position,
  title,
  description,
  icon,
  color,
  features
}: ServiceCard3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5) * 0.1
      
      // Slight rotation on hover
      if (hovered) {
        meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.1
      }
    }
  })

  return (
    <group position={position}>
      <Box
        ref={meshRef}
        args={[3, 4, 0.2]}
        scale={[clicked ? 1.1 : hovered ? 1.05 : 1, clicked ? 1.1 : hovered ? 1.05 : 1, clicked ? 1.1 : hovered ? 1.05 : 1]}
        onClick={() => setClicked(!clicked)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial 
          color={color}
          transparent
          opacity={0.9}
          metalness={0.1}
          roughness={0.2}
        />
      </Box>

      {/* Card content */}
      <Html
        position={[0, 0, 0.11]}
        center
        style={{
          width: '280px',
          height: '360px',
          background: 'rgba(26, 27, 61, 0.9)',
          borderRadius: '12px',
          padding: '20px',
          color: 'white',
          fontSize: '14px',
          border: `2px solid ${color}`,
          backdropFilter: 'blur(10px)',
          transform: 'translateZ(0)'
        }}
      >
        <div className="text-center space-y-3">
          <div className="text-2xl mb-2">{icon}</div>
          <h3 className="font-bold text-lg text-white">{title}</h3>
          <p className="text-sm text-white/80 leading-relaxed">{description}</p>
          
          <div className="mt-4 space-y-1">
            {features.slice(0, 3).map((feature, index) => (
              <div key={index} className="text-xs text-white/70 flex items-center justify-center">
                <span className="w-1 h-1 bg-current rounded-full mr-2"></span>
                {feature}
              </div>
            ))}
          </div>
        </div>
      </Html>

      {/* Glow effect */}
      {hovered && (
        <Box 
          args={[3.2, 4.2, 0.1]} 
          position={[0, 0, -0.1]}
        >
          <meshStandardMaterial 
            color={color}
            transparent
            opacity={0.3}
            emissive={color}
            emissiveIntensity={0.5}
          />
        </Box>
      )}
    </group>
  )
}
