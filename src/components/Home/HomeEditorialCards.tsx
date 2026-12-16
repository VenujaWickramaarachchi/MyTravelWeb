import Link from 'next/link'
import Image from 'next/image'
import type { Destination } from '@/types/destination'
import type { Tour } from '@/types/tour'
import type { Experience } from '@/types/experience'
import type { Itinerary } from '@/types/itinerary'
import type { TravelGuide } from '@/types/travel-guide'

function stripHtml(value?: string): string {
  return value ? value.replace(/<[^>]*>?/gm, '').trim() : ''
}

/* ============================================================================
   1. DESTINATIONS — Tall Portrait Editorial (aspect-[3/4], minimal bottom-left)
   ============================================================================ */
export function HomeDestinationCard({
  destination,
}: {
  destination: Destination
}) {
  const imageUrl =
    destination.heroImage?.url ||
    destination.galleryImages?.[0]?.url ||
    destination.socialImage?.url ||
    null

  return (
    <article className='h-full'>
      <Link
        href={`/destinations/${destination.slug}`}
        className='group relative block w-full aspect-[3/4] overflow-hidden rounded-2xl bg-[#431975] focus-visible:outline-2 focus-visible:outline-[#C8A24A]'
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={destination.heroImage?.alt || destination.title}
            fill
            sizes='(max-width: 640px) 82vw, (max-width: 1024px) 44vw, 360px'
            quality={90}
            className='object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105'
          />
        ) : (
          <div className='absolute inset-0 bg-gradient-to-br from-[#431975] to-[#260D45] flex items-center justify-center p-6 text-center text-[#FAF9F6]/80 font-serif'>
            {destination.title}
          </div>
        )}

        {/* Subtle natural dark gradient only at the bottom edge */}
        <div
          className='absolute inset-x-0 bottom-0 h-[42%] pointer-events-none'
          style={{
            background:
              'linear-gradient(to top, rgba(10, 10, 12, 0.78) 0%, rgba(10, 10, 12, 0.30) 55%, transparent 100%)',
          }}
          aria-hidden='true'
        />

        <div className='relative z-10 h-full flex flex-col justify-end p-6 sm:p-7 text-left'>
          {destination.location && (
            <span className='text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-medium text-[#FAF9F6]/80 mb-1.5 truncate'>
              {destination.location}
            </span>
          )}
          <h3 className='font-serif text-xl sm:text-2xl font-normal text-white leading-tight group-hover:text-[#D4AF37] transition-colors duration-300'>
            {destination.title}
          </h3>
        </div>
      </Link>
    </article>
  )
}

/* ============================================================================
   2. FEATURED TOURS — Clean Below-Image Editorial (unobstructed aspect-[4/3])
   ============================================================================ */
export function HomeTourCard({ tour }: { tour: Tour }) {
  const imageUrl =
    tour.heroImage?.url ||
    tour.galleryImages?.[0]?.url ||
    tour.socialImage?.url ||
    null

  const cleanSummary = stripHtml(tour.shortDescription)

  const durationLabel =
    tour.durationDays || tour.durationNights
      ? `${tour.durationDays ? `${tour.durationDays} Days` : ''}${
          tour.durationDays && tour.durationNights ? ' / ' : ''
        }${tour.durationNights ? `${tour.durationNights} Nights` : ''}`
      : 'Private Journey'

  const priceLabel = tour.priceFrom
    ? `From ${tour.currency || '$'}${Number(tour.priceFrom).toLocaleString()}`
    : null

  return (
    <article className='h-full'>
      <Link
        href={`/tours/${tour.slug}`}
        className='group flex flex-col h-full text-left focus-visible:outline-2 focus-visible:outline-[#C8A24A]'
      >
        <div className='relative w-full aspect-[4/3] overflow-hidden rounded-2xl bg-[#431975]/10 mb-5'>
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={tour.heroImage?.alt || tour.title}
              fill
              sizes='(max-width: 640px) 84vw, (max-width: 1024px) 44vw, 360px'
              quality={90}
              className='object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105'
            />
          ) : (
            <div className='absolute inset-0 bg-gradient-to-br from-[#431975] to-[#260D45] flex items-center justify-center p-6 text-center text-[#FAF9F6]/85 font-serif'>
              {tour.title}
            </div>
          )}
        </div>

        <div className='flex flex-col flex-1 space-y-2.5'>
          <div className='flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#C8A24A]'>
            <span>{durationLabel}</span>
            {priceLabel && (
              <>
                <span className='text-[#321259]/30' aria-hidden='true'>
                  •
                </span>
                <span className='text-[#321259]/65 font-medium'>
                  {priceLabel}
                </span>
              </>
            )}
          </div>

          <h3 className='font-serif text-xl sm:text-2xl font-normal text-[#321259] leading-snug line-clamp-2 group-hover:text-[#5A2499] transition-colors'>
            {tour.title}
          </h3>

          {cleanSummary && (
            <p className='text-sm text-[#321259]/75 font-light leading-relaxed line-clamp-2'>
              {cleanSummary}
            </p>
          )}

          <div className='pt-2 mt-auto'>
            <span className='inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#431975] group-hover:text-[#C8A24A] transition-colors'>
              <span>Explore Tour</span>
              <span
                aria-hidden='true'
                className='transition-transform duration-300 group-hover:translate-x-1'
              >
                →
              </span>
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}

