import { fetchAPI } from './core/fetch-api'
import { fetchByIds } from './core/fetch-by-ids'

import { transformAttraction } from '../transformers/attraction'
import { transformDestination } from '../transformers/destination'
import { transformExperience } from '../transformers/experience'
import { transformTour } from '../transformers/tour'

import { Attraction } from '@/types/attraction'
import { AttractionPage } from '@/types/pages/attraction-page'

interface WpPostRef {
  ID?: number
  id?: number
}

interface WpDestinationItem {
  id: number
  title?: { rendered?: string }
  acf?: {
    main_attractions?: unknown
    related_tours?: unknown
  }
}

interface WpTourItem {
  id: number
  acf?: {
    attractions?: unknown
    related_attractions?: unknown
    destinations?: unknown
  }
}

interface WpAttractionItem {
  id: number
  title?: { rendered?: string }
  acf?: {
    location?: string
    destination?: unknown
    related_tours?: unknown
  }
}

function getPostObjectIds(value: unknown): number[] {
  if (!value) {
    return []
  }

  const items = Array.isArray(value) ? value : [value]

  return items
    .map((item: unknown) => {
      if (typeof item === 'number') {
        return item
      }
      if (item && typeof item === 'object') {
        const ref = item as WpPostRef
        return ref.ID ?? ref.id ?? null
      }
      return null
    })
    .filter((id: number | null): id is number => id !== null)
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function findDestinationIdsFromAttractionText(
  attraction: WpAttractionItem,
  destinations: WpDestinationItem[],
): number[] {
  const rawLocation = String(attraction.acf?.location || '')
  const cleanedLocation = rawLocation
    .split(',')
    .map((segment) => segment.trim())
    .filter(
      (segment) =>
        segment &&
        !/\b(district|province|sri lanka)\b/i.test(segment),
    )
    .join(', ')
  const titleText = String(attraction.title?.rendered || '')

  return destinations
    .filter((dest) => {
      const destTitle = String(dest.title?.rendered || '').trim()
      if (!destTitle) {
        return false
      }
      const pattern = new RegExp(`\\b${escapeRegExp(destTitle)}\\b`, 'i')
      return pattern.test(cleanedLocation) || pattern.test(titleText)
    })
    .map((dest) => dest.id)
}

export async function getAttractions(): Promise<Attraction[]> {
  const attractions = await fetchAPI(
    'attraction?per_page=100&_embed',
  )

  return (Array.isArray(attractions) ? attractions : []).map(
    transformAttraction,
  )
}

export async function getAttraction(
  slug: string,
): Promise<AttractionPage | null> {
  try {
    const data = await fetchAPI(`attraction?slug=${slug}&_embed`)
    const attraction = Array.isArray(data) ? data[0] : null

    if (!attraction) {
      return null
    }

    const attractionData = transformAttraction(attraction)

    const explicitDestinationIds = getPostObjectIds(attraction.acf?.destination)
    const explicitTourIds = getPostObjectIds(attraction.acf?.related_tours)

    const [
      explicitDestinations,
      relatedExperiences,
      nearbyAttractions,
      allToursRaw,
      allDestinationsRaw,
    ] = await Promise.all([
      explicitDestinationIds.length
        ? fetchByIds('destination', explicitDestinationIds).then((items) =>
            items.map(transformDestination),
          )
        : Promise.resolve([]),

      attractionData.relatedExperiences.length
        ? fetchByIds('experience', attractionData.relatedExperiences).then(
            (items) => items.map(transformExperience),
          )
        : Promise.resolve([]),

      attractionData.nearbyAttractions.length
        ? fetchByIds('attraction', attractionData.nearbyAttractions).then(
            (items) => items.map(transformAttraction),
          )
        : Promise.resolve([]),

      fetchAPI('tour?per_page=100&_embed').catch(() => []),

      fetchAPI('destination?per_page=100').catch(() => []),
    ])

    const destination =
      explicitDestinations.length > 0 ? explicitDestinations[0] : null

    const allDestinations: WpDestinationItem[] = Array.isArray(allDestinationsRaw)
      ? allDestinationsRaw
      : []

    const reverseDestinationIds = allDestinations
      .filter((destItem) =>
        getPostObjectIds(destItem.acf?.main_attractions).includes(
          attraction.id,
        ),
      )
      .map((destItem) => destItem.id)

    const textMatchedDestinationIds =
      explicitDestinationIds.length === 0
        ? findDestinationIdsFromAttractionText(attraction, allDestinations)
        : []

    const relevantDestinationIds = Array.from(
      new Set([
        ...explicitDestinationIds,
        ...reverseDestinationIds,
        ...textMatchedDestinationIds,
      ]),
    )

    const destinationLinkedTourIds = allDestinations
      .filter((destItem) => relevantDestinationIds.includes(destItem.id))
      .flatMap((destItem) => getPostObjectIds(destItem.acf?.related_tours))

    const allTours: WpTourItem[] = Array.isArray(allToursRaw) ? allToursRaw : []
    const matchingTours = allTours
      .filter((tourItem) => {
        const tourAttractionIds = [
          ...getPostObjectIds(tourItem.acf?.attractions),
          ...getPostObjectIds(tourItem.acf?.related_attractions),
        ]
        const tourDestinationIds = getPostObjectIds(tourItem.acf?.destinations)

        return (
          explicitTourIds.includes(tourItem.id) ||
          tourAttractionIds.includes(attraction.id) ||
          tourDestinationIds.some((id) => relevantDestinationIds.includes(id)) ||
          destinationLinkedTourIds.includes(tourItem.id)
        )
      })
      .map(transformTour)

    let relatedTours = matchingTours
    if (explicitTourIds.length > 0) {
      const existingTourIds = new Set(relatedTours.map((t) => t.id))
      const missingTourIds = explicitTourIds.filter(
        (id) => !existingTourIds.has(id),
      )
      if (missingTourIds.length > 0) {
        const extraTours = await fetchByIds('tour', missingTourIds).then(
          (items) => items.map(transformTour),
        )
        relatedTours = [...relatedTours, ...extraTours]
      }
    }

    return {
      ...attractionData,

      relationships: {
        destination,
        relatedExperiences,
        nearbyAttractions,
        relatedTours,
      },
    }
} catch (error) {
  console.warn(`[getAttraction] Error fetching attraction ${slug}:`, error)
  return null
}
}
