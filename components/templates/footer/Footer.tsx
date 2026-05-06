'use client'

import Foot1 from '@/public/assets/home/foot_1.png'
import Foot2 from '@/public/assets/home/foot_2.png'
import Image from 'next/image'
import { Trapezium } from '@/components/common'
import { usePathname } from 'next/navigation'
import { Socials } from '@/components/shared/socials'
import NuvoLogo from '@/public/assets/svg/nuvo-logo.svg'
import Mail from '@/public/assets/home/mail.png'
import { spacegrotesk } from '@/components/common/fonts'
import Link from 'next/link'
import { div } from 'framer-motion/client'

interface FooterNav {
  label: string
  href: string
  target?: string
}
const FooterNav = ({ list }: { list: FooterNav[] }) => {
  return (
    <ul className="flex flex-col gap-2 justify-center text-[#425466]">
      {list.map((item) => (
        <li key={item.href} className="hover:underline text-sm">
          <Link href={item.href} target={item.target}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

const FooterWeb = () => {
  const pathname = usePathname()
  const menuItems = [
    {
      label: 'Home',
      href: '/',
    },
    {
      label: 'NuOrbits',
      href: '/nuorbits',
    },
    {
      label: 'Why NUVO',
      href: '/why-nuvo',
    },
    {
      label: 'Contact',

      href: '/contact',
    },
  ]
  const menuItems2 = [
    {
      label: 'Payments & Stablecoins',
      href: '/payments',
    },
    {
      label: 'Chains & Ecosystems',
      href: '/chains',
    },
    {
      label: 'Institutions & Custodians',
      href: '/institutions',
    },
    // {
    //   label: 'Exchanges & Trading Venues',
    //   href: '/exchanges',
    // },
  ]
  const menuItems3 = [
    {
      label: 'Documents',
      href: 'https://docs.nuvosphere.io/',
      target: '_blank',
    },
    {
      label: 'Terms of Service',
      href: '/terms-of-service',
    },
    {
      label: 'Privacy Policy',
      href: '/privacy-policy',
    },
    {
      label: 'Blogs',
      href: '/blogs',
    },
  ]
  return (
    <div className={`w-full h-[647px] relative bg-[#FBFBFB] text-[#000]`}>
      <Image src={Foot1} alt="" className="absolute left-0 top-[-63px] z-10" />
      <Image src={Foot2} alt="" className="absolute right-0 top-[-40px] z-10" />
      <Trapezium
        angle={84}
        className="w-full h-[647px] bg-[#fff] absolute left-0 top-0 flex justify-center items-center"
      >
        <div className="w-[320px] h-full border-r-[1px] border-l-[1px] border-[#4247700F] pl-5 flex flex-col gap-8 justify-center">
          <Image src={NuvoLogo} alt="" width={161} height={40} />
          <div className="flex flex-col md:flex-row gap-10 md:gap-29">
            <div className="flex flex-col gap-8">
              <p
                className={`${spacegrotesk.className} font-demo text-[19px] capitalize max-w-[242px]`}
              >
                Empowering your digital world with nUVO
              </p>
              <Socials />
              <div className="flex gap-4 items-center">
                <Image src={Mail} alt="" className="w-4 h-4" />
                <p>hi@nuvosphere.io</p>
              </div>
              <p className=" text-[#425466]">
                Copyright @ Nuvo Technology Ltd.
              </p>
            </div>
          </div>
        </div>
        <div className="w-[320px] h-full border-r-[1px] border-[#4247700F] flex flex-col justify-center pl-5">
          <FooterNav list={menuItems} />
        </div>
        <div className="w-[320px] h-full border-r-[1px] border-[#4247700F] flex flex-col justify-center pl-5">
          <p className=" text-[#425466] mb-2">Use Case</p>
          <FooterNav list={menuItems2} />
        </div>
        <div className="w-[320px] h-full border-r-[1px] border-[#4247700F] flex flex-col justify-center pl-5">
          <p className=" text-[#425466] mb-2">Resources</p>
          <FooterNav list={menuItems3} />
        </div>
      </Trapezium>
    </div>
  )
}
const FooterMobile = () => {
  return (
    <div className="w-full flex flex-col gap-8 justify-center text-[#000] bg-[#FBFBFB] px-5 py-5 pt-10">
      <Image src={NuvoLogo} alt="" width={161} height={40} />
      <div className="flex flex-col md:flex-row gap-10 md:gap-29">
        <div className="flex flex-col gap-4">
          <p
            className={`${spacegrotesk.className} font-demo text-[18px] capitalize max-w-[242px]`}
          >
            Empowering your digital world with nUVO
          </p>
          <Socials />
          <div className="flex gap-4 items-center border-b-[1px] border-[#111111] pb-10">
            <Image src={Mail} alt="" className="w-4 h-4" />
            <p>hi@nuvosphere.io</p>
          </div>
          <p className=" text-[#425466]">Copyright @ Nuvo Technology Ltd.</p>
        </div>
      </div>
    </div>
  )
}

export const Footer = () => {
  return (
    <div className="w-full">
      <div className="hidden md:block">
        <FooterWeb />
      </div>
      <div className="block md:hidden">
        <FooterMobile />
      </div>
    </div>
  )
}
