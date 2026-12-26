import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { leagues } from '../data/leagues'
import { groupLabel, leagueMatchesSearch, pickHighlights } from '../lib/leagues'
import LeagueCompare from '../components/LeagueCompare'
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
  // Three captured leagues at random, fresh on every visit.
  const [highlights, setHighlights] = useState(() => pickHighlights(3))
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
        if (!leagueMatchesSearch(l, search)) return false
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
            See how the leagues say it — pro, international, emerging, and
            college homepages, audited for phrases and themes worth stealing.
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

        {/* THREE AT RANDOM */}
        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Three leagues, at random</h2>
            <button
              type="button"
              className={styles.reshuffle}
              onClick={() => setHighlights(pickHighlights(3))}
            >
              Show me three more
            </button>
          </div>
          <p className={styles.sectionLede}>
            Fifty words or less each: the league, its world, and one idea
            worth stealing from its homepage.
          </p>
          <div className={styles.highlights}>
            {highlights.map((league) => (
              <article key={league.id} className={styles.highlight}>
                <div className={styles.highlightMeta}>{groupLabel(league)}</div>
                <h3 className={styles.highlightName}>
                  <Link to={`/league/${league.id}`}>{league.name}</Link>
                </h3>
                <p className={styles.highlightSteal}>
                  <span className={styles.stealTag}>{league.steals[0].tag}</span>{' '}
                  {league.steals[0].text}
                </p>
                <Link to={`/league/${league.id}`} className={styles.highlightLink}>
                  View league →
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* SEARCH */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Find a league</h2>
          <p className={styles.sectionLede}>
            Type a name or a world — NAIA, Division I, pro — and the list
            narrows as you type. Every league has its own page.
          </p>

          <div className={styles.toolbar}>
            <div className={styles.toolbarLeft}>
              <input
                type="text"
                className={styles.search}
                placeholder="Search leagues..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search leagues"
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
                  aria-label="College subgroup"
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

          {filtered.length === 0 ? (
            <div className={styles.empty}>
              <div className={styles.emptyText}>
                Nothing matches that yet. Try a shorter search, or clear the filters.
              </div>
              <button
                className={styles.emptyBtn}
                onClick={() => { setGroupAndReset('all'); setCapturedOnly(false); setSearch('') }}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <ul className={styles.rows}>
              {filtered.map((league) => (
                <li key={league.id}>
                  <Link to={`/league/${league.id}`} className={styles.row}>
                    <span className={styles.rowName}>{league.name}</span>
                    <span className={styles.rowMeta}>{groupLabel(league)}</span>
                    <span className={styles.rowDetail}>
                      {league.status === 'captured'
                        ? league.heroVerdict
                        : league.status === 'blocked'
                          ? 'Capture blocked'
                          : 'Capture coming'}
                    </span>
                    <span className={styles.rowArrow} aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* COMPARE */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Compare leagues</h2>
          <p className={styles.sectionLede}>
            Same fields, side by side — no verdict, no ranking. The
            differences are the point. 2 leagues free · up to 4 with Scout ·
            up to 8 with Agency.
          </p>
          <LeagueCompare />
        </section>

        <p className={styles.method}>
          Each capture covers the homepage plus up to five pillar pages — Schedule &amp;
          Results, Standings &amp; Stats, Tickets &amp; Watch, News &amp; Features, and
          Shop / Fantasy / Membership — taking the league&rsquo;s own equivalent where
          it differs, and recording a pillar as absent where it doesn&rsquo;t exist.
          Captures dated 2026-11-30–2026-12-15.
        </p>

      </div>
    </div>
  )
}
