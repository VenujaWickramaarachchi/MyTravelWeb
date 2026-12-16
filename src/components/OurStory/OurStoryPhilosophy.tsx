import CulturalWatermark from '@/components/Shared/CulturalWatermark'

interface PillarSource {
  label: string
  title?: string
  content?: string
}

interface OurStoryPhilosophyProps {
  philosophyTitle?: string
  philosophyContent?: string
  whyChooseUsTitle?: string
  whyChooseUsContent?: string
  approachTitle?: string
  approachContent?: string
}

function splitParagraphs(text?: string): string[] {
  if (!text) return []
  return text
    .split('\n')
    .map((p) => p.trim())
    .filter(Boolean)
}

export default function OurStoryPhilosophy({
  philosophyTitle,
  philosophyContent,
  whyChooseUsTitle,
  whyChooseUsContent,
  approachTitle,
  approachContent,
}: OurStoryPhilosophyProps) {
  const pillars: PillarSource[] = [
    {
      label: '01 · Authentic Island Access',
      title: philosophyTitle || 'Travel With Meaning',
      content: philosophyContent,
    },
    {
      label: '02 · Unhurried, Bespoke Pacing',
      title: whyChooseUsTitle || 'Why Travel With Viora Lanka?',
      content: whyChooseUsContent,
    },
    {
      label: '03 · Genuine Local Stewardship',
      title: approachTitle || 'Our Approach',
      content: approachContent,
    },
  ].filter((pillar) => Boolean(pillar.title || pillar.content))

  if (pillars.length === 0) return null

  return (
    <section className='relative overflow-hidden bg-[#431975] text-[#FAF9F6] py-20 lg:py-28'>
      <CulturalWatermark
        src='/watermarks/yak-bera.png'
        variant='violet'
        className='-left-12 top-1/2 -translate-y-1/2 w-64 lg:w-80 hidden md:block !opacity-[0.06]'
      />

      <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Centered Editorial Intro */}
        <div className='max-w-2xl mx-auto text-center mb-14 lg:mb-16 space-y-4'>
          <p className='text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF37]'>
            Our Philosophy
          </p>
          <h2 className='font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-[1.15] tracking-tight'>
            Crafted With <em className='italic font-normal'>Heart</em> &amp; Heritage
          </h2>
          <p className='text-sm sm:text-base text-[#FAF9F6]/80 font-light leading-relaxed'>
            Every journey is shaped by local insight, thoughtful pacing, and a quiet devotion to Sri Lanka&apos;s living culture.
          </p>
        </div>

        {/* Borderless 3-Column Pillar Grid */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12'>
          {pillars.map((pillar) => {
            const paragraphs = splitParagraphs(pillar.content)

            return (
              <article key={pillar.label} className='space-y-4'>
                <p className='text-[11px] uppercase tracking-[0.2em] font-semibold text-[#D4AF37]'>
                  {pillar.label}
                </p>

                {pillar.title && (
                  <h3 className='font-serif text-2xl font-normal text-white leading-snug'>
                    {pillar.title}
                  </h3>
                )}

                {paragraphs.length > 0 && (
                  <div className='space-y-3 text-sm sm:text-[15px] text-[#FAF9F6]/80 font-light leading-relaxed'>
                    {paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

