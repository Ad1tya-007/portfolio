import { useEffect, useRef, useState } from 'react'
import AppWindow from './AppWindow'
import { HOME_ID, getTerminalPath, runTerminalCommand } from '../utils/terminalFs'
import './TerminalApp.css'

const WELCOME = [
  'Portfolio Terminal',
  'Type help to list commands. Use ls, cd, cat, and open to browse the desktop.',
  '',
]

function TerminalApp({
  appearance = 'dark',
  isActive,
  zIndex,
  minimized,
  initialOffset,
  hiddenIds = [],
  onClose,
  onMinimize,
  onFocus,
  onOpenItem,
}) {
  const [cwdId, setCwdId] = useState(HOME_ID)
  const [lines, setLines] = useState(WELCOME)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const inputRef = useRef(null)
  const scrollerRef = useRef(null)

  useEffect(() => {
    if (isActive && !minimized) {
      inputRef.current?.focus()
    }
  }, [isActive, minimized])

  useEffect(() => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollTop = scrollerRef.current.scrollHeight
    }
  }, [lines, input])

  const prompt = `guest@portfolio ${getTerminalPath(cwdId)} %`

  const submit = () => {
    const command = input
    const result = runTerminalCommand(command, cwdId, hiddenIds)
    setHistory((prev) => (command.trim() ? [...prev, command] : prev))
    setHistoryIndex(-1)
    setInput('')
    setCwdId(result.cwdId)

    if (result.clear) {
      setLines([])
    } else {
      setLines((prev) => [...prev, `${prompt} ${command}`, ...result.lines, ''])
    }

    if (result.openItem && onOpenItem) {
      onOpenItem(result.openItem)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      submit()
      return
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (!history.length) return
      const nextIndex = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(nextIndex)
      setInput(history[nextIndex])
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex < 0) return
      const nextIndex = historyIndex + 1
      if (nextIndex >= history.length) {
        setHistoryIndex(-1)
        setInput('')
      } else {
        setHistoryIndex(nextIndex)
        setInput(history[nextIndex])
      }
    }
  }

  return (
    <AppWindow
      appId="terminal"
      title="Terminal"
      appearance={appearance}
      isActive={isActive}
      zIndex={zIndex}
      minimized={minimized}
      initialOffset={initialOffset}
      width={720}
      height={440}
      onClose={onClose}
      onMinimize={onMinimize}
      onFocus={onFocus}
      className="terminal-window"
    >
      <div
        className="terminal-app"
        ref={scrollerRef}
        onMouseDown={() => inputRef.current?.focus()}
      >
        {lines.map((line, index) => (
          <pre key={`${index}-${line}`} className="terminal-line">
            {line}
          </pre>
        ))}
        <div className="terminal-input-row">
          <span className="terminal-prompt">{prompt}</span>
          <input
            ref={inputRef}
            className="terminal-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            aria-label="Terminal input"
            data-terminal-input="true"
          />
        </div>
      </div>
    </AppWindow>
  )
}

export default TerminalApp
