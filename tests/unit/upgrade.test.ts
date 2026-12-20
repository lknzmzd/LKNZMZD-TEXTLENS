import { it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { compare } from '../../src/core/review'
import { findPhrases, phraseLookup, phrases } from '../../src/core/phrases'
import { correct, simplify } from '../../src/core/local'

it('matches build and extension versions', () => {
  const read = (file: string) => JSON.parse(readFileSync(file, 'utf8')).version
  expect(read('public/manifest.json')).toBe(read('package.json'))
  expect(read('package-lock.json')).toBe(read('package.json'))
})
it('can reconstruct each side of an edit exactly, including whitespace and Unicode', () => {
  for (const [a, b] of [
    ['teh tools', 'The tools.'],
    ['a a a', 'a'],
    ['', 'complete'],
    ['nothing', ''],
    ['Fünf\nƏli 🌲!', 'Fünf Əli ✅.'],
    ['<b>hi</b>', '“Hi”'],
    ['unchanged', 'unchanged'],
  ]) {
    const { spans } = compare(a, b)
    expect(
      spans
        .filter((s) => s.kind !== 'add')
        .map((s) => s.text)
        .join(''),
    ).toBe(a)
    expect(
      spans
        .filter((s) => s.kind !== 'remove')
        .map((s) => s.text)
        .join(''),
    ).toBe(b)
  }
})
it('uses a bounded comparison for large rewrites', () => {
  const value = compare('foo '.repeat(3000), 'bar '.repeat(3000))
  expect(value.coarse).toBe(true)
  expect(value.spans.length).toBeLessThan(5)
})
it('can find multilingual phrases even without diacritics', () => {
  expect(phrases.length).toBe(100)
  expect(findPhrases('el yuku', 'de')[0]).toMatchObject({ source: 'az', translation: 'Handgepäck' })
  expect(findPhrases('ÜBERSETZUNG', 'de')[0]).toMatchObject({
    source: 'de',
    target: 'en',
    translation: 'Translation',
  })
  expect(findPhrases('ночная смена', 'az')[0].translation).toBe('Gecə növbəsi')
  expect(findPhrases('número de seguimiento', 'pl')[0].translation).toBe('Numer przesyłki')
  expect(phraseLookup('el yuku', 'az', 'de')).toBeNull()
})
it('preserves fenced and inline code, links and email addresses during basic edits', () => {
  const code = '```js\nteh.utilize()\nrequire("cant")\n```'
  expect(correct(code)).toBe(code)
  expect(simplify(code)).toBe(code)
  expect(simplify('We utilize `utilize` and ~~~\nutilize\n~~~')).toBe(
    'We use `utilize` and ~~~\nutilize\n~~~',
  )
  expect(correct('www.example.net/recieve')).toBe('www.example.net/recieve')
  expect(correct('teh@sample.org')).toBe('teh@sample.org')
})
it('displays phrase replacements together', () => {
  expect(compare('contribute to the formation of clouds', 'help form clouds').spans).toEqual([
    { kind: 'remove', text: 'contribute to the formation of' },
    { kind: 'add', text: 'help form' },
    { kind: 'equal', text: ' clouds' },
  ])
})
