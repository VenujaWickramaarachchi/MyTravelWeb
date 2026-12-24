import { fetchAPI } from './core/fetch-api'
import { fetchByIds } from './core/fetch-by-ids'
import { fetchMediaById } from './core/fetch-media'

import { transformItinerary } from '../transformers/itinerary'
import { transformDestination } from '../transformers/destination'
import { transformExperience } from '../transformers/experience'
import { transformTour } from '../transformers/tour'
import { transformAccommodation } from '../transformers/accommodation'
import { transformItineraryDay } from '../transformers/itinerary-day'

import { Itinerary } from '@/types/itinerary'

import { ItineraryPage } from '@/types/pages/itinerary-page'
import { ItineraryDayPage } from '@/types/pages/itinerary-day-page'

export async function getItineraries(): Promise<Itinerary[]> {
  const firstPage = await fetchAPI(
    'itinerary?per_page=100&page=1&_embed',
    { returnResponse: true },
  )

  const allItems = Array.isArray(firstPage?.data) ? [...firstPage.data] : []
  const totalPages = Number(firstPage?.headers?.get?.('X-WP-TotalPages') || 1)

  if (totalPages > 1) {
    const remainingPages = await Promise.all(
      Array.from({ length: totalPages - 1 }, (_, i) =>
        fetchAPI(`itinerary?per_page=100&page=${i + 2}&_embed`),
      ),
    )
    for (const pageItems of remainingPages) {
      if (Array.isArray(pageItems)) {
        allItems.push(...pageItems)
      }
    }
  }

  return allItems.map(transformItinerary)
}

export async function getItinerary(
  slug: string,
): Promise<ItineraryPage | null> {
  try {
    const decodedSlug = decodeURIComponent(slug)
    const data = await fetchAPI(
      `itinerary?slug=${encodeURIComponent(decodedSlug)}&_embed`,
    )
    const itinerary = Array.isArray(data) ? data[0] : null

    if (!itinerary) {
      return null
    }

    const itineraryPdfId = itinerary.acf?.itinerary_pdf || null
    const itineraryData = transformItinerary(itinerary)

    // Fetch all itinerary-days pages so no days are missed
    const firstDaysPage = await fetchAPI(
      'itinerary-days?per_page=100&page=1&_embed',
      { returnResponse: true },
    )
    const allItineraryDays = Array.isArray(firstDaysPage?.data)
      ? [...firstDaysPage.data]
      : []
    const totalDaysPages = Number(
      firstDaysPage?.headers?.get?.('X-WP-TotalPages') || 1,
    )
    if (totalDaysPages > 1) {
      const remainingDays = await Promise.all(
        Array.from({ length: totalDaysPages - 1 }, (_, i) =>
          fetchAPI(`itinerary-days?per_page=100&page=${i + 2}&_embed`),
        ),
      )
      for (const pageItems of remainingDays) {
        if (Array.isArray(pageItems)) {
          allItineraryDays.push(...pageItems)
        }
      }
    }

    const getRelId = (val: any): number | null => {
      if (!val) return null
      if (typeof val === 'object') return Number(val.ID ?? val.id ?? 0) || null
      return Number(val) || null
    }

    const itineraryDays = allItineraryDays
      .filter((day: any) => getRelId(day.acf?.itinerary) === Number(itineraryData.id))
      .map(transformItineraryDay)
      .sort((a: any, b: any) => (a.dayNumber ?? 0) - (b.dayNumber ?? 0))

    const resolvedItineraryDays: ItineraryDayPage[] = await Promise.all(
      itineraryDays.map(async (day: any): Promise<ItineraryDayPage> => {
        const [placesVisited, experiences, accommodation] = await Promise.all([
          day.placesVisited.length
            ? fetchByIds('destination', day.placesVisited).then((items) =>
              items.map(transformDestination),
            )
            : [],

          day.experiences.length
            ? fetchByIds('experience', day.experiences).then((items) =>
              items.map(transformExperience),
            )
            : [],

          day.accommodation
            ? fetchByIds('accommodation', [day.accommodation]).then((items) =>
              items.length > 0 ? transformAccommodation(items[0]) : null,
            )
            : null,
        ])

        return {
          ...day,
          relationships: {
            placesVisited,
            experiences,
            accommodation,
          },
        }
      }),
    )

    const [destinations, experiences, relatedTours, accommodationSuggestions, itineraryPdf] =
      await Promise.all([

        itineraryData.destinations.length
          ? fetchByIds('destination', itineraryData.destinations).then((items) =>
            items.map(transformDestination),
          )
          : [],

        itineraryData.experiences.length
          ? fetchByIds('experience', itineraryData.experiences).then((items) =>
            items.map(transformExperience),
          )
          : [],

        itineraryData.relatedTours.length
          ? fetchByIds('tour', itineraryData.relatedTours).then((items) =>
            items.map(transformTour),
          )
          : [],

        itineraryData.accommodationSuggestions.length
          ? fetchByIds(
            'accommodation',
            itineraryData.accommodationSuggestions,
          ).then((items) => items.map(transformAccommodation))
          : [],

        fetchMediaById(itineraryPdfId),
      ])
    return {
      ...itineraryData,
      itineraryPdf: itineraryPdf || itineraryData.itineraryPdf,
      relationships: {
        destinations,
        experiences,
        relatedTours,
        accommodationSuggestions,
        itineraryDays: resolvedItineraryDays,
      },
    }
  } catch (error) {
    console.warn(`[getItinerary] Error fetching itinerary ${slug}:`, error)
    return null
  }
}
