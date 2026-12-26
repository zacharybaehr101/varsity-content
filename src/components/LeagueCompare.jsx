import { useState } from 'react'
import { Link } from 'react-router-dom'
import LeagueTypeahead from './LeagueTypeahead'
import {
  MAX_COMPARE_LEAGUES,
  compareRowsFor,
  groupLabel,
  tierForCompareColumn,
} from '../lib/leagues'
import styles from './LeagueCompare.module.css'

// Side-by-side league comparison. Same plan logic as school compare:
// 2 leagues free, up to 4 with Scout, up to 8 with Agency. Locked
// columns show a padlock + upgrade prompt — never scrambled data.
export default function LeagueCompare({ initialLeague = null }) {
  const [selected, setSelected] = useState(initialLeague ? [initialLeague] : [])

  // Parents pass key={league.id} so navigating between detail pages
  // remounts with that league preselected.

  const add = (league) => {
    setSelected((prev) =>
      prev.some((l) => l.id === league.id) || prev.length >= MAX_COMPARE_LEAGUES
        ? prev
        : [...prev, league],
    )
  }

  const remove = (id) => setSelected((prev) => prev.filter((l) => l.id !== id))

  const rows = selected.map((league) => compareRowsFor(league))
  const rowLabels = rows[0] ? rows[0].map(([label]) => label) : []

  return (
    <div>
      <div className={styles.pickers}>
        {selected.map((league, i) => {
          const tier = tierForCompareColumn(i)
          return (
            <span key={league.id} className={styles.chip}>
              <Link to={`/league/${league.id}`} className={styles.chipName}>
                {league.name}
              </Link>
              <span className={styles.chipMeta}>{groupLabel(league)}</span>
              {tier && <span className={styles.tierTag}>{tier}</span>}
              <button
                type="button"
                className={styles.chipRemove}
                onClick={() => remove(league.id)}
                aria-label={`Remove ${league.name} from comparison`}
              >
                ✕
              </button>
            </span>
          )
        })}
        {selected.length < MAX_COMPARE_LEAGUES && (
          <LeagueTypeahead
            onPick={add}
            excludeIds={selected.map((l) => l.id)}
            placeholder={
              selected.length === 0
                ? 'Type a league to compare…'
                : 'Type to add another league…'
            }
          />
        )}
      </div>

      {selected.length === 0 && (
        <p className={styles.hint}>
          Start typing a league name — NFL, NAIA, Division I — and pick from
          the suggestions. Two leagues compare free.
        </p>
      )}
      {selected.length === 1 && (
        <p className={styles.hint}>
          Add one more league to see them side by side.
        </p>
      )}

      {selected.length >= 2 && (
        <div className={styles.wrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th aria-label="Field" />
                {selected.map((league, i) => {
                  const tier = tierForCompareColumn(i)
                  return (
                    <th key={league.id}>
                      <Link to={`/league/${league.id}`}>{league.name}</Link>
                      {tier && <span className={styles.tierTag}>{tier}</span>}
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {rowLabels.map((label, r) => (
                <tr key={label}>
                  <td className={styles.label}>{label}</td>
                  {selected.map((league, i) => {
                    const tier = tierForCompareColumn(i)
                    if (tier) {
                      if (r !== 0) return null
                      return (
                        <td
                          key={league.id}
                          rowSpan={rowLabels.length}
                          className={styles.lockCell}
                        >
                          <span className={styles.lockIcon} aria-hidden="true">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                          </span>
                          <div className={styles.lockTitle}>Locked</div>
                          <div className={styles.lockText}>
                            {tier === 'Scout'
                              ? 'Compare up to 4 leagues with Scout'
                              : 'Compare up to 8 leagues with Agency'}
                          </div>
                          <Link to="/pricing" className={styles.unlockBtn}>
                            Unlock {tier} — {tier === 'Scout' ? '$39/mo' : '$129/mo'}
                          </Link>
                        </td>
                      )
                    }
                    return <td key={league.id}>{rows[i][r][1]}</td>
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
