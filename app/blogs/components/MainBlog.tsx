import { Blog } from '@/types'
import BlogTag from './BlogTag'
import Image from 'next/image'
import Link from 'next/link'
import Arrow from '@/public/assets/home/arrow.png'

export default function MainBlog() {
  const mainBlog: Blog = {
    title: 'Navigating the AI Frontier: Beyond Bots to Intelligent Trading',
    tag: 'market',
    image: '/assets/blogs/navigating-the-ai-frontier.png',
    description: `The crypto trading landscape is undergoing a radical transformation, driven by the rapid evolution of artificial intelligence. We're witnessing a shift from simplistic AI bots to sophisticated AI agents, and the integration of these technologies with Automated Market Makers...`,
    date: '2025-04-07',
    link: 'https://nudex.io/blog/navigating-the-ai-frontier-beyond-bots-to-intelligent-trading',
  }

  return (
    <div className="w-full flex flex-col md:flex-row bg-none md:bg-[#fff] border-none md:border-[1px] border-[rgba(227,228,229)] rounded-md">
      <Image
        src={mainBlog.image}
        alt={mainBlog.title}
        width={769}
        height={500}
        className="rounded-xl"
      />
      <div className="flex flex-col gap-4 p-0 md:p-8 py-5 md:py-8">
        <div className="flex gap-3 items-center justify-between md:justify-start">
          <BlogTag type={mainBlog.tag} />
          <p className="text-[14px] md:text-[18px]">{mainBlog.date}</p>
        </div>
        <p className="text-[24px] md:text-[40px] leading-12">
          {mainBlog.title}
        </p>

        <p className="text-[16px] md:text-[17px] ">
          <span className="opacity-70">{mainBlog.description} </span>
        </p>
        <div className="px-3 py-2 border-[1px] border-[#000] rounded-xs flex gap-2 items-center w-[fit-content] text-[16px]">
          <Link href={mainBlog.link} target="_blank" className="opacity-100">
            Read More
          </Link>
          <Image src={Arrow} alt="" width={16} height={16} />
        </div>
      </div>
    </div>
  )
}
