import Link from 'next/link'
import { alexandria } from '@/components/common/fonts'
import { SlideDownSelect } from '@/components/common'
import { usePathname } from 'next/navigation'
export default function NavMenu({ className }: { className?: string }) {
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
      label: 'Use Case',
      children: [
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
      ],
    },
    {
      label: 'Why NUVO',
      href: '/why-nuvo',
    },
    {
      label: 'Blogs',
      href: '/blogs',
    },
  ]
  return (
    <nav className={className}>
      <ul className="flex items-center gap-10">
        {menuItems.map((item, i) => (
          <li
            key={i}
            className={` hover:text-[#000000] font-[400] text-[15px] ${pathname == item.href ? 'text-[#000000]' : 'text-[#999999]'} ${alexandria.className}`}
          >
            {item.href ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <SlideDownSelect
                options={item.children || []}
                name={item.label}
              />
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
