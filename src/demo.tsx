import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { RotateCcw, Trees, TextCursorInput, CaseSensitive } from 'lucide-react'
import { Panel } from './PanelView'
import type { Bridge } from './connect'
import { sample } from './core/local'
import { readSelection, type Capture } from './shared'
import { Landscape } from './Landscape'
import './panel.css'
import './demo.css'

declare const __HOSTED__: boolean
function Demo() {
  const [initial, setInitial] = useState(true)
  const [size, large] = useState(false)
  const [seq, reset] = useState(0)
  const [bridge] = useState<Bridge>(() => {
    let follow = true
    let emit: (value: Capture) => void = () => {}
    const capture = () => {
      const selection = getSelection()
      const article = document.querySelector('article')
      if (
        !selection ||
        !article?.contains(selection.anchorNode) ||
        !article.contains(selection.focusNode)
      )
        return
      const value = readSelection(document)
      if (value.kind === 'empty') return
      setInitial(false)
      emit(value)
      if (matchMedia('(max-width:760px)').matches) document.querySelector('.lens')?.scrollIntoView()
    }
    return {
      subscribe(receive, connected) {
        connected('sample')
        emit = receive
        const handle = () => {
          if (follow) capture()
        }
        document.addEventListener('pointerup', handle)
        document.addEventListener('keyup', handle)
        return () => {
          document.removeEventListener('pointerup', handle)
          document.removeEventListener('keyup', handle)
        }
      },
      follow(on) {
        follow = on
      },
      refresh: capture,
    }
  })
  return (
    <div className="workbench">
      <main className="reader">
        <header className="mast">
          {typeof __HOSTED__ !== 'undefined' && __HOSTED__ && (
            <a href="/" className="return">
              TextLens
            </a>
          )}
          <div>
            <Trees size={26} strokeWidth={2.2} />
            Canopy
          </div>
          <button
            aria-pressed={size}
            title="Toggle large text"
            aria-label="Toggle large text"
            onClick={() => large(!size)}
          >
            <CaseSensitive size={23} />
          </button>
          <button
            onClick={() => {
              getSelection()?.removeAllRanges()
              bridge.follow(true)
              reset(seq + 1)
              setInitial(true)
              large(false)
            }}
          >
            <RotateCcw size={14} /> Reset demo
          </button>
        </header>
        <article className={size ? 'large' : ''}>
          <div className="kicker">
            <i />
            Forest ecology
            <span />
            Field notes
          </div>
          <h1>How forests make rain</h1>
          <Landscape />
          <div className="guide">
            <TextCursorInput size={16} />
            Select any text in this article to try TextLens.
          </div>
          <p>Rain feeds a forest. But a forest also helps feed the rain.</p>
          <p>
            <mark className={initial ? 'highlighted' : ''}>{sample}</mark>
          </p>
          <p>
            A tree draws water from the soil through its roots. The water travels up the trunk and
            out to the leaves, where tiny pores let moisture escape. You can picture a leaf as a
            small, solar-powered pump.
          </p>
          <h2>Water on the move</h2>
          <p>
            Wind can carry that moisture far beyond the trees. As the air rises and cools, water
            vapor can turn into droplets. This process is called condensation. Enough droplets
            together make a cloud.
          </p>
          <p>
            Because so much water passes through a forest, changes in tree cover can also change the
            water cycle. A patch of woodland and a distant field may share more than a horizon.
          </p>
        </article>
      </main>
      <aside>
        <Panel
          key={seq}
          demo
          bridge={bridge}
          preferences={{ follow: true, target: 'de' }}
          save={async () => {}}
        />
      </aside>
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<Demo />)
