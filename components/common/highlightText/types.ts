import { StaticImageData } from 'next/image'

export interface MarketItem {
  icon: StaticImageData
  title: string
  des: string
  highlights?: string[]
}
