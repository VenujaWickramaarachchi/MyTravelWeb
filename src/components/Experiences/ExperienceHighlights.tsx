import type { Experience } from '@/types/experience'
import { BespokeLotusIcon } from '@/components/Shared/CardIcons'
import { parseEditorialList } from '@/lib/utils/parse-list'

interface Props {
  experience: Experience
  className?: string
}

export default function ExperienceHighlights({
  experience,
  className = '',
}: Props) {
  if (!experience.experienceHighlights) {
    return null
  }

  const highlightBullets = parseEditorialList(experience.experienceHighlights)

  if (highlightBullets.length === 0) {
    return null
  }

  return (
    <section className={`space-y-4 sm:space-y-6 ${className}`}>
      <header className='space-y-1 sm:space-y-1.5'>
        <div className='flex items-center gap-2 text-gold-deep'>
          <BespokeLotusIcon className='w-3.5 h-3.5 text-gold' />
          <p className='text-xs font-semibold uppercase tracking-widest text-gold-deep'>
            Signature Moments
          </p>
        </div>
        <h2 className='font-serif text-2xl md:text-3xl lg:text-4xl font-normal text-ink tracking-tight leading-tight -ml-[2px]'>
          Experience Highlights
        </h2>
      </header>

      <div className='rounded-2xl border border-line bg-paper/60 p-5 sm:p-7'>
        <ul className='space-y-3 sm:space-y-3.5 divide-y divide-line/60'>
          {highlightBullets.map((highlight, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-2.5 sm:gap-3.5 group ${
                idx > 0 ? 'pt-3 sm:pt-3.5' : ''
              }`}
            >
              <div className='mt-2 w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0 group-hover:scale-125 transition-transform duration-200' />
              <p className='text-[15px] sm:text-base text-ink/80 leading-relaxed font-light'>
                {highlight}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
