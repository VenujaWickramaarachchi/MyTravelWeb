import Image from 'next/image'
import Link from 'next/link'

export interface PhilosophyMediaItem {
  url: string
  alt: string
}

interface HomePhilosophyBentoProps {
  images: PhilosophyMediaItem[]
}

export default function HomePhilosophyBento({
  images,
}: HomePhilosophyBentoProps) {
  const chauffeurImage = images[0] || null
  const staysImage = images[1] || images[0] || null
  const conciergeImage = images[2] || images[1] || images[0] || null

  return (
    <section className='bg-[#FAF9F6] py-20 lg:py-28'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Editorial Section Header */}
        <div className='flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16'>
          <div className='max-w-2xl space-y-3'>
            <p className='text-xs uppercase tracking-[0.2em] font-semibold text-[#C8A24A]'>
              The Viora Philosophy
            </p>
            <h2 className='font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#321259] leading-[1.15] tracking-tight'>
              The Way Through <em className='italic font-normal'>the Island</em>
            </h2>
          </div>

          <p className='text-sm sm:text-base text-[#321259]/75 font-light leading-relaxed max-w-md'>
            We replace rigid group schedules with unhurried private travel shaped around your curiosity, season, and rhythm.
          </p>
        </div>

        {/* Asymmetric 12-Column Bento Grid — Zero Borders */}
        <div className='grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6'>
          {/* Typographic Card 1: Crafted Around Your Pace (5 cols) */}
          <article className='md:col-span-5 rounded-2xl bg-[#FFFFFF] p-8 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[280px] sm:min-h-[340px]'>
            <div className='space-y-4'>
              <span className='block text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C8A24A]'>
                01 / Rhythm &amp; Freedom
              </span>
              <h3 className='font-serif text-2xl sm:text-3xl font-normal text-[#321259] leading-snug'>
                Crafted Around <em className='italic font-normal'>Your Pace</em>
              </h3>
              <p className='text-sm sm:text-[15px] text-[#321259]/75 font-light leading-relaxed'>
                Lingering over morning tea in Nuwara Eliya or pausing at an ancient stone shrine at dusk—your private itinerary flexes naturally around each day.
              </p>
            </div>

            <div className='pt-8'>
              <Link
                href='/our-story'
                className='inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#431975] hover:text-[#5A2499] transition-colors'
              >
                <span>Discover Our Approach</span>
                <span aria-hidden='true'>→</span>
              </Link>
            </div>
          </article>

          {/* Image Card 1: Private Chauffeur-Guides (7 cols) */}
          <article className='md:col-span-7 group relative rounded-2xl overflow-hidden bg-[#431975] min-h-[300px] sm:min-h-[340px]'>
            {chauffeurImage?.url && (
              <Image
                src={chauffeurImage.url}
                alt={chauffeurImage.alt || 'Private Chauffeur-Guides across Sri Lanka'}
                fill
                sizes='(max-width: 768px) 100vw, 58vw'
                className='object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105'
              />
            )}
            <div
              className='absolute inset-x-0 bottom-0 h-44 pointer-events-none'
              style={{
                background:
                  'linear-gradient(to top, rgba(16, 11, 24, 0.82) 0%, rgba(16, 11, 24, 0.35) 55%, transparent 100%)',
              }}
              aria-hidden='true'
            />
            <div className='relative z-10 h-full flex flex-col justify-end p-7 sm:p-9'>
              <span className='text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-1.5'>
                Dedicated Escorts
              </span>
              <h3 className='font-serif text-xl sm:text-2xl text-white font-normal'>
                Private Chauffeur-Guides
              </h3>
              <p className='mt-1.5 text-xs sm:text-sm text-[#FAF9F6]/80 font-light max-w-md'>
                Experienced Sri Lankan storytellers and licensed chauffeurs at your side from arrival to departure.
              </p>
            </div>
          </article>

          {/* Image Card 2: Handpicked Boutique Stays (4 cols) */}
          <article className='md:col-span-4 group relative rounded-2xl overflow-hidden bg-[#431975] min-h-[280px] sm:min-h-[320px]'>
            {staysImage?.url && (
              <Image
                src={staysImage.url}
                alt={staysImage.alt || 'Handpicked Boutique Stays in Sri Lanka'}
                fill
                sizes='(max-width: 768px) 100vw, 33vw'
                className='object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105'
              />
            )}
            <div
              className='absolute inset-x-0 bottom-0 h-44 pointer-events-none'
              style={{
                background:
                  'linear-gradient(to top, rgba(16, 11, 24, 0.82) 0%, rgba(16, 11, 24, 0.35) 55%, transparent 100%)',
              }}
              aria-hidden='true'
            />
            <div className='relative z-10 h-full flex flex-col justify-end p-7'>
              <span className='text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-1.5'>
                Sanctuaries
              </span>
              <h3 className='font-serif text-xl sm:text-2xl text-white font-normal'>
                Handpicked Boutique Stays
              </h3>
            </div>
          </article>

          {/* Typographic Card 2: Rooted in Local Access (4 cols) — True Blue Lily Violet */}
          <article className='md:col-span-4 rounded-2xl bg-[#431975] text-[#FAF9F6] p-8 sm:p-9 flex flex-col justify-between min-h-[280px] sm:min-h-[320px]'>
            <div className='space-y-4'>
              <span className='block text-[11px] uppercase tracking-[0.2em] font-semibold text-[#D4AF37]'>
                02 / Authentic Depth
              </span>
              <h3 className='font-serif text-2xl sm:text-3xl font-normal text-white leading-snug'>
                Rooted in <em className='italic font-normal'>Local Access</em>
              </h3>
              <p className='text-sm text-[#FAF9F6]/80 font-light leading-relaxed'>
                Born on the island, we open doors to private tea bungalows, naturalist-led dawn safaris, and quiet coastal coves rarely found in guidebooks.
              </p>
            </div>

            <div className='pt-6'>
              <Link
                href='/accommodations'
                className='inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#D4AF37] hover:text-white transition-colors'
              >
                <span>Explore Sanctuaries</span>
                <span aria-hidden='true'>→</span>
              </Link>
            </div>
          </article>

          {/* Image Card 3: Seamless Island Concierge (4 cols) */}
          <article className='md:col-span-4 group relative rounded-2xl overflow-hidden bg-[#431975] min-h-[280px] sm:min-h-[320px]'>
            {conciergeImage?.url && (
              <Image
                src={conciergeImage.url}
                alt={conciergeImage.alt || 'Seamless Island Concierge in Sri Lanka'}
                fill
                sizes='(max-width: 768px) 100vw, 33vw'
                className='object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105'
              />
            )}
            <div
              className='absolute inset-x-0 bottom-0 h-44 pointer-events-none'
              style={{
                background:
                  'linear-gradient(to top, rgba(16, 11, 24, 0.82) 0%, rgba(16, 11, 24, 0.35) 55%, transparent 100%)',
              }}
              aria-hidden='true'
            />
            <div className='relative z-10 h-full flex flex-col justify-end p-7'>
              <span className='text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-1.5'>
                24/7 Care
              </span>
              <h3 className='font-serif text-xl sm:text-2xl text-white font-normal'>
                Seamless Island Concierge
              </h3>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
