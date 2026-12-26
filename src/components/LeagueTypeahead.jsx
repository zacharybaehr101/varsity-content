import { useMemo, useRef, useState } from 'react'
import { leagues } from '../data/leagues'
import { groupLabel, searchLeagues } from '../lib/leagues'
import styles from './LeagueTypeahead.module.css'

// Type-ahead league picker: dynamic typing search with suggestions,
// instead of a 175-item dropdown. Matches name + category as you type.
export default function LeagueTypeahead({
  onPick,
  excludeIds = [],
  placeholder = 'Type to search leagues…',
  label = 'Add a league to compare',
}) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [highlighted, setHighlighted] = useState(0)
  const inputRef = useRef(null)

  const suggestions = useMemo(() => {
    if (!query.trim()) return []
    return searchLeagues(query, leagues)
      .filter((l) => !excludeIds.includes(l.id))
      .sort((a, b) => a.name.localeCompare(b.name))
      .slice(0, 8)
  }, [query, excludeIds])

  const pick = (league) => {
    onPick(league)
    setQuery('')
    setOpen(false)
    setHighlighted(0)
    inputRef.current?.focus()
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setOpen(true)
      setHighlighted((h) => Math.min(h + 1, suggestions.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlighted((h) => Math.max(h - 1, 0))
    } else if (e.key === 'Enter' && open && suggestions[highlighted]) {
      e.preventDefault()
      pick(suggestions[highlighted])
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  return (
    <div className={styles.wrap}>
      <input
        ref={inputRef}
        type="text"
        className={styles.input}
        placeholder={placeholder}
        value={query}
        aria-label={label}
        role="combobox"
        aria-expanded={open && suggestions.length > 0}
        aria-controls="league-typeahead-list"
        onChange={(e) => {
          setQuery(e.target.value)
          setOpen(true)
          setHighlighted(0)
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        onKeyDown={onKeyDown}
      />
      {open && query.trim() && (
        <ul className={styles.list} id="league-typeahead-list" role="listbox">
          {suggestions.length === 0 ? (
            <li className={styles.none}>No leagues match “{query}”.</li>
          ) : (
            suggestions.map((league, i) => (
              <li key={league.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={i === highlighted}
                  className={`${styles.option} ${i === highlighted ? styles.optionActive : ''}`}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => pick(league)}
                  onMouseEnter={() => setHighlighted(i)}
                >
                  <span className={styles.optionName}>{league.name}</span>
                  <span className={styles.optionMeta}>
                    {groupLabel(league)}
                    {league.status !== 'captured' ? ` · ${league.status}` : ''}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  )
}
