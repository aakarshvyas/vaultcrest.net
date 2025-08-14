'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Stars } from '@react-three/drei'
import ServiceCard3D from './ServiceCard3D'
import FloatingParticles from './FloatingParticles'

const services = [
  {
    title: 'Web Development',
    description: 'Modern web applications with cutting-edge technologies',
    icon: '🌐',
    color: '#00d4ff',
    features: ['React & Next.js', 'Node.js Backend', 'Responsive Design']
  },
  {
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile solutions',
    icon: '📱',
    color: '#00f5a0',
    features: ['React Native', 'Flutter', 'iOS & Android']
  },
  {
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and services',
    icon: '☁️',
    color: '#4a5fff',
    features: ['AWS/Azure/GCP', 'Serverless', 'DevOps']
  },
  {
    title: 'AI & ML',
    description: 'Intelligent solutions for modern businesses',
    icon: '🤖',
    color: '#f97316',
    features: ['Machine Learning', 'Data Analytics', 'Automation']
  }
]

export default function ServicesScene3D() {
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
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        
        {/* Floating particles */}
        <FloatingParticles count={300} />
        
        {/* Service cards in a 3D grid */}
        <group>
          <ServiceCard3D
            position={[-4, 2, 0]}
            {...services[0]}
          />
          <ServiceCard3D
            position={[4, 2, 0]}
            {...services[1]}
          />
          <ServiceCard3D
            position={[-4, -2, 0]}
            {...services[2]}
          />
          <ServiceCard3D
            position={[4, -2, 0]}
            {...services[3]}
          />
        </group>
        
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
