import { fetchAPI } from './core/fetch-api'
import { fetchByIds } from './core/fetch-by-ids'
import { fetchMediaById } from './core/fetch-media'

import { transformDestination } from '../transformers/destination'
import { transformExperience } from '../transformers/experience'
import { transformAccommodation } from '../transformers/accommodation'
import { transformItinerary } from '../transformers/itinerary'
import { transformItineraryDay } from '../transformers/itinerary-day'
import { transformTour } from '../transformers/tour'
import { transformTestimonial } from '../transformers/testimonials'

import { ItineraryDay } from '@/types/itinerary-day'
import { Testimonial } from '@/types/testimonials'

import { TourItineraryDay } from '@/types/pages/tour-itinerary-day'
import { TourPage } from '@/types/pages/tour-page'


export interface GetToursParams {
  page?: number
  perPage?: number
  region?: string
  tourType?: string
}

export interface PaginatedTours {
  tours: ReturnType<typeof transformTour>[]
  total: number
  totalPages: number
  currentPage: number

}export async function getTours({
  page = 1,
  perPage = 100,
  region,
  tourType,
}: GetToursParams = {}): Promise<PaginatedTours> {
  const params = new URLSearchParams({
    _embed: '',
    page: String(page),
    per_page: String(perPage),
  })

  if (region) {
    params.set('region', region)
  }

  if (tourType) {
    params.set('tour-type', tourType)
  }

  const response = await fetchAPI(
    `tour?${params.toString()}`,
    {
      returnResponse: true,
    },
  )

  const allItems = Array.isArray(response?.data) ? [...response.data] : []
  const total = Number(response?.headers?.get?.('X-WP-Total') || allItems.length)
  const totalPages = Number(response?.headers?.get?.('X-WP-TotalPages') || 1)

  // If caller requested 100+ items on page 1, fetch all remaining pages automatically
  if (page === 1 && perPage >= 100 && totalPages > 1) {
    const remainingPages = await Promise.all(
      Array.from({ length: totalPages - 1 }, (_, i) => {
        const nextParams = new URLSearchParams(params)
        nextParams.set('page', String(i + 2))
        return fetchAPI(`tour?${nextParams.toString()}`)
      }),
    )
    for (const pageItems of remainingPages) {
      if (Array.isArray(pageItems)) {
        allItems.push(...pageItems)
      }
    }
  }

  return {
    tours: allItems.map(transformTour),
    total,
    totalPages,
    currentPage: page,
  }
}

export async function getTour(slug: string): Promise<TourPage | null> {
  try {
    const decodedSlug = decodeURIComponent(slug)
    const data = await fetchAPI(`tour?slug=${encodeURIComponent(decodedSlug)}&_embed`)
    const tour = Array.isArray(data) ? data[0] : null

    if (!tour) {
      return null
    }

    const tourData = transformTour(tour)
    // ...inside getTour(), alongside destinationIds, experienceIds, etc.:
    const itineraryPdfId = tour.acf?.itinerary_pdf || null

    console.log('itinerary_pdf raw:', tour.acf?.itinerary_pdf)


    // Relationship IDs from ACF
    const destinationIds = tour.acf?.destinations || []

    const experienceIds = tour.acf?.experiences || []

    const accommodationIds = tour.acf?.accommodations || []

    const testimonialResponse = await fetchAPI('testimonials?_embed')

    const testimonials: Testimonial[] = testimonialResponse
      .map(transformTestimonial)
      .filter((testimonial: Testimonial) => testimonial.relatedTour === tour.id)

    const itineraryId = tour.acf?.itinerary || null

    const itineraryDayIds = tour.acf?.itinerary_days || []


    // Fetch related content
    const [
      destinations,
      experiences,
      accommodations,
      itinerary,
      itineraryDays,
      itineraryPdf,
    ] = await Promise.all([
      fetchByIds('destination', destinationIds).then((items) =>
        items.map(transformDestination),
      ),

      fetchByIds('experience', experienceIds).then((items) =>
        items.map(transformExperience),
      ),

      fetchByIds('accommodation', accommodationIds).then((items) =>
        items.map(transformAccommodation),
      ),

      itineraryId
        ? fetchByIds('itinerary', [itineraryId]).then(async (items) => {
          if (items.length === 0) return null
          const transformed = transformItinerary(items[0])
          if (!transformed.itineraryPdf && items[0]?.acf?.itinerary_pdf) {
            const resolvedPdf = await fetchMediaById(items[0].acf.itinerary_pdf)
            if (resolvedPdf) {
              return { ...transformed, itineraryPdf: resolvedPdf }
            }
          }
          return transformed
        })
        : Promise.resolve(null),

      fetchByIds('itinerary-days', itineraryDayIds).then(async (items) => {
        const days: ItineraryDay[] = items
          .map(transformItineraryDay)
          .sort(
            (a: ItineraryDay, b: ItineraryDay) =>
              (a.dayNumber ?? Number.MAX_SAFE_INTEGER) -
              (b.dayNumber ?? Number.MAX_SAFE_INTEGER),
          )

        const connectedDays = await Promise.all(
          days.map(async (day) => {
            const placesVisited = await fetchByIds(
              'destination',
              day.placesVisited,
            )

            const experiences = await fetchByIds('experience', day.experiences)

            const accommodation = day.accommodation
              ? await fetchByIds('accommodation', [day.accommodation])
              : []

            return {
              ...day,
              relationships: {
                placesVisited: placesVisited.map(transformDestination),
                experiences: experiences.map(transformExperience),
                accommodation:
                  accommodation.length > 0
                    ? transformAccommodation(accommodation[0])
                    : null,
              },
            } satisfies TourItineraryDay
          }),
        )

        return connectedDays
      }),

      fetchMediaById(itineraryPdfId),

    ])

    return {
      ...tourData,
      itineraryPdf: itineraryPdf || tourData.itineraryPdf,
      relationships: {
        destinations,
        experiences,
        accommodations,
        itinerary,
        itineraryDays,
        testimonials,
      },

    }
    console.log('itineraryPdf resolved:', itineraryPdf)
  } catch (error) {
    console.warn(`[getTour] Error fetching tour ${slug}:`, error)
    return null
  }
}
