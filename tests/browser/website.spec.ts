import { test, expect } from '@playwright/test'
import { readFileSync, readdirSync } from 'node:fs'
import { join, extname } from 'node:path'
import { createServer } from 'node:http'
import { once } from 'node:events'

// A loopback-only test fixture gives Chromium a real download response.
// Browser interception alone cannot serve a download handled outside the tab.
let site: string
const folder = 'site-dist'
const files = new Set(
  readdirSync(folder, { recursive: true, encoding: 'utf8' }).map((path) =>
    path.replaceAll('\\', '/'),
  ),
)
const policy = readFileSync(join(folder, '_headers'), 'utf8').match(
  /Content-Security-Policy: (.+)/,
)![1]
const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.zip': 'application/zip',
}
const server = createServer((req, res) => {
  const path = new URL(req.url!, 'http://localhost').pathname.slice(1)
  const file = !path || path.endsWith('/') ? path + 'index.html' : path
  if (!files.has(file) || !extname(file)) {
    res.writeHead(404).end()
    return
  }
  res.setHeader('Content-Security-Policy', policy)
  res.setHeader('Content-Type', types[extname(file)] ?? 'text/plain')
  if (file.startsWith('downloads/')) res.setHeader('Content-Disposition', 'attachment')
  res.end(readFileSync(join(folder, file)))
})
test.beforeAll(async () => {
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const address = server.address()
  if (!address || typeof address === 'string') throw Error('No fixture port')
  site = 'http://127.0.0.1:' + address.port
})
test.afterAll(() => {
  server.close()
})
test.beforeEach(async ({ page }) => {
  await page.goto(site)
})
test('landing page runs all five tools without transmitting user text', async ({ page }) => {
  const requests: string[] = []
  await page.getByLabel('Selected text').waitFor()
  page.on('request', (req) => requests.push(req.url()))
  const result = page.locator('.result')
  await expect(result).toContainText('Before the start')
  for (const [tool, sample] of [
    ['Translate', 'Fahrkarte'],
    ['Explain', 'Plants use light'],
    ['Correct', 'receive the report tomorrow'],
    ['Summarize', 'Forests help cool cities'],
  ]) {
    await page.getByRole('button', { name: tool, exact: true }).click()
    await expect(result).toContainText(sample)
  }
  await page.getByLabel('Selected text').fill('Can we reschedule?')
  await page.getByText('Translate', { exact: true }).click()
  await page.getByLabel('Target language').selectOption('az')
  await expect(result).toHaveText('Görüşün vaxtını dəyişə bilərik?')
  await page.getByText('Reset example').click()
  await expect(result).toContainText('Fahrkarte')
  expect(requests).toEqual([])
})
test('download provides a verified archive and instructions', async ({ page }) => {
  const downloading = page.waitForEvent('download')
  await page.getByText('Download for Chrome').click()
  const zip = await downloading
  expect(readFileSync(await zip.path()).equals(readFileSync('downloads/TextLens-Chrome.zip'))).toBe(
    true,
  )
  await expect(page.getByRole('dialog')).toContainText('Load unpacked')
  await page.getByLabel('Close', { exact: true }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
})
test('hosted article runs with production CSP and links back home', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (err) => errors.push(err.message))
  await page.getByText('Try live demo').click()
  await expect(page.locator('.result-body')).toContainText('help form clouds')
  await page.getByText('Translate', { exact: true }).click()
  await expect(page.locator('.result-body')).toContainText('Wasserdampf')
  await page.getByRole('link', { name: 'TextLens', exact: true }).click()
  await expect(page).toHaveURL(site + '/')
  expect(errors).toEqual([])
})
test('mobile navigation, public pages and ecosystem link', async ({ page }) => {
  for (const width of [320, 390, 720, 850, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 })
    await page.getByLabel('Selected text').waitFor()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    )
    expect(
      await page
        .locator('.tabs button')
        .evaluateAll((nodes) => nodes.every((el) => el.scrollWidth <= el.clientWidth + 1)),
    ).toBe(true)
  }
  await page.setViewportSize({ width: 375, height: 720 })
  for (const [label, heading] of [
    ['Guide', 'Setup guide'],
    ['Support', 'Support'],
    ['Privacy', 'Privacy policy'],
  ]) {
    await page.getByLabel('Menu', { exact: true }).click()
    await page.getByRole('navigation').getByText(label, { exact: true }).click()
    await expect(page.locator('h1')).toHaveText(heading)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  }
  await expect(page.locator('header .hub')).toHaveAttribute('href', 'https://lknzmzd.xyz/')
})
