'use client'

export default function Loading3D() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-800/50 to-secondary-500/20 rounded-lg">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 border-4 border-secondary-500/30 border-t-secondary-500 rounded-full animate-spin mx-auto"></div>
        <p className="text-white/80 text-sm">Loading 3D Experience...</p>
      </div>
    </div>
  )
}
