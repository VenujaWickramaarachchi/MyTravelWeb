import { fetchAPI } from './fetch-api'

type IdLike = number | string | { id?: number | string; ID?: number | string }

export async function fetchByIds(
  endpoint: string,
  ids: IdLike | IdLike[] | null | undefined,
) {
  if (!ids) {
    return []
  }

  const rawList = Array.isArray(ids) ? ids : [ids]
  const normalizedIds = rawList
    .map((item) => {
      if (item && typeof item === 'object') {
        return Number(item.ID ?? item.id)
      }
      return Number(item)
    })
    .filter((id) => Number.isFinite(id) && id > 0)

  if (normalizedIds.length === 0) {
    return []
  }

  const perPage = Math.min(normalizedIds.length, 100)

  const result = await fetchAPI(
    `${endpoint}?include=${normalizedIds.join(',')}&per_page=${perPage}&orderby=include&_embed`,
  )
  return Array.isArray(result) ? result : []
}
