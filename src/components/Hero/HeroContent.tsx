'use client'

import Link from 'next/link'

interface HeroContentProps {
  title: string
  description: string
  location?: string
  ctaHref: string
}

export default function HeroContent({
  title,
  description,
  location,
  ctaHref,
}: HeroContentProps) {
  return (
    <div className='w-full lg:max-w-md xl:max-w-xl 2xl:max-w-2xl text-left z-10 flex flex-col justify-center'>
      {/* Tagline & Destination Eyebrow */}
      <div className='min-h-[30px] sm:min-h-[34px] flex items-center mb-4 sm:mb-6'>
        <div
          data-hero-content
          className='inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs tracking-[0.22em] uppercase font-medium text-[#D4AF37]'
        >
          <span>The Way Through the Island</span>
          {location && (
            <>
              <span className='text-white/40' aria-hidden='true'>
                /
              </span>
              <span className='text-[#FAF9F6]/90'>{location}</span>
            </>
          )}
        </div>
      </div>

      {/* Main Destination Heading */}
      <div className='min-h-[4.25rem] sm:min-h-[5.5rem] lg:min-h-[7.25rem] xl:min-h-[8.25rem] flex items-center'>
        <h1
          data-hero-content
          className='font-serif text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-normal leading-[1.08] tracking-tight text-white line-clamp-2 sm:line-clamp-3'
        >
          {title}
        </h1>
      </div>

      {/* Editorial Description */}
      <div className='min-h-[4rem] sm:min-h-[4.75rem] lg:min-h-[5.25rem] mt-4 sm:mt-5 flex items-start'>
        {description ? (
          <p
            data-hero-content
            className='text-sm sm:text-base lg:text-lg text-[#FAF9F6]/85 leading-relaxed font-light max-w-xl line-clamp-3 sm:line-clamp-4'
          >
            {description}
          </p>
        ) : (
          <div className='w-full' />
        )}
      </div>

      {/* Primary CTA Button */}
      <div
        data-hero-content
        className='mt-7 sm:mt-9 flex flex-wrap items-center gap-5'
      >
        <Link
          href={ctaHref}
          className='inline-flex items-center justify-center gap-3 px-7 py-3.5 min-h-[48px] rounded-full bg-[#C8A24A] hover:bg-[#D4AF37] text-[#1A102B] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-all duration-300'
        >
          <span>Explore Destination</span>
          <span aria-hidden='true' className='text-base leading-none'>
            →
          </span>
        </Link>

        <Link
          href='/tours'
          className='inline-flex items-center gap-2 text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-[#FAF9F6]/90 hover:text-[#D4AF37] transition-colors duration-300 py-2'
        >
          <span>View Journeys</span>
          <span aria-hidden='true'>→</span>
        </Link>
      </div>
    </div>
  )
}
