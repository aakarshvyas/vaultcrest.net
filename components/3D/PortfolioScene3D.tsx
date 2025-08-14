'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Stars, Text, Box, Sphere, Cylinder } from '@react-three/drei'
import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import FloatingParticles from './FloatingParticles'

interface ProjectShowcase3DProps {
  position: [number, number, number]
  title: string
  category: string
  color: string
  description: string
  tech: string[]
}

function ProjectShowcase3D({ position, title, category, color, description, tech }: ProjectShowcase3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      // Floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.8 + position[0]) * 0.2
      
      // Rotation on hover
      if (hovered) {
        meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2.5) * 0.15
      }
    }
  })

  return (
    <group position={position}>
      {/* Main project card */}
      <Box
        ref={meshRef}
        args={[3, 4, 0.3]}
        scale={[clicked ? 1.15 : hovered ? 1.08 : 1, clicked ? 1.15 : hovered ? 1.08 : 1, clicked ? 1.15 : hovered ? 1.08 : 1]}
        onClick={() => setClicked(!clicked)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial 
          color={color}
          transparent
          opacity={0.85}
          metalness={0.3}
          roughness={0.2}
        />
      </Box>

      {/* Category badge */}
      <Box
        position={[0, 1.5, 0.16]}
        args={[1.5, 0.4, 0.1]}
      >
        <meshStandardMaterial 
          color="#1a1b3d"
          transparent
          opacity={0.9}
        />
      </Box>

      <Text
        position={[0, 1.5, 0.17]}
        fontSize={0.15}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.3}
        textAlign="center"
        font="/fonts/SpaceGrotesk-Bold.woff"
      >
        {category}
      </Text>

      {/* Title */}
      <Text
        position={[0, 0.8, 0.16]}
        fontSize={0.25}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.5}
        textAlign="center"
        font="/fonts/SpaceGrotesk-Bold.woff"
      >
        {title}
      </Text>

      {/* Description */}
      <Text
        position={[0, 0.2, 0.16]}
        fontSize={0.12}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.5}
        textAlign="center"
        opacity={0.8}
      >
        {description}
      </Text>

      {/* Tech stack */}
      <Text
        position={[0, -0.4, 0.16]}
        fontSize={0.1}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.5}
        textAlign="center"
        opacity={0.7}
      >
        {tech.join(' • ')}
      </Text>

      {/* Glow effect */}
      {hovered && (
        <Box 
          args={[3.2, 4.2, 0.1]} 
          position={[0, 0, -0.15]}
        >
          <meshStandardMaterial 
            color={color}
            transparent
            opacity={0.3}
            emissive={color}
            emissiveIntensity={0.7}
          />
        </Box>
      )}
    </group>
  )
}

interface Achievement3DProps {
  position: [number, number, number]
  title: string
  value: string
  color: string
  icon: string
}

function Achievement3D({ position, title, value, color, icon }: Achievement3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      // Pulsing animation
      meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2.5) * 0.08)
      
      // Floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5) * 0.15
    }
  })

  return (
    <group position={position}>
      {/* Achievement cylinder */}
      <Cylinder
        ref={meshRef}
        args={[0.8, 0.8, 0.3, 8]}
        onClick={() => setHovered(!hovered)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial 
          color={color}
          transparent
          opacity={0.8}
          metalness={0.4}
          roughness={0.2}
        />
      </Cylinder>

      {/* Icon */}
      <Text
        position={[0, 0.2, 0.16]}
        fontSize={0.4}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {icon}
      </Text>

      {/* Value */}
      <Text
        position={[0, -0.1, 0.16]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
        font="/fonts/SpaceGrotesk-Bold.woff"
      >
        {value}
      </Text>

      {/* Title */}
      <Text
        position={[0, -0.6, 0.16]}
        fontSize={0.15}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.5}
        textAlign="center"
        opacity={0.8}
      >
        {title}
      </Text>

      {/* Glow effect */}
      {hovered && (
        <Cylinder 
          args={[1, 1, 0.1, 8]} 
          position={[0, 0, -0.2]}
        >
          <meshStandardMaterial 
            color={color}
            transparent
            opacity={0.2}
            emissive={color}
            emissiveIntensity={0.8}
          />
        </Cylinder>
      )}
    </group>
  )
}

