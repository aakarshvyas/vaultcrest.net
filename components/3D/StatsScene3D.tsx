'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Stars } from '@react-three/drei'
import Stats3D from './Stats3D'
import FloatingParticles from './FloatingParticles'

const stats = [
  { number: '50+', label: 'Projects Completed', color: '#00d4ff' },
  { number: '25+', label: 'Happy Clients', color: '#00f5a0' },
  { number: '99%', label: 'Client Satisfaction', color: '#4a5fff' },
  { number: '24/7', label: 'Support Available', color: '#f97316' }
]

export default function StatsScene3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 75 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        {/* Background stars */}
        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
        
        {/* Floating particles */}
        <FloatingParticles count={200} />
        
        {/* Stats cards */}
        <group>
          <Stats3D
            position={[-3, 0, 0]}
            {...stats[0]}
          />
          <Stats3D
            position={[-1, 0, 0]}
            {...stats[1]}
          />
          <Stats3D
            position={[1, 0, 0]}
            {...stats[2]}
          />
          <Stats3D
            position={[3, 0, 0]}
            {...stats[3]}
          />
        </group>
        
        {/* Environment for better lighting */}
        <Environment preset="night" />
        
        {/* Controls */}
        <OrbitControls 
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.3}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  )
}
