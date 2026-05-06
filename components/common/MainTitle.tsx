'use client'

import { spacegrotesk } from '@/components/common/fonts'

interface Props {
  text: string
}
export const MainTitle = ({ text }: Props) => {
  return (
    <p
      className={`text-[40px] md:text-[56px] ${spacegrotesk.className} mb-8 pt-[156px] md:pt-0`}
      style={{
        lineHeight: 1,
        backgroundImage: 'linear-gradient(to right, #000000, #A0A0A0)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
      }}
    >
      {text}
    </p>
  )
}
