'use client'

import { spacegrotesk } from '@/components/common/fonts'
import { ReactNode } from 'react'
import Image, { StaticImageData } from 'next/image'
import Line from '@/public/assets/exc/line.png'
import { Motion } from '@/components/common'

const Title = ({ title, className }: { title: string; className: string }) => {
  return (
    <p
      className={`${spacegrotesk.className} text-[32px] md:text-[48px] text-[#000] mb-2 ${className}`}
      style={{
        lineHeight: 1,
      }}
    >
      {title}
    </p>
  )
}
export const PayItem = ({
  title,
  children,
  reverse,
  haveGradient = true,
  gradient = 'col',
  imgSrc,
  haveLine = false,
}: {
  title: string
  children?: ReactNode
  reverse: boolean
  haveGradient?: boolean
  gradient?: 'col' | 'row'
  imgSrc?: StaticImageData
  haveLine?: boolean
}) => {
  return (
    <div
      className={`flex flex-col justify-between gap-5 md:gap-30 ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'}`}
    >
      <div className="flex items-center justify-between md:hidden self-center gap-4">
        {(haveGradient || (!haveGradient && gradient == 'row')) && (
          <div
            className="w-1 self-stretch"
            style={{
              background: 'linear-gradient(to bottom, #000000, #A0A0A0)',
            }}
          ></div>
        )}
        <Title title={title} className="flex-1" />
      </div>
      <Motion
        motionProps={{
          initial: { x: reverse ? 200 : -200, opacity: 0 },
          whileInView: { opacity: 1, x: 0 },
          transition: {
            type: 'spring',
            stiffness: 100,
            damping: 10,
            mass: 0.5,
            delay: 0.2,
          },
        }}
        className=" h-auto"
      >
        <Image src={imgSrc || ''} alt="" width={480} height={480} />
      </Motion>
      <Motion
        motionProps={{
          initial: { x: reverse ? -200 : 200, opacity: 0 },
          whileInView: { opacity: 1, x: 0 },
          transition: {
            type: 'spring',
            stiffness: 100,
            damping: 10,
            mass: 0.5,
            delay: 0.2,
          },
        }}
        className="flex flex-col md:flex-row justify-between gap-10 flex-1  self-center"
      >
        {haveGradient && gradient !== 'row' && (
          <div
            className="w-2 hidden md:block"
            style={{
              background: 'linear-gradient(to bottom, #000000, #A0A0A0)',
            }}
          ></div>
        )}
        <div className="flex-1">
          {gradient == 'row' && !haveLine && (
            <div
              className="w-30 h-2 mb-4 hidden md:block"
              style={{
                background: 'linear-gradient(to right, #000000, #A0A0A0)',
              }}
            ></div>
          )}
          {haveLine && (
            <Image
              src={Line}
              alt=""
              width={120}
              height={6}
              className="mb-4 hidden md:block"
            />
          )}
          <Title title={title} className="hidden md:block" />
          <div>{children}</div>
        </div>
      </Motion>
    </div>
  )
}