/* ============================================================================
   3. EXPERIENCES — Blue Lily Violet Band Cards (clean imagery + alabaster text)
   ============================================================================ */
export function HomeExperienceCard({
  experience,
}: {
  experience: Experience
}) {
  const imageUrl =
    experience.heroImage?.url ||
    experience.galleryImages?.[0]?.url ||
    experience.socialImage?.url ||
    null

  const cleanSummary = stripHtml(experience.shortDescription)

  return (
    <article className='h-full'>
      <Link
        href={`/experiences/${experience.slug}`}
        className='group flex flex-col h-full text-left focus-visible:outline-2 focus-visible:outline-[#D4AF37]'
      >
        <div className='relative w-full aspect-[4/3] overflow-hidden rounded-2xl bg-[#321259] mb-5'>
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={experience.heroImage?.alt || experience.title}
              fill
              sizes='(max-width: 640px) 84vw, (max-width: 1024px) 44vw, 360px'
              quality={90}
              className='object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105'
            />
          ) : (
            <div className='absolute inset-0 bg-gradient-to-br from-[#5A2499] to-[#260D45] flex items-center justify-center p-6 text-center text-[#FAF9F6]/85 font-serif'>
              {experience.title}
            </div>
          )}
        </div>

        <div className='flex flex-col flex-1 space-y-2'>
          {experience.location && (
            <span className='text-[11px] uppercase tracking-[0.18em] font-semibold text-[#D4AF37] truncate'>
              {experience.location}
            </span>
          )}

          <h3 className='font-serif text-xl sm:text-2xl font-normal text-white leading-snug line-clamp-2 group-hover:text-[#D4AF37] transition-colors'>
            {experience.title}
          </h3>

          {cleanSummary && (
            <p className='text-sm text-[#FAF9F6]/75 font-light leading-relaxed line-clamp-2'>
              {cleanSummary}
            </p>
          )}
        </div>
      </Link>
    </article>
  )
}

/* ============================================================================
   4. CURATED ITINERARIES — Wider 16/10 Cinematic Cards with Day/Route Badge
   ============================================================================ */
