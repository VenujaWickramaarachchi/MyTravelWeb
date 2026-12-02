import Image from 'next/image'
import Link from 'next/link'
import type { TeamMember } from '@/types/team-member'

interface HomeTeamProps {
  teamMembers: TeamMember[]
}

function getFounderNote(member: TeamMember): string {
  const bio = (member.shortBio || member.fullBiography || '')
    .replace(/<[^>]*>?/gm, '')
    .trim()

  if (bio) {
    return bio
  }

  return 'Every journey through Sri Lanka deserves unhurried presence, quiet authenticity, and care that feels personal. Born from a deep love for the island’s landscapes and heritage, Viora Lanka crafts private itineraries that honour your pace and leave a lasting impression.'
}

export default function HomeTeam({ teamMembers }: HomeTeamProps) {
  if (!teamMembers || teamMembers.length === 0) {
    return null
  }

  // Single team member: 50/50 Editorial Split Layout (Portrait Left + Welcome Note Right)
  if (teamMembers.length === 1) {
    const founder = teamMembers[0]
    const welcomeNote = getFounderNote(founder)

    return (
      <section className='bg-[#FAF9F6] py-20 lg:py-28'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center'>
            {/* Portrait Left (50% on desktop) */}
            <div className='lg:col-span-6'>
              <div className='relative aspect-[4/5] max-w-lg mx-auto lg:max-w-none overflow-hidden rounded-2xl bg-[#1A102B]/5'>
                {founder.profileImage?.url ? (
                  <Image
                    src={founder.profileImage.url}
                    alt={founder.fullName}
                    fill
                    sizes='(max-width: 1024px) 100vw, 50vw'
                    className='object-cover object-[center_20%]'
                  />
                ) : (
                  <div className='w-full h-full flex items-center justify-center text-lg text-[#1A102B]/50 font-serif'>
                    {founder.fullName}
                  </div>
                )}
              </div>
            </div>

            {/* Founder's Welcome Note Right (50% on desktop) */}
            <div className='lg:col-span-6 space-y-6 lg:pl-4'>
              <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A24A]'>
                A Personal Note
              </p>

              <h2 className='font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A102B] leading-[1.15] tracking-tight'>
                Guided by <em className='italic font-normal'>Island Roots</em>
              </h2>

              <blockquote className='font-serif text-lg sm:text-xl text-[#1A102B]/80 italic leading-relaxed font-light'>
                &ldquo;{welcomeNote}&rdquo;
              </blockquote>

              <div className='pt-2 space-y-1'>
                <h3 className='font-serif text-xl sm:text-2xl font-normal text-[#1A102B]'>
                  {founder.fullName}
                </h3>
                {founder.position && (
                  <p className='text-xs uppercase tracking-[0.2em] font-semibold text-[#C8A24A]'>
                    {founder.position}
                  </p>
                )}
              </div>

              <div className='pt-2'>
                <Link
                  href='/our-story'
                  className='inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#1A102B] hover:text-[#C8A24A] transition-colors'
                >
                  <span>Read Our Story</span>
                  <span aria-hidden='true'>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Multiple team members: Graceful Multi-Column Editorial Grid
  return (
    <section className='bg-[#FAF9F6] py-20 lg:py-28'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-14 gap-6'>
          <div className='max-w-2xl space-y-3'>
            <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A24A]'>
              The People Behind Your Journey
            </p>
            <h2 className='font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A102B] leading-[1.15] tracking-tight'>
              Meet <em className='italic font-normal'>Our Specialists</em>
            </h2>
            <p className='text-sm sm:text-base text-[#1A102B]/70 font-light leading-relaxed'>
              Local knowledge, genuine hospitality, and a passion for Sri Lanka guide every journey we create.
            </p>
          </div>

          <Link
            href='/our-story'
            className='inline-flex items-center gap-2 text-xs font-semibold text-[#1A102B] hover:text-[#C8A24A] uppercase tracking-[0.18em] transition-colors'
          >
            <span>Read Our Story</span>
            <span aria-hidden='true'>→</span>
          </Link>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          {teamMembers.slice(0, 4).map((member) => (
            <article key={member.id} className='group text-left'>
              <div className='relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#1A102B]/5 mb-5'>
                {member.profileImage?.url ? (
                  <Image
                    src={member.profileImage.url}
                    alt={member.fullName}
                    fill
                    sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
                    className='object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-105'
                  />
                ) : (
                  <div className='w-full h-full flex items-center justify-center text-sm text-[#1A102B]/50 font-serif'>
                    <span>{member.fullName}</span>
                  </div>
                )}
              </div>

              <h3 className='font-serif text-xl text-[#1A102B] font-normal leading-tight group-hover:text-[#2A1845] transition-colors'>
                {member.fullName}
              </h3>

              {member.position && (
                <p className='mt-1.5 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#C8A24A]'>
                  {member.position}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
