'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Box, Text } from '@react-three/drei'
import * as THREE from 'three'

interface AnimatedCubeProps {
  position: [number, number, number]
  size?: number
  color?: string
  text?: string
  speed?: number
}

export default function AnimatedCube({ 
  position, 
  size = 1, 
  color = '#00d4ff',
  text,
  speed = 1 
}: AnimatedCubeProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01 * speed
      meshRef.current.rotation.y += 0.01 * speed
      
      // Add some wave motion
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1
    }
  })

    return (
    <group position={position}>
      <Box
        ref={meshRef}
        args={[size, size, size]}
        scale={[clicked ? 1.5 : hovered ? 1.2 : 1, clicked ? 1.5 : hovered ? 1.2 : 1, clicked ? 1.5 : hovered ? 1.2 : 1]}
        onClick={() => setClicked(!clicked)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.8}
          wireframe={hovered}
        />
      </Box>
      {text && (
        <Text
          position={[0, size + 0.5, 0]}
          fontSize={0.3}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {text}
        </Text>
      )}
    </group>
  )
}
