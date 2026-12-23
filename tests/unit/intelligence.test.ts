import { describe, expect, it } from 'vitest'
import { analyzeText, cleanText, extractText, readingEase, exportResult } from '../../src/core/intelligence'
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

it('requires a minimum sample for readability', () => {
  expect(readingEase('Short text.')).toBeNull()
  expect(Number.isFinite(readingEase('This is a simple test. The cat sat on the mat. We went to the park. It was a nice day.'))).toBe(true)
})
it('exports plain text and escapes Markdown syntax', () => {
  expect(exportResult('# Hello', 'txt')).toBe('# Hello')
  expect(exportResult('# Hello', 'md')).toBe('\\# Hello')
})
