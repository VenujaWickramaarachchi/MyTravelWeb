import type { Experience } from '@/types/experience'
import { BespokeLotusIcon, CheckIcon } from '@/components/Shared/CardIcons'
import { parseEditorialList } from '@/lib/utils/parse-list'

interface Props {
  experience: Experience
  className?: string
}

export default function ExperienceImportantInformation({
  experience,
  className = '',
}: Props) {
  if (!experience.importantInformation) {
    return null
  }

  const rules = parseEditorialList(experience.importantInformation)

  if (rules.length === 0) {
    return null
  }

  return (
    <section className={`space-y-4 sm:space-y-6 ${className}`}>
      <header className='space-y-1 sm:space-y-1.5'>
        <div className='flex items-center gap-2 text-gold-deep'>
          <BespokeLotusIcon className='w-3.5 h-3.5 text-gold' />
          <p className='text-xs font-semibold uppercase tracking-widest text-gold-deep'>
            Before You Go
          </p>
        </div>
        <h2 className='font-serif text-2xl md:text-3xl lg:text-4xl font-normal text-ink tracking-tight leading-tight -ml-[2px]'>
          Important Information
        </h2>
        <p className='text-[15px] sm:text-base text-ink/75 leading-relaxed font-light max-w-2xl'>
          Essential preparation, packing notes, and practical guidance for a seamless experience.
        </p>
      </header>

      <div className='rounded-2xl border border-line bg-paper/60 p-5 sm:p-7'>
        <ul className='space-y-3 sm:space-y-3.5 divide-y divide-line/60'>
          {rules.map((rule, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-3 sm:gap-3.5 group ${
                idx > 0 ? 'pt-3 sm:pt-3.5' : ''
              }`}
            >
              <div className='w-5 h-5 rounded-full bg-gold/15 border border-gold/30 text-gold-deep flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-gold group-hover:text-ink transition-colors duration-200'>
                <CheckIcon className='w-3 h-3' />
              </div>
              <p className='text-[15px] sm:text-base text-ink/80 leading-relaxed font-light'>
                {rule}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
