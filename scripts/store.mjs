import { chromium } from '@playwright/test'
import { mkdir, readFile, copyFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const out = 'store/assets/'
await mkdir(out, { recursive: true })
await copyFile('public/icons/128.png', out + 'icon-128.png')
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
  })
  await page.goto(pathToFileURL(resolve('preview/TextLens-Demo.html')).href)
  const capture = async (name) => {
    await page.evaluate(() => document.fonts.ready)
    await page.mouse.move(0, 0)
    await page.screenshot({ path: out + name + '.jpg', quality: 92, animations: 'disabled' })
  }
  const tool = async (name) => page.getByRole('button', { name, exact: true }).click()
  await page.locator('.result-body').waitFor()
  await capture('01-simplify')
  await tool('Show changes')
  await capture('02-review')
  await tool('Translate')
  await capture('03-translate')
  await tool('Explain')
  await capture('04-explain')
  await tool('Summarize')
  await capture('05-summary')
  const data = async (path) => (await readFile(path)).toString('base64')
  const landscape = await data('web/alpine.webp')
  const mark = await data('src/mark.svg')
  for (const [width, height] of [
    [440, 280],
    [1400, 560],
  ]) {
    await page.setViewportSize({ width, height })
    await page.setContent(
      `<!doctype html><style>
   body{margin:0;height:100vh;display:flex;flex-direction:column;align-items:center;color:#073b33;background:url(data:image/webp;base64,${landscape}) center bottom/cover}
   img{margin:14vh 0 3vh;height:19vh}strong{font: bold 15vh/1.05 Arial,sans-serif;letter-spacing:-.06em}em{font: italic 8vh Georgia,serif;color:#006758;margin-top:3vh}
   </style><img src="data:image/svg+xml;base64,${mark}"><strong>TextLens</strong><em>Read clearly.</em>`,
      { waitUntil: 'load' },
    )
    await capture('promo-' + width + 'x' + height)
  }
} finally {
  await browser.close()
}
