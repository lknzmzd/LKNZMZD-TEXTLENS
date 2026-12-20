import { describe, it, expect } from 'vitest'
import { local, correct, words, simplify, sample, tools } from '../../src/core/local'
import { phraseLanguages, phrases, phraseLookup } from '../../src/core/phrases'
import { readFileSync } from 'node:fs'

describe('offline engine', () => {
  it('ignores blank input', () => {
    for (const t of tools) expect(local(t, ' \n').text).toBe('')
  })
  it('uses the longest English expression and preserves names and numbers', () => {
    expect(simplify('In order to utilize 5 tools, Aisha is required to obtain permission.')).toBe(
      'To use 5 tools, Aisha must get permission.',
    )
    expect(simplify('Utilization of a large number of components')).toBe('Use of many parts')
    expect(simplify('They utilized it due to the fact that it was sufficient.')).toBe(
      'They used it because it was enough.',
    )
  })
  it('keeps links, inline code and email untouched', () => {
    expect(simplify('See https://example.org/utilize and obtain@example.org or `retain`.')).toBe(
      'See https://example.org/utilize and obtain@example.org or `retain`.',
    )
    expect(correct('https://example.net/teh')).toBe('https://example.net/teh')
    expect(correct('adn@example.net')).toBe('adn@example.net')
  })
  it('corrects typos, repeat words, agreement, spacing and pronouns', () => {
    expect(correct('teh  team will recieve the the report ,tomorow')).toBe(
      'The team will receive the report, tomorrow.',
    )
    expect(correct('i has a freind. she dont know')).toBe("I have a friend. She doesn't know.")
    expect(correct('how are you')).toBe('How are you?')
    expect(correct('she go to a meeting')).toBe('She goes to a meeting.')
    expect(correct('this is an test')).toBe('This is a test.')
    expect(correct('We are ready!')).toBe('We are ready!')
    expect(correct('This are a sentance with erors')).toBe('This is a sentence with errors.')
  })
  it('explains terms or logic and reports missing entries', () => {
    expect(local('explain', 'What is photosynthesis?').text).toContain('Plants use light')
    expect(local('explain', 'The floor is wet because it rained.').text).toContain(
      'Reason — It rained',
    )
    expect(local('explain', 'zxqxyz').note).toMatch(/No matching/)
  })
  it('summarizes using distinct source sentences in source order', () => {
    const text =
      'The school planted trees for shade. Shade keeps the playground cool. The playground opens at nine. The school planted trees for shade. Classes start early.'
    const summary = local('summarize', text, 'auto', 'de', false).text
    expect(summary.length).toBeLessThan(text.length)
    expect(summary.split('. ').length).toBe(2)
    const [a, b] = summary.split('. ')
    expect(text.indexOf(a)).toBeLessThan(text.indexOf(b))
    expect(local('summarize', text).text.split('. ').length).toBe(1)
    expect(local('summarize', 'Hello.').note).toContain('one distinct')
  })
  it('segments Unicode words and preserves CJK sentence boundaries', () => {
    expect(words('Göy üzündə 風').length).toBe(3)
    expect(['雨が降る。', '空が曇る。']).toContain(local('summarize', '雨が降る。空が曇る。').text)
  })
  it('can handle input at the limit', () => {
    for (const tool of tools) expect(() => local(tool, 'one '.repeat(3000))).not.toThrow()
  })
})
describe('translation', () => {
  it('validates every phrase column and language direction', () => {
    for (const row of phrases) {
      expect(row.length).toEqual(phraseLanguages.length)
      for (const entry of row) expect(entry.trim()).toBeTruthy()
    }
    expect(phraseLookup('Good morning!', 'auto', 'az')?.translation).toBe('Sabahınız xeyir!')
    expect(phraseLookup('Guten Morgen', 'de', 'en')?.translation).toBe('Good morning')
    expect(phraseLookup('Təşəkkür edirəm', 'az', 'de')?.translation).toBe('Danke')
    expect(phraseLookup('İyi geceler', 'tr', 'en')?.translation).toBe('Good night')
    expect(phraseLookup('Hola. Gracias!', 'auto', 'en')?.translation).toBe('Hello. Thank you!')
  })
  it('does not partially translate or pretend to support an absent pair', () => {
    expect(phraseLookup('Hello. A new sentence.', 'auto', 'de')).toBeNull()
    expect(phraseLookup('Hello', 'en', 'ja')).toBeNull()
    expect(phraseLookup('Bonjour', 'en', 'az')).toBeNull()
    expect(local('translate', 'Hello', 'en', 'en').note).toMatch(/another target/)
  })
  it('includes the sample as two complete study phrases', () => {
    for (const lang of phraseLanguages.slice(1))
      expect(local('translate', sample, 'en', lang).text.length).toBeGreaterThan(50)
  })
})
it('uses only scoped permissions and blocks outbound connections', () => {
  const manifest = JSON.parse(readFileSync('public/manifest.json', 'utf8'))
  expect(manifest.manifest_version).toBe(3)
  expect(manifest.host_permissions).toBeUndefined()
  expect(manifest.content_scripts).toBeUndefined()
  expect(manifest.permissions.sort()).toEqual([
    'activeTab',
    'contextMenus',
    'scripting',
    'sidePanel',
    'storage',
  ])
  expect(manifest.content_security_policy.extension_pages).toContain("connect-src 'none'")
})
