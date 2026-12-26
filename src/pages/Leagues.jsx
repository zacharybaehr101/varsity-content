import { useMemo, useState } from 'react'
import { leagues } from '../data/leagues'
import LeagueCard from '../components/LeagueCard'
import styles from './Leagues.module.css'

const GROUPS = [
  { id: 'all', label: 'All' },
  { id: 'us', label: 'US Pro' },
  { id: 'intl', label: 'International' },
  { id: 'emerging', label: 'Emerging' },
  { id: 'college', label: 'College' },
]

const SUBGROUPS = [
  { id: '', label: 'All college' },
  { id: 'association', label: 'Associations' },
  { id: 'D-I', label: 'Division I' },
  { id: 'D-II', label: 'Division II' },
  { id: 'D-III', label: 'Division III' },
  { id: 'NAIA', label: 'NAIA' },
]

const GROUP_ORDER = ['us', 'intl', 'emerging', 'college']
const STATUS_ORDER = { captured: 0, blocked: 1, coming: 2 }

const capturedCount = leagues.filter((l) => l.status === 'captured').length
const blockedCount = leagues.filter((l) => l.status === 'blocked').length
const comingCount = leagues.filter((l) => l.status === 'coming').length

export default function Leagues() {
  const [group, setGroup] = useState('all')
  const [subgroup, setSubgroup] = useState('')
  const [capturedOnly, setCapturedOnly] = useState(false)
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    return leagues
      .filter((l) => {
        if (group !== 'all' && l.group !== group) return false
        if (group === 'college' && subgroup && l.subgroup !== subgroup) return false
        if (capturedOnly && l.status !== 'captured') return false
        if (search && !l.name.toLowerCase().includes(search.toLowerCase())) return false
        return true
      })
      .sort((a, b) => {
        // Captured first within each group, then group order, then name.
        const byStatus = STATUS_ORDER[a.status] - STATUS_ORDER[b.status]
        if (byStatus !== 0) return byStatus
        const byGroup = GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group)
        if (byGroup !== 0) return byGroup
        return a.name.localeCompare(b.name)
      })
  }, [group, subgroup, capturedOnly, search])

  const setGroupAndReset = (g) => {
    setGroup(g)
    setSubgroup('')
  }

  return (
    <div className={styles.page}>

      {/* PAGE HEADER */}
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.eyebrow}>2026 Edition</div>
          <h1 className={styles.title}>Leagues &amp; Conferences</h1>
          <p className={styles.sub}>
            The same independent audit method as the school index, applied to the
            homepages of leagues and conferences — pro, international, emerging,
            and college. Every finding ends as a stealable idea.
          </p>
          <div className={styles.counts}>
            <span><strong>{capturedCount}</strong> captured</span>
            <span><strong>{blockedCount}</strong> blocked</span>
            <span><strong>{comingCount}</strong> coming</span>
            <span><strong>{leagues.length}</strong> total</span>
          </div>
        </div>
      </div>

      <div className={styles.container}>

        <p className={styles.method}>
          Each capture covers the homepage plus up to five pillar pages — Schedule &amp;
          Results, Standings &amp; Stats, Tickets &amp; Watch, News &amp; Features, and
          Shop / Fantasy / Membership — taking the league&rsquo;s own equivalent where
          it differs, and recording a pillar as absent where it doesn&rsquo;t exist.
          No scores, no grades, no rankings: comparison is a tool for finding ideas,
          not a verdict.
        </p>

        {/* TOOLBAR */}
        <div className={styles.toolbar}>
          <div className={styles.toolbarLeft}>
            <input
              type="text"
              className={styles.search}
              placeholder="Search leagues..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className={styles.groupBtns}>
              {GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className={`${styles.groupBtn} ${group === g.id ? styles.groupBtnActive : ''}`}
                  onClick={() => setGroupAndReset(g.id)}
                >
                  {g.label}
                </button>
              ))}
            </div>
            {group === 'college' && (
              <select
                className={styles.select}
                value={subgroup}
                onChange={(e) => setSubgroup(e.target.value)}
              >
                {SUBGROUPS.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            )}
            <label className={styles.capturedOnly}>
              <input
                type="checkbox"
                checked={capturedOnly}
                onChange={(e) => setCapturedOnly(e.target.checked)}
              />
              Captured only
            </label>
          </div>
          <div className={styles.toolbarRight}>
            <span className={styles.resultCount}>
              <strong>{filtered.length}</strong> leagues
            </span>
          </div>
        </div>

        {/* LEAGUE LIST */}
        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyText}>No leagues match your filters.</div>
            <button
              className={styles.emptyBtn}
              onClick={() => { setGroupAndReset('all'); setCapturedOnly(false); setSearch('') }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className={styles.list}>
            {filtered.map((league) => (
              <LeagueCard key={league.id} league={league} />
            ))}
          </div>
        )}

        <p className={styles.footnote}>
          Per-league detail pages are a later step — this page is the index of
          captures. Captures dated 2026-11-30–2026-12-15. USL Championship could not be
          captured: the site blocks automated browsing on both routes tried.
          D-II Independent and D-III Independent have no league site at all.
          Chicagoland, California Pacific, Continental, Red River and
          Wolverine–Hoosier returned a blank page after human verification
          on both capture attempts.
        </p>

      </div>
    </div>
  )
}
