'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { SiteSettings } from '@/types/site-settings'
import BrandMark from '@/components/Shared/BrandMark'

interface NavbarProps {
  settings?: SiteSettings | null
}

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Tours', href: '/tours' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Experiences', href: '/experiences' },
  { label: 'Attractions', href: '/attractions' },
  { label: 'Travel Guides', href: '/travel-guides' },
  { label: 'Itineraries', href: '/itineraries' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'About', href: '/our-story' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar({ settings }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isTransparent = isHome && !mobileMenuOpen && !isScrolled

  return (
    <header
      className={`z-50 transition-all duration-500 ${
        isTransparent
          ? 'fixed top-0 inset-x-0 bg-gradient-to-b from-[#321259]/55 via-[#321259]/20 to-transparent text-[#FAF9F6]'
          : isHome
            ? 'fixed top-0 inset-x-0 bg-[#FAF9F6]/95 backdrop-blur-md text-[#321259] shadow-[0_8px_30px_rgba(67,25,117,0.08)]'
            : 'sticky top-0 bg-[#FAF9F6]/95 backdrop-blur-md text-[#321259]'
      }`}
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-18 sm:h-22'>
          {/* Logo */}
          <Link
            href='/'
            className='shrink-0 flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A24A]'
            aria-label='Viora Lanka Home'
          >
            <BrandMark logo={settings?.siteLogo} light={isTransparent} />
          </Link>

          {/* Desktop Navigation (xl: 1280px+) */}
          <nav
            aria-label='Main Navigation'
            className='hidden xl:flex items-center gap-1 2xl:gap-3'
          >
            {navigation.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname?.startsWith(item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-2.5 py-2 text-[13px] tracking-[0.04em] font-medium transition-colors duration-300 ${
                    isActive
                      ? isTransparent
                        ? 'text-[#D4AF37]'
                        : 'text-[#431975] font-semibold'
                      : isTransparent
                        ? 'text-[#FAF9F6]/85 hover:text-white'
                        : 'text-[#321259]/75 hover:text-[#5A2499]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className='absolute inset-x-2.5 bottom-0.5 h-[1.5px] bg-[#C8A24A]'
                      aria-hidden='true'
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Desktop Actions */}
          <div className='hidden xl:flex items-center gap-4 shrink-0'>
            <Link
              href='/search'
              className={`p-2 transition-colors duration-300 ${
                isTransparent
                  ? 'text-[#FAF9F6]/85 hover:text-[#D4AF37]'
                  : 'text-[#321259]/75 hover:text-[#5A2499]'
              }`}
              aria-label='Search'
            >
              <svg
                className='w-[18px] h-[18px]'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
                strokeWidth={1.6}
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z'
                />
              </svg>
            </Link>

            <Link
              href='/contact'
              className={`inline-flex items-center px-5 py-2.5 text-xs tracking-[0.14em] uppercase font-semibold rounded-full transition-all duration-300 ${
                isTransparent
                  ? 'bg-[#C8A24A] hover:bg-[#D4AF37] text-[#321259]'
                  : 'bg-[#431975] hover:bg-[#5A2499] text-[#FAF9F6]'
              }`}
            >
              Plan Your Trip
            </Link>
          </div>

          {/* Mobile & Tablet menu actions (< 1280px) */}
          <div className='flex items-center gap-2 xl:hidden shrink-0'>
            <Link
              href='/search'
              className={`p-2 transition-colors ${
                isTransparent
                  ? 'text-[#FAF9F6]/85 hover:text-white'
                  : 'text-[#321259]/75 hover:text-[#5A2499]'
              }`}
              aria-label='Search'
            >
              <svg
                className='w-5 h-5'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
                strokeWidth={1.6}
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z'
                />
              </svg>
            </Link>

            <button
              type='button'
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`p-2 rounded-full transition-colors focus:outline-none cursor-pointer ${
                isTransparent
                  ? 'text-[#FAF9F6] hover:text-[#D4AF37]'
                  : 'text-[#321259] hover:text-[#5A2499]'
              }`}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <svg
                  className='w-6 h-6'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                  strokeWidth={1.75}
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M6 18L18 6M6 6l12 12'
                  />
                </svg>
              ) : (
                <svg
                  className='w-6 h-6'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                  strokeWidth={1.75}
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5'
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className='xl:hidden bg-[#FAF9F6] px-4 sm:px-6 pt-3 pb-8 space-y-1 shadow-[0_24px_48px_rgba(50,18,89,0.12)] max-h-[calc(100svh-4.5rem)] overflow-y-auto'>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-1'>
            {navigation.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname?.startsWith(item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#431975]/8 text-[#431975] font-semibold'
                      : 'text-[#321259]/80 hover:bg-[#431975]/6 hover:text-[#431975]'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>
          <div className='pt-5 mt-3'>
            <Link
              href='/contact'
              onClick={() => setMobileMenuOpen(false)}
              className='block w-full text-center px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#321259] bg-[#C8A24A] hover:bg-[#D4AF37] rounded-full transition-colors'
            >
              Plan Your Trip
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
