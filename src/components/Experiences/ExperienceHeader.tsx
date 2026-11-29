import type { Experience } from '@/types/experience'
import Breadcrumbs from '@/components/Shared/Breadcrumbs'
import {
  BespokeLotusIcon,
  SunSeasonIcon,
  ClockDurationIcon,
  LocationPinIcon,
  CompassVibeIcon,
} from '@/components/Shared/CardIcons'

interface Props {
  experience: Experience
  breadcrumbItems: Array<{ label: string; href?: string }>
}

export default function ExperienceHeader({
  experience,
  breadcrumbItems,
}: Props) {
  const bestTime = experience.bestTime || 'Year-round'
  const duration = experience.typicalDuration || 'Half-Day to Full-Day'
  const locationText = experience.location || 'Across Sri Lanka'
  const activityLevel = experience.activityLevel || 'Tailored Pace'

  return (
    <header className='pt-6 sm:pt-8 pb-4'>
      {/* Breadcrumbs Navigation */}
      <div className='mb-4 sm:mb-6'>
        <Breadcrumbs items={breadcrumbItems} />
      </div>

      <div className='space-y-3 sm:space-y-4'>
        {/* Eyebrow Badge */}
        <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paper border border-line text-xs font-medium uppercase tracking-widest text-ink max-w-full'>
          <BespokeLotusIcon className='w-3.5 h-3.5 text-gold flex-shrink-0' />
          <span className='flex-shrink-0'>Curated Island Experience</span>
          {experience.location && (
            <>
              <span className='text-line flex-shrink-0'>•</span>
              <span
                className='text-gold-deep truncate max-w-[180px] sm:max-w-sm'
                title={experience.location}
              >
                {experience.location}
              </span>
            </>
          )}
        </div>

        {/* Experience Main Title */}
        <h1 className='font-serif text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-normal text-ink tracking-tight leading-snug md:leading-tight -ml-[2px] max-w-4xl'>
          {experience.heroTitle || experience.title}
        </h1>

        {/* Compelling Subtitle */}
        {(experience.heroSubtitle || experience.shortDescription) && (
          <p className='text-[15px] sm:text-base md:text-lg text-ink/80 leading-relaxed font-light max-w-3xl pt-0.5 sm:pt-1'>
            {experience.heroSubtitle || experience.shortDescription}
          </p>
        )}

        {/* Quick Facts Bar */}
        <div className='pt-4 sm:pt-6 mt-6 sm:mt-8 border-y border-line'>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-6 py-1'>
            {/* Fact 1: Best Time */}
            <div className='flex items-start gap-2.5 sm:gap-3'>
              <div className='w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center flex-shrink-0 text-gold-deep mt-0.5'>
                <SunSeasonIcon className='w-3.5 h-3.5 sm:w-4 sm:h-4' />
              </div>
              <div className='space-y-0.5 min-w-0'>
                <span className='text-xs font-mono uppercase tracking-widest text-ink/50 block'>
                  Best Time
                </span>
                <p
                  className='text-[15px] sm:text-base font-medium text-ink truncate'
                  title={bestTime}
                >
                  {bestTime}
                </p>
              </div>
            </div>

            {/* Fact 2: Typical Duration */}
            <div className='flex items-start gap-2.5 sm:gap-3'>
              <div className='w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-violet/10 border border-violet/25 flex items-center justify-center flex-shrink-0 text-violet mt-0.5'>
                <ClockDurationIcon className='w-3.5 h-3.5 sm:w-4 sm:h-4' />
              </div>
              <div className='space-y-0.5 min-w-0'>
                <span className='text-xs font-mono uppercase tracking-widest text-ink/50 block'>
                  Duration
                </span>
                <p
                  className='text-[15px] sm:text-base font-medium text-ink truncate'
                  title={duration}
                >
                  {duration}
                </p>
              </div>
            </div>

            {/* Fact 3: Location */}
            <div className='flex items-start gap-2.5 sm:gap-3'>
              <div className='w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center flex-shrink-0 text-gold-deep mt-0.5'>
                <LocationPinIcon className='w-3.5 h-3.5 sm:w-4 sm:h-4' />
              </div>
              <div className='space-y-0.5 min-w-0'>
                <span className='text-xs font-mono uppercase tracking-widest text-ink/50 block'>
                  Location
                </span>
                <p
                  className='text-[15px] sm:text-base font-medium text-ink truncate'
                  title={locationText}
                >
                  {locationText}
                </p>
              </div>
            </div>

            {/* Fact 4: Activity Level */}
            <div className='flex items-start gap-2.5 sm:gap-3'>
              <div className='w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-violet/10 border border-violet/25 flex items-center justify-center flex-shrink-0 text-violet mt-0.5'>
                <CompassVibeIcon className='w-3.5 h-3.5 sm:w-4 sm:h-4' />
              </div>
              <div className='space-y-0.5 min-w-0'>
                <span className='text-xs font-mono uppercase tracking-widest text-ink/50 block'>
                  Activity Level
                </span>
                <p
                  className='text-[15px] sm:text-base font-medium text-ink truncate'
                  title={activityLevel}
                >
                  {activityLevel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

