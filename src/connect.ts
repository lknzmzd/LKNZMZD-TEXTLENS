import { CHANNEL, LIMIT, type Capture, type Connection } from './shared'

export type Bridge = {
  subscribe: (receive: (selection: Capture) => void, status: (s: Connection) => void) => () => void
  follow: (on: boolean) => void
  refresh: () => void
}

export function chromeBridge(initialFollow: boolean): Bridge {
  let follow = initialFollow
  let port: chrome.runtime.Port | undefined
  let refresh = () => {}
  const detach = () => {
    port?.disconnect()
    port = undefined
  }
  return {
    follow(on) {
      follow = on
      try {
        port?.postMessage({ type: 'follow', on })
      } catch {
        port = undefined
      }
    },
    refresh: () => refresh(),
    subscribe(receive, status) {
      let revision = 0,
        windowId: number | undefined,
        currentTab: number | undefined
      let disposed = false
      const connect = async (reset = false, explicit = true) => {
        if (disposed || windowId === undefined) return
        const ticket = ++revision
        detach()
        if (reset) receive({ kind: 'empty' })
        status('waiting')
        try {
          const [tab] = await chrome.tabs.query({ active: true, windowId })
          if (ticket !== revision) return
          currentTab = tab?.id
          if (currentTab === undefined || !/^https?:/.test(tab.url || ''))
            throw Error('Manual input')
          const tabId = currentTab
          const [frame] = await chrome.scripting.executeScript({
            target: { tabId },
            files: ['listener.js'],
          })
          if (ticket !== revision) return
          if (!frame?.documentId) throw Error('Document unavailable')
          // Bind only to this top-level document, never a new page after a redirect.
          const channel = chrome.tabs.connect(tabId, {
            name: CHANNEL,
            documentId: frame.documentId,
          })
          port = channel
          channel.onMessage.addListener((value) => {
            if (ticket !== revision || !value) return
            if (value.kind === 'ready') {
              status('linked')
              channel.postMessage({ type: 'follow', on: follow })
              if (follow || explicit) channel.postMessage({ type: 'read' })
            }
            if (value.kind === 'long' || value.kind === 'field') receive({ kind: value.kind })
            if (
              value.kind === 'text' &&
              typeof value.text === 'string' &&
              value.text.length <= LIMIT
            )
              receive({ kind: 'text', text: value.text })
          })
          channel.onDisconnect.addListener(() => {
            void chrome.runtime.lastError
            if (ticket === revision) {
              ++revision
              port = undefined
              receive({ kind: 'empty' })
              status('manual')
            }
          })
        } catch {
          if (ticket === revision) status('manual')
        }
      }
      const activated = (info: { windowId: number }) => {
        if (info.windowId === windowId) void connect(true, false)
      }
      const updated = (id: number, info: { status?: string }) => {
        if (id !== currentTab) return
        if (info.status === 'loading') {
          ++revision
          detach()
          receive({ kind: 'empty' })
          status('waiting')
        }
        if (info.status === 'complete') void connect(false, false)
      }
      const message = (
        msg: { type?: string; windowId?: number },
        sender: chrome.runtime.MessageSender,
      ) => {
        if (
          sender.id === chrome.runtime.id &&
          msg.type === 'textlens:refresh' &&
          msg.windowId === windowId
        )
          void connect()
      }
      refresh = () => void connect()
      chrome.tabs.onActivated.addListener(activated)
      chrome.tabs.onUpdated.addListener(updated)
      chrome.runtime.onMessage.addListener(message)
      void chrome.windows.getCurrent().then((win) => {
        windowId = win.id
        return connect()
      })
      return () => {
        disposed = true
        ++revision
        chrome.tabs.onActivated.removeListener(activated)
        chrome.tabs.onUpdated.removeListener(updated)
        chrome.runtime.onMessage.removeListener(message)
        detach()
      }
    },
  }
}
