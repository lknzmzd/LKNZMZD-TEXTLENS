import { test, expect, type Page } from '@playwright/test'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const demo = pathToFileURL(resolve('preview/TextLens-Demo.html')).href
const selection = (page: Page) => page.getByRole('textbox', { name: 'Selected text' })
const result = (page: Page) => page.locator('.result-body')
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async (s: string) => (document.body.dataset.clip = s) },
      configurable: true,
    })
  })
  await page.goto(demo)
})
test('all tools operate locally in the same page', async ({ page, context }) => {
  await expect(result(page)).toContainText('help form clouds')
  await page.getByRole('button', { name: 'Explain', exact: true }).click()
  await expect(result(page)).toContainText('Transpiration')
  await page.getByText('Summarize', { exact: true }).click()
  await expect(result(page)).not.toContainText('likelihood')
  await page.getByText('Translate', { exact: true }).click()
  await expect(result(page)).toContainText('Wasserdampf')
  await selection(page).fill('Good morning!')
  await page.getByLabel('Target language').selectOption('az')
  await expect(result(page)).toHaveText('Sabahınız xeyir!')
  await page.getByLabel('Swap languages').click()
  await expect(selection(page)).toHaveValue('Sabahınız xeyir!')
  await expect(result(page)).toHaveText('Good morning!')
  await page.getByText('Correct', { exact: true }).click()
  await selection(page).fill('teh team will recieve it tomorow')
  await expect(result(page)).toHaveText('The team will receive it tomorrow.')
  await page.getByRole('button', { name: 'Copy', exact: true }).click()
  await expect(page.locator('body')).toHaveAttribute(
    'data-clip',
    'The team will receive it tomorrow.',
  )
  await page.getByText('Use as input').click()
  await expect(selection(page)).toHaveValue('The team will receive it tomorrow.')
  await page.getByText('Restore original text').click()
  await expect(selection(page)).toHaveValue('teh team will recieve it tomorow')
  expect(context.pages().length).toBe(1)
})
test('user selection, pausing follow, manual read and clear', async ({ page }) => {
  await page.locator('article p').first().click({ clickCount: 3 })
  await expect(selection(page)).toHaveValue(/Rain feeds a forest/)
  await page.getByLabel('Settings').click()
  await page.getByRole('switch').click()
  await page.getByLabel('Back', { exact: true }).click()
  await page.locator('article h1').click({ clickCount: 3 })
  await expect(selection(page)).toHaveValue(/Rain feeds a forest/)
  await page.getByLabel('Read current selection').click()
  await expect(selection(page)).toHaveValue('How forests make rain')
  await page.getByLabel('Clear text').click()
  await expect(selection(page)).toHaveValue('')
  await expect(result(page)).toHaveCount(0)
  await page.getByText('Try a sample').click()
  await expect(result(page)).toContainText('help form clouds')
})
test('long text, clipboard failure, XSS-safe output and reset', async ({ page }) => {
  await selection(page).fill('x'.repeat(12001))
  await expect(page.getByRole('alert')).toContainText('12,000')
  await expect(result(page)).toHaveCount(0)
  await selection(page).fill('<img src=x onerror="document.body.innerText=123">')
  await expect(result(page)).toContainText('<img src')
  await expect(page.locator('.lens .result img')).toHaveCount(0)
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
  await page.getByText('Copy', { exact: true }).click()
  await expect(page.getByRole('alert')).toContainText('manually')
  await page.getByText('Reset demo').click()
  await expect(result(page)).toContainText('help form clouds')
})
test('narrow layouts, help and phrase browser', async ({ page }) => {
  for (const width of [320, 390, 770, 1280]) {
    await page.setViewportSize({ width, height: 780 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    )
    expect(
      await page
        .locator('.tools button')
        .evaluateAll((nodes) => nodes.every((n) => n.scrollWidth <= n.clientWidth + 1)),
    ).toBe(true)
  }
  await page.getByRole('button', { name: 'Help', exact: true }).click()
  await page.getByText('Browse offline phrases').click()
  await page.getByRole('searchbox').fill('airport')
  await page.getByText('Where is the airport?').click()
  await expect(result(page)).toHaveText('Wo ist der Flughafen?')
})
test('Chrome AI needs an explicit click, late answers never replace new input', async ({
  page,
}) => {
  await page.addInitScript(() => {
    const mock = {
      availability: async () => 'available',
      create: async () => ({
        destroy: () => {},
        prompt: async () =>
          new Promise((resolve) => {
            setTimeout(() => resolve('Generated locally.'), 350)
          }),
      }),
    }
    Object.defineProperty(window, 'LanguageModel', { value: mock, configurable: true })
  })
  await page.reload()
  await page.getByText('Try with Chrome AI').click()
  await expect(page.getByText('Continue')).toBeVisible()
  await page.getByText('Continue').click()
  await selection(page).fill('We utilize this tool.')
  await page.waitForTimeout(500)
  await expect(result(page)).toHaveText('We use this tool.')
  await page.getByText('Try with Chrome AI').click()
  await page.getByText('Continue').click()
  await expect(result(page)).toHaveText('Generated locally.')
  await page.getByText('Show basic result').click()
  await expect(result(page)).toHaveText('We use this tool.')
})
test('an unsupported pair gives a useful message without losing the text', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'Translator', {
      value: { availability: async () => 'unavailable' },
      configurable: true,
    }),
  )
  await page.reload()
  await selection(page).fill('A new phrase that has no saved translation.')
  await page.getByText('Translate', { exact: true }).click()
  await page.getByLabel('Source language').selectOption('en')
  await page.getByRole('button', { name: 'Translate to German' }).click()
  await expect(page.getByRole('alert')).toContainText('no pack')
  await expect(selection(page)).toHaveValue('A new phrase that has no saved translation.')
})
test('reviews edits, copies and downloads only the clean result', async ({ page }) => {
  const original = 'teh team will recieve it tomorow'
  await selection(page).fill(original)
  await page.getByText('Correct', { exact: true }).click()
  await page.getByText('Show changes').click()
  await expect(page.locator('.result-body del').first()).toHaveText('teh')
  await expect(page.locator('.result-body ins').first()).toHaveText('The')
  await page.getByText('Copy', { exact: true }).click()
  const clean = 'The team will receive it tomorrow.'
  await expect(page.locator('body')).toHaveAttribute('data-clip', clean)
  const download = page.waitForEvent('download')
  await page.getByLabel('Save result as TXT').click()
  const file = await download
  expect(file.suggestedFilename()).toBe('TextLens-correct.txt')
  const { readFile } = await import('node:fs/promises')
  expect(await readFile(await file.path(), 'utf8')).toBe(clean)
  await page.getByText('Show clean text').click()
  await expect(result(page)).toHaveText(clean)
  await expect(selection(page)).toHaveValue(original)
})
test('multistep undo restores the input and active tool', async ({ page }) => {
  const initial = 'we utilize teh tool'
  await selection(page).fill(initial)
  await page.getByText('Use as input').click()
  await page.getByText('Correct', { exact: true }).click()
  await page.getByText('Use as input').click()
  await expect(selection(page)).toHaveValue('We use the tool.')
  await page.getByText('Undo last step').click()
  await expect(selection(page)).toHaveValue('we use teh tool')
  await page.getByText('Restore original text').click()
  await expect(selection(page)).toHaveValue(initial)
  await expect(page.getByText('Simplify', { exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByText('Restore original text')).toHaveCount(0)
})
test('multilingual search and swap restore the correct language direction', async ({ page }) => {
  await page.getByLabel('Help', { exact: true }).click()
  await page.getByText('Browse offline phrases').click()
  await page.getByRole('searchbox').fill('el yuku')
  await page.getByText('Əl yükü', { exact: true }).click()
  await expect(page.getByLabel('Source language')).toHaveValue('az')
  await expect(result(page)).toHaveText('Handgepäck')
  await page.getByLabel('Swap languages').click()
  await expect(selection(page)).toHaveValue('Handgepäck')
  await expect(result(page)).toHaveText('Əl yükü')
  await page.getByText('Restore original text').click()
  await expect(page.getByLabel('Target language')).toHaveValue('de')
  await expect(page.getByLabel('Source language')).toHaveValue('az')
  await expect(result(page)).toHaveText('Handgepäck')
})
test('a failed optional model keeps the offline result and selected text', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'LanguageModel', {
      value: { availability: async () => 'unavailable' },
      configurable: true,
    }),
  )
  await page.reload()
  const original = await selection(page).inputValue()
  await page.getByText('Try with Chrome AI').click()
  await page.getByLabel('Text language').selectOption('az')
  await page.getByText('Continue').click()
  await expect(page.getByRole('alert')).toContainText('unavailable for Azerbaijani')
  await expect(result(page)).toContainText('help form clouds')
  await expect(selection(page)).toHaveValue(original)
})
test('multilingual summary selection survives undo and resets on demo reload', async ({ page }) => {
  await page.getByText('Summarize', { exact: true }).click()
  await page.getByLabel('Passage language').selectOption('de')
  await selection(page).fill(
    'Die Schule pflanzt Bäume. Bäume spenden Schatten. Heute ist Mittwoch.',
  )
  await page.getByText('Use as input').click()
  await page.getByLabel('Passage language').selectOption('fr')
  await page.getByText('Restore original text').click()
  await expect(page.getByLabel('Passage language')).toHaveValue('de')
  await page.reload()
  await page.getByText('Summarize', { exact: true }).click()
  await expect(page.getByLabel('Passage language')).toHaveValue('en')
})
