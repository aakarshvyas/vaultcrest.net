'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Stars, Text, Box, Sphere, Torus } from '@react-three/drei'
import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import FloatingParticles from './FloatingParticles'

interface ContactForm3DProps {
  position: [number, number, number]
  title: string
  icon: string
  color: string
  description: string
}

function ContactForm3D({ position, title, icon, color, description }: ContactForm3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      // Floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.15
      
      // Rotation on hover
      if (hovered) {
        meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 3) * 0.1
      }
    }
  })

  return (
    <group position={position}>
      {/* Main form card */}
      <Box
        ref={meshRef}
        args={[2.5, 3, 0.2]}
        scale={[clicked ? 1.1 : hovered ? 1.05 : 1, clicked ? 1.1 : hovered ? 1.05 : 1, clicked ? 1.1 : hovered ? 1.05 : 1]}
        onClick={() => setClicked(!clicked)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial 
          color={color}
          transparent
          opacity={0.8}
          metalness={0.2}
          roughness={0.3}
        />
      </Box>

      {/* Icon */}
      <Text
        position={[0, 0.8, 0.11]}
        fontSize={0.8}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {icon}
      </Text>

      {/* Title */}
      <Text
        position={[0, 0.2, 0.11]}
        fontSize={0.25}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={2}
        textAlign="center"
        font="/fonts/SpaceGrotesk-Bold.woff"
      >
        {title}
      </Text>

      {/* Description */}
      <Text
        position={[0, -0.2, 0.11]}
        fontSize={0.15}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={2}
        textAlign="center"
        opacity={0.8}
      >
        {description}
      </Text>

      {/* Glow effect */}
      {hovered && (
        <Box 
          args={[2.7, 3.2, 0.1]} 
          position={[0, 0, -0.1]}
        >
          <meshStandardMaterial 
            color={color}
            transparent
            opacity={0.3}
            emissive={color}
            emissiveIntensity={0.6}
          />
        </Box>
      )}
    </group>
  )
}

interface CommunicationRing3DProps {
  position: [number, number, number]
  color: string
  size?: number
}

function CommunicationRing3D({ position, color, size = 1 }: CommunicationRing3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      // Rotating animation
      meshRef.current.rotation.z += 0.01
      
      // Pulsing scale
      meshRef.current.scale.setScalar(size + Math.sin(state.clock.elapsedTime * 2) * 0.1)
    }
  })

  return (
    <group position={position}>
      <Torus
        ref={meshRef}
        args={[2, 0.1, 16, 100]}
        onClick={() => setHovered(!hovered)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial 
          color={color}
          transparent
          opacity={0.7}
          metalness={0.5}
          roughness={0.1}
        />
      </Torus>

      {/* Inner particles */}
      {Array.from({ length: 8 }).map((_, i) => (
        <Sphere
          key={i}
          args={[0.05, 8, 8]}
          position={[
            Math.cos(i * Math.PI / 4) * 1.5,
            Math.sin(i * Math.PI / 4) * 1.5,
            0
          ]}
        >
          <meshStandardMaterial 
            color={color}
            transparent
            opacity={0.8}
            emissive={color}
            emissiveIntensity={0.3}
          />
        </Sphere>
      ))}

      {/* Glow effect */}
      {hovered && (
        <Torus 
          args={[2.2, 0.15, 16, 100]} 
          position={[0, 0, 0]}
        >
          <meshStandardMaterial 
            color={color}
            transparent
            opacity={0.2}
            emissive={color}
            emissiveIntensity={0.8}
          />
        </Torus>
      )}
    </group>
  )
}

interface FloatingMessage3DProps {
  position: [number, number, number]
  message: string
  color: string
}

function FloatingMessage3D({ position, message, color }: FloatingMessage3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      // Floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5 + position[0]) * 0.3
      meshRef.current.position.x = position[0] + Math.sin(state.clock.elapsedTime * 0.8) * 0.2
    }
  })

  return (
    <group position={position}>
      <Box
        ref={meshRef}
        args={[0.1, 0.1, 0.1]}
      >
        <meshStandardMaterial 
          color={color}
          transparent
          opacity={0.6}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </Box>

      <Text
        position={[0, 0, 0.06]}
        fontSize={0.15}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.5}
        textAlign="center"
      >
        {message}
      </Text>
    </group>
  )
}

const contactMethods = [
  { 
    title: 'Email Us', 
    icon: '📧', 
    color: '#00d4ff', 
    description: 'aakarshvyas11@gmail.com' 
  },
  { 
    title: 'Call Us', 
    icon: '📞', 
    color: '#00f5a0', 
    description: '+918076632964' 
  },
  { 
    title: 'Live Chat', 
    icon: '💬', 
    color: '#4a5fff', 
    description: 'Available 24/7' 
  }
]

const messages = [
  { message: 'Hello!', color: '#00d4ff' },
  { message: 'How can we help?', color: '#00f5a0' },
  { message: 'Let\'s talk!', color: '#4a5fff' },
  { message: 'Get in touch', color: '#f97316' }
]

export default function ContactScene3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        {/* Background stars */}
        <Stars radius={100} depth={50} count={600} factor={4} saturation={0} fade speed={1} />
        
        {/* Floating particles */}
        <FloatingParticles count={75} speed={0.6} />
        
        {/* Contact forms */}
        <group>
          {contactMethods.map((method, index) => (
            <ContactForm3D
              key={method.title}
              position={[index * 4 - 4, 2, 0]}
              {...method}
            />
          ))}
        </group>

        {/* Communication rings */}
        <CommunicationRing3D position={[-6, -2, 0]} color="#00d4ff" size={0.8} />
        <CommunicationRing3D position={[6, -2, 0]} color="#00f5a0" size={1.2} />
        <CommunicationRing3D position={[0, -4, 0]} color="#4a5fff" size={1.0} />

        {/* Floating messages */}
        {messages.map((msg, index) => (
          <FloatingMessage3D
            key={index}
            position={[
              Math.cos(index * Math.PI / 2) * 3,
              Math.sin(index * Math.PI / 2) * 2 + 4,
              0
            ]}
            {...msg}
          />
        ))}
        
        {/* Environment for better lighting */}
        <Environment preset="night" />
        
        {/* Controls */}
        <OrbitControls 
          enableZoom={true}
          enablePan={true}
          autoRotate
          autoRotateSpeed={0.3}
          maxDistance={20}
          minDistance={8}
        />
      </Canvas>
    </div>
  )
}
