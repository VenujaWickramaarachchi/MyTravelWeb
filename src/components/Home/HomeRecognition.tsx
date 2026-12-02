import Image from 'next/image'
import type { Partner } from '@/types/partner'
import type { TrustAward } from '@/types/trust-award'

interface HomeRecognitionProps {
  partners: Partner[]
  trustAwards: TrustAward[]
}

export default function HomeRecognition({
  partners,
  trustAwards,
}: HomeRecognitionProps) {
  const hasPartners = Boolean(partners && partners.length > 0)
  const hasAwards = Boolean(trustAwards && trustAwards.length > 0)

  if (!hasPartners && !hasAwards) {
    return null
  }

  return (
    <section className='bg-[#FFFFFF] py-16 lg:py-20'>
      <div className='max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10'>
        <div className='space-y-2.5'>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A24A]'>
            Partners &amp; Recognition
          </p>
          <h2 className='font-serif text-2xl sm:text-3xl font-normal text-[#1A102B]'>
            Trusted Across <em className='italic font-normal'>Sri Lanka</em>
          </h2>
        </div>

        <div className='flex flex-wrap items-center justify-center gap-x-12 gap-y-8'>
          {partners.map((partner) => (
            <div
              key={`partner-${partner.id}`}
              className='flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity duration-300'
            >
              {partner.partnerLogo?.url ? (
                <Image
                  src={partner.partnerLogo.url}
                  alt={partner.partnerName}
                  width={150}
                  height={56}
                  className='max-w-[150px] max-h-14 w-auto h-auto object-contain'
                />
              ) : (
                <span className='font-serif text-base text-[#1A102B]/75'>
                  {partner.partnerName}
                </span>
              )}
            </div>
          ))}

          {trustAwards.map((award) => (
            <div
              key={`award-${award.id}`}
              className='flex flex-col items-center justify-center gap-1.5 opacity-85 hover:opacity-100 transition-opacity duration-300'
            >
              {award.logo?.url ? (
                <Image
                  src={award.logo.url}
                  alt={award.name || award.title}
                  width={140}
                  height={56}
                  className='max-w-[140px] max-h-14 w-auto h-auto object-contain'
                />
              ) : (
                <span className='font-serif text-base text-[#1A102B]/80'>
                  {award.name || award.title}
                </span>
              )}
              {award.issuingOrganization && (
                <span className='text-[10px] uppercase tracking-[0.16em] text-[#1A102B]/55'>
                  {award.issuingOrganization}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

