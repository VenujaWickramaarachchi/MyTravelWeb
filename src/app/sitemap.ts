import type { MetadataRoute } from 'next'

import {
  getTours,
  getDestinations,
  getExperiences,
  getAttractions,
  getAccommodations,
  getItineraries,
  getFAQs,
  getTravelGuides,
} from '@/lib/wordpress'

const SITE_URL = 'https://vioralanka.com'

export const revalidate = 3600

type WpEntry = {
  slug: string
  modified_gmt?: string
  modified?: string
  date_gmt?: string
  date?: string
}

function getLastModified(item: WpEntry, fallback: Date): Date {
  const raw = item.modified_gmt || item.modified || item.date_gmt || item.date
  if (!raw) return fallback
  const normalized =
    raw.endsWith('Z') || raw.includes('+') ? raw : `${raw}Z`
  const parsed = new Date(normalized)
  return Number.isNaN(parsed.getTime()) ? fallback : parsed
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  const [
    toursResult,
    destinations,
    experiences,
    attractions,
    accommodations,
    itineraries,
    faqs,
    travelGuides,
  ] = await Promise.all([
    getTours(),
    getDestinations(),
    getExperiences(),
    getAttractions(),
    getAccommodations(),
    getItineraries(),
    getFAQs(),
    getTravelGuides(),
  ])

  const tours: WpEntry[] = toursResult.tours

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/tours`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/destinations`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/experiences`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/attractions`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/accommodations`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/itineraries`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/travel-guides`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/faqs`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/testimonials`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ]

  const mapCollection = (
    items: WpEntry[],
    basePath: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] = 'weekly'
  ): MetadataRoute.Sitemap =>
    items.map((item) => ({
      url: `${SITE_URL}/${basePath}/${item.slug}`,
      lastModified: getLastModified(item, now),
      changeFrequency,
      priority,
    }))

  const dynamicPages: MetadataRoute.Sitemap = [
    ...mapCollection(tours, 'tours', 0.8),
    ...mapCollection(destinations as WpEntry[], 'destinations', 0.8),
    ...mapCollection(experiences as WpEntry[], 'experiences', 0.7),
    ...mapCollection(attractions as WpEntry[], 'attractions', 0.7),
    ...mapCollection(accommodations as WpEntry[], 'accommodations', 0.7),
    ...mapCollection(itineraries as WpEntry[], 'itineraries', 0.8),
    ...mapCollection(faqs as WpEntry[], 'faqs', 0.6, 'monthly'),
    ...mapCollection(travelGuides as WpEntry[], 'travel-guides', 0.7, 'monthly'),
  ]

  return [...staticPages, ...dynamicPages]
}