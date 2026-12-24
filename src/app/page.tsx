import Link from 'next/link'

export const dynamic = 'force-dynamic'

import { getDestinations } from '@/lib/api/destination'
import { getTours } from '@/lib/api/tour'
import { getExperiences } from '@/lib/api/experience'
import { getItineraries } from '@/lib/api/itinerary'
import { getTravelGuides } from '@/lib/api/travel-guide'
import { getTestimonials } from '@/lib/api/testimonials'
import { getPartners } from '@/lib/api/partner'
import { getTrustAwards } from '@/lib/api/trust-award'
import { getTeamMembers } from '@/lib/api/team-member'
import { getSiteSettings, getHomepageHeroDestinations } from '@/lib/wordpress'

import HomeHero from '@/components/Hero/HomeHero'
import HomePhilosophyBento, {
  type PhilosophyMediaItem,
} from '@/components/Home/HomePhilosophyBento'
import HomeProcessStrip from '@/components/Home/HomeProcessStrip'
import HomeEntityCarousel from '@/components/Home/HomeEntityCarousel'
import {
  HomeDestinationCard,
  HomeTourCard,
  HomeExperienceCard,
  HomeItineraryCard,
  HomeGuideCard,
} from '@/components/Home/HomeEditorialCards'
import HomeTestimonials from '@/components/Home/HomeTestimonials'
import HomeTeam from '@/components/Home/HomeTeam'
import HomeRecognition from '@/components/Home/HomeRecognition'
import HomeFinalCTA from '@/components/Home/HomeFinalCTA'

import type { Destination } from '@/types/destination'
import type { HeroItem } from '@/types/hero'

