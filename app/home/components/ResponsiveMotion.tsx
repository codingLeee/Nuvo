'use client'
import { motion, MotionProps } from 'framer-motion'
import { ReactNode } from 'react'

interface ResponsiveMotionProps {
  children: ReactNode
  motionProps?: MotionProps
  className?: string
}

const ResponsiveMotion = ({
  children,
  motionProps,
  className,
}: ResponsiveMotionProps) => (
  <>
    <div className={`${className} md:hidden`}>{children}</div>
    <motion.div className={`${className} hidden md:block`} {...motionProps}>
      {children}
    </motion.div>
  </>
)

export default ResponsiveMotion
