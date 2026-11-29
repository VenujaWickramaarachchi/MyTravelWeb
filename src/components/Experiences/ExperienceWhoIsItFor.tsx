import type { Experience } from '@/types/experience'
import { BespokeLotusIcon } from '@/components/Shared/CardIcons'

interface Props {
  experience: Experience
  className?: string
}

export default function ExperienceWhoIsItFor({
  experience,
  className = '',
}: Props) {
  if (!experience.whoIsItFor) {
    return null
  }

  return (
    <section className={`space-y-4 sm:space-y-6 ${className}`}>
      <header className='space-y-1 sm:space-y-1.5'>
        <div className='flex items-center gap-2 text-gold-deep'>
          <BespokeLotusIcon className='w-3.5 h-3.5 text-gold' />
          <p className='text-xs font-semibold uppercase tracking-widest text-gold-deep'>
            Traveller Suitability
          </p>
        </div>
        <h2 className='font-serif text-2xl md:text-3xl lg:text-4xl font-normal text-ink tracking-tight leading-tight -ml-[2px]'>
          Who Is It For?
        </h2>
      </header>

      <div className='rounded-2xl border border-line bg-ivory/50 p-5 sm:p-7'>
        <div
          className='prose-editorial text-[15px] sm:text-base text-ink/80 leading-relaxed font-light [&>p]:mb-2.5 [&>p:last-child]:mb-0'
          dangerouslySetInnerHTML={{
            __html: experience.whoIsItFor,
          }}
        />
      </div>
    </section>
  )
}
