import Link from 'next/link'
import CulturalWatermark from '@/components/Shared/CulturalWatermark'

interface HomeFinalCTAProps {
  title?: string
  description?: string
  buttonText?: string
  buttonHref?: string
}

export default function HomeFinalCTA({
  title,
  description,
  buttonText,
  buttonHref,
}: HomeFinalCTAProps) {
  const displayTitle = title || 'Start Planning Your Sri Lanka Journey'
  const displayDescription =
    description ||
    'Speak directly with our Sri Lanka destination specialists to craft an unhurried, private itinerary designed entirely around you.'
  const displayButton = buttonText || 'Plan Your Journey'
  const displayHref = buttonHref || '/contact'

  return (
    <section className='relative overflow-hidden bg-[#431975] text-[#FAF9F6] py-20 lg:py-28 text-center'>
      <CulturalWatermark
        src='/watermarks/naga-raksha.png'
        variant='violet'
        className='-right-16 top-1/2 -translate-y-1/2 w-72 lg:w-[420px] hidden md:block'
      />

      <div
        className='absolute inset-0 pointer-events-none opacity-40'
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(200, 162, 74, 0.16) 0%, transparent 65%)',
        }}
        aria-hidden='true'
      />

      <div className='relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6'>
        <p className='text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold'>
          Begin Your Journey
        </p>

        <h2 className='font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.15] text-white tracking-tight'>
          {displayTitle}
        </h2>

        <p className='text-sm sm:text-base lg:text-lg text-[#FAF9F6]/85 font-light leading-relaxed max-w-2xl mx-auto'>
          {displayDescription}
        </p>

        <div className='pt-4'>
          <Link
            href={displayHref}
            className='inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#C8A24A] hover:bg-[#D4AF37] text-[#321259] text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] transition-colors duration-300'
          >
            <span>{displayButton}</span>
            <span aria-hidden='true'>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
