// import X from '@/public/assets/svg/socials/x.svg';
// import Medium from '@/public/assets/svg/socials/medium.svg';
import LinkedIn from '@/public/assets/svg/socials/linkedin.svg'
// import Telegram from '@/public/assets/svg/socials/telegram.svg';
// import Discord from '@/public/assets/svg/socials/discord.svg';
import Link from 'next/link'
import Image from 'next/image'

export const Socials = ({ className }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-6 ${className}`}>
      {/* <Link href="https://x.com/nudex_official" target="_blank" >
        <X className="opacity-100 md:opacity-60 hover:opacity-100" />
      </Link>
      <Link href="https://medium.com/@nuvoshphere" target="_blank">
        <Medium className="opacity-100 md:opacity-60 hover:opacity-100" />
      </Link> */}
      <Link
        href="https://www.linkedin.com/company/nuvo-technology/"
        target="_blank"
        className="flex items-center gap-2 opacity-100 md:opacity-60 hover:opacity-100"
      >
        <Image src={LinkedIn} alt="" width={28} height={28} />
        <span className="text-[15px] font-medium">LinkedIn</span>
      </Link>
      {/* <Link href="https://t.me/nudex_official" target="_blank">
        <Telegram className="opacity-100 md:opacity-60 hover:opacity-100" />
      </Link>
      <Link href="https://discord.com/invite/dAey4fDwCe" target="_blank">
        <Discord className="opacity-100 md:opacity-60 hover:opacity-100" />
      </Link> */}
    </div>
  )
}
