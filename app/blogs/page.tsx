import { Metadata } from 'next'

import { Container } from '@/components/shared/container/Container'
import BlogList from './components/BlogList'
import MainBlog from './components/MainBlog'
import { spacegrotesk } from '@/components/common/fonts'

export const metadata: Metadata = {
  title: 'NUVO Blog | AI, DeFi, and Market Insights by Caria Wei',
  description:
    'Read expert insights from Nuvo’s CEO Caria Wei on AI in DeFi, decentralized trading, and the future of blockchain technology.',
  openGraph: {
    type: 'website',
    url: 'https://www.nuvosphere.io/blogs',
    title: 'NUVO Blog | Market Insights and DeFi Commentary',
    description:
      'Insights on blockchain trends, decentralized finance, and AI-powered trading from Nuvo’s leadership team.',
    images: [
      {
        url: 'https://www.nuvosphere.io/share.jpg',
      },
    ],
  },
}

export default function Blogs() {
  return (
    <div className="w-full text-[#000] relative bg-[rgb(250,251,252)]">
      <div
        className="
      hidden md:block  absolute z-1
top-0 left-0
  w-full aspect-[2.06]
  bg-cover bg-center
  bg-[url('@/public/assets/blogs/bg.png')]
"
      ></div>
      <Container
        className={`py-8 md:py-20 relative z-10  ${spacegrotesk.className} max-w-[1312px]`}
      >
        <div className="flex items-start md:items-center flex-col gap-2">
          <h1
            className={`text-[40px] md:text-[56px] mb-4 md:mb-8`}
            style={{
              lineHeight: 1,
              backgroundImage: 'linear-gradient(to right, #000000, #A0A0A0)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Blogs
          </h1>
          <p className="text-[16px] md:text-[18px] opacity-80 text-left md:text-center text-[#425466]">
            Market Analysis and insights of Caria Wei, CEO of NUVO.
          </p>
        </div>

        <div className="flex flex-col justify-between gap-8 py-6 md:py-16">
          <MainBlog />
          <BlogList />
        </div>
      </Container>
    </div>
  )
}
