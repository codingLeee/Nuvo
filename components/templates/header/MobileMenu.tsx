import Link from 'next/link'
import { useState, useRef, useEffect } from 'react'
import MenuIcon from '@/public/assets/svg/menu.svg'
import LinkedIn from '@/public/assets/svg/socials/linkedin.svg'
import Image from 'next/image'

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [, setIsSocialOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  // 处理链接点击
  const handleLinkClick = () => {
    setIsOpen(false)
    setIsSocialOpen(false)
  }

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (
        isOpen &&
        
        menuRef.current &&
        buttonRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('touchstart', handleOutsideClick)
    document.addEventListener('mousedown', handleOutsideClick)

    return () => {
      document.removeEventListener('touchstart', handleOutsideClick)
      document.removeEventListener('mousedown', handleOutsideClick)
    }
  }, [isOpen])

  return (
    <div className="md:hidden">
      {/* 毛玻璃遮罩 */}
      <div
        className={`fixed inset-0 top-17 backdrop-blur-sm bg-white/30 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        style={{ zIndex: 40 }}
      />

      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 relative"
        style={{ zIndex: 50 }}
      >
        <span className="sr-only">打开菜单</span>
        <Image src={MenuIcon} alt="" width={30} height={30} />
      </button>

      <div
        ref={menuRef}
        className={`fixed w-full left-0 bg-black rounded-b-4xl transform ${
          isOpen ? 'top-17 opacity-100' : '-top-full opacity-0'
        } transition-all duration-300 ease-in-out`}
        style={{ zIndex: 50 }}
      >
        <nav className="p-6 pb-0 space-y-8">
          <Link
            href="/"
            onClick={handleLinkClick}
            className="block text-white text-xl"
          >
            Home
          </Link>
          <Link
            href="/nuorbits"
            onClick={handleLinkClick}
            className="block text-white text-xl"
          >
            NuOrbits
          </Link>
          <Link
            href="/payments"
            onClick={handleLinkClick}
            className="block text-white text-xl"
          >
            Payments & Stablecoins
          </Link>
          <Link
            href="/chains"
            onClick={handleLinkClick}
            className="block text-white text-xl"
          >
            Chains & Ecosystems
          </Link>
          <Link
            href="/institutions"
            onClick={handleLinkClick}
            className="block text-white text-xl"
          >
            Institutions & Custodians
          </Link>
          {/* <Link
            href="/exchanges"
            onClick={handleLinkClick}
            className="block text-white text-xl"
          >
            Exchanges & Trading Venues
          </Link> */}
          <Link
            href="/why-nuvo"
            onClick={handleLinkClick}
            className="block text-white text-xl"
          >
            Why NUVO
          </Link>
          <Link
            href="/blogs"
            onClick={handleLinkClick}
            className="block text-white text-xl"
          >
            Blogs
          </Link>
          <Link
            href="https://docs.nuvosphere.io/"
            onClick={handleLinkClick}
            className="block text-white text-xl pb-8"
          >
            Documents
          </Link>
        </nav>
      </div>
    </div>
  )
}
