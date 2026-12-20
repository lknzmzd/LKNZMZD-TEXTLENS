const OPEN = 'open-textlens'
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: OPEN,
      title: 'Open selection in TextLens',
      contexts: ['selection'],
      documentUrlPatterns: ['https://*/*', 'http://*/*'],
    })
  })
})

async function openLens(tab: chrome.tabs.Tab) {
  // Chrome requires the open call to stay within the triggering user gesture.
  try {
    await chrome.sidePanel.open({ windowId: tab.windowId })
    await chrome.action.setBadgeText({ tabId: tab.id, text: '' })
    // A cold panel queries the active tab when it mounts. A warm panel needs a refresh.
    await chrome.runtime
      .sendMessage({ type: 'textlens:refresh', windowId: tab.windowId })
      .catch(() => {})
  } catch {
    await chrome.action.setBadgeText({ tabId: tab.id, text: '!' }).catch(() => {})
  }
}
chrome.action.onClicked.addListener(openLens)
chrome.contextMenus.onClicked.addListener((info, tab) => {
  // Never forward the browser's selectionText. The isolated listener checks editable fields and size first.
  if (info.menuItemId === OPEN && tab) void openLens(tab)
})