export default async function HomePage() {
  const [
    destinations,
    toursResult,
    experiences,
    itineraries,
    travelGuides,
    testimonials,
    partners,
    trustAwards,
    teamMembers,
    siteSettings,
  ] = await Promise.all([
    getDestinations(),
    getTours({
      page: 1,
      perPage: 100,
    }),
    getExperiences(),
    getItineraries(),
    getTravelGuides(),
    getTestimonials(),
    getPartners(),
    getTrustAwards(),
    getTeamMembers(),
    getSiteSettings(),
  ])

  const tours = toursResult.tours

  const featuredDestinations = destinations
    .filter((destination: Destination) => destination.featuredDestination)
    .slice(0, 6)

  const featuredTours = [...tours].sort(
    (a, b) => Number(Boolean(b.featuredTour)) - Number(Boolean(a.featuredTour)),
  )

  const featuredExperiences = experiences
    .filter((experience) => experience.featuredExperience)
    .slice(0, 6)

  const featuredItinerariesList = itineraries.filter(
    (itinerary) => itinerary.featuredItinerary,
  )
  const featuredItineraries =
    featuredItinerariesList.length > 0 ? featuredItinerariesList : itineraries

  const featuredTravelGuides = travelGuides
    .filter((guide) => guide.featuredTravelGuide)
    .slice(0, 6)

  // 1. Resolve manually selected hero destinations from Site Settings
  const selectedHeroIds = siteSettings?.homepageHeroDestinations || []
  const selectedDestinations =
    selectedHeroIds.length > 0
      ? await getHomepageHeroDestinations(selectedHeroIds)
      : []

  const validSelectedHeroItems =
    selectedHeroIds.length > 0
      ? selectedDestinations.filter((item) =>
        Boolean(item.heroImage?.url || item.galleryImages?.[0]?.url),
      )
      : []

  let heroDestinations: HeroItem[] = []

  if (validSelectedHeroItems.length > 0) {
    heroDestinations = validSelectedHeroItems.slice(0, 6)
  } else {
    const featuredWithImages = destinations
      .filter(
        (destination: Destination) =>
          destination.featuredDestination &&
          Boolean(
            destination.heroImage?.url || destination.galleryImages?.[0]?.url,
          ),
      )
      .slice(0, 6)

    if (featuredWithImages.length > 0) {
      heroDestinations = featuredWithImages.map((destination: Destination) => ({
        id: destination.id,
        title: destination.title,
        slug: destination.slug,
        heroTitle: destination.heroTitle || destination.title,
        heroSubTitle:
          destination.heroSubTitle || destination.description || '',
        heroImage: destination.heroImage || null,
        galleryImages: destination.galleryImages || [],
        location: destination.location || '',
        type: 'destination',
      }))
    } else {
      heroDestinations = destinations
        .filter((destination: Destination) =>
          Boolean(
            destination.heroImage?.url || destination.galleryImages?.[0]?.url,
          ),
        )
        .slice(0, 6)
        .map((destination: Destination) => ({
          id: destination.id,
          title: destination.title,
          slug: destination.slug,
          heroTitle: destination.heroTitle || destination.title,
          heroSubTitle:
            destination.heroSubTitle || destination.description || '',
          heroImage: destination.heroImage || null,
          galleryImages: destination.galleryImages || [],
          location: destination.location || '',
          type: 'destination',
        }))
    }
  }

  // Gather 3 atmospheric Sri Lanka images from CMS destinations/tours for the Philosophy Bento Grid
  const candidateMedia: PhilosophyMediaItem[] = [
    ...featuredDestinations,
    ...destinations,
    ...featuredTours,
  ]
    .map((item) => ({
      url: item.heroImage?.url || item.galleryImages?.[0]?.url || '',
      alt: item.heroImage?.alt || item.title || 'Sri Lanka Luxury Travel',
    }))
    .filter((media) => Boolean(media.url))

  const uniquePhilosophyMedia: PhilosophyMediaItem[] = []
  const seenUrls = new Set<string>()
  for (const media of candidateMedia) {
    if (!seenUrls.has(media.url)) {
      seenUrls.add(media.url)
      uniquePhilosophyMedia.push(media)
    }
    if (uniquePhilosophyMedia.length === 3) break
  }

  return (
    <main className='bg-[#FAF9F6] text-[#321259]'>
      {/* 1. Full-Bleed Hero Section */}
      <HomeHero destinations={heroDestinations} />

      {/* 2. The Viora Philosophy — Asymmetric 12-Col Bento Grid */}
      <HomePhilosophyBento images={uniquePhilosophyMedia} />

      {/* 3. Destinations Carousel — Tall Portrait Editorial (aspect-[3/4]) */}
      <section className='bg-[#FFFFFF] py-20 lg:py-28'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12'>
            <div className='max-w-2xl space-y-3'>
              <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A24A]'>
                Curated Island Regions
              </p>
              <h2 className='font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#321259] leading-[1.15] tracking-tight'>
                Sri Lanka&apos;s Defining{' '}
                <em className='italic font-normal'>Destinations</em>
              </h2>
              <p className='text-sm sm:text-base text-[#321259]/75 font-light leading-relaxed'>
                From sun-drenched southern coves and sacred ancient ruins to emerald tea estates in the central hills.
              </p>
            </div>

            <Link
              href='/destinations'
              className='hidden md:inline-flex items-center gap-2 text-xs font-semibold text-[#431975] hover:text-[#5A2499] uppercase tracking-[0.18em] transition-colors shrink-0'
            >
              <span>All Destinations</span>
              <span aria-hidden='true'>→</span>
            </Link>
          </div>

          {featuredDestinations.length >= 4 ? (
            <HomeEntityCarousel
              ariaLabel='Featured destinations carousel'
              aspectRatio='auto'
            >
              {featuredDestinations.map((destination: Destination) => (
                <HomeDestinationCard
                  key={destination.id}
                  destination={destination}
                />
              ))}
            </HomeEntityCarousel>
          ) : featuredDestinations.length > 0 ? (
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'>
              {featuredDestinations.map((destination: Destination) => (
                <HomeDestinationCard
                  key={destination.id}
                  destination={destination}
                />
              ))}
            </div>
          ) : null}

          <div className='mt-10 text-center md:hidden'>
            <Link
              href='/destinations'
              className='inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#431975] hover:bg-[#5A2499] text-[#FAF9F6] text-xs uppercase tracking-[0.16em] font-semibold transition-colors'
            >
              <span>View All Destinations</span>
              <span aria-hidden='true'>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Featured Tours Carousel — Clean Below-Image Editorial */}
      <section className='bg-[#FAF9F6] py-20 lg:py-28'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12'>
            <div className='max-w-2xl space-y-3'>
              <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A24A]'>
                Thoughtfully Designed Routes
              </p>
              <h2 className='font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#321259] leading-[1.15] tracking-tight'>
                Journeys That Stay{' '}
                <em className='italic font-normal'>With You</em>
              </h2>
              <p className='text-sm sm:text-base text-[#321259]/75 font-light leading-relaxed'>
                Private, chauffeur-guided holidays balanced with authentic culture, boutique stays, and wildlife safaris.
              </p>
            </div>

            <Link
              href='/tours'
              className='hidden md:inline-flex items-center gap-2 text-xs font-semibold text-[#431975] hover:text-[#5A2499] uppercase tracking-[0.18em] transition-colors shrink-0'
            >
              <span>View All Tours</span>
              <span aria-hidden='true'>→</span>
            </Link>
          </div>

          {featuredTours.length >= 4 ? (
            <HomeEntityCarousel
              ariaLabel='Featured tours carousel'
              aspectRatio='auto'
            >
              {featuredTours.map((tour) => (
                <HomeTourCard key={tour.id} tour={tour} />
              ))}
            </HomeEntityCarousel>
          ) : featuredTours.length > 0 ? (
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
              {featuredTours.map((tour) => (
                <HomeTourCard key={tour.id} tour={tour} />
              ))}
            </div>
          ) : null}

          <div className='mt-10 text-center md:hidden'>
            <Link
              href='/tours'
              className='inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#431975] hover:bg-[#5A2499] text-[#FAF9F6] text-xs uppercase tracking-[0.16em] font-semibold transition-colors'
            >
              <span>View All Tours</span>
              <span aria-hidden='true'>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Why Viora Lanka / How It Works — Numbered Typographic Strip */}
      <HomeProcessStrip />

      {/* 6. Experiences Carousel — Full-Bleed Blue Lily Violet Band */}
      <section className='bg-[#431975] text-[#FAF9F6] py-20 lg:py-28'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12'>
            <div className='max-w-2xl space-y-3'>
              <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]'>
                Unforgettable Encounters
              </p>
              <h2 className='font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-[1.15] tracking-tight'>
                Moments That{' '}
                <em className='italic font-normal'>Make the Journey</em>
              </h2>
              <p className='text-sm sm:text-base text-[#FAF9F6]/75 font-light leading-relaxed'>
                Immerse yourself in authentic island life with experiences that connect you with nature, heritage, and local communities.
              </p>
            </div>

            <Link
              href='/experiences'
              className='hidden md:inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF37] hover:text-white uppercase tracking-[0.18em] transition-colors shrink-0'
            >
              <span>Explore All Experiences</span>
              <span aria-hidden='true'>→</span>
            </Link>
          </div>

          {featuredExperiences.length >= 4 ? (
            <HomeEntityCarousel
              ariaLabel='Featured experiences carousel'
              aspectRatio='auto'
              dark
            >
              {featuredExperiences.map((experience) => (
                <HomeExperienceCard
                  key={experience.id}
                  experience={experience}
                />
              ))}
            </HomeEntityCarousel>
          ) : featuredExperiences.length > 0 ? (
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
              {featuredExperiences.map((experience) => (
                <HomeExperienceCard
                  key={experience.id}
                  experience={experience}
                />
              ))}
            </div>
          ) : null}

          <div className='mt-10 text-center md:hidden'>
            <Link
              href='/experiences'
              className='inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#C8A24A] hover:bg-[#D4AF37] text-[#321259] text-xs uppercase tracking-[0.16em] font-semibold transition-colors'
            >
              <span>Explore Experiences</span>
              <span aria-hidden='true'>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Curated Travel Itineraries — Cinematic 16:10 Cards */}
      <section className='bg-[#FFFFFF] py-20 lg:py-28'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12'>
            <div className='max-w-2xl space-y-3'>
              <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A24A]'>
                Plan Your Journey
              </p>
              <h2 className='font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#321259] leading-[1.15] tracking-tight'>
                Curated{' '}
                <em className='italic font-normal'>Travel Itineraries</em>
              </h2>
              <p className='text-sm sm:text-base text-[#321259]/75 font-light leading-relaxed'>
                Ready-to-book and customizable travel itineraries designed around Sri Lanka&apos;s most inspiring routes.
              </p>
            </div>

            <Link
              href='/itineraries'
              className='hidden md:inline-flex items-center gap-2 text-xs font-semibold text-[#431975] hover:text-[#5A2499] uppercase tracking-[0.18em] transition-colors shrink-0'
            >
              <span>All Itineraries</span>
              <span aria-hidden='true'>→</span>
            </Link>
          </div>

          {featuredItineraries.length >= 4 ? (
            <HomeEntityCarousel
              ariaLabel='Featured itineraries carousel'
              aspectRatio='auto'
              cardWidthClass='w-[clamp(290px,86vw,430px)] sm:w-[clamp(330px,52vw,440px)] lg:w-[clamp(360px,34vw,460px)]'
            >
              {featuredItineraries.map((itinerary) => (
                <HomeItineraryCard key={itinerary.id} itinerary={itinerary} />
              ))}
            </HomeEntityCarousel>
          ) : featuredItineraries.length > 0 ? (
            <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
              {featuredItineraries.map((itinerary) => (
                <HomeItineraryCard key={itinerary.id} itinerary={itinerary} />
              ))}
            </div>
          ) : null}

          <div className='mt-10 text-center md:hidden'>
            <Link
              href='/itineraries'
              className='inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#431975] hover:bg-[#5A2499] text-[#FAF9F6] text-xs uppercase tracking-[0.16em] font-semibold transition-colors'
            >
              <span>Explore Itineraries</span>
              <span aria-hidden='true'>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Testimonials — Adaptive Single-Spotlight Layout */}
      {/* <HomeTestimonials testimonials={testimonials} /> */}

      {/* 9. Travel Guides & Inspiration — Normal 3-Column Grid Proportions */}
      {/* {featuredTravelGuides.length > 0 && (
        <section className='bg-[#FFFFFF] py-20 lg:py-28'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12'>
              <div className='max-w-2xl space-y-3'>
                <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A24A]'>
                  Expert Island Insights
                </p>
                <h2 className='font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#321259] leading-[1.15] tracking-tight'>
                  Travel Guides &amp;{' '}
                  <em className='italic font-normal'>Inspiration</em>
                </h2>
                <p className='text-sm sm:text-base text-[#321259]/75 font-light leading-relaxed'>
                  Practical timing advice, regional secrets, and inspiring dispatches from our Sri Lankan specialists.
                </p>
              </div>

              <Link
                href='/travel-guides'
                className='hidden md:inline-flex items-center gap-2 text-xs font-semibold text-[#431975] hover:text-[#5A2499] uppercase tracking-[0.18em] transition-colors shrink-0'
              >
                <span>Read All Guides</span>
                <span aria-hidden='true'>→</span>
              </Link>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
              {featuredTravelGuides.map((guide) => (
                <HomeGuideCard key={guide.id} guide={guide} />
              ))}
            </div>

            <div className='mt-10 text-center md:hidden'>
              <Link
                href='/travel-guides'
                className='inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#431975] hover:bg-[#5A2499] text-[#FAF9F6] text-xs uppercase tracking-[0.16em] font-semibold transition-colors'
              >
                <span>Read Travel Guides</span>
                <span aria-hidden='true'>→</span>
              </Link>
            </div>
          </div>
        </section>
      )} */}

      {/* 10. Meet the Founder / Team — Split Editorial Section */}
      {/* <HomeTeam teamMembers={teamMembers} /> */}

      {/* 11. Partners & Recognition — Unified Trust Strip */}
      {/* <HomeRecognition partners={partners} trustAwards={trustAwards} /> */}

      {/* 12. Final Global CTA — Seamless Violet Band Above Footer */}
      <HomeFinalCTA
        title={siteSettings.globalCtaTitle}
        description={siteSettings.globalCtaDescription}
        buttonText={siteSettings.globalCtaButton}
        buttonHref={siteSettings.globalCtaUrl}
      />
    </main>
  )
}