export function HomeItineraryCard({ itinerary }: { itinerary: Itinerary }) {
  const imageUrl =
    itinerary.heroImage?.url || itinerary.socialImage?.url || null

  const cleanSummary = stripHtml(itinerary.shortDescription)

  const routeLabel =
    itinerary.startingLocation && itinerary.endingLocation
      ? `${itinerary.startingLocation} → ${itinerary.endingLocation}`
      : itinerary.startingLocation || itinerary.bestFor || 'Tailored Route'

  const dayCountMatch = itinerary.title.match(/(\d+)\s*[-–]?\s*Day/i)
  const badgeText = dayCountMatch
    ? `${dayCountMatch[1]} Days`
    : itinerary.bestFor || 'Curated Route'

  return (
    <article className='h-full'>
      <Link
        href={`/itineraries/${itinerary.slug}`}
        className='group flex flex-col h-full text-left focus-visible:outline-2 focus-visible:outline-[#C8A24A]'
      >
        <div className='relative w-full aspect-[16/10] overflow-hidden rounded-2xl bg-[#431975]/10 mb-5'>
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={itinerary.heroImage?.alt || itinerary.title}
              fill
              sizes='(max-width: 640px) 86vw, (max-width: 1024px) 52vw, 480px'
              quality={90}
              className='object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105'
            />
          ) : (
            <div className='absolute inset-0 bg-gradient-to-br from-[#431975] to-[#260D45] flex items-center justify-center p-6 text-center text-[#FAF9F6]/85 font-serif'>
              {itinerary.title}
            </div>
          )}

          {/* Crisp Badge */}
          <div className='absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-[#FAF9F6]/92 backdrop-blur-sm text-[10px] uppercase tracking-[0.18em] font-semibold text-[#321259]'>
            {badgeText}
          </div>
        </div>

        <div className='flex flex-col flex-1 space-y-2'>
          <span className='text-[11px] uppercase tracking-[0.18em] font-semibold text-[#C8A24A] truncate'>
            {routeLabel}
          </span>

          <h3 className='font-serif text-xl sm:text-2xl font-normal text-[#321259] leading-snug line-clamp-2 group-hover:text-[#5A2499] transition-colors'>
            {itinerary.title}
          </h3>

          {cleanSummary && (
            <p className='text-sm text-[#321259]/75 font-light leading-relaxed line-clamp-2'>
              {cleanSummary}
            </p>
          )}
        </div>
      </Link>
    </article>
  )
}

/* ============================================================================
   5. TRAVEL GUIDES — Standard Compact Card (aspect-[16/10], royal gradient fallback)
   ============================================================================ */
export function HomeGuideCard({ guide }: { guide: TravelGuide }) {
  const imageUrl =
    guide.heroImage?.url ||
    guide.galleryImages?.[0]?.url ||
    guide.socialImage?.url ||
    null

  const cleanSummary = stripHtml(guide.shortDescription)

  return (
    <article className='h-full'>
      <Link
        href={`/travel-guides/${guide.slug}`}
        className='group flex flex-col h-full text-left focus-visible:outline-2 focus-visible:outline-[#C8A24A]'
      >
        <div className='relative w-full aspect-[16/10] overflow-hidden rounded-2xl bg-[#431975]/10 mb-4'>
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={guide.heroImage?.alt || guide.title}
              fill
              sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
              quality={90}
              className='object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105'
            />
          ) : (
            <div className='absolute inset-0 bg-gradient-to-br from-[#431975] to-[#260D45] flex flex-col justify-between p-6 text-[#FAF9F6]'>
              <span className='text-[10px] uppercase tracking-[0.22em] font-semibold text-[#D4AF37]'>
                Viora Island Journal
              </span>
              <span className='font-serif text-xl leading-snug text-white line-clamp-2'>
                {guide.title}
              </span>
            </div>
          )}
        </div>

        <div className='flex flex-col flex-1 space-y-2'>
          <span className='text-[11px] uppercase tracking-[0.18em] font-semibold text-[#C8A24A]'>
            {guide.authorExpert ? `By ${guide.authorExpert}` : 'Island Journal'}
          </span>

          <h3 className='font-serif text-xl sm:text-2xl font-normal text-[#321259] leading-snug line-clamp-2 group-hover:text-[#5A2499] transition-colors'>
            {guide.title}
          </h3>

          {cleanSummary && (
            <p className='text-sm text-[#321259]/75 font-light leading-relaxed line-clamp-2'>
              {cleanSummary}
            </p>
          )}

          <div className='pt-1.5 mt-auto'>
            <span className='inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#431975] group-hover:text-[#C8A24A] transition-colors'>
              <span>Read Guide</span>
              <span
                aria-hidden='true'
                className='transition-transform duration-300 group-hover:translate-x-1'
              >
                →
              </span>
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}
