'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { spacegrotesk } from '@/components/common/fonts'

interface SlideDownSelectProps {
  name: string
  options: {
    label: string
    href: string
  }[]
}

export const SlideDownSelect = ({ options, name }: SlideDownSelectProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-full rounded-lg px-4 py-2 text-left cursor-pointer"
      >
        <motion.div className="flex items-center justify-between">
          <span>{name}</span>
          <svg
            className={`size-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute z-10 mt-2 w-[260px] rounded-lg bg-[#fff] text-[#000]"
            style={{
              boxShadow: '0px 8px 36px -18px #0000001A',
            }}
          >
            {options.map((option) => (
              <li
                key={option.label}
                onClick={() => setIsOpen(false)}
                className="cursor-pointer px-4 py-2 hover:bg-[#000] hover:text-[#fff]"
              >
                <Link href={option.href}>{option.label}</Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
