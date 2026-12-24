import { TourPage } from '@/types/pages/tour-page'
import HomeEntityCarousel from '@/components/Home/HomeEntityCarousel'
import { HomeExperienceCard } from '@/components/Home/HomeEditorialCards'
import { BespokeLotusIcon } from '@/components/Shared/CardIcons'

interface TourExperiencesProps {
  tour: TourPage
  className?: string
}

export default function TourExperiences({
  tour,
  className = '',
}: TourExperiencesProps) {
  const experiences = tour.relationships.experiences

  if (!experiences || experiences.length === 0) {
    return null
  }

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
            Included Experiences on This Tour
          </h2>
          <p className='text-[15px] sm:text-base text-[#FAF9F6]/75 leading-relaxed font-light max-w-2xl'>
            Signature romantic dining, cultural excursions, wildlife safaris, and bespoke private moments.
          </p>
        </header>

        {experiences.length >= 4 ? (
          <HomeEntityCarousel
            ariaLabel='Included experiences on this tour'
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
