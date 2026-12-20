import { expect, it, vi } from 'vitest'
import { phraseLanguages, phrases, phraseLookup, findPhrases } from '../../src/core/phrases'
import { local, tokens } from '../../src/core/local'
import { runChrome } from '../../src/core/chrome'

it('translates each new phrase in every direction', () => {
  for (const row of phrases.slice(82, 98)) {
    phraseLanguages.forEach((source, i) =>
      phraseLanguages.forEach((target, j) => {
        expect(phraseLookup(row[i], source, target)?.translation).toBe(row[j])
      }),
    )
  }
})
it('keeps multiline messages intact and refuses a partial match', () => {
  expect(
    local('translate', 'Hello!\n\nWhere can I buy a ticket?\nThank you.', 'en', 'az').text,
  ).toBe('Salam!\n\nBileti haradan ala bilərəm?\nTəşəkkür edirəm.')
  expect(phraseLookup('Good morning.\nNot a saved phrase.', 'en', 'de')).toBeNull()
  expect(phraseLookup(' \n ', 'auto', 'en')).toBeNull()
  expect(findPhrases('catdirilma xercleri', 'de')[0].translation).toBe('Versandkosten')
})
it('handles local casing and function words for eight summary languages', () => {
  for (const [code, word] of Object.entries({
    en: 'the',
    az: 'İLƏ',
    tr: 'İÇİN',
    de: 'DIE',
    fr: 'les',
    es: 'los',
    ru: 'И',
    pl: 'się',
  })) {
    expect(tokens(word + ' Berlin', code)).toEqual(['berlin'])
  }
  expect(tokens('IĞDIR ve İZMİR', 'tr')).toEqual(['ığdır', 'izmir'])
})
it('returns original sentences, filtering out German function words when ranking', () => {
  const text = 'Der und die im am ist ein eine den. Berlin pflanzt Bäume. Bäume spenden Schatten.'
  expect(local('summarize', text, 'de').text).toBe('Berlin pflanzt Bäume.')
  expect(local('summarize', text, 'de', 'az', false).text).toBe(
    'Berlin pflanzt Bäume. Bäume spenden Schatten.',
  )
})
it('checks the requested prompt language before model creation and passes the same language to create', async () => {
  const availability = vi.fn(async (_options?: Record<string, unknown>) => 'available' as const)
  const create = vi.fn(async (_options: Record<string, unknown>) => ({
    prompt: async () => 'Ein Satz.',
    destroy: vi.fn(),
  }))
  const result = await runChrome(
    {
      tool: 'simplify',
      from: 'auto',
      to: 'az',
      modelLang: 'de',
      text: 'Ein langer Satz.',
      brief: true,
      progress: () => {},
      signal: new AbortController().signal,
    },
    { LanguageModel: { availability, create } },
  )
  expect(availability.mock.calls[0][0]).toMatchObject({
    expectedInputs: [{ type: 'text', languages: ['de'] }],
    expectedOutputs: [{ type: 'text', languages: ['de'] }],
  })
  expect(create.mock.calls[0][0]).toMatchObject(availability.mock.calls[0][0]!)
  expect(result.text).toBe('Ein Satz.')
})
