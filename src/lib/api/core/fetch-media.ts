import { fetchAPI } from './fetch-api'

export interface PdfFile {
    id: number
    url: string
    filename?: string
    title?: string
}

export async function fetchMediaById(
    input: any,
): Promise<PdfFile | null> {
    if (!input) return null

    // If ACF already returned a File Array/Object with url
    if (typeof input === 'object') {
        if (input.url) {
            return {
                id: Number(input.ID ?? input.id ?? 0),
                url: input.url,
                filename: input.filename || '',
                title: input.title || '',
            }
        }
        const nestedId = input.ID ?? input.id
        if (!nestedId) return null
        input = nestedId
    }

    // If ACF returned a direct URL string
    if (typeof input === 'string' && /^https?:\/\//i.test(input)) {
        return {
            id: 0,
            url: input,
        }
    }

    try {
        const media = await fetchAPI(`media/${input}`)
        if (!media || !media.source_url) return null

        return {
            id: media.id,
            url: media.source_url,
            filename: media.slug ? `${media.slug}.pdf` : media.title?.rendered,
            title: media.title?.rendered || '',
        }
    } catch (error) {
        console.warn(`[fetchMediaById] Error fetching media ${input}:`, error)
        return null
    }
}