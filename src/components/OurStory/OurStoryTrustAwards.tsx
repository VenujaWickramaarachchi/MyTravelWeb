import Image from 'next/image'
import type { TrustAward } from '@/types/trust-award'

interface OurStoryTrustAwardsProps {
  trustAwards: TrustAward[]
}

export default function OurStoryTrustAwards({
  trustAwards,
}: OurStoryTrustAwardsProps) {
  if (!trustAwards || trustAwards.length === 0) {
    return null
  }

  return (
    <section className='bg-[#FAF9F6] py-20 lg:py-28'>
      <div className='max-w-5xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='max-w-2xl mx-auto text-center mb-12 lg:mb-14 space-y-3'>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A24A]'>
            Trust &amp; Recognition
          </p>

          <h2 className='font-serif text-3xl sm:text-4xl font-normal text-[#321259] leading-[1.15] tracking-tight'>
            Recognised for <em className='italic font-normal'>What We Do</em>
          </h2>

          <p className='text-sm sm:text-base text-[#321259]/75 font-light leading-relaxed'>
            Our commitment to thoughtful travel, genuine hospitality, and meaningful experiences is reflected in the recognition we have received from trusted organisations.
          </p>
        </div>

        <div className='flex flex-wrap justify-center items-center gap-10'>
          {trustAwards.map((award) => {
            const label = award.name || award.title

            return (
              <article
                key={award.id}
                className='text-center max-w-[240px] space-y-2.5'
              >
                {award.logo?.url ? (
                  <div className='h-18 flex items-center justify-center'>
                    <Image
                      src={award.logo.url}
                      alt={label}
                      width={160}
                      height={64}
                      className='max-h-16 max-w-[160px] w-auto h-auto object-contain'
                    />
                  </div>
                ) : (
                  <div className='h-14 flex items-center justify-center'>
                    <span className='font-serif text-lg text-[#321259]'>
                      {label}
                    </span>
                  </div>
                )}

                <h3 className='font-serif text-lg text-[#321259] font-normal'>
                  {label}
                </h3>

                {award.issuingOrganization && (
                  <p className='text-xs text-[#321259]/65 font-light'>
                    {award.issuingOrganization}
                  </p>
                )}

                {award.awardType && (
                  <p className='text-[10px] uppercase tracking-[0.18em] font-semibold text-[#C8A24A]'>
                    {award.awardType}
                  </p>
                )}

                {award.websiteUrl && (
                  <div className='pt-1'>
                    <a
                      href={award.websiteUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#431975] hover:text-[#C8A24A] transition-colors'
                    >
                      <span>View Recognition</span>
                      <span aria-hidden='true'>→</span>
                    </a>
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
