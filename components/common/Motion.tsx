'use client'
import { motion as m, MotionProps } from 'framer-motion'
import { ReactNode } from 'react'

interface AnimateProps {
  children: ReactNode
  motionProps?: MotionProps
  className?: string
}

export const Motion = ({ children, motionProps, className }: AnimateProps) => (
  <>
    <m.div className={`${className}`} {...motionProps}>
      {children}
    </m.div>
  </>
)
