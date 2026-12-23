import { useState, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Languages,
  Feather,
  BookOpen,
  SpellCheck,
  AlignLeft,
  Copy,
  Check,
  RotateCcw,
  ShieldCheck,
  ChevronDown,
  PencilLine,
} from 'lucide-react'
import { local, tools, type Tool } from '../src/core/local'
import { languages, phraseLanguages } from '../src/core/phrases'
import { analyzeText, cleanText, extractText, readingEase, exportResult } from '../src/core/intelligence'
import { LIMIT } from '../src/shared'

const examples = {
  simplify:
    'Prior to the commencement of the hike, ensure you have sufficient water and appropriate equipment.',
  translate: 'Where can I buy a ticket?',
  explain: 'What is photosynthesis?',
  correct: 'teh team will recieve the the report tomorow',
  summarize:
    'Forests help cool cities by providing shade and releasing water into the air. Trees block sunlight. Shaded paths stay cooler.',
}
const labels = {
  simplify: ['Simplify', 'Simplified text', Feather],
  translate: ['Translate', 'Translation', Languages],
  explain: ['Explain', 'Explanation', BookOpen],
  correct: ['Correct', 'Corrected text', SpellCheck],
  summarize: ['Summarize', 'Summary', AlignLeft],
} as const
function Playground() {
  const [tool, choose] = useState<Tool>('simplify')
  const [custom, change] = useState<string>()
  const [target, setTarget] = useState('de')
  const [language, setLanguage] = useState('en')
  const [feedback, setFeedback] = useState('')
  const [beforeClean, setBeforeClean] = useState<string>()
  const [english, setEnglish] = useState(false)
  const revision = useRef(0)
  const input = custom ?? examples[tool]
  const output = local(tool, input, tool === 'summarize' ? language : 'auto', target)
  const stats = analyzeText(input, language)
  const extracted = extractText(input)
  function download(format: 'txt' | 'md') {
    const url = URL.createObjectURL(new Blob([exportResult(output.text, format)], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'textlens-result.' + format
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  function reset() {
    revision.current++
    setFeedback('')
  }
  async function copy() {
    const id = ++revision.current
    try {
      await navigator.clipboard.writeText(output.text)
      if (revision.current === id) setFeedback('Copied')
    } catch {
      if (revision.current === id) setFeedback('Select the result to copy manually.')
    }
    setTimeout(() => {
      if (revision.current === id) setFeedback('')
    }, 2400)
  }
  return (
    <>
      <div className="tabs" role="group" aria-label="Try a tool">
        {tools.map((t) => {
          const [label, , Icon] = labels[t]
          return (
            <button
              key={t}
              aria-pressed={t === tool}
              onClick={() => {
                reset()
                setBeforeClean(undefined)
                choose(t)
              }}
            >
              <Icon size={20} />
              {label}
            </button>
          )
        })}
      </div>
      <div className="comparison">
        <div className="input">
          <div className="cap">
            <label htmlFor="sample">Selected text</label>
            <PencilLine size={16} />
          </div>
          <textarea
            id="sample"
            dir="auto"
            spellCheck={false}
            autoComplete="off"
            maxLength={LIMIT}
            value={input}
            placeholder="Type or paste a passage"
            onChange={(event) => {
              reset()
              setBeforeClean(undefined)
              change(event.target.value)
            }}
          />
        </div>
        <div className="answer">
          <div className="cap">
            <strong>{labels[tool][1]}</strong>
            {(tool === 'translate' || tool === 'summarize') && (
              <label className="choice">
                <select
                  aria-label={tool === 'translate' ? 'Target language' : 'Passage language'}
                  value={tool === 'translate' ? target : language}
                  onChange={(e) => {
                    reset()
                    ;(tool === 'translate' ? setTarget : setLanguage)(e.target.value)
                  }}
                >
                  {phraseLanguages.map((c) => (
                    <option key={c} value={c}>
                      {languages[c]}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} />
              </label>
            )}
            <button
              onClick={copy}
              disabled={!output.text}
              title="Copy result"
              aria-label="Copy result"
            >
              {feedback === 'Copied' ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
          <div className="result" aria-live="polite" dir="auto">
            {output.text ||
              output.note ||
              (input.trim()
                ? 'No complete phrasebook match. Try the example or use Chrome Translator in the full demo.'
                : 'Enter text to see a result.')}
          </div>
          {output.text && output.note && <small>{output.note}</small>}
        </div>
      </div>
      <section aria-label="Text analysis">
        <h3>Text analysis</h3>
        <p>{stats.words} words · {stats.characters} characters · {stats.sentences} sentences</p>
        <p>Estimated reading: {stats.readingSeconds}s · Speaking: {stats.speakingSeconds}s</p>
        <button type="button" disabled={input === cleanText(input)} onClick={() => { reset(); setBeforeClean(input); change(cleanText(input)) }}>Clean whitespace</button>
        <button type="button" disabled={beforeClean === undefined} onClick={() => { reset(); change(beforeClean); setBeforeClean(undefined) }}>Undo cleaning</button>
        <p><label><input type="checkbox" checked={english} onChange={e => setEnglish(e.target.checked)} /> Analyze English readability</label></p>
        {english && <p>Approximate Flesch reading ease: {readingEase(input) ?? 'Requires at least 20 English words'} (higher is easier)</p>}
        <p>
          <button type="button" disabled={!output.text} onClick={() => download('txt')}>Download TXT</button>
          <button type="button" disabled={!output.text} onClick={() => download('md')}>Download Markdown</button>
        </p>
        <details>
          <summary>Extracted emails ({extracted.emails.length}) and URLs ({extracted.urls.length})</summary>
          <p style={{ overflowWrap: 'anywhere', whiteSpace: 'pre-wrap' }}>{[...extracted.emails, ...extracted.urls].join('\n') || 'No matches'}</p>
        </details>
      </section>
      <div className="base">
        <span>
          <ShieldCheck size={17} />
          Processed on your device
        </span>
        <span role="status">{feedback}</span>
        <button
          onClick={() => {
            reset()
            setBeforeClean(undefined)
            setEnglish(false)
            change(undefined)
            setTarget('de')
            setLanguage('en')
          }}
        >
          <RotateCcw size={15} />
          Reset example
        </button>
      </div>
    </>
  )
}
createRoot(document.getElementById('playground')!).render(<Playground />)
