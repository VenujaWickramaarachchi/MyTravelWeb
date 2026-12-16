import Image from 'next/image'
import Link from 'next/link'
import type { TeamMember } from '@/types/team-member'

interface HomeTeamProps {
  teamMembers: TeamMember[]
}

export default function HomeTeam({ teamMembers }: HomeTeamProps) {
  if (!teamMembers || teamMembers.length === 0) {
    return null
  }

  return (
    <section className='bg-[#FAF9F6] py-20 lg:py-28'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex flex-col md:flex-row md:items-end justify-between mb-10 lg:mb-12 gap-6'>
          <div className='max-w-2xl space-y-3'>
            <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A24A]'>
              The People Behind Your Journey
            </p>
            <h2 className='font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#321259] leading-[1.15] tracking-tight'>
              Meet <em className='italic font-normal'>Our Team</em>
            </h2>
            <p className='text-sm sm:text-base text-[#321259]/75 font-light leading-relaxed'>
              Local knowledge, genuine hospitality, and a passion for Sri Lanka guide every journey we create.
            </p>
          </div>

          <Link
            href='/our-story'
            className='hidden md:inline-flex items-center gap-2 text-xs font-semibold text-[#431975] hover:text-[#5A2499] uppercase tracking-[0.18em] transition-colors shrink-0'
          >
            <span>Read Our Story</span>
            <span aria-hidden='true'>→</span>
          </Link>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
          {teamMembers.slice(0, 4).map((member) => (
            <article
              key={member.id}
              className='group text-left max-w-[280px] w-full mx-auto sm:mx-0'
            >
              <div className='relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#431975]/10 mb-4'>
                {member.profileImage?.url ? (
                  <Image
                    src={member.profileImage.url}
                    alt={member.fullName}
                    fill
                    sizes='(max-width: 640px) 280px, (max-width: 1024px) 33vw, 280px'
                    className='object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-105'
                  />
                ) : (
                  <div className='w-full h-full bg-gradient-to-br from-[#431975] to-[#260D45] flex items-center justify-center p-6 text-center text-sm text-[#FAF9F6]/85 font-serif'>
                    <span>{member.fullName}</span>
                  </div>
                )}
              </div>

              <h3 className='font-serif text-lg sm:text-xl text-[#321259] font-normal leading-snug group-hover:text-[#5A2499] transition-colors'>
                {member.fullName}
              </h3>

              {member.position && (
                <p className='mt-1 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#C8A24A]'>
                  {member.position}
                </p>
              )}
            </article>
          ))}
        </div>

        <div className='mt-10 text-center md:hidden'>
          <Link
            href='/our-story'
            className='inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#431975] hover:bg-[#5A2499] text-[#FAF9F6] text-xs uppercase tracking-[0.16em] font-semibold transition-colors'
          >
            <span>Read Our Story</span>
            <span aria-hidden='true'>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
