import Image from 'next/image'
import type { OurStory } from '@/types/our-story'

interface OurStoryHeroProps {
  data: OurStory
}

export default function OurStoryHero({ data }: OurStoryHeroProps) {
  return (
    <section className='relative overflow-hidden bg-[#321259] text-[#FAF9F6] py-24 sm:py-32 lg:py-40'>
      {data.heroImage?.url && (
        <div className='absolute inset-0 z-0 pointer-events-none'>
          <Image
            src={data.heroImage.url}
            alt={data.heroImage.alt || data.heroTitle}
            fill
            priority
            sizes='100vw'
            quality={90}
            className='object-cover object-center'
          />
          {/* Subtle dark scrim purely for crisp text legibility — no heavy violet wash */}
          <div className='absolute inset-0 bg-black/40' aria-hidden='true' />
        </div>
      )}

      <div className='relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5'>
        <p className='text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF37]'>
          The Viora Lanka Story
        </p>

        <h1 className='font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-white tracking-tight leading-[1.08]'>
          {data.heroTitle}
        </h1>

        {data.heroSubtitle && (
          <p className='text-base sm:text-lg md:text-xl text-[#FAF9F6]/90 max-w-2xl mx-auto font-light leading-relaxed'>
            {data.heroSubtitle}
          </p>
        )}
      </div>
    </section>
  )
}
