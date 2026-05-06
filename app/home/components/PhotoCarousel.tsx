'use client'
import React, { useRef, useEffect, useState } from 'react'
import { motion, useAnimation } from 'framer-motion'
import Image, { StaticImageData } from 'next/image'

interface TeamMember {
  icon: StaticImageData
  width?: number
}

interface PhotoCarouselProps {
  teams: TeamMember[]
  speed?: number
  direction?: 'left' | 'right'
  gap?: number
  itemHeight?: number
}

const PhotoCarousel: React.FC<PhotoCarouselProps> = ({
  teams,
  speed = 30,
  direction = 'left',
  gap = 20,
  itemHeight = 110,
}) => {
  const controls = useAnimation()
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [items, setItems] = useState<TeamMember[]>([])
  const [itemWidths, setItemWidths] = useState<number[]>([])
  const animationRef = useRef<number>(null)

  // 生成足够多的重复项以确保无缝循环
  useEffect(() => {
    if (!teams.length) return

    const repeatCount = 4
    const duplicatedItems = Array(repeatCount).fill(teams).flat()
    setItems(duplicatedItems)
  }, [teams, gap])

  useEffect(() => {
    if (!contentRef.current || !items.length) return

    const measureWidths = () => {
      const children = contentRef.current?.children
      if (!children) return

      const widths = Array.from(children).map((child) => {
        return child.clientWidth
      })
      setItemWidths(widths)
    }

    const resizeObserver = new ResizeObserver(measureWidths)
    if (contentRef.current) {
      resizeObserver.observe(contentRef.current)
    }

    measureWidths()

    return () => {
      resizeObserver.disconnect()
    }
  }, [items])

  useEffect(() => {
    if (!items.length || !itemWidths.length) return

    const totalWidth = itemWidths.reduce((sum, width) => sum + width + gap, 0)
    const segmentWidth = totalWidth / 4
    const duration = segmentWidth / (speed * 2)

    controls.set({
      x: direction === 'left' ? '0px' : `-${segmentWidth * 2}px`,
    })

    const animate = () => {
      controls.start({
        x: direction === 'left' ? `-${segmentWidth}px` : `-${segmentWidth}px`,
        transition: {
          duration,
          ease: 'linear',
          onComplete: () => {
            controls.set({
              x: direction === 'left' ? '0px' : `-${segmentWidth * 2}px`,
            })
            animationRef.current = requestAnimationFrame(animate)
          },
        },
      })
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      controls.stop()
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [controls, items.length, itemWidths, direction, speed, gap])

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        overflow: 'hidden',
        position: 'relative',
        height: `${itemHeight}px`,
      }}
    >
      <motion.div
        ref={contentRef}
        animate={controls}
        style={{
          display: 'flex',
          width: 'fit-content',
          gap: `${gap}px`,
          willChange: 'transform',
          alignItems: 'flex-start',
        }}
      >
        {items.map((item, index) => (
          <motion.div
            key={index}
            className="shrink-0 relative group cursor-pointer"
            style={{
              height: `${itemHeight}px`,
            }}
          >
            <Image
              src={item.icon}
              alt={''}
              width={item.width || 183}
              height={itemHeight}
              style={{
                height: '100%',
                width: 'auto',
                objectFit: 'cover',
              }}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default PhotoCarousel
