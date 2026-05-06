'use client'
import { ReactNode } from 'react'
import { useRef, useEffect, useState } from 'react'
import useEnvironmentDetection from '@/components/common/hooks/useEnvironmentDetection'

interface TrapeziumProps {
  angle: number
  children?: ReactNode
  className?: string
  isParallel?: boolean
}

export const Trapezium = ({
  children,
  angle,
  className,
  isParallel,
}: TrapeziumProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [clipPath, setClipPath] = useState('')
  const { isMobile } = useEnvironmentDetection()

  useEffect(() => {
    console.log('isMobile', isMobile)
    const updateClipPath = () => {
      if (!containerRef.current) return
      const side =
        containerRef.current.offsetWidth / Math.tan((angle * Math.PI) / 180)
      const newClipPath = `polygon(0% 100%, 100% ${isParallel ? `${containerRef.current.offsetHeight - side}px` : '100%'}, 100% 0%, 0% ${side}px)`
      setClipPath(newClipPath)
    }

    updateClipPath()
    window.addEventListener('resize', updateClipPath)

    return () => window.removeEventListener('resize', updateClipPath)
  }, [])

  return (
    <div
      ref={containerRef}
      className={`${className}`}
      style={{ clipPath: isMobile ? '' : clipPath }}
    >
      {children}
    </div>
  )
}
