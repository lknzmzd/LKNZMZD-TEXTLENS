export function analyzeText(text: string, locale = 'en') {
  const words = Array.from(new Intl.Segmenter(locale, { granularity: 'word' }).segment(text)).filter(s => s.isWordLike).length
  const sentences = Array.from(new Intl.Segmenter(locale, { granularity: 'sentence' }).segment(text)).filter(s => s.segment.trim()).length
  return { words, sentences, characters: Array.from(text).length, readingSeconds: Math.ceil(words * 60 / 200), speakingSeconds: Math.ceil(words * 60 / 130) }
}
export function cleanText(text: string) {
  return text.replace(/\r\n?/g, '\n').split('\n').map(line => line.trim().replace(/[ \t]+/g, ' ')).join('\n').replace(/\n{3,}/g, '\n\n').trim()
}
export function extractText(text: string) {
  return {
    emails: [...new Set(text.match(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi) ?? [])],
    urls: [...new Set((text.match(/https?:\/\/[^\s<>"']+/gi) ?? []).map(url => url.replace(/[.,;!?]+$/, '')))],
  }
}

/** Approximate English Flesch reading ease; not a multilingual score. */
export function readingEase(text: string): number | null {
  const words = text.match(/[a-z]+(?:'[a-z]+)?/gi) ?? []
  if (words.length < 20) return null
  const sentences = analyzeText(text).sentences
  if (!sentences) return null
  const syllables = words.reduce((total, word) => {
    const w = word.toLowerCase().replace(/'s$/, '')
    const stem = w.length > 3 ? w.replace(/(?:[^laeiouy]e|ed)$/, '') : w
    return total + Math.max(1, (stem.match(/[aeiouy]+/g) ?? []).length)
  }, 0)
  return Math.round((206.835 - 1.015 * words.length / sentences - 84.6 * syllables / words.length) * 10) / 10
}
export function exportResult(text: string, format: 'txt' | 'md') {
  if (format === 'txt') return text
  // Escape Markdown syntax so generated content remains literal.
  return text.replace(/[\\`*_{}\[\]<>#!|~+\-.]/g, '\\$&')
}
