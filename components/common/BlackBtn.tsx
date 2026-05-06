'use client'

import { spacegrotesk } from '@/components/common/fonts'

interface Props {
  txt: string
  onClick?: () => void
}
export const BlackBtn = ({ txt, onClick }: Props) => {
  return (
    <div
      onClick={() => onClick && onClick()}
      className={`flex px-4 h-[40px] rounded-md bg-[#000] text-[#fff] items-center justify-center cursor-pointer hover:opacity-90 ${spacegrotesk.className}`}
    >
      {txt}
    </div>
  )
}
