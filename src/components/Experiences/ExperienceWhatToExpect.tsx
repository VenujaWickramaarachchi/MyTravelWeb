import type { Experience } from '@/types/experience'
import { BespokeLotusIcon } from '@/components/Shared/CardIcons'
import { parseEditorialList } from '@/lib/utils/parse-list'

interface Props {
  experience: Experience
  className?: string
}

export default function ExperienceWhatToExpect({
  experience,
  className = '',
}: Props) {
  if (!experience.whatToExpect) {
    return null
  }

  const steps = parseEditorialList(experience.whatToExpect)

  return (
    <section className={`space-y-4 sm:space-y-6 ${className}`}>
      <header className='space-y-1 sm:space-y-1.5'>
        <div className='flex items-center gap-2 text-gold-deep'>
          <BespokeLotusIcon className='w-3.5 h-3.5 text-gold' />
          <p className='text-xs font-semibold uppercase tracking-widest text-gold-deep'>
            The Encounter
          </p>
        </div>
        <h2 className='font-serif text-2xl md:text-3xl lg:text-4xl font-normal text-ink tracking-tight leading-tight -ml-[2px]'>
          What to Expect
        </h2>
      </header>

      {steps.length > 1 ? (
        <div className='rounded-2xl border border-line bg-paper/60 p-5 sm:p-7'>
          <ol className='space-y-3 sm:space-y-4 divide-y divide-line/60'>
            {steps.map((step, idx) => (
              <li
                key={idx}
                className={`flex items-start gap-3 sm:gap-4 group ${
                  idx > 0 ? 'pt-3 sm:pt-4' : ''
                }`}
              >
                <span className='w-6 h-6 rounded-full bg-violet/10 border border-violet/25 text-violet text-xs font-mono font-medium flex items-center justify-center flex-shrink-0 mt-0.5'>
                  {idx + 1}
                </span>
                <p className='text-[15px] sm:text-base text-ink/80 leading-relaxed font-light'>
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <div
          className='prose-editorial text-[15px] sm:text-base text-ink/80 leading-relaxed font-light [&>p]:mb-2.5 [&>p:last-child]:mb-0'
          dangerouslySetInnerHTML={{
            __html: experience.whatToExpect,
          }}
        />
      )}
    </section>
  )
}