interface GalleryOrb3DProps {
  position: [number, number, number]
  color: string
  size?: number
}

function GalleryOrb3D({ position, color, size = 1 }: GalleryOrb3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      // Rotating animation
      meshRef.current.rotation.x += 0.005
      meshRef.current.rotation.y += 0.008
      
      // Floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.2) * 0.3
    }
  })

  return (
    <group position={position}>
      <Sphere
        ref={meshRef}
        args={[size, 32, 32]}
        onClick={() => setHovered(!hovered)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial 
          color={color}
          transparent
          opacity={0.6}
          metalness={0.5}
          roughness={0.1}
          wireframe={hovered}
        />
      </Sphere>

      {/* Inner glow */}
      <Sphere
        args={[size * 0.7, 16, 16]}
        position={[0, 0, 0]}
      >
        <meshStandardMaterial 
          color={color}
          transparent
          opacity={0.3}
          emissive={color}
          emissiveIntensity={0.4}
        />
      </Sphere>

      {/* Outer glow */}
      {hovered && (
        <Sphere 
          args={[size * 1.3, 16, 16]} 
          position={[0, 0, 0]}
        >
          <meshStandardMaterial 
            color={color}
            transparent
            opacity={0.1}
            emissive={color}
            emissiveIntensity={0.6}
          />
        </Sphere>
      )}
    </group>
  )
}

const projects = [
  {
    title: 'E-Commerce Platform',
    category: 'Web Development',
    color: '#00d4ff',
    description: 'Full-stack e-commerce solution with React and Node.js',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe']
  },
  {
    title: 'Mobile Banking App',
    category: 'Mobile Development',
    color: '#00f5a0',
    description: 'Cross-platform mobile banking application',
    tech: ['React Native', 'Firebase', 'Redux', 'Biometrics']
  },
  {
    title: 'AI-Powered Analytics',
    category: 'AI & ML',
    color: '#4a5fff',
    description: 'Machine learning platform for business intelligence',
    tech: ['Python', 'TensorFlow', 'AWS', 'Docker']
  },
  {
    title: 'Cloud Migration',
    category: 'Cloud Solutions',
    color: '#f97316',
    description: 'Enterprise cloud infrastructure migration',
    tech: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD']
  }
]

const achievements = [
  { title: 'Projects Completed', value: '50+', color: '#00d4ff', icon: '🚀' },
  { title: 'Happy Clients', value: '25+', color: '#00f5a0', icon: '😊' },
  { title: 'Success Rate', value: '99%', color: '#4a5fff', icon: '📈' },
  { title: 'Years Experience', value: '5+', color: '#f97316', icon: '⭐' }
]

export default function PortfolioScene3D() {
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
        <Stars radius={100} depth={50} count={700} factor={4} saturation={0} fade speed={1} />
        
        {/* Floating particles */}
        <FloatingParticles count={100} speed={0.7} />
        
        {/* Project showcases */}
        <group>
          {projects.map((project, index) => (
            <ProjectShowcase3D
              key={project.title}
              position={[
                (index % 2) * 6 - 3,
                Math.floor(index / 2) * 6 - 3,
                0
              ]}
              {...project}
            />
          ))}
        </group>

        {/* Achievements */}
        <group position={[0, -8, 0]}>
          {achievements.map((achievement, index) => (
            <Achievement3D
              key={achievement.title}
              position={[index * 3 - 4.5, 0, 0]}
              {...achievement}
            />
          ))}
        </group>

        {/* Gallery orbs */}
        <GalleryOrb3D position={[-8, 2, 0]} color="#00d4ff" size={1.2} />
        <GalleryOrb3D position={[8, 2, 0]} color="#00f5a0" size={0.8} />
        <GalleryOrb3D position={[-8, -2, 0]} color="#4a5fff" size={1.0} />
        <GalleryOrb3D position={[8, -2, 0]} color="#f97316" size={1.1} />
        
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
