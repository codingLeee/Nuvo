import { Blog } from '@/types'
import BlogTag from './BlogTag'
import Image from 'next/image'
import Link from 'next/link'
import Arrow from '@/public/assets/home/arrow.png'

export default function BlogCard({ blog }: { blog: Blog }) {
  return (
    <div className="h-full flex flex-col items-center border-[1px] rounded-lg border-[rgb(227,228,229)]">
      <div className="w-full aspect-video relative overflow-hidden rounded-lg">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          sizes="(max-width: 360px) 100vw, (max-width: 640px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          priority={false}
        />
      </div>
      <div className="w-full flex flex-col gap-6 md:gap-2 p-6 flex-grow min-h-0">
        <div className="flex items-center gap-4">
          <BlogTag type={blog.tag} />
          <p className="text-[13px] md:text-[16px]">{blog.date}</p>
        </div>
        <p className="text-[15px] md:text-[22px]/[30px] font-bold">
          {blog.title}
        </p>
        <Link href={blog.link} target="_blank" className="opacity-100 mt-auto">
          <div className="cursor-pointer px-3 py-2 border-[1px] border-[#000] rounded-xs flex gap-2 items-center w-[fit-content] text-[16px]">
            Read More
            <Image src={Arrow} alt="" width={16} height={16} />
          </div>
        </Link>
      </div>
    </div>
  )
}
