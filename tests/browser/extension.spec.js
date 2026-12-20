import { test, expect, chromium } from '@playwright/test'
import { resolve, join } from 'node:path'
import { readFileSync } from 'node:fs'

const dist = resolve('dist')
const read = (file) => readFileSync(join(dist, file), 'utf8')
const manifest = JSON.parse(read('manifest.json'))

// Reuse the production bundles. Only the Chrome API boundary is simulated.
function mockChrome() {
  function event() {
    const listeners = new Set()
    return {
      addListener: (fn) => listeners.add(fn),
      removeListener: (fn) => listeners.delete(fn),
      emit: (...args) => {
        for (const fn of listeners) fn(...args)
      },
    }
  }
  const state = (window.fixture = { storage: {}, active: 12, opened: [], injected: [], ports: [] })
  const runtime = {
    id: 'mock-id',
    onConnect: event(),
    onMessage: event(),
    onInstalled: event(),
    sendMessage: async (msg) => runtime.onMessage.emit(msg, { id: runtime.id }),
  }
  const tabs = {
    query: async () => [
      {
        id: state.active,
        windowId: 4,
        url: state.active === 12 ? 'https://sample.test/' : undefined,
      },
    ],
    onActivated: event(),
    onUpdated: event(),
    connect(id, { name, documentId }) {
      if (id !== 12 || documentId !== 'fixture') throw Error('wrong target')
      const pair = Array.from({ length: 2 }, () => ({
        name,
        onMessage: event(),
        onDisconnect: event(),
        sender: { id: runtime.id },
      }))
      pair.forEach((port, i) => {
        port.postMessage = (data) => queueMicrotask(() => pair[1 - i].onMessage.emit(data))
        port.disconnect = () => pair.forEach((p) => p.onDisconnect.emit())
      })
      state.ports.push(pair)
      queueMicrotask(() => runtime.onConnect.emit(pair[1]))
      return pair[0]
    },
  }
  const api = {
    runtime,
    tabs,
    windows: { getCurrent: async () => ({ id: 4 }) },
    scripting: {
      executeScript: async (opts) => {
        state.injected.push(opts)
        await new Promise((ok, fail) => {
          const script = document.createElement('script')
          script.src = '/' + opts.files[0]
          script.onload = ok
          script.onerror = fail
          document.head.appendChild(script)
        })
        return [{ documentId: 'fixture' }]
      },
    },
    contextMenus: {
      onClicked: event(),
      removeAll: (fn) => fn(),
      create: (opts) => (state.menu = opts),
    },
    storage: {
      local: {
        get: async () => state.storage,
        set: async (patch) => Object.assign(state.storage, patch),
      },
    },
    action: { onClicked: event(), setBadgeText: async () => {} },
    sidePanel: { open: async (opts) => state.opened.push(opts) },
  }
  // Keep Chromium's native window.chrome object if the engine supplies one.
  if (!window.chrome) window.chrome = {}
  Object.assign(window.chrome, api)
}
async function fixture(page) {
  await page.addInitScript(mockChrome)
  const html = read('panel.html').replace(
    '<body>',
    '<body><article><p>We utilize a tool.</p><p>They require assistance.</p><div contenteditable>Private notes</div></article><script src="/worker.js"></script>',
  )
  await page.route('https://panel.test/**', (r) => {
    const file = new URL(r.request().url()).pathname.slice(1)
    if (!file)
      return r.fulfill({
        contentType: 'text/html',
        body: html,
        headers: { 'Content-Security-Policy': manifest.content_security_policy.extension_pages },
      })
    if (!/^((worker|listener)\.js|assets\/[\w.-]+)$/.test(file)) return r.abort()
    return r.fulfill({ path: join(dist, file) })
  })
  await page.goto('https://panel.test/')
  await expect(page.getByText('Live selection')).toBeVisible()
}
test('worker, listener and panel exchange selections and detach when switching tabs', async ({
  page,
}) => {
  await fixture(page)
  await page.evaluate(() => {
    chrome.runtime.onInstalled.emit()
    chrome.action.onClicked.emit({ windowId: 4, id: 12 })
    chrome.contextMenus.onClicked.emit(
      { menuItemId: window.fixture.menu.id },
      { windowId: 4, id: 12 },
    )
  })
  await expect
    .poll(() => page.evaluate(() => window.fixture.opened))
    .toEqual([{ windowId: 4 }, { windowId: 4 }])
  await page.locator('article p').first().click({ clickCount: 3 })
  await expect(page.locator('.result-body')).toHaveText('We use a tool.')
  await page.locator('article p').last().click({ clickCount: 3 })
  await expect(page.locator('.result-body')).toHaveText('They need help.')
  await page.locator('article [contenteditable]').click({ clickCount: 3 })
  await expect(page.getByText(/skips editable/)).toBeVisible()
  await expect(page.getByLabel('Selected text')).not.toHaveValue(/Private/)
  await page.getByLabel('Settings').click()
  await page.getByRole('switch').click()
  await page.getByLabel('Target language').selectOption('fr')
  expect(await page.evaluate(() => window.fixture.storage)).toEqual({ follow: false, target: 'fr' })
  await page.getByLabel('Back', { exact: true }).click()
  await page.evaluate(() => {
    window.fixture.active = 88
    chrome.tabs.onActivated.emit({ windowId: 4, tabId: 88 })
  })
  await expect(page.getByText('Paste mode')).toBeVisible()
  await expect(page.getByLabel('Selected text')).toHaveValue('')
  await page.locator('article p').first().click({ clickCount: 3 })
  await page.waitForTimeout(300)
  await expect(page.getByLabel('Selected text')).toHaveValue('')
})
test('over-limit page selections are rejected in the listener', async ({ page }) => {
  await fixture(page)
  await page.evaluate(() => {
    const p = document.querySelector('article p')
    p.textContent = 'x'.repeat(12001)
    getSelection().selectAllChildren(p)
  })
  await expect(page.getByText(/selection exceeds/)).toBeVisible()
  await expect(page.getByLabel('Selected text')).toHaveValue('')
})
test('full Chromium loads the unpacked extension and registers the worker', async () => {
  test.skip(process.env.TEXTLENS_HEADLESS_SHELL === '1', 'Headless shell has no extension runtime')
  const context = await chromium.launchPersistentContext('', {
    channel: 'chromium',
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--disable-extensions-except=' + dist, '--load-extension=' + dist],
  })
  try {
    const worker =
      context.serviceWorkers()[0] ??
      (await context.waitForEvent('serviceworker', { timeout: 10000 }))
    const base = new URL(worker.url())
    expect(base.protocol).toBe('chrome-extension:')
    expect(await worker.evaluate(() => chrome.runtime.getManifest().name)).toEqual(manifest.name)
    const page = await context.newPage()
    await page.goto(new URL('/panel.html', base).href)
    await page.getByLabel('Selected text').fill('They utilize tools.')
    await expect(page.locator('.result-body')).toHaveText('They use tools.')
  } finally {
    await context.close()
  }
})
test('a range spanning an editable field stays out of the panel', async ({ page }) => {
  await fixture(page)
  await page.evaluate(() => {
    const a = document.querySelector('article')
    a.appendChild(document.createElement('p')).textContent = 'After the form.'
    getSelection().selectAllChildren(a)
  })
  await expect(page.getByText(/skips editable/)).toBeVisible()
  await expect(page.getByLabel('Selected text')).toHaveValue('')
})
test('unexpected document disconnect clears selection, results and undo history', async ({
  page,
}) => {
  await fixture(page)
  await page.locator('article p').first().click({ clickCount: 3 })
  await page.getByText('Use as input').click()
  await expect(page.getByText('Restore original text')).toBeVisible()
  await page.evaluate(() => window.fixture.ports.at(-1)[1].disconnect())
  await expect(page.getByText('Paste mode')).toBeVisible()
  await expect(page.getByLabel('Selected text')).toHaveValue('')
  await expect(page.getByText('Restore original text')).toHaveCount(0)
  expect(await page.evaluate(() => window.fixture.storage)).toEqual({})
})
test('paused following does not silently read a selection after reloading the document', async ({
  page,
}) => {
  await fixture(page)
  await page.getByLabel('Settings').click()
  await page.getByRole('switch').click()
  await page.getByLabel('Back', { exact: true }).click()
  await page.locator('article p').first().click({ clickCount: 3 })
  await page.evaluate(() => {
    chrome.tabs.onUpdated.emit(12, { status: 'loading' })
    chrome.tabs.onUpdated.emit(12, { status: 'complete' })
  })
  await expect(page.getByText('Manual selection')).toBeVisible()
  await expect(page.getByLabel('Selected text')).toHaveValue('')
  await page.getByLabel('Read current selection').click()
  await expect(page.getByLabel('Selected text')).toHaveValue(/We utilize/)
})
