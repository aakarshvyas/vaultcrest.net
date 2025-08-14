'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface PerformanceOptimizerProps {
  children: React.ReactNode
  fallback?: React.ReactNode
  threshold?: number
  className?: string
}

export default function PerformanceOptimizer({ 
  children, 
  fallback,
  threshold = 0.1,
  className = ""
}: PerformanceOptimizerProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    // Check if device can handle 3D content
    const checkDeviceCapability = () => {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
      
      if (!gl) {
        return false
      }

      // Check for basic WebGL support
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info')
      if (debugInfo) {
        const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
        // Check if it's a mobile GPU or low-end GPU
        const isLowEnd = /(intel|mali|adreno|powervr|geforce 2|radeon 7)/i.test(renderer)
        return !isLowEnd
      }

      return true
    }

    const canHandle3D = checkDeviceCapability()
    
    if (canHandle3D) {
      setShouldRender(true)
    } else {
      // Show fallback for low-end devices
      setIsLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (!shouldRender) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Delay loading to improve perceived performance
          setTimeout(() => setIsLoaded(true), 100)
        }
      },
      { threshold }
    )

    const element = document.querySelector(`[data-performance-optimizer]`)
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [shouldRender, threshold])

  if (!shouldRender) {
    return fallback ? <div className={className}>{fallback}</div> : null
  }

  return (
    <div 
      className={className}
      data-performance-optimizer
    >
      <AnimatePresence mode="wait">
        {!isLoaded && (
          <motion.div
            key="loading"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-900 to-primary-800"
          >
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary-500 mx-auto mb-4"></div>
              <p className="text-white/80">Loading 3D Experience...</p>
            </div>
          </motion.div>
        )}
        
        {isLoaded && isVisible && (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
