import Image from 'next/image'
import type { MediaImage } from '@/types/media-image'

interface OurStoryStoryProps {
  title: string
  content: string
  image: MediaImage | null
}

export default function OurStoryStory({
  title,
  content,
  image,
}: OurStoryStoryProps) {
  const paragraphs = content
    ? content
        .split('\n')
        .map((p) => p.trim())
        .filter(Boolean)
    : []

  if (!title && paragraphs.length === 0 && !image?.url) {
    return null
  }

  return (
    <section className='bg-[#FFFFFF] py-20 lg:py-28'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div
          className={`grid grid-cols-1 gap-12 items-center ${
            image?.url ? 'lg:grid-cols-12' : 'max-w-3xl mx-auto'
          }`}
        >
          {/* Left Narrative (6 cols) */}
          <div className={image?.url ? 'lg:col-span-6 space-y-6' : 'space-y-6'}>
            <div className='space-y-3'>
              <p className='text-xs uppercase tracking-[0.2em] font-semibold text-[#C8A24A]'>
                The Journey
              </p>
              <h2 className='font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#321259] leading-[1.15] tracking-tight'>
                {title || 'Our Story'}
              </h2>
            </div>

            <div className='space-y-5 text-[#321259]/80 text-base sm:text-lg leading-relaxed font-light'>
              {paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'text-lg sm:text-xl text-[#321259] font-normal leading-relaxed'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Right Editorial Portrait Composition (6 cols) */}
          {image?.url && (
            <div className='lg:col-span-6'>
              <div className='relative aspect-[4/5] max-w-lg mx-auto lg:max-w-none overflow-hidden rounded-2xl bg-[#431975]/5 shadow-[0_24px_60px_-15px_rgba(50,18,89,0.16)]'>
                <Image
                  src={image.url}
                  alt={image.alt || title || 'Viora Lanka Story'}
                  fill
                  sizes='(max-width: 1024px) 100vw, 50vw'
                  quality={90}
                  className='object-cover object-center'
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
