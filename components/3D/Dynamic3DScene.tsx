'use client'

import dynamic from 'next/dynamic'

// Loading component for 3D scenes
const Loading3D = () => (
  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-900 to-primary-800">
    <div className="text-center">
      <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-secondary-500 mx-auto mb-4"></div>
      <p className="text-white/80 text-lg">Loading 3D Experience...</p>
    </div>
  </div>
)

// Dynamic imports with performance optimizations
const Scene3D = dynamic(() => import('./3DScene'), { 
  ssr: false,
  loading: () => <Loading3D />,
  suspense: true
})

const ServicesScene3D = dynamic(() => import('./ServicesScene3D'), { 
  ssr: false,
  loading: () => <Loading3D />,
  suspense: true
})

const StatsScene3D = dynamic(() => import('./StatsScene3D'), { 
  ssr: false,
  loading: () => <Loading3D />,
  suspense: true
})

const AboutScene3D = dynamic(() => import('./AboutScene3D'), { 
  ssr: false,
  loading: () => <Loading3D />,
  suspense: true
})

const ContactScene3D = dynamic(() => import('./ContactScene3D'), { 
  ssr: false,
  loading: () => <Loading3D />,
  suspense: true
})

const PortfolioScene3D = dynamic(() => import('./PortfolioScene3D'), { 
  ssr: false,
  loading: () => <Loading3D />,
  suspense: true
})

export { Scene3D, ServicesScene3D, StatsScene3D, AboutScene3D, ContactScene3D, PortfolioScene3D }
