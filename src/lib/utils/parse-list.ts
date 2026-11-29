/**
 * Parses HTML lists or newline/sentence-separated prose into clean bullet items.
 */
export function parseEditorialList(textOrHtml: string): string[] {
  if (!textOrHtml) return []

  const liMatches = textOrHtml.match(/<li[^>]*>([\s\S]*?)<\/li>/gi)
  if (liMatches && liMatches.length > 0) {
    const parsed = liMatches
      .map((item) => item.replace(/<[^>]*>?/gm, '').trim())
      .filter((item) => item.length > 10)
    if (parsed.length > 0) return parsed
  }

  const plain = textOrHtml
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<[^>]*>?/gm, '')
    .trim()

  const lines = plain
    .split(/\n+/)
    .map((l) => l.trim().replace(/^[-•*]\s*/, ''))
    .filter((l) => l.length > 15)

  if (lines.length > 1) {
    return lines
  }

  const sentences = plain
    .split(/(?<=[.!?])\s+(?=[A-Z0-9])/)
    .map((s) => s.trim().replace(/^[-•*]\s*/, ''))
    .filter((s) => s.length > 15)

  if (sentences.length > 0) {
    return sentences
  }

  return lines.length > 0 ? lines : [plain]
}

