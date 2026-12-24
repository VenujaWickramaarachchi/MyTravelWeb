import { ItineraryPage } from '@/types/pages/itinerary-page'
import HomeEntityCarousel from '@/components/Home/HomeEntityCarousel'
import { HomeExperienceCard } from '@/components/Home/HomeEditorialCards'
import { BespokeLotusIcon } from '@/components/Shared/CardIcons'

interface Props {
  itinerary: ItineraryPage
  className?: string
}

export default function ItineraryExperiences({
  itinerary,
  className = '',
}: Props) {
  const topExperiences = itinerary.relationships.experiences || []
  const dayExperiences = (itinerary.relationships.itineraryDays || []).flatMap(
    (day) => day.relationships?.experiences || [],
  )
  const seenIds = new Set<number>()
  const experiences = [...topExperiences, ...dayExperiences].filter((exp) => {
    if (!exp?.id || seenIds.has(exp.id)) return false
    seenIds.add(exp.id)
    return true
  })

  return (
    <section className={`my-12 sm:my-20 lg:my-24 bg-[#431975] text-[#FAF9F6] py-16 sm:py-20 ${className}`}>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8'>
        <header className='space-y-1 sm:space-y-1.5'>
          <div className='flex items-center gap-2 text-[#D4AF37]'>
            <BespokeLotusIcon className='w-3.5 h-3.5 text-[#D4AF37]' />
            <p className='text-xs font-semibold uppercase tracking-widest text-[#D4AF37]'>
              Immersive Encounters
            </p>
          </div>
          <h2 className='font-serif text-2xl md:text-3xl lg:text-4xl font-normal text-white tracking-tight leading-tight -ml-[2px]'>
            Key Experiences Along This Route
          </h2>
          <p className='text-[15px] sm:text-base text-[#FAF9F6]/75 leading-relaxed font-light max-w-2xl'>
            Signature excursions, wildlife encounters, cultural landmarks, and scenic highlights woven into this itinerary.
          </p>
        </header>

        {experiences.length === 0 ? (
          <p className='text-sm text-[#FAF9F6]/70 font-light'>
            Curated experiences for this route are tailored to your preferences.
          </p>
        ) : experiences.length >= 4 ? (
          <HomeEntityCarousel
            ariaLabel='Key experiences along this route'
            aspectRatio='auto'
          >
            {experiences.map((experience) => (
              <HomeExperienceCard
                key={experience.id}
                experience={experience}
              />
            ))}
          </HomeEntityCarousel>
        ) : (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'>
            {experiences.map((experience) => (
              <HomeExperienceCard
                key={experience.id}
                experience={experience}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
