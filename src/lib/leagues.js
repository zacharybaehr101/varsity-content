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
