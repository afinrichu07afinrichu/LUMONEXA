/**
 * Convert loosely typed provider content into safe, readable plain text.
 * @param {unknown} value
 * @returns {string}
 */
export function plainText(value) {
  const toText = (input) => {
    if (typeof input === 'string') return input
    if (typeof input === 'number' || typeof input === 'boolean') return String(input)
    if (Array.isArray(input)) return input.map(toText).filter(Boolean).join(' ')
    if (input && typeof input === 'object') return Object.values(input).map(toText).filter(Boolean).join(' ')
    return ''
  }

  return toText(value)
    .replace(/<!\[CDATA\[|\]\]>/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, digits) => {
      const codePoint = Number(digits)
      return codePoint >= 0 && codePoint <= 0x10ffff && !(codePoint >= 0xd800 && codePoint <= 0xdfff)
        ? String.fromCodePoint(codePoint)
        : ''
    })
    .trim()
}
