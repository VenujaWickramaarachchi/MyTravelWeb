import { fetchAPI } from './core/fetch-api'
import { fetchByIds } from './core/fetch-by-ids'

import { transformDestination } from '../transformers/destination'
import { transformExperience } from '../transformers/experience'
import { transformTour } from '../transformers/tour'

import { Experience } from '@/types/experience'
import { ExperiencePage } from '@/types/pages/experience-page'

interface WpPostRef {
  ID?: number
  id?: number
}

interface WpTourItem {
  id: number
  acf?: {
    experiences?: unknown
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

export async function getExperiences(): Promise<Experience[]> {
  const experiences = await fetchAPI(
    'experience?per_page=100&_embed',
  )
  return (Array.isArray(experiences) ? experiences : []).map(
    transformExperience,
  )
}

export async function getExperience(
  slug: string,
): Promise<ExperiencePage | null> {
  try {
    const data = await fetchAPI(`experience?slug=${slug}&_embed`)
    const experience = Array.isArray(data) ? data[0] : null

    if (!experience) {
      return null
    }

    const experienceData = transformExperience(experience)

    const explicitDestinationIds = getPostObjectIds(
      experience.acf?.destinations,
    )
    const explicitTourIds = getPostObjectIds(experience.acf?.related_tours)

    const [destinations, allToursRaw] = await Promise.all([
      explicitDestinationIds.length
        ? fetchByIds('destination', explicitDestinationIds).then((items) =>
            items.map(transformDestination),
          )
        : Promise.resolve([]),

      fetchAPI('tour?per_page=100&_embed').catch(() => []),
    ])

    // Only include tours that feature this experience or are explicitly linked
    const allTours: WpTourItem[] = Array.isArray(allToursRaw) ? allToursRaw : []
    const matchingTours = allTours
      .filter((tourItem) => {
        const tourExperienceIds = getPostObjectIds(tourItem.acf?.experiences)
        return (
          tourExperienceIds.includes(experience.id) ||
          explicitTourIds.includes(tourItem.id)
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
      ...experienceData,

      relationships: {
        destinations,
        relatedTours,
      },
    }
  } catch (error) {
    console.warn(`[getExperience] Error fetching experience ${slug}:`, error)
    return null
  }
}
