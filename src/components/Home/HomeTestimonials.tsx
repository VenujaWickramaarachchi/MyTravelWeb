'use client'

import { useState } from 'react'
import Image from 'next/image'
import type { Testimonial } from '@/types/testimonials'
import CulturalWatermark from '@/components/Shared/CulturalWatermark'

interface HomeTestimonialsProps {
  testimonials: Testimonial[]
}

export default function HomeTestimonials({
  testimonials,
}: HomeTestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (!testimonials || testimonials.length === 0) {
    return null
  }

  const total = testimonials.length
  const safeIndex = Math.min(activeIndex, total - 1)
  const active = testimonials[safeIndex]

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total)
  }

  return (
    <section className='relative overflow-hidden bg-[#FAF9F6] py-20 lg:py-28'>
      <CulturalWatermark
        src='/watermarks/yak-bera.png'
        variant='light'
        className='-left-12 top-1/2 -translate-y-1/2 w-64 lg:w-80 hidden md:block'
      />

      <div className='relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A24A] mb-4'>
          Guest Reflections
        </p>

        <h2 className='font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#321259] leading-[1.15] tracking-tight mb-10 sm:mb-12'>
          What Our <em className='italic font-normal'>Travellers Say</em>
        </h2>

        {/* Editorial Spotlight */}
        <article className='space-y-8'>
          {active.rating !== null && (
            <div
              className='flex items-center justify-center gap-1.5 text-[#C8A24A]'
              aria-label={`Rating: ${active.rating} out of 5`}
            >
              {Array.from({
                length: Math.min(5, Math.max(1, active.rating || 5)),
              }).map((_, index) => (
                <svg
                  key={index}
                  className='w-4 h-4 fill-[#C8A24A] text-[#C8A24A]'
                  viewBox='0 0 20 20'
                  aria-hidden='true'
                >
                  <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
                </svg>
              ))}
            </div>
          )}

          {active.testimonialText && (
            <blockquote className='font-serif text-xl sm:text-2xl lg:text-[2rem] text-[#321259] font-normal italic leading-[1.45] tracking-tight'>
              &ldquo;{active.testimonialText}&rdquo;
            </blockquote>
          )}

          <div className='flex flex-col items-center gap-3 pt-2'>
            {active.customerImage?.url && (
              <div className='relative w-14 h-14 rounded-full overflow-hidden bg-[#431975]/10'>
                <Image
                  src={active.customerImage.url}
                  alt={active.customerName}
                  fill
                  sizes='56px'
                  className='object-cover'
                />
              </div>
            )}

            <div>
              <p className='text-sm font-semibold uppercase tracking-[0.16em] text-[#321259]'>
                {active.customerName}
              </p>
              {active.customerCountry && (
                <p className='text-xs text-[#321259]/65 font-light mt-1'>
                  {active.customerCountry}
                </p>
              )}
            </div>
          </div>
        </article>

        {/* Graceful Controls when more than 1 testimonial exists */}
        {total > 1 && (
          <div className='mt-10 flex items-center justify-center gap-5'>
            <button
              type='button'
              onClick={handlePrev}
              aria-label='Previous testimonial'
              className='flex h-10 w-10 items-center justify-center rounded-full bg-[#431975]/8 text-[#431975] hover:bg-[#5A2499] hover:text-[#FAF9F6] transition-colors cursor-pointer'
            >
              <span aria-hidden='true' className='text-sm'>
                ←
              </span>
            </button>

            <div className='flex items-center gap-2'>
              {testimonials.map((t, idx) => (
                <button
                  key={t.id}
                  type='button'
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View reflection ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === safeIndex
                      ? 'w-7 bg-[#C8A24A]'
                      : 'w-2 bg-[#431975]/20 hover:bg-[#5A2499]/40'
                  }`}
                />
              ))}
            </div>

            <button
              type='button'
              onClick={handleNext}
              aria-label='Next testimonial'
              className='flex h-10 w-10 items-center justify-center rounded-full bg-[#431975]/8 text-[#431975] hover:bg-[#5A2499] hover:text-[#FAF9F6] transition-colors cursor-pointer'
            >
              <span aria-hidden='true' className='text-sm'>
                →
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
