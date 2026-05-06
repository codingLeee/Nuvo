import Link from 'next/link'

export default function NavMenu({ className }: { className?: string }) {
  const menuItems = [
    {
      label: 'Home',
      href: '/',
    },
    {
      label: 'NuOrbits',
      href: '/nuOrbits',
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
  ]
  return (
    <nav className={`flex gap-16 ${className}`}>
      <ul className="flex flex-col gap-5">
        {menuItems.map((item) => (
          <li key={item.href} className="hover:underline text-sm">
            <Link href={item.href}>{item.label}</Link>
          </li>
        ))}
      </ul>
      <ul className="flex flex-col gap-5">
        {menuItems2.map((item) => (
          <li key={item.href} className="hover:underline text-sm">
            <Link href={item.href} target={item.target}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
