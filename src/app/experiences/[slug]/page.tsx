import { notFound } from 'next/navigation'
import { getExperience } from '@/lib/wordpress'

import ExperienceHeroGrid from '@/components/Experiences/ExperienceHeroGrid'
import ExperienceHeader from '@/components/Experiences/ExperienceHeader'
import ExperienceSidebar from '@/components/Experiences/ExperienceSidebar'
import ExperienceOverview from '@/components/Experiences/ExperienceOverview'
import ExperienceHighlights from '@/components/Experiences/ExperienceHighlights'
import ExperienceWhatToExpect from '@/components/Experiences/ExperienceWhatToExpect'
import ExperienceWhoIsItFor from '@/components/Experiences/ExperienceWhoIsItFor'
import ExperienceImportantInformation from '@/components/Experiences/ExperienceImportantInformation'
import ExperienceAccordionFAQs from '@/components/Experiences/ExperienceAccordionFAQs'
import ExperienceRelatedTours from '@/components/Experiences/ExperienceRelatedTours'
import ExperienceDestinations from '@/components/Experiences/ExperienceDestinations'

import { generateSEO } from '@/lib/seo'
import AEOAnswerSchema from '@/components/SEO/AEOAnswerSchema'
import AEOContent from '@/components/SEO/AEOContent'
import BreadcrumbSchema from '@/components/SEO/BreadCrumbSchema'
import { createBreadcrumbs } from '@/lib/breadcrumbs'

interface ExperiencePageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const experience = await getExperience(slug)

  if (!experience) {
    return {}
  }

  return generateSEO({
    seoTitle: experience.seoTitle || experience.title,
    metaDescription: experience.metaDescription,
    canonicalUrl: experience.canonicalUrl,
    noIndex: experience.noIndex,
    ogTitle: experience.ogTitle,
    ogDescription: experience.ogDescription,
    socialImage: experience.socialImage,
  })
}

export default async function ExperiencePage({ params }: ExperiencePageProps) {
  const { slug } = await params

  const experience = await getExperience(slug)

  if (!experience) {
    notFound()
  }

  const breadcrumbItems = createBreadcrumbs(
    'Experiences',
    'experiences',
    experience.breadcrumbLabel || experience.title,
  )

  return (
    <main className='pb-24 bg-page text-ink'>
      {/* Search Engine & Answer Engine Schemas */}
      <AEOAnswerSchema data={experience} />
      <BreadcrumbSchema items={breadcrumbItems} />

      {/* ==============================================================
          1. TOP HERO SECTION: High-End Masonry Image Grid
          ============================================================== */}
      <ExperienceHeroGrid experience={experience} />

      {/* Main Page Container */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* ==============================================================
            2. EXPERIENCE HEADER & QUICK FACTS ROW
            ============================================================== */}
        <ExperienceHeader
          experience={experience}
          breadcrumbItems={breadcrumbItems}
        />

        {/* ==============================================================
            3. TABLET & MOBILE TOP ACTION CARD (< 1024px)
            ============================================================== */}
        <ExperienceSidebar
          experience={experience}
          tours={experience.relationships.relatedTours}
          mode='tablet-banner'
        />

        {/* ==============================================================
            4. TWO-COLUMN DESKTOP ARCHITECTURE (70 / 30 Split)
            ============================================================== */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 xl:gap-16 items-start mt-6 sm:mt-10 lg:mt-12'>
          {/* Main Left Column (~70% width, 8 of 12 columns) */}
          <div className='lg:col-span-8 space-y-8 sm:space-y-12 lg:space-y-16 min-w-0'>
            <ExperienceOverview experience={experience} />

            <ExperienceHighlights experience={experience} />

            <ExperienceWhatToExpect experience={experience} />

            <ExperienceWhoIsItFor experience={experience} />

            <ExperienceImportantInformation experience={experience} />

            <ExperienceAccordionFAQs
              content={experience.faqContent}
              experienceTitle={experience.title}
            />

            {/* Machine-Readable Semantic Content for Search Engines */}
            <div className='sr-only' aria-hidden='true'>
              <AEOContent data={experience} />
            </div>
          </div>

          {/* Right Column: Sticky Sidebar (~30% width, 4 cols, Desktop 1024px+) */}
          <div className='hidden lg:block lg:col-span-4 sticky top-24'>
            <ExperienceSidebar
              experience={experience}
              tours={experience.relationships.relatedTours}
              mode='sticky'
            />
          </div>
        </div>
      </div>

      {/* ==============================================================
          5. FULL-WIDTH RELATIONSHIP SHOWCASES
          ============================================================== */}
      <div className='mt-12 sm:mt-20 lg:mt-24 space-y-12 sm:space-y-20 lg:space-y-24'>
        <ExperienceRelatedTours
          tours={experience.relationships.relatedTours}
          experienceTitle={experience.title}
        />

        <ExperienceDestinations
          destinations={experience.relationships.destinations}
          experienceTitle={experience.title}
        />
      </div>
    </main>
  )
}
