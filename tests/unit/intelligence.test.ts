import { describe, expect, it } from 'vitest'
import { analyzeText, cleanText, extractText } from '../../src/core/intelligence'
describe('text intelligence', () => {
  it('counts text and estimates time', () => {
    expect(analyzeText('Hello world.')).toEqual({ words: 2, sentences: 1, characters: 12, readingSeconds: 1, speakingSeconds: 1 })
    expect(analyzeText('').words).toBe(0)
    expect(analyzeText('😀').characters).toBe(1)
  })
  it('cleans whitespace while preserving paragraphs', () => {
    expect(cleanText('  hello   world\r\n\r\n\r\n next ')).toBe('hello world\n\nnext')
  })
  it('extracts unique contacts and links', () => {
    expect(extractText('a@example.com a@example.com https://example.com.')).toEqual({ emails: ['a@example.com'], urls: ['https://example.com'] })
  })
})
