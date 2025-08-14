'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Stars, Text, Box, Sphere, Torus } from '@react-three/drei'
import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import FloatingParticles from './FloatingParticles'

interface ServiceDetail3DProps {
  position: [number, number, number]
  title: string
  icon: string
  color: string
  features: string[]
  technologies: string[]
}

function ServiceDetail3D({ position, title, icon, color, features, technologies }: ServiceDetail3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      // Floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5 + position[0]) * 0.15
      
      // Rotation on hover
      if (hovered) {
        meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.1
      }
    }
  })

  return (
    <group position={position}>
      {/* Main service card */}
      <Box
        ref={meshRef}
        args={[4, 5, 0.3]}
        scale={[clicked ? 1.1 : hovered ? 1.05 : 1, clicked ? 1.1 : hovered ? 1.05 : 1, clicked ? 1.1 : hovered ? 1.05 : 1]}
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

      {/* Icon */}
      <Text
        position={[0, 1.5, 0.16]}
        fontSize={0.8}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {icon}
      </Text>

      {/* Title */}
      <Text
        position={[0, 0.8, 0.16]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={3.5}
        textAlign="center"
        font="/fonts/SpaceGrotesk-Bold.woff"
      >
        {title}
      </Text>

      {/* Features */}
      <Text
        position={[0, 0.2, 0.16]}
        fontSize={0.12}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={3.5}
        textAlign="center"
        opacity={0.8}
      >
        {features.slice(0, 3).join(' • ')}
      </Text>

      {/* Technologies */}
      <Text
        position={[0, -0.3, 0.16]}
        fontSize={0.1}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={3.5}
        textAlign="center"
        opacity={0.7}
      >
        {technologies.slice(0, 4).join(' • ')}
      </Text>

      {/* Glow effect */}
      {hovered && (
        <Box 
          args={[4.2, 5.2, 0.1]} 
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

interface ProcessStep3DProps {
  position: [number, number, number]
  step: string
  title: string
  color: string
}

function ProcessStep3D({ position, step, title, color }: ProcessStep3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      // Pulsing animation
      meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.05)
      
      // Floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.2) * 0.1
    }
  })

  return (
    <group position={position}>
      {/* Process step torus */}
      <Torus
        ref={meshRef}
        args={[1, 0.2, 16, 100]}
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
      </Torus>

      {/* Step number */}
      <Text
        position={[0, 0, 0.11]}
        fontSize={0.4}
        color="white"
        anchorX="center"
        anchorY="middle"
        font="/fonts/SpaceGrotesk-Bold.woff"
      >
        {step}
      </Text>

      {/* Title */}
      <Text
        position={[0, -1.5, 0.11]}
        fontSize={0.15}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={2}
        textAlign="center"
        opacity={0.8}
      >
        {title}
      </Text>

      {/* Glow effect */}
      {hovered && (
        <Torus 
          args={[1.2, 0.25, 16, 100]} 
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

interface TechSphere3DProps {
  position: [number, number, number]
  tech: string
  color: string
  size?: number
}

function TechSphere3D({ position, tech, color, size = 0.5 }: TechSphere3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      // Rotating animation
      meshRef.current.rotation.x += 0.005
      meshRef.current.rotation.y += 0.008
      
      // Floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5 + position[0]) * 0.2
    }
  })

  return (
    <group position={position}>
      <Sphere
        ref={meshRef}
        args={[size, 16, 16]}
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
          wireframe={hovered}
        />
      </Sphere>

      {/* Tech name */}
      <Text
        position={[0, size + 0.3, 0]}
        fontSize={0.15}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.5}
        textAlign="center"
        opacity={0.8}
      >
        {tech}
      </Text>

      {/* Glow effect */}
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

const serviceDetails = [
  {
    title: 'Web Development',
    icon: '🌐',
    color: '#00d4ff',
    features: ['Responsive Design', 'Progressive Web Apps', 'E-commerce Solutions'],
    technologies: ['React', 'Next.js', 'Node.js', 'TypeScript']
  },
  {
    title: 'Mobile Apps',
    icon: '📱',
    color: '#00f5a0',
    features: ['Native iOS/Android', 'Cross-platform', 'App Store Publishing'],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin']
  },
  {
    title: 'Cloud Solutions',
    icon: '☁️',
    color: '#4a5fff',
    features: ['Cloud Migration', 'Serverless Architecture', 'DevOps & CI/CD'],
    technologies: ['AWS', 'Azure', 'Docker', 'Kubernetes']
  },
  {
    title: 'AI & ML',
    icon: '🤖',
    color: '#f97316',
    features: ['Machine Learning', 'Data Analytics', 'Process Automation'],
    technologies: ['Python', 'TensorFlow', 'AWS', 'Docker']
  }
]

const processSteps = [
  { step: '01', title: 'Discovery & Planning', color: '#00d4ff' },
  { step: '02', title: 'Design & Architecture', color: '#00f5a0' },
  { step: '03', title: 'Development & Testing', color: '#4a5fff' },
  { step: '04', title: 'Deployment & Launch', color: '#f97316' },
  { step: '05', title: 'Support & Maintenance', color: '#00d4ff' }
]

const technologies = [
  { tech: 'React', color: '#00d4ff' },
  { tech: 'Node.js', color: '#00f5a0' },
  { tech: 'AWS', color: '#4a5fff' },
  { tech: 'Python', color: '#f97316' },
  { tech: 'Docker', color: '#00d4ff' },
  { tech: 'Kubernetes', color: '#00f5a0' }
]

export default function ServicesPageScene3D() {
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
        <Stars radius={100} depth={50} count={600} factor={4} saturation={0} fade speed={1} />
        
        {/* Floating particles */}
        <FloatingParticles count={80} speed={0.6} />
        
        {/* Service details */}
        <group>
          {serviceDetails.map((service, index) => (
            <ServiceDetail3D
              key={service.title}
              position={[
                (index % 2) * 8 - 4,
                Math.floor(index / 2) * 7 - 3.5,
                0
              ]}
              {...service}
            />
          ))}
        </group>

        {/* Process steps */}
        <group position={[0, -8, 0]}>
          {processSteps.map((step, index) => (
            <ProcessStep3D
              key={step.step}
              position={[index * 3 - 6, 0, 0]}
              {...step}
            />
          ))}
        </group>

        {/* Technology spheres */}
        {technologies.map((tech, index) => (
          <TechSphere3D
            key={tech.tech}
            position={[
              Math.cos(index * Math.PI / 3) * 6,
              Math.sin(index * Math.PI / 3) * 4 + 8,
              0
            ]}
            {...tech}
            size={0.4}
          />
        ))}
        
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
