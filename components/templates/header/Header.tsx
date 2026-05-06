'use client'

import Link from 'next/link'
import NuvoLogo from '@/public/assets/svg/nuvo-logo.svg'
import NavMenu from './NavMenu'
import MobileMenu from './MobileMenu'
import { MainTitle, BlackBtn } from '@/components/common'
import Image from 'next/image'

export const Header = () => {
  return (
    <header
      className="px-5 md:px-10 py-4 fixed w-full bg-[#fff] z-50"
      style={{
        boxShadow: '0px 0px 12px 0px #11111129',
      }}
    >
      <nav>
        <div className="flex items-center justify-between">
          <Link href="/" title="NUVO">
            <Image
              src={NuvoLogo}
              alt=""
              width={161}
              height={40}
              className="h-auto w-[126px] md:w-[161px]"
            />
          </Link>

          <NavMenu className="hidden md:flex" />

          <Link href="/contact" title="NUVO" className="hidden md:block">
            <BlackBtn txt={'Contact'} />
          </Link>

          <MobileMenu />
        </div>
      </nav>
    </header>
  )
}
