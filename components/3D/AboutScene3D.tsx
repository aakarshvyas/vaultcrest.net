'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Stars, Text, Box, Sphere } from '@react-three/drei'
import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import FloatingParticles from './FloatingParticles'

interface TeamMember3DProps {
  position: [number, number, number]
  name: string
  role: string
  color: string
  avatar: string
}

function TeamMember3D({ position, name, role, color, avatar }: TeamMember3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5 + position[0]) * 0.2
      
      // Rotation on hover
      if (hovered) {
        meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.2
      }
    }
  })

  return (
    <group position={position}>
      {/* Avatar sphere */}
      <Sphere
        ref={meshRef}
        args={[0.8, 32, 32]}
        scale={[clicked ? 1.3 : hovered ? 1.1 : 1, clicked ? 1.3 : hovered ? 1.1 : 1, clicked ? 1.3 : hovered ? 1.1 : 1]}
        onClick={() => setClicked(!clicked)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial 
          color={color}
          transparent
          opacity={0.8}
          metalness={0.3}
          roughness={0.2}
        />
      </Sphere>

      {/* Name */}
      <Text
        position={[0, -1.2, 0]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={2}
        textAlign="center"
      >
        {name}
      </Text>

      {/* Role */}
      <Text
        position={[0, -1.6, 0]}
        fontSize={0.2}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={2}
        textAlign="center"
        opacity={0.7}
      >
        {role}
      </Text>

      {/* Glow effect */}
      {hovered && (
        <Sphere 
          args={[1.2, 32, 32]} 
          position={[0, 0, 0]}
        >
          <meshStandardMaterial 
            color={color}
            transparent
            opacity={0.2}
            emissive={color}
            emissiveIntensity={0.5}
          />
        </Sphere>
      )}
    </group>
  )
}

interface Timeline3DProps {
  position: [number, number, number]
  year: string
  title: string
  description: string
  color: string
}

function Timeline3D({ position, year, title, description, color }: Timeline3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      // Pulsing animation
      meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 3) * 0.05)
    }
  })

  return (
    <group position={position}>
      {/* Timeline node */}
      <Box
        ref={meshRef}
        args={[0.3, 0.3, 0.3]}
        onClick={() => setHovered(!hovered)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial 
          color={color}
          transparent
          opacity={0.9}
          metalness={0.5}
          roughness={0.1}
        />
      </Box>

      {/* Year */}
      <Text
        position={[0, 0.4, 0]}
        fontSize={0.25}
        color="white"
        anchorX="center"
        anchorY="middle"
        font="/fonts/SpaceGrotesk-Bold.woff"
      >
        {year}
      </Text>

      {/* Title */}
      <Text
        position={[0, -0.4, 0]}
        fontSize={0.2}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={2}
        textAlign="center"
      >
        {title}
      </Text>

      {/* Glow effect */}
      {hovered && (
        <Box 
          args={[0.5, 0.5, 0.5]} 
          position={[0, 0, 0]}
        >
          <meshStandardMaterial 
            color={color}
            transparent
            opacity={0.3}
            emissive={color}
            emissiveIntensity={0.8}
          />
        </Box>
      )}
    </group>
  )
}

const teamMembers = [
  { name: 'Alex Chen', role: 'CEO & Founder', color: '#00d4ff', avatar: '👨‍💼' },
  { name: 'Sarah Kim', role: 'CTO', color: '#00f5a0', avatar: '👩‍💻' },
  { name: 'Mike Johnson', role: 'Lead Developer', color: '#4a5fff', avatar: '👨‍💻' },
  { name: 'Emma Davis', role: 'UX Designer', color: '#f97316', avatar: '👩‍🎨' }
]

const timeline = [
  { year: '2020', title: 'Founded', description: 'Company established', color: '#00d4ff' },
  { year: '2021', title: 'First Client', description: 'Landmark project', color: '#00f5a0' },
  { year: '2022', title: 'Growth', description: 'Team expansion', color: '#4a5fff' },
  { year: '2023', title: 'Innovation', description: 'AI integration', color: '#f97316' }
]

export default function AboutScene3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 60 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        {/* Background stars */}
        <Stars radius={100} depth={50} count={500} factor={4} saturation={0} fade speed={1} />
        
        {/* Floating particles */}
        <FloatingParticles count={50} speed={0.5} />
        
        {/* Team members in a circle */}
        <group>
          {teamMembers.map((member, index) => (
            <TeamMember3D
              key={member.name}
              position={[
                Math.cos(index * Math.PI / 2) * 4,
                Math.sin(index * Math.PI / 2) * 2,
                0
              ]}
              {...member}
            />
          ))}
        </group>

        {/* Timeline */}
        <group position={[0, -6, 0]}>
          {timeline.map((item, index) => (
            <Timeline3D
              key={item.year}
              position={[index * 3 - 4.5, 0, 0]}
              {...item}
            />
          ))}
        </group>
        
        {/* Environment for better lighting */}
        <Environment preset="night" />
        
        {/* Controls */}
        <OrbitControls 
          enableZoom={true}
          enablePan={true}
          autoRotate
          autoRotateSpeed={0.2}
          maxDistance={25}
          minDistance={10}
        />
      </Canvas>
    </div>
  )
}
