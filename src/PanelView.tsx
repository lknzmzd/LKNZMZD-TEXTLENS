import { useEffect, useRef, useMemo, useState, type ReactNode } from 'react'
import {
  AlignLeft,
  ArrowLeft,
  ArrowLeftRight,
  ArrowUpLeft,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Copy,
  CornerLeftUp,
  Feather,
  Download,
  GitCompareArrows,
  FileText,
  Languages,
  LoaderCircle,
  LockKeyhole,
  MousePointer2,
  RefreshCw,
  ScanText,
  Settings2,
  Sparkles,
  SpellCheck,
  Undo2,
  X,
} from 'lucide-react'
import mark from './mark.svg'
import { LANG_LABEL, type Preference, type Props } from './ui'
import { LIMIT, type Capture, type Connection } from './shared'
import { local, words, sample, tools, type Tool, type Output } from './core/local'
import { Review } from './Review'
import { saveText } from './core/review'
import { languages, phraseLanguages, phrases, findPhrases } from './core/phrases'
import { runChrome, models } from './core/chrome'

const icons = {
  translate: Languages,
  simplify: Feather,
  explain: BookOpen,
  correct: SpellCheck,
  summarize: AlignLeft,
}
const names = {
  translate: 'Translate',
  simplify: 'Simplify',
  explain: 'Explain',
  correct: 'Correct',
  summarize: 'Summarize',
}
const results = {
  translate: 'Translation',
  simplify: 'Simplified text',
  explain: 'Explanation',
  correct: 'Corrected text',
  summarize: 'Summary',
}
const messages = {
  waiting: 'Connecting to the current page…',
  linked: 'Highlight text on the page or paste it here.',
  manual: 'To read a new page, click the toolbar icon there. On restricted pages, paste text here.',
  sample: 'Select text in the sample or paste your own.',
}
type Snapshot = {
  input: string
  tool: Tool
  from: string
  to: string
  brief: boolean
  summaryLang: string
}
type Pane = 'main' | 'preferences' | 'help' | 'phrases'
function Language({
  value,
  source = false,
  onChange,
}: {
  value: string
  source?: boolean
  onChange: (s: string) => void
}) {
  return (
    <label className="lang">
      <select
        aria-label={source ? 'Source language' : 'Target language'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {source && <option value="auto">Detect language</option>}
        {Object.entries(languages).map(([code, name]) => (
          <option key={code} value={code}>
            {name}
          </option>
        ))}
      </select>
      <ChevronDown size={15} />
    </label>
  )
}
function Switch({
  value,
  set,
  children,
}: {
  value: boolean
  set: (b: boolean) => void
  children: ReactNode
}) {
  return (
    <button role="switch" className="switch" aria-checked={value} onClick={() => set(!value)}>
      {children}
      <span />
    </button>
  )
}
export function Panel({ bridge, preferences, save, demo = false }: Props) {
  const [pane, setPane] = useState<Pane>('main')
  const [connection, status] = useState<Connection>(demo ? 'sample' : 'waiting')
  const [input, setInput] = useState(demo ? sample : '')
  const [tool, choose] = useState<Tool>('simplify')
  const [from, setFrom] = useState('auto')
  const [prefs, setPrefs] = useState<Preference>(preferences)
  const [brief, setBrief] = useState(true)
  const [summaryLang, setSummaryLang] = useState('en')
  const [modelLang, setModelLang] = useState('en')
  const [answer, setAnswer] = useState<Output>()
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [progress, setProgress] = useState('')
  const [copied, setCopied] = useState(false)
  const [history, setHistory] = useState<Snapshot[]>([])
  const [review, setReview] = useState(false)
  const copyRevision = useRef(0)
  const [confirmModel, setConfirmModel] = useState(false)
  const [phraseQuery, setPhraseQuery] = useState('')
  const job = useRef<AbortController | null>(null)
  const copyTimer = useRef<number>(undefined)
  const editor = useRef<HTMLTextAreaElement>(null)
  const text = input.trim()
  const to = prefs.target
  const Icon = icons[tool]
  const oversize = input.length > LIMIT
  const count = useMemo(() => (oversize ? 0 : words(text).length), [text, oversize])
  const base = useMemo(
    () =>
      oversize
        ? ({ text: '', via: '' } as Output)
        : local(tool, text, tool === 'summarize' ? summaryLang : from, to, brief),
    [tool, text, from, to, brief, oversize, summaryLang],
  )
  const output = answer ?? base
  function reset() {
    job.current?.abort()
    job.current = null
    setReview(false)
    copyRevision.current++
    setAnswer(undefined)
    setError('')
    setProgress('')
    setCopied(false)
    setConfirmModel(false)
  }
  function edit(value: string) {
    reset()
    setNotice('')
    setInput(value)
    setHistory([])
  }
  function reuse() {
    reset()
    setNotice('')
    // Retain the original plus the most recent nine steps in memory.
    setHistory((old) => [
      ...(old.length < 10 ? old : [old[0], ...old.slice(-8)]),
      { input, tool, from, to, brief, summaryLang },
    ])
    setInput(output.text)
    if (tool === 'translate') {
      setFrom(to)
      if (swapSource && Object.hasOwn(languages, swapSource)) update({ target: swapSource })
    }
  }
  function restore(index: number) {
    const step = history[index]
    if (!step) return
    reset()
    setNotice('')
    setInput(step.input)
    choose(step.tool)
    setBrief(step.brief)
    setSummaryLang(step.summaryLang)
    setFrom(step.from)
    if (to !== step.to) update({ target: step.to })
    setHistory(history.slice(0, index))
  }
  useEffect(() => {
    const off = bridge.subscribe((capture: Capture) => {
      if (capture.kind === 'field') {
        setNotice('TextLens skips editable fields. You can paste text here.')
        return
      }
      edit(capture.kind === 'text' ? capture.text : '')
      if (capture.kind === 'long')
        setNotice('This selection exceeds 12,000 characters. Select a shorter passage.')
      if (editor.current) editor.current.scrollTop = 0
    }, status)
    return () => {
      off()
      job.current?.abort()
      window.clearTimeout(copyTimer.current)
    }
  }, [bridge])
  function update(patch: Partial<Preference>) {
    setPrefs((prev) => ({ ...prev, ...patch }))
    if (patch.follow !== undefined) bridge.follow(patch.follow)
    if (patch.target !== undefined) reset()
    save(patch).catch(() => setNotice('Settings will apply only until you close this panel.'))
  }
  function pick(next: Tool) {
    if (tool !== next) {
      reset()
      choose(next)
    }
  }
  async function run() {
    if (!text || oversize) return
    reset()
    const controller = new AbortController()
    job.current = controller
    const signal = controller.signal
    setProgress('Checking availability…')
    try {
      const result = await runChrome({
        text,
        tool,
        from,
        to,
        brief,
        modelLang,
        signal,
        progress: (v) => {
          if (!signal.aborted) setProgress(v)
        },
      })
      if (!signal.aborted) {
        setReview(false)
        setAnswer(result)
      }
    } catch (e) {
      if (!signal.aborted) {
        const message = e instanceof Error ? e.message : 'Try a different selection.'
        setError(message + (base.text ? ' The offline result is still shown.' : ''))
      }
    } finally {
      if (!signal.aborted) {
        setProgress('')
        job.current = null
      }
    }
  }
  async function copy() {
    const revision = ++copyRevision.current
    try {
      await navigator.clipboard.writeText(output.text)
      if (revision !== copyRevision.current) return
      setError('')
      setCopied(true)
      window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => setCopied(false), 1800)
    } catch {
      if (revision !== copyRevision.current) return
      setError('Clipboard access is blocked. Select the result and copy it manually.')
    }
  }
  const swapSource = from === 'auto' ? output.source : from
  function swap() {
    if (!swapSource || !Object.hasOwn(languages, swapSource)) return
    if (output.text) {
      reuse()
      return
    }
    setFrom(to)
    update({ target: swapSource })
  }
  function usePhrase(match: ReturnType<typeof findPhrases>[number]) {
    edit(match.original)
    setFrom(match.source)
    update({ target: match.target })
    choose('translate')
    setPane('main')
    setPhraseQuery('')
  }
  const listed = useMemo(
    () => (pane === 'phrases' ? findPhrases(phraseQuery, to) : []),
    [pane, phraseQuery, to],
  )
  const outputCount = useMemo(() => words(output.text).length, [output.text])
  const reviewable = (tool === 'correct' || tool === 'simplify') && output.text !== text
  const isTranslation = tool === 'translate'
  const canTranslate = !output.note && isTranslation && !output.text
  const showResult = !!text && !oversize
  return (
    <section
      className="lens"
      aria-label="TextLens"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          if (pane !== 'main') setPane('main')
          else if (review) setReview(false)
          else if (progress || confirmModel) reset()
        }
      }}
    >
      <header className="top">
        {pane === 'main' ? (
          <>
            <img src={mark} width="37" height="37" alt="" />
            <div className="brand">
              <strong>TextLens</strong>
              <small>LKNZMZD</small>
            </div>
            <button
              className="icon"
              title="How to use TextLens"
              aria-label="Help"
              onClick={() => setPane('help')}
            >
              <CircleHelp />
            </button>
            <button
              className="icon"
              title="Settings"
              aria-label="Settings"
              onClick={() => setPane('preferences')}
            >
              <Settings2 />
            </button>
          </>
        ) : (
          <>
            <button className="icon" aria-label="Back" onClick={() => setPane('main')}>
              <ArrowLeft />
            </button>
            <h2>
              {pane === 'preferences'
                ? 'Settings'
                : pane === 'help'
                  ? 'Using TextLens'
                  : 'Offline phrasebook'}
            </h2>
          </>
        )}
      </header>
      {pane === 'main' ? (
        <div className="main">
          <div className="block-title">
            <ScanText size={17} />
            <label htmlFor="lens-source">Selected text</label>
            <span className="push meta">
              {oversize ? 'Over limit' : count + ' ' + (count === 1 ? 'word' : 'words')}
            </span>
            {(connection === 'linked' || demo) && (
              <button
                className="icon mini"
                aria-label="Read current selection"
                title="Read current selection"
                onClick={bridge.refresh}
              >
                <RefreshCw />
              </button>
            )}
          </div>
          <div className="input-box">
            <textarea
              ref={editor}
              spellCheck={false}
              autoCorrect="off"
              autoCapitalize="off"
              autoComplete="off"
              id="lens-source"
              dir="auto"
              placeholder={messages[connection]}
              value={input}
              onChange={(e) => edit(e.target.value)}
            />
            {input && (
              <button
                className="icon mini clear"
                title="Clear text"
                aria-label="Clear text"
                onClick={() => {
                  edit('')
                  editor.current?.focus()
                }}
              >
                <X />
              </button>
            )}
          </div>
          {oversize && (
            <p role="alert" className="warning">
              Shorten the text to 12,000 characters or fewer. Nothing has been processed.
            </p>
          )}
          {notice && (
            <p role="status" className="hint">
              {notice}
            </p>
          )}
          {history.length > 0 && (
            <div className="history">
              {history.length > 1 && (
                <button className="link" onClick={() => restore(history.length - 1)}>
                  <Undo2 size={14} />
                  Undo last step
                </button>
              )}
              <button className="link" onClick={() => restore(0)}>
                <CornerLeftUp size={14} />
                Restore original text
              </button>
            </div>
          )}
          {!text && (
            <button
              className="link small"
              onClick={() => {
                edit(sample)
                choose('simplify')
              }}
            >
              <FileText size={14} />
              Try a sample
            </button>
          )}
          <div className="tools" role="group" aria-label="Text tools">
            {tools.map((t) => {
              const Glyph = icons[t]
              return (
                <button key={t} aria-pressed={t === tool} onClick={() => pick(t)}>
                  <Glyph size={20} />
                  {names[t]}
                </button>
              )
            })}
          </div>
          {isTranslation && (
            <div className="translate">
              <Language
                source
                value={from}
                onChange={(s) => {
                  setFrom(s)
                  reset()
                }}
              />
              <button
                className="icon mini"
                aria-label="Swap languages"
                title="Swap languages"
                disabled={!swapSource || !(swapSource in languages)}
                onClick={swap}
              >
                <ArrowLeftRight />
              </button>
              <Language value={to} onChange={(s) => update({ target: s })} />
            </div>
          )}
          {tool === 'summarize' && (
            <>
              <div className="translate">
                <label htmlFor="summaryLang">Passage language</label>
                <label className="lang">
                  <select
                    id="summaryLang"
                    value={summaryLang}
                    onChange={(e) => {
                      reset()
                      setSummaryLang(e.target.value)
                    }}
                  >
                    {phraseLanguages.map((code) => (
                      <option key={code} value={code}>
                        {languages[code]}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={15} />
                </label>
              </div>
              <div className="seg" role="group" aria-label="Summary length">
                {['One sentence', 'Key sentences'].map((name, i) => (
                  <button
                    key={name}
                    aria-pressed={brief === (i === 0)}
                    onClick={() => {
                      reset()
                      setBrief(i === 0)
                    }}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </>
          )}
          {showResult ? (
            <div className="response">
              <div className="block-title result-title">
                <Icon size={17} />
                <h2>{results[tool]}</h2>
                {output.via && <span className="method push">{output.via}</span>}
              </div>
              <div aria-live="polite">
                {output.text && (
                  <div className="result">
                    {reviewable && (
                      <div className="changes">
                        <button
                          className="link"
                          aria-pressed={review}
                          onClick={() => setReview(!review)}
                        >
                          <GitCompareArrows size={15} />
                          {review ? 'Show clean text' : 'Show changes'}
                        </button>
                        <span>
                          {outputCount} {outputCount === 1 ? 'word' : 'words'}
                        </span>
                      </div>
                    )}
                    {review && reviewable ? (
                      <Review before={text} after={output.text} />
                    ) : (
                      <div className="result-body" dir="auto" tabIndex={0}>
                        {output.text}
                      </div>
                    )}
                    <div className="row">
                      <button className="reuse" title="Use result as selected text" onClick={reuse}>
                        <CornerLeftUp size={15} />
                        Use as input
                      </button>
                      <button
                        className="icon push"
                        title="Save result as a text file"
                        aria-label="Save result as TXT"
                        onClick={() => saveText(output.text, tool)}
                      >
                        <Download size={16} />
                      </button>
                      <button className="primary" onClick={copy}>
                        {copied ? <Check size={15} /> : <Copy size={15} />}
                        {copied ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>
                )}
                {output.note && <p className="hint">{output.note}</p>}
                {output.source && from === 'auto' && (
                  <p className="hint">
                    {languages[output.source] ?? output.source} → {languages[to]}
                  </p>
                )}
              </div>
              {error && (
                <p role="alert" className="warning">
                  {error}
                </p>
              )}
              {progress ? (
                <div role="status" className="busy">
                  <LoaderCircle size={16} />
                  {progress}
                  <button className="link push" onClick={reset}>
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  {canTranslate &&
                    (models.Translator ? (
                      <div className="download">
                        <button className="primary wide" onClick={run}>
                          <Languages size={17} />
                          Translate to {languages[to]}
                        </button>
                        <p className="hint">Chrome may download language packs on first use.</p>
                      </div>
                    ) : (
                      <p className="hint">
                        This selection is outside the offline phrasebook. For full translations, use
                        desktop Chrome with a supported language pair.
                      </p>
                    ))}
                  {isTranslation ? (
                    <button className="link small" onClick={() => setPane('phrases')}>
                      <BookOpen size={15} />
                      Browse offline phrases
                      <ChevronRight size={14} />
                    </button>
                  ) : answer ? (
                    <button className="link small" onClick={reset}>
                      <Undo2 size={15} />
                      Show basic result
                    </button>
                  ) : confirmModel ? (
                    <div className="ask">
                      <strong>Use Chrome AI for this selection?</strong>
                      <p>
                        Chrome may download a large model. The offline result stays available if
                        Chrome cannot run this language.
                      </p>
                      <div className="translate">
                        <label htmlFor="modelLang">Text language</label>
                        <label className="lang">
                          <select
                            id="modelLang"
                            value={modelLang}
                            onChange={(e) => setModelLang(e.target.value)}
                          >
                            {phraseLanguages.map((code) => (
                              <option key={code} value={code}>
                                {languages[code]}
                              </option>
                            ))}
                          </select>
                          <ChevronDown size={15} />
                        </label>
                      </div>
                      <div className="row">
                        <button className="link" onClick={() => setConfirmModel(false)}>
                          Cancel
                        </button>
                        <button className="primary push" onClick={run}>
                          Continue
                        </button>
                      </div>
                    </div>
                  ) : models.LanguageModel ? (
                    <button
                      className="ai"
                      onClick={() => {
                        if (tool === 'summarize') setModelLang(summaryLang)
                        setConfirmModel(true)
                      }}
                    >
                      <Sparkles size={16} />
                      Try with Chrome AI
                      <ChevronRight className="push" size={16} />
                    </button>
                  ) : null}
                </>
              )}
            </div>
          ) : (
            !oversize && (
              <div className="empty">
                <MousePointer2 size={23} />
                <h2>
                  {connection === 'manual' ? 'Paste text to start' : 'Select a passage to start'}
                </h2>
                <p>
                  Choose a tool above to see the result here. You can also edit the text directly.
                </p>
              </div>
            )
          )}
        </div>
      ) : pane === 'preferences' ? (
        <div className="secondary">
          <h3>Selection</h3>
          <Switch value={prefs.follow} set={(follow) => update({ follow })}>
            Follow new selections
          </Switch>
          <p>
            Automatically replace the input when you select more text on the connected page. When
            off, use the refresh button to read the selection.
          </p>
          <h3>Translation</h3>
          <div className="setting">
            Translate into
            <Language value={to} onChange={(s) => update({ target: s })} />
          </div>
          <p>{LANG_LABEL}</p>
          <h3>On-device tools</h3>
          <p>
            English rules, a glossary, key sentences and the phrasebook are included. Chrome checks
            device and language support when you run an optional tool.
          </p>
          <div className="availability">
            Chrome Translator<span>{models.Translator ? 'API detected' : 'Unavailable'}</span>
          </div>
          <div className="availability">
            Chrome AI<span>{models.LanguageModel ? 'API detected' : 'Unavailable'}</span>
          </div>
          <p>
            {demo
              ? 'Demo preferences reset on reload.'
              : 'Only the two settings above are saved locally.'}{' '}
            Selections and results stay in memory while you work.
          </p>
          <button className="link small" onClick={() => setPane('help')}>
            How to use TextLens
            <ChevronRight size={15} />
          </button>
        </div>
      ) : pane === 'help' ? (
        <div className="secondary">
          <h3>Read alongside a page</h3>
          <p>
            {demo
              ? 'This interactive demo uses a sample article. Select a phrase in the article or paste your own text. The installed extension works alongside ordinary webpages.'
              : 'Highlight text on a webpage, then click the TextLens toolbar icon, press Alt + Shift + L (Control + Shift + L on Mac), or right-click and choose “Open selection in TextLens”.'}
          </p>
          <p>
            For a new site, click the extension icon again. TextLens skips editable fields and
            embedded frames. On a restricted page, paste up to 12,000 characters.
          </p>
          <h3>Choose a tool</h3>
          <p>
            <b>Translate</b> uses a small offline phrasebook and optional Chrome language packs.
            Pick the source yourself for short selections.
          </p>
          <p>
            <b>Simplify</b> replaces common English phrases. <b>Explain</b> looks for glossary terms
            and sentence patterns. <b>Correct</b> checks common English errors. <b>Summarize</b>{' '}
            selects key sentences using the passage language you choose.
          </p>
          <p>
            Choose “Try with Chrome AI” for a more flexible response in your chosen language, if
            supported by Chrome. Always check the result.
          </p>
          <h3>Review and save</h3>
          <p>
            In Simplify or Correct, choose <b>Show changes</b> to see additions and deletions. Copy
            and the download button always use clean text. Use a result as input for another pass,
            then undo steps or restore your original selection.
          </p>
          <h3>Support</h3>
          <p>
            Visit{' '}
            <a
              href="https://github.com/lknzmzd/LKNZMZD-TEXTLENS/issues"
              target="_blank"
              rel="noopener noreferrer"
            >
              TextLens issues
            </a>{' '}
            for help. Use invented text in public reports.
          </p>
          <h3>Private by design</h3>
          <p>
            TextLens sends no text to a server. Chrome may download language packs or a model on
            request. Only Copy writes to your clipboard. Your original page stays unchanged.
          </p>
          <button className="link small" onClick={() => setPane('phrases')}>
            <BookOpen size={15} />
            Browse offline phrases
            <ChevronRight size={15} />
          </button>
        </div>
      ) : (
        <div className="secondary">
          <p>
            Search {phrases.length} entries in {phraseLanguages.map((c) => languages[c]).join(', ')}
            . Choose a pair to open it in Translate.
          </p>
          <input
            type="search"
            aria-label="Search all languages"
            placeholder="Search all languages"
            value={phraseQuery}
            onChange={(e) => setPhraseQuery(e.target.value)}
          />
          {listed.map((match) => (
            <button key={match.id} className="phrase" onClick={() => usePhrase(match)}>
              <span className="pair">
                <small className="codes">
                  {match.source} → {match.target}
                </small>
                <span lang={match.source}>{match.original}</span>
                <small lang={match.target}>{match.translation}</small>
              </span>
              <ArrowUpLeft size={16} />
            </button>
          ))}
          {!listed.length && <p>No matching phrases.</p>}
        </div>
      )}
      <footer>
        <LockKeyhole size={13} />
        Processed on this device
        {pane === 'main' && (
          <button className="privacy" title="How TextLens works" onClick={() => setPane('help')}>
            {demo
              ? 'Demo'
              : connection === 'linked'
                ? prefs.follow
                  ? 'Live selection'
                  : 'Manual selection'
                : connection === 'manual'
                  ? 'Paste mode'
                  : 'Connecting'}
          </button>
        )}
        {pane !== 'main' && <span className="push">v1.2.0</span>}
      </footer>
    </section>
  )
}
