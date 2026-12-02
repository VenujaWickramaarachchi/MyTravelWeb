import Link from 'next/link'
import type { SiteSettings } from '@/types/site-settings'
import BrandMark from '@/components/Shared/BrandMark'

interface FooterProps {
  settings?: SiteSettings | null
}

export default function Footer({ settings }: FooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className='bg-[#1A102B] text-[#FAF9F6]'>
      {/* Subtle tonal top band transition without harsh border */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-14'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10'>
          {/* Brand Col */}
          <div className='sm:col-span-2 lg:col-span-4 space-y-5'>
            <Link href='/' aria-label='Viora Lanka Home' className='inline-block'>
              <BrandMark logo={settings?.footerLogo || settings?.siteLogo} light />
            </Link>
            <p className='text-[#FAF9F6]/70 text-sm leading-relaxed max-w-sm font-light'>
              {settings?.footerDescription ||
                'Discover Sri Lanka through meaningful journeys, unforgettable experiences, and carefully crafted tailor-made travel across the island.'}
            </p>
            <div className='pt-1 space-y-1.5 text-xs text-[#FAF9F6]/75'>
              {settings?.phone && (
                <p>
                  <span className='text-[#C8A24A] uppercase tracking-[0.14em] text-[10px] font-semibold mr-2'>
                    Tel
                  </span>
                  <a
                    href={`tel:${settings.phone}`}
                    className='hover:text-[#D4AF37] transition-colors'
                  >
                    {settings.phone}
                  </a>
                </p>
              )}
              {settings?.email && (
                <p>
                  <span className='text-[#C8A24A] uppercase tracking-[0.14em] text-[10px] font-semibold mr-2'>
                    Email
                  </span>
                  <a
                    href={`mailto:${settings.email}`}
                    className='hover:text-[#D4AF37] transition-colors'
                  >
                    {settings.email}
                  </a>
                </p>
              )}
              {settings?.businessAddress && (
                <p className='text-[#FAF9F6]/55 pt-1 font-light'>
                  {settings.businessAddress}
                </p>
              )}
            </div>
          </div>

          {/* Explore Col */}
          <div className='lg:col-span-2'>
            <h3 className='text-[11px] uppercase tracking-[0.22em] font-semibold text-[#C8A24A] mb-5 font-sans'>
              Explore
            </h3>
            <ul className='space-y-3 text-sm font-light'>
              <li>
                <Link href='/destinations' className='text-[#FAF9F6]/75 hover:text-[#D4AF37] transition-colors'>
                  Destinations
                </Link>
              </li>
              <li>
                <Link href='/tours' className='text-[#FAF9F6]/75 hover:text-[#D4AF37] transition-colors'>
                  Tours
                </Link>
              </li>
              <li>
                <Link href='/experiences' className='text-[#FAF9F6]/75 hover:text-[#D4AF37] transition-colors'>
                  Experiences
                </Link>
              </li>
              <li>
                <Link href='/attractions' className='text-[#FAF9F6]/75 hover:text-[#D4AF37] transition-colors'>
                  Attractions
                </Link>
              </li>
              <li>
                <Link href='/accommodations' className='text-[#FAF9F6]/75 hover:text-[#D4AF37] transition-colors'>
                  Accommodations
                </Link>
              </li>
              <li>
                <Link href='/itineraries' className='text-[#FAF9F6]/75 hover:text-[#D4AF37] transition-colors'>
                  Itineraries
                </Link>
              </li>
            </ul>
          </div>

          {/* Discover Col */}
          <div className='lg:col-span-3'>
            <h3 className='text-[11px] uppercase tracking-[0.22em] font-semibold text-[#C8A24A] mb-5 font-sans'>
              Discover
            </h3>
            <ul className='space-y-3 text-sm font-light'>
              <li>
                <Link href='/travel-guides' className='text-[#FAF9F6]/75 hover:text-[#D4AF37] transition-colors'>
                  Travel Guides
                </Link>
              </li>
              <li>
                <Link href='/faqs' className='text-[#FAF9F6]/75 hover:text-[#D4AF37] transition-colors'>
                  FAQs
                </Link>
              </li>
              <li>
                <Link href='/our-story' className='text-[#FAF9F6]/75 hover:text-[#D4AF37] transition-colors'>
                  About Us
                </Link>
              </li>
              <li>
                <Link href='/contact' className='text-[#FAF9F6]/75 hover:text-[#D4AF37] transition-colors'>
                  Contact
                </Link>
              </li>
              <li>
                <Link href='/search' className='text-[#FAF9F6]/75 hover:text-[#D4AF37] transition-colors'>
                  Search
                </Link>
              </li>
            </ul>
          </div>

          {/* Plan Your Trip Col */}
          <div className='lg:col-span-3 space-y-5'>
            <div>
              <h3 className='text-[11px] uppercase tracking-[0.22em] font-semibold text-[#C8A24A] mb-4 font-sans'>
                Private Concierge
              </h3>
              <p className='text-[#FAF9F6]/70 text-sm mb-5 leading-relaxed font-light'>
                Ready to explore Sri Lanka? Begin crafting your bespoke, privately guided island itinerary.
              </p>
              <Link
                href='/contact'
                className='inline-flex items-center gap-2.5 px-6 py-3 text-xs uppercase tracking-[0.14em] font-semibold text-[#1A102B] bg-[#C8A24A] hover:bg-[#D4AF37] rounded-full transition-colors duration-300'
              >
                <span>Plan Your Trip</span>
                <span aria-hidden='true'>→</span>
              </Link>
            </div>

            {(settings?.facebookUrl || settings?.instagramUrl || settings?.youtubeUrl || settings?.tiktokUrl) && (
              <div className='pt-2'>
                <p className='text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6]/50 mb-2.5 font-medium'>
                  Follow Us
                </p>
                <div className='flex flex-wrap gap-4 text-xs text-[#FAF9F6]/75'>
                  {settings.facebookUrl && (
                    <a href={settings.facebookUrl} target='_blank' rel='noopener noreferrer' className='hover:text-[#D4AF37] transition-colors'>
                      Facebook
                    </a>
                  )}
                  {settings.instagramUrl && (
                    <a href={settings.instagramUrl} target='_blank' rel='noopener noreferrer' className='hover:text-[#D4AF37] transition-colors'>
                      Instagram
                    </a>
                  )}
                  {settings.youtubeUrl && (
                    <a href={settings.youtubeUrl} target='_blank' rel='noopener noreferrer' className='hover:text-[#D4AF37] transition-colors'>
                      YouTube
                    </a>
                  )}
                  {settings.tiktokUrl && (
                    <a href={settings.tiktokUrl} target='_blank' rel='noopener noreferrer' className='hover:text-[#D4AF37] transition-colors'>
                      TikTok
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className='mt-16 pt-8 bg-[#1A102B] flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-[#FAF9F6]/55 gap-4'>
          <p className='font-light'>
            {settings?.copyrightText ||
              `© ${currentYear} Viora Lanka. All rights reserved.`}
          </p>

          <div className='flex flex-wrap gap-6 font-light'>
            <Link href='/privacy-policy' className='hover:text-[#FAF9F6] transition-colors'>
              Privacy Policy
            </Link>
            <Link href='/terms-conditions' className='hover:text-[#FAF9F6] transition-colors'>
              Terms & Conditions
            </Link>
            <Link href='/cookie-policy' className='hover:text-[#FAF9F6] transition-colors'>
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
