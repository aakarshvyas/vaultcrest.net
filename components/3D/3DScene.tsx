'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Stars } from '@react-three/drei'
import AnimatedCube from './AnimatedCube'
import FloatingParticles from './FloatingParticles'

export default function Scene3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 75 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        {/* Background stars */}
        <Stars radius={100} depth={50} count={600} factor={4} saturation={0} fade speed={1} />
        
        {/* Floating particles */}
        <FloatingParticles count={80} speed={0.6} />
        
        {/* Animated cubes representing services */}
        <AnimatedCube position={[-3, 0, 0]} color="#00d4ff" text="Web" speed={1.2} />
        <AnimatedCube position={[0, 2, 0]} color="#00f5a0" text="Mobile" speed={0.8} />
        <AnimatedCube position={[3, 0, 0]} color="#4a5fff" text="Cloud" speed={1.5} />
        <AnimatedCube position={[0, -2, 0]} color="#f97316" text="AI" speed={1.0} />
        
        {/* Environment for better lighting */}
        <Environment preset="night" />
        
        {/* Controls */}
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  )
}
