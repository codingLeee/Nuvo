'use client'

import { spacegrotesk } from '@/components/common/fonts'

interface Props {
  text: string
  className?: string
}
export const SecondTitle = ({ text, className }: Props) => {
  return (
    <p
      className={`text-[#101438] text-[32px] md:text-[48px] ${spacegrotesk.className} ${className}`}
    >
      {text}
    </p>
  )
}
