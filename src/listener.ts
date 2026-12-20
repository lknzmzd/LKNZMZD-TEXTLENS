import { CHANNEL, readSelection } from './shared'
const scope = globalThis as typeof globalThis & { __textlensBound?: boolean }
// Installed in the isolated world on an explicit activeTab grant. No page DOM mutations.
if (!scope.__textlensBound) {
  scope.__textlensBound = true
  chrome.runtime.onConnect.addListener((port) => {
    if (port.name !== CHANNEL || port.sender?.id !== chrome.runtime.id) return
    let timeout: number | undefined
    let live = false
    const capture = () => {
      window.clearTimeout(timeout)
      const value = readSelection(document)
      if (value.kind !== 'empty') {
        try {
          port.postMessage(value)
        } catch {
          stop()
        }
      }
    }
    const changed = () => {
      window.clearTimeout(timeout)
      timeout = window.setTimeout(capture, 200)
    }
    const stop = () => {
      window.clearTimeout(timeout)
      document.removeEventListener('selectionchange', changed)
      live = false
    }
    port.onMessage.addListener((message) => {
      if (message.type === 'read') capture()
      if (message.type === 'follow') {
        if (!message.on) stop()
        else if (!live) {
          document.addEventListener('selectionchange', changed)
          live = true
        }
      }
    })
    port.onDisconnect.addListener(stop)
    port.postMessage({ kind: 'ready' })
  })
}
