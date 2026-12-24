import { ItineraryPage } from '@/types/pages/itinerary-page'
import HomeEntityCarousel from '@/components/Home/HomeEntityCarousel'
import { HomeDestinationCard } from '@/components/Home/HomeEditorialCards'
import { BespokeLotusIcon } from '@/components/Shared/CardIcons'

interface Props {
  itinerary: ItineraryPage
  className?: string
}

export default function ItineraryDestinations({
  itinerary,
  className = '',
}: Props) {
  const destinations = itinerary.relationships.destinations || []

  return (
    <section className={`my-12 sm:my-20 lg:my-24 ${className}`}>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8'>
        <header className='space-y-1 sm:space-y-1.5'>
          <div className='flex items-center gap-2 text-gold-deep'>
            <BespokeLotusIcon className='w-3.5 h-3.5 text-gold' />
            <p className='text-xs font-semibold uppercase tracking-widest text-gold-deep'>
              Route Map & Circuit
            </p>
          </div>
          <h2 className='font-serif text-2xl md:text-3xl lg:text-4xl font-normal text-ink tracking-tight leading-tight -ml-[2px]'>
            Destinations Along This Route
          </h2>
          <p className='text-[15px] sm:text-base text-ink/75 leading-relaxed font-light max-w-2xl'>
            Explore each handpicked region, heritage landmark, and scenic stop included in this curated journey.
          </p>
        </header>

        {destinations.length === 0 ? (
          <p className='text-sm text-ink/60 font-light'>
            Destinations along this route are tailored to your preferred pace and interests.
          </p>
        ) : destinations.length >= 4 ? (
          <HomeEntityCarousel
            ariaLabel='Destinations along this route'
            aspectRatio='auto'
          >
            {destinations.map((destination) => (
              <HomeDestinationCard
                key={destination.id}
                destination={destination}
              />
            ))}
          </HomeEntityCarousel>
        ) : (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'>
            {destinations.map((destination) => (
              <HomeDestinationCard
                key={destination.id}
                destination={destination}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
