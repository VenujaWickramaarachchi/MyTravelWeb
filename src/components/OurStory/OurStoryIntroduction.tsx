import CulturalWatermark from '@/components/Shared/CulturalWatermark'

interface OurStoryIntroductionProps {
  content: string
}

function formatManifestoQuote(raw: string): string {
  const cleaned = raw.trim()
  if (!cleaned) return ''
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1)
}

export default function OurStoryIntroduction({
  content,
}: OurStoryIntroductionProps) {
  const quoteText = formatManifestoQuote(content || '')
  if (!quoteText) return null

  return (
    <section className='relative overflow-hidden bg-[#FAF9F6] py-20 lg:py-28'>
      <CulturalWatermark
        src='/watermarks/kandyan-dancer.png'
        variant='light'
        className='-right-12 bottom-0 w-72 lg:w-96 hidden md:block !opacity-[0.05]'
      />

      <div className='relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6'>
        <p className='text-xs uppercase tracking-[0.2em] font-semibold text-[#C8A24A]'>
          The Way Through the Island
        </p>

        <blockquote className='font-serif text-xl sm:text-2xl md:text-3xl font-normal text-[#321259] leading-[1.5] tracking-tight'>
          &ldquo;{quoteText}&rdquo;
        </blockquote>
      </div>
    </section>
  )
}
