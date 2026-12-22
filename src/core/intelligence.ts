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
