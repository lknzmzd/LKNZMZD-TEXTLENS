import { createRoot } from 'react-dom/client'
import { Panel } from './PanelView'
import { chromeBridge } from './connect'
import { languages } from './core/phrases'
import './panel.css'

async function mount() {
  const prefs = await chrome.storage.local
    .get(['follow', 'target'])
    .catch(() => ({ follow: true, target: 'de' }))
  const follow = prefs.follow !== false
  const target =
    typeof prefs.target === 'string' && Object.hasOwn(languages, prefs.target) ? prefs.target : 'de'
  createRoot(document.getElementById('root')!).render(
    <Panel
      bridge={chromeBridge(follow)}
      preferences={{ follow, target }}
      save={(settings) => chrome.storage.local.set(settings)}
    />,
  )
}
void mount()
