import Breadcrumbs from '@/components/Shared/Breadcrumbs'
import OurStoryHero from '@/components/OurStory/OurStoryHero'
import OurStoryIntroduction from '@/components/OurStory/OurStoryIntroduction'
import OurStoryStory from '@/components/OurStory/OurStoryStory'
import OurStoryPhilosophy from '@/components/OurStory/OurStoryPhilosophy'
import OurStoryCTA from '@/components/OurStory/OurStoryCTA'
import OurStoryTeam from '@/components/OurStory/OurStoryTeam'
import OurStoryTrustAwards from '@/components/OurStory/OurStoryTrustAwards'

import { getOurStory } from '@/lib/api/our-story'
import { getTeamMembers } from '@/lib/api/team-member'
import { getTrustAwards } from '@/lib/api/trust-award'

import { generateSEO } from '@/lib/seo'

import AEOContent from '@/components/SEO/AEOContent'
import AEOAnswerSchema from '@/components/SEO/AEOAnswerSchema'

export async function generateMetadata() {
  const ourStory = await getOurStory()

  if (!ourStory) {
    return {}
  }

  return generateSEO({
    seoTitle: ourStory.seoTitle || ourStory.title,
    metaDescription: ourStory.metaDescription,
    canonicalUrl: ourStory.canonicalUrl,
    noIndex: ourStory.noIndex,
    ogTitle: ourStory.ogTitle,
    ogDescription: ourStory.ogDescription,
    socialImage: ourStory.socialImage,
  })
}

export default async function OurStoryPage() {
  const [ourStory, teamMembers, trustAwards] = await Promise.all([
    getOurStory(),
    getTeamMembers(),
    getTrustAwards(),
  ])

  if (!ourStory) {
    return (
      <main className='min-h-screen bg-[#FAF9F6] flex items-center justify-center py-24'>
        <section className='text-center px-6'>
          <h1 className='text-3xl font-serif font-normal text-[#321259] mb-4'>
            Our Story
          </h1>
          <p className='text-[#321259]/70'>
            Our Story content is currently unavailable.
          </p>
        </section>
      </main>
    )
  }

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Our Story', href: '/our-story' },
  ]

  return (
    <main className='min-h-screen bg-[#FAF9F6] text-[#321259]'>
      <AEOAnswerSchema data={ourStory} />

      {/* 1. About Hero Banner */}
      <OurStoryHero data={ourStory} />

      {/* Understated Breadcrumb on #FAF9F6 */}
      <div className='bg-[#FAF9F6]'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4'>
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      {/* 2. Editorial Manifesto / Pull-Quote Band (#FAF9F6) */}
      <OurStoryIntroduction content={ourStory.introduction} />

      {/* 3. Chapter I — Our Story (12-Column Asymmetric Layout on #FFFFFF) */}
      <OurStoryStory
        title={ourStory.storyTitle}
        content={ourStory.storyContent}
        image={ourStory.storyImage}
      />

      {/* 4. Chapter II — Brand Philosophy & Pillars (Full-Bleed #431975) */}
      <OurStoryPhilosophy
        philosophyTitle={ourStory.philosophyTitle}
        philosophyContent={ourStory.philosophyContent}
        whyChooseUsTitle={ourStory.whyChooseUsTitle}
        whyChooseUsContent={ourStory.whyChooseUsContent}
        approachTitle={ourStory.approachTitle}
        approachContent={ourStory.approachContent}
      />

      {/* 5. Meet Our Team (Compact Balanced Grid on #FFFFFF) */}
      {/* <OurStoryTeam teamMembers={teamMembers} /> */}

      {/* 6. Recognised for What We Do (Borderless Trust Showcase on #FAF9F6) */}
      {/* <OurStoryTrustAwards trustAwards={trustAwards} /> */}

      <div className='sr-only' aria-hidden='true'>
        <AEOContent data={ourStory} />
      </div>

      {/* 7. Final CTA Banner (#431975) */}
      <OurStoryCTA data={ourStory} />
    </main>
  )
}
