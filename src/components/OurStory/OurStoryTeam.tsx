import Image from 'next/image'
import type { TeamMember } from '@/types/team-member'

interface OurStoryTeamProps {
  teamMembers: TeamMember[]
}

export default function OurStoryTeam({ teamMembers }: OurStoryTeamProps) {
  if (!teamMembers || teamMembers.length === 0) {
    return null
  }

  const isSingleMember = teamMembers.length === 1

  return (
    <section className='bg-[#FFFFFF] py-20 lg:py-28'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='max-w-2xl mx-auto text-center mb-12 lg:mb-14 space-y-3'>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A24A]'>
            The People Behind Viora Lanka
          </p>

          <h2 className='font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#321259] leading-[1.15] tracking-tight'>
            Meet Our <em className='italic font-normal'>Team</em>
          </h2>

          <p className='text-sm sm:text-base text-[#321259]/75 font-light leading-relaxed'>
            Our team brings together local knowledge, genuine hospitality, and a passion for creating meaningful journeys across Sri Lanka.
          </p>
        </div>

        <div
          className={
            isSingleMember
              ? 'flex justify-center'
              : 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center'
          }
        >
          {teamMembers.map((member) => (
            <article
              key={member.id}
              className='group text-center max-w-[280px] w-full'
            >
              <div className='relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#431975]/10 mb-4'>
                {member.profileImage?.url ? (
                  <Image
                    src={member.profileImage.url}
                    alt={member.fullName}
                    fill
                    sizes='280px'
                    className='object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-105'
                  />
                ) : (
                  <div className='w-full h-full bg-gradient-to-br from-[#431975] to-[#260D45] flex items-center justify-center p-6 text-sm text-[#FAF9F6]/85 font-serif'>
                    <span>{member.fullName}</span>
                  </div>
                )}
              </div>

              <h3 className='font-serif text-lg sm:text-xl text-[#321259] font-normal leading-snug'>
                {member.fullName}
              </h3>

              {member.position && (
                <p className='mt-1 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#C8A24A]'>
                  {member.position}
                </p>
              )}

              {member.shortBio && (
                <p className='mt-2.5 text-sm text-[#321259]/70 font-light leading-relaxed'>
                  {member.shortBio}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
