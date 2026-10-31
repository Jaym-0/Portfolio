import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type MouseEvent } from 'react'
import { commandNames, commandRegistry, sectionDirectories, type NavigationRequest } from './commands'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { navigateToPage } from '../../lib/navigation'
import { pageFromPath } from '../../data/navigation'

type Entry = { id: number; kind: 'command' | 'output' | 'error'; text: string }

const asciiDune = [
  '████   █   █  █   █  █████  ',
  '█  █   █   █  ██  █  █      ',
  '█  █   █   █  █ █ █  ████   ',
  '█  █   █   █  █  ██  █      ',
  '████    ███   █   █  █████  '
];

export function DuneTerminal({
  open,
  mode,
  onClose,
  minimized = false,
  onToggleMinimized,
}: {
  open: boolean
  mode: 'embedded' | 'dialog'
  onClose: () => void
  minimized?: boolean
  onToggleMinimized?: () => void
}) {
  const reducedMotion = useReducedMotion()
  const [entries, setEntries] = useState<Entry[]>([])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [busy, setBusy] = useState(false)
  const [pendingNavigation, setPendingNavigation] = useState<NavigationRequest | null>(null)
  const outputRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const refocusWhenReadyRef = useRef(false)
  const sequenceRef = useRef(0)
  const timersRef = useRef<number[]>([])

  useEffect(() => () => timersRef.current.forEach(window.clearTimeout), [])
  useEffect(() => {
    if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight
  }, [entries])
  useEffect(() => {
    if (open && (mode === 'dialog' || window.matchMedia('(pointer: fine)').matches)) {
      inputRef.current?.focus({ preventScroll: true })
    }
  }, [open, mode])
  useEffect(() => {
    if (open && !busy && refocusWhenReadyRef.current) {
      refocusWhenReadyRef.current = false
      window.requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }))
    }
  }, [busy, open])

  const addEntry = (kind: Entry['kind'], text: string) => {
    setEntries((current) => [...current, { id: ++sequenceRef.current, kind, text }])
  }

  const appendAnimated = (lines: string[]) => {
    if (!lines.length) return
    if (reducedMotion) {
      lines.forEach((line) => addEntry('output', line))
      return
    }
    setBusy(true)
    lines.forEach((line, index) => {
      const timer = window.setTimeout(() => {
        addEntry('output', line)
        if (index === lines.length - 1) setBusy(false)
      }, 54 * (index + 1))
      timersRef.current.push(timer)
    })
  }

  const execute = (raw: string) => {
    const normalized = raw.trim().toLowerCase()
    if (!normalized) return
    setHistory((current) => [...current, normalized])
    setHistoryIndex(-1)
    if (normalized === 'clear') {
      timersRef.current.forEach(window.clearTimeout)
      timersRef.current = []
      setBusy(false)
      setEntries([])
      setPendingNavigation(null)
      return
    }

    addEntry('command', normalized)
    const parsed = normalized.match(/^cd(?:(?:\s+)|(?=["']))(.*)$/)
    const command = normalized === 'cd..' ? 'cd..' : parsed ? 'cd' : normalized.split(/\s+/, 1)[0]
    const argument = parsed?.[1]?.trim() ?? (command === 'cd' ? '' : normalized.slice(command.length).trim())
    if (!commandNames.includes(command as (typeof commandNames)[number])) {
      appendAnimated([`Command not recognized: ${normalized}`, "Type 'help' to see available commands."])
      return
    }
    const currentPage = pageFromPath(window.location.pathname)
    const result = commandRegistry[command as (typeof commandNames)[number]](argument, currentPage)
    if (result.navigateTo) setPendingNavigation(result.navigateTo)
    if (result.output) appendAnimated(result.output)
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (busy) return
    const current = input
    setInput('')
    if (pendingNavigation && !current.trim()) {
      const target = pendingNavigation
      setPendingNavigation(null)
      if (mode === 'dialog') onClose()
      navigateToPage(target.id, reducedMotion)
      return
    }
    if (current.trim()) setPendingNavigation(null)
    if (current.trim()) {
      refocusWhenReadyRef.current = !reducedMotion && current.trim().toLowerCase() !== 'clear'
    }
    execute(current)
    if (!refocusWhenReadyRef.current) window.requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }))
  }

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (!history.length) return
      const nextIndex = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(nextIndex)
      setInput(history[nextIndex] ?? '')
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (historyIndex < 0) return
      const nextIndex = historyIndex + 1
      setHistoryIndex(nextIndex >= history.length ? -1 : nextIndex)
      setInput(nextIndex >= history.length ? '' : history[nextIndex] ?? '')
    } else if (event.key === 'Tab') {
      event.preventDefault()
      const prefix = input.trim().toLowerCase()
      if (!prefix) return
      if (prefix.startsWith('cd ')) {
        const folderPrefix = prefix.slice(3)
        const matches = sectionDirectories.filter(({ name }) => name.startsWith(folderPrefix)).map(({ name }) => name)
        if (matches.length === 1) setInput(`cd ${matches[0]}`)
        else if (matches.length > 1) appendAnimated([`Possible folders: ${matches.join(', ')}`])
        return
      }
      const matches = commandNames.filter((command) => command.startsWith(prefix))
      if (matches.length === 1) setInput(matches[0])
      else if (matches.length > 1) appendAnimated([`Possible completions: ${matches.join(', ')}`])
    } else if (event.key === 'Escape' && pendingNavigation) {
      event.preventDefault()
      event.stopPropagation()
      setPendingNavigation(null)
    }
  }

  const closeOnBackdrop = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      setPendingNavigation(null)
      onClose()
      window.requestAnimationFrame(() => document.getElementById('dune-open-button')?.focus())
    }
  }

  const onDialogKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      setPendingNavigation(null)
      onClose()
      window.requestAnimationFrame(() => document.getElementById('dune-open-button')?.focus())
    } else if (event.key === 'Tab') {
      event.preventDefault()
      inputRef.current?.focus()
    }
  }

  if (!open) return null

  const terminalWindow = (
    <section className={`dune-window ${minimized ? 'dune-window-minimized' : ''}`} aria-label="DUNE portfolio terminal" data-pond-ignore>
      <header className="dune-titlebar">
        <div className="dune-window-title"><span className="dune-title-icon" aria-hidden="true">&gt;_</span><span>DUNE</span></div>
        {mode === 'embedded' && onToggleMinimized && <button
          className="dune-mobile-toggle"
          type="button"
          onClick={onToggleMinimized}
          aria-label={minimized ? 'Expand DUNE terminal' : 'Minimize DUNE terminal'}
          aria-expanded={!minimized}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d={minimized ? 'm5 8 5 5 5-5' : 'm5 12 5-5 5 5'} /></svg>
        </button>}
      </header>
      {!minimized && <div className="dune-content">
        <div className="dune-output" ref={outputRef} aria-live="polite" aria-relevant="additions text" onClick={() => inputRef.current?.focus()}>
          {entries.length === 0 ? (
            <div className={`dune-welcome ${reducedMotion ? '' : 'dune-welcome-reveal'}`}>
              <pre className="dune-ascii" role="img" aria-label="DUNE terminal logo">{asciiDune.join('\n')}</pre>
              <p className="dune-subtitle">Personal Portfolio Terminal</p>
              <p className="dune-instruction">Type <kbd>&apos;help&apos;</kbd> to see available commands.</p>
            </div>
          ) : entries.map((entry) => (
            <div key={entry.id} className={`dune-line dune-line-${entry.kind}`}>
              {entry.kind === 'command' ? <><span className="dune-prompt">DUNE &gt;</span><span className="dune-command-text"> {entry.text}</span></> : entry.text}
            </div>
          ))}
        </div>
        <form className={`dune-input-row ${input ? 'dune-input-has-text' : ''}`} onSubmit={submit} onClick={() => inputRef.current?.focus()}>
          <label className="dune-prompt" htmlFor="dune-command-input">DUNE &gt;</label>
          {!input && <span className="dune-block-cursor" aria-hidden="true" />}
          <input
            ref={inputRef}
            id="dune-command-input"
            type="text"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            inputMode="text"
            aria-label="Enter a DUNE command"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={onInputKeyDown}
            disabled={busy}
          />
        </form>
      </div>}
    </section>
  )

  if (mode === 'embedded') return <div className={`dune-embedded ${minimized ? 'dune-embedded-minimized' : ''}`}>{terminalWindow}</div>

  return (
    <div className="dune-overlay" onMouseDown={closeOnBackdrop}>
      <div className="dune-dialog" role="dialog" aria-modal="true" aria-label="DUNE portfolio terminal" onKeyDown={onDialogKeyDown}>
        {terminalWindow}
      </div>
    </div>
  )
}
