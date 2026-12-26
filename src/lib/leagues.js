// League helpers for the /leagues landing, detail pages, and comparison.
// Pure functions over src/data/leagues.js so scripts/test-leagues.mjs can
// enforce the invariants (highlights ≤50 words, compare limits, search).

import { leagues } from '../data/leagues.js'

export const GROUP_LABELS = {
  us: 'US Pro',
  intl: 'International',
  emerging: 'Emerging',
  college: 'College',
}

export const SUBGROUP_LABELS = {
  association: 'Association',
  'D-I': 'Division I',
  'D-II': 'Division II',
  'D-III': 'Division III',
  NAIA: 'NAIA',
}

export function groupLabel(league) {
  if (league.group === 'college') return SUBGROUP_LABELS[league.subgroup] || 'College'
  return GROUP_LABELS[league.group] || league.group
}

export function leagueById(id) {
  return leagues.find((l) => l.id === Number(id)) || null
}

// --- Similar leagues (peer groups) -------------------------------------------
// Eight peer groups derived from group/subgroup: every league belongs to
// exactly one, and the counts sum to 177 (enforced in test-leagues).
// "Browse similar leagues" chips on /leagues and the "Similar leagues"
// section on /league/:id both read from here.

export const PEER_GROUPS = [
  { id: 'us-pro', label: 'Major US pro', match: (l) => l.group === 'us' },
  { id: 'international', label: 'International & individual', match: (l) => l.group === 'intl' },
  { id: 'emerging', label: 'Emerging', match: (l) => l.group === 'emerging' },
  { id: 'd1', label: 'NCAA Division I conferences', match: (l) => l.group === 'college' && l.subgroup === 'D-I' },
  { id: 'd2', label: 'NCAA Division II conferences', match: (l) => l.group === 'college' && l.subgroup === 'D-II' },
  { id: 'd3', label: 'NCAA Division III conferences', match: (l) => l.group === 'college' && l.subgroup === 'D-III' },
  { id: 'naia', label: 'NAIA conferences', match: (l) => l.group === 'college' && l.subgroup === 'NAIA' },
  { id: 'associations', label: 'Associations', match: (l) => l.group === 'college' && l.subgroup === 'association' },
]

export function peerGroupFor(league) {
  return PEER_GROUPS.find((g) => g.match(league)) || null
}

export function peerGroupById(id) {
  return PEER_GROUPS.find((g) => g.id === id) || null
}

export function leaguesInPeerGroup(id, pool = leagues) {
  const group = peerGroupById(id)
  if (!group) return []
  return pool.filter((l) => group.match(l))
}

export function peerGroupCounts(pool = leagues) {
  return PEER_GROUPS.map((g) => ({ id: g.id, label: g.label, count: pool.filter((l) => g.match(l)).length }))
}

// Peers of a league: same group, itself excluded, captured first then name.
export function similarLeagues(league, pool = leagues) {
  const group = peerGroupFor(league)
  if (!group) return []
  return pool
    .filter((l) => l.id !== league.id && group.match(l))
    .sort((a, b) => {
      const byStatus = (a.status === 'captured' ? 0 : 1) - (b.status === 'captured' ? 0 : 1)
      if (byStatus !== 0) return byStatus
      return a.name.localeCompare(b.name)
    })
}

export const capturedLeagues = leagues.filter((l) => l.status === 'captured')

// --- Highlights -------------------------------------------------------------
// Three captured leagues, chosen at random per visit. A highlight is the
// league name, its category, and its first steal verbatim — 50 words or
// less in total for every captured league (enforced in test-leagues).

export function highlightText(league) {
  const steal = league.steals && league.steals[0]
  return [league.name, groupLabel(league), steal ? steal.text : '']
    .filter(Boolean)
    .join(' ')
}

export function highlightWordCount(league) {
  return highlightText(league).trim().split(/\s+/).filter(Boolean).length
}

export function pickHighlights(count = 3, random = Math.random, pool = capturedLeagues) {
  const shuffled = [...pool]
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled.slice(0, count)
}

// --- Search -----------------------------------------------------------------
// Dynamic typing search over name + category (group and subgroup labels),
// so "naia", "division i", and "pro" all narrow the list as you type.

export function leagueMatchesSearch(league, search) {
  const q = search.trim().toLowerCase()
  if (!q) return true
  const haystack = [
    league.name,
    groupLabel(league),
    GROUP_LABELS[league.group] || '',
    league.domain || '',
  ]
    .join(' ')
    .toLowerCase()
  return q.split(/\s+/).every((word) => haystack.includes(word))
}

export function searchLeagues(search, pool = leagues) {
  return pool.filter((l) => leagueMatchesSearch(l, search))
}

// --- Comparison -------------------------------------------------------------
// Same plan logic as school compare: 2 columns free, up to 4 with Scout,
// up to 8 with Agency. Locked columns are an upgrade prompt, never
// scrambled or blurred data.

export const MAX_COMPARE_LEAGUES = 8

export function tierForCompareColumn(index) {
  if (index < 2) return null
  if (index < 4) return 'Scout'
  return 'Agency'
}

export function compareRowsFor(league) {
  const captured = league.status === 'captured'
  const topSteal = captured && league.steals && league.steals[0]
  return [
    ['Category', groupLabel(league)],
    ['Status', captured ? 'Captured' : league.status === 'blocked' ? 'Blocked' : 'Capture coming'],
    ['Hero emphasis', captured ? league.heroVerdict : '—'],
    ['Hero copy', captured ? `“${league.heroCopy}”` : '—'],
    ['Tickets / watch', captured ? league.tickets : '—'],
    ['Streaming', captured ? league.streaming : '—'],
    ['Shop', captured ? league.shop : '—'],
    ['Fantasy', captured ? league.fantasy : '—'],
    ['Social', captured ? league.social : '—'],
    ['Top steal', topSteal ? topSteal.text : '—'],
  ]
}
