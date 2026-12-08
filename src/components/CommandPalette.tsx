import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { searchIndex, type SearchItem } from '../lib/nav'
import { AppIcon } from './icons'

function score(item: SearchItem, query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return 1
  const title = item.title.toLowerCase()
  const haystack = `${title} ${item.subtitle} ${item.keywords}`.toLowerCase()
  const tokens = q.split(/\s+/).filter(Boolean)
  if (!tokens.every((t) => haystack.includes(t))) return 0
  if (title.startsWith(q)) return 5
  if (title.includes(q)) return 3
  return 2
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const results = useMemo(() => {
    return searchIndex
      .map((item) => ({ item, s: score(item, query) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 9)
      .map((r) => r.item)
  }, [query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActive(0)
      const t = window.setTimeout(() => inputRef.current?.focus(), 30)
      return () => window.clearTimeout(t)
    }
  }, [open])

  useEffect(() => {
    setActive(0)
  }, [query])

  if (!open) return null

  const go = (item: SearchItem | undefined) => {
    if (!item) return
    navigate(item.to)
    onClose()
  }

  return (
    <div className="palette-wrap" role="dialog" aria-modal="true" aria-label="Search the library">
      <button className="palette-scrim" onClick={onClose} aria-label="Close search" />
      <div className="palette">
        <div className="palette-input">
          <AppIcon name="search" width={17} height={17} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules, labs, subjects, pages…"
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                setActive((a) => Math.min(a + 1, results.length - 1))
              }
              if (e.key === 'ArrowUp') {
                e.preventDefault()
                setActive((a) => Math.max(a - 1, 0))
              }
              if (e.key === 'Enter') {
                e.preventDefault()
                go(results[active])
              }
              if (e.key === 'Escape') onClose()
            }}
          />
          <kbd>esc</kbd>
        </div>

        <div className="palette-results">
          {results.length === 0 ? (
            <p className="palette-empty">Nothing matched “{query}”. Try “correlation”, “docker” or “module 3”.</p>
          ) : (
            results.map((item, i) => (
              <button
                key={item.id}
                className={`palette-item ${i === active ? 'is-active' : ''}`}
                onMouseEnter={() => setActive(i)}
                onClick={() => go(item)}
                type="button"
              >
                <span className="palette-group">{item.group}</span>
                <span className="palette-text">
                  <strong>{item.title}</strong>
                  <small>{item.subtitle}</small>
                </span>
                <AppIcon name="arrow" width={14} height={14} />
              </button>
            ))
          )}
        </div>

        <div className="palette-foot">
          <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
          <span><kbd>↵</kbd> open</span>
          <span><kbd>esc</kbd> close</span>
        </div>
      </div>
    </div>
  )
}
