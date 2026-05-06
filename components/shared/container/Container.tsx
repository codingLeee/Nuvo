import { HTMLProps } from 'react'
import { twMerge } from 'tailwind-merge'

export const Container = ({
  className,
  ...props
}: HTMLProps<HTMLDivElement>) => {
  return (
    <div
      className={twMerge('mx-auto max-w-[1232px] px-5', className)}
      {...props}
    />
  )
}
