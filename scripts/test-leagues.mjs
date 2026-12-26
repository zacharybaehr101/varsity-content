// Verification for the Leagues & Conferences index (node scripts/test-leagues.mjs).
//
// Source of truth for names/grouping: varsity-league-index-2026-11-30.md
// (177 leagues: US pro 21, International & individual 26, Emerging 8,
// College 122 — associations 2, D-I 32, D-II 24, D-III 44, NAIA 20).
// Captured-league evidence: varsity-leagues-wave1/2/3/4-sweep-2026-11-30.md
// and varsity-leagues-wave5/6/7-sweep-2026-12-01.md
// (39 captured + USL Championship blocked, captures dated 2026-11-30;
// 30 more captured in waves 5–7, captures dated 2026-12-01;
// 30 more captured in waves 8–10, captures dated 2026-12-01;
// 9 more captured in wave 11, captures dated 2026-12-02, plus D-II
// Independent recorded as blocked — no league site exists;
// 59 more captured in waves 12–18, captures dated 2026-12-15, plus
// D-III Independent (no league site) and Chicagoland, California
// Pacific, Continental, Red River and Wolverine–Hoosier (blank
// soft-block) blocked. Index complete: 167 captured, 8 blocked,
// 0 coming. LOVB + Major League Volleyball added 2026-12-25 as wave 19:
// 169 captured, 8 blocked, 0 coming of 177.)
//
// Rules enforced here:
// - 177 records, ids 1–177 contiguous, groups/subgroups sum to 177.
// - Captured 169 + blocked 8 + coming 0.
// - No duplicate (name, subgroup) pairs. ("Independent" is legitimately
//   the index's literal name for both the D-II and the D-III independent
//   entries, so uniqueness is on the pair, not the bare name.)
// - Every captured record has heroVerdict + heroCopy + domain, 3–5 steals
//   with tags from the allowed set, and a captureDate/wave.
// - No 'coming' record carries hero/domain/findings fields — nothing is
//   invented for an uncaptured league.
// - Blocked records carry a blockedNote and no evidence fields.
//
// If the data changes, these fail loudly on purpose.

import { leagues } from '../src/data/leagues.js'
import {
  capturedLeagues,
  compareRowsFor,
  highlightWordCount,
  leagueById,
  leaguesInPeerGroup,
  peerGroupCounts,
  peerGroupFor,
  pickHighlights,
  searchLeagues,
  similarLeagues,
  tierForCompareColumn,
  PEER_GROUPS,
  MAX_COMPARE_LEAGUES,
} from '../src/lib/leagues.js'

let passed = 0
let failed = 0
function check(name, actual, expected) {
  const ok = actual === expected
  if (ok) passed += 1
  else failed += 1
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name} — got ${JSON.stringify(actual)}, want ${JSON.stringify(expected)}`)
}

const TAGS = new Set(['story', 'promotion', 'video', 'social', 'feature', 'commercial'])
const EVIDENCE_FIELDS = ['domain', 'heroVerdict', 'heroCopy', 'cms', 'tickets', 'streaming', 'shop', 'fantasy', 'social', 'breakage', 'steals']

// --- Shape -----------------------------------------------------------------
check('total leagues', leagues.length, 177)
check(
  'ids 1–177 contiguous',
  JSON.stringify(leagues.map((l) => l.id)) === JSON.stringify(Array.from({ length: 177 }, (_, i) => i + 1)),
  true,
)

// --- Groups ----------------------------------------------------------------
const byGroup = (g) => leagues.filter((l) => l.group === g).length
check('US pro leagues', byGroup('us'), 21)
check('International leagues', byGroup('intl'), 26)
check('Emerging leagues', byGroup('emerging'), 8)
check('College leagues', byGroup('college'), 122)
const bySubgroup = (s) => leagues.filter((l) => l.group === 'college' && l.subgroup === s).length
check('College associations', bySubgroup('association'), 2)
check('College D-I', bySubgroup('D-I'), 32)
check('College D-II', bySubgroup('D-II'), 24)
check('College D-III', bySubgroup('D-III'), 44)
check('College NAIA', bySubgroup('NAIA'), 20)

// --- Statuses ---------------------------------------------------------------
const byStatus = (s) => leagues.filter((l) => l.status === s).length
check('captured leagues', byStatus('captured'), 169)
check('blocked leagues', byStatus('blocked'), 8)
check('coming leagues', byStatus('coming'), 0)

// --- Uniqueness -------------------------------------------------------------
const pairs = leagues.map((l) => `${l.name}::${l.subgroup || ''}`)
check('no duplicate (name, subgroup) pairs', new Set(pairs).size, 177)
// The one legitimate shared name: "Independent" in D-II and D-III.
check(
  '"Independent" appears once per subgroup',
  JSON.stringify(leagues.filter((l) => l.name === 'Independent').map((l) => l.subgroup).sort()),
  JSON.stringify(['D-II', 'D-III']),
)

// --- Captured records carry full evidence ------------------------------------
const captured = leagues.filter((l) => l.status === 'captured')
check(
  'every captured record has heroVerdict + heroCopy + domain',
  captured.every((l) => l.heroVerdict && l.heroCopy && l.domain),
  true,
)
check(
  'every captured record has captureDate 2026-11-30 (waves 1–4), 2026-12-01 (waves 5–10), 2026-12-02 (wave 11) or 2026-12-15 (waves 12–18) or 2026-12-25 (wave 19) and a wave 1–19',
  captured.every(
    (l) =>
      (l.wave <= 4
        ? l.captureDate === '2026-11-30'
        : l.wave <= 10
          ? l.captureDate === '2026-12-01'
          : l.wave === 11
            ? l.captureDate === '2026-12-02'
            : l.wave <= 18
              ? l.captureDate === '2026-12-15'
              : l.captureDate === '2026-12-25') &&
      l.wave >= 1 &&
      l.wave <= 19,
  ),
  true,
)
check(
  'captured waves are 10/10/10/9/10/10/10/10/10/10/9/10/10/10/10/6/9/4/2 (waves 11/16/17/18 have blocked records)',
  JSON.stringify([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map((w) => captured.filter((l) => l.wave === w).length)),
  JSON.stringify([10, 10, 10, 9, 10, 10, 10, 10, 10, 10, 9, 10, 10, 10, 10, 6, 9, 4, 2]),
)
check(
  'every captured record has 3–5 steals, all with allowed tags',
  captured.every(
    (l) =>
      Array.isArray(l.steals) &&
      l.steals.length >= 3 &&
      l.steals.length <= 5 &&
      l.steals.every((s) => TAGS.has(s.tag) && typeof s.text === 'string' && s.text.length > 0),
  ),
  true,
)
check(
  'every captured record names tickets/streaming/shop/fantasy/social',
  captured.every((l) => l.tickets && l.streaming && l.shop && l.fantasy && l.social),
  true,
)

// --- Coming records carry nothing invented ------------------------------------
const coming = leagues.filter((l) => l.status === 'coming')
check(
  "no 'coming' record carries hero/domain/findings fields",
  coming.every((l) => EVIDENCE_FIELDS.every((f) => !(f in l)) && !('captureDate' in l) && !('wave' in l)),
  true,
)

// --- Blocked record ----------------------------------------------------------
const blocked = leagues.filter((l) => l.status === 'blocked')
check(
  'blocked records are USL Championship, both Independents (no league site) and the five soft-blocked NAIA conferences',
  blocked.length === 8 &&
    JSON.stringify(blocked.map((l) => `${l.name}::${l.subgroup || ''}`).sort()) ===
      JSON.stringify([
        'California Pacific::NAIA',
        'Chicagoland::NAIA',
        'Continental::NAIA',
        'Independent::D-II',
        'Independent::D-III',
        'Red River::NAIA',
        'USL Championship::',
        'Wolverine–Hoosier::NAIA',
      ]),
  true,
)
check(
  'blocked record has a blockedNote and no evidence fields',
  blocked.every((l) => l.blockedNote && EVIDENCE_FIELDS.every((f) => !(f in l))),
  true,
)


// --- Redesign: detail pages, highlights, search, compare --------------------
// Every league resolves to a detail page record (/league/:id).
check(
  'all 177 league ids resolve for detail pages',
  leagues.every((l) => leagueById(l.id) === l) && leagueById(178) === null,
  true,
)
// Highlights: captured only, three distinct, 50 words or less each.
check('highlight pool is captured leagues only', capturedLeagues.length, 169)
check(
  'every captured highlight is 50 words or less (name + category + first steal)',
  capturedLeagues.every((l) => highlightWordCount(l) <= 50),
  true,
)
check(
  'pickHighlights returns 3 distinct captured leagues',
  (() => {
    for (let i = 0; i < 200; i += 1) {
      const picks = pickHighlights(3)
      if (picks.length !== 3) return false
      if (new Set(picks.map((l) => l.id)).size !== 3) return false
      if (!picks.every((l) => l.status === 'captured')) return false
    }
    return true
  })(),
  true,
)
// Dynamic typing search matches name + category.
// 20 NAIA conferences + the NAIA association itself.
check('search "naia" finds 20 conferences + the association', searchLeagues('naia').length, 21)
check('search "division i" finds D-I (and D-II/D-III via substring rules)', searchLeagues('division i').length >= 32, true)
check('search by name fragment finds NFL', searchLeagues('nfl').some((l) => l.name === 'NFL'), true)
check('empty search returns all 177', searchLeagues('').length, 177)
// Compare limits: 2 free, up to 4 Scout, up to 8 Agency.
check('compare max is 8 leagues', MAX_COMPARE_LEAGUES, 8)
check(
  'compare tiers by column are free/free/Scout/Scout/Agency×4',
  JSON.stringify([0, 1, 2, 3, 4, 5, 6, 7].map(tierForCompareColumn)),
  JSON.stringify([null, null, 'Scout', 'Scout', 'Agency', 'Agency', 'Agency', 'Agency']),
)
check(
  'compare rows exist for captured and blocked leagues alike',
  compareRowsFor(captured[0]).length === 10 &&
    compareRowsFor(blocked[0]).length === 10 &&
    compareRowsFor(blocked[0]).every(([, v]) => typeof v === 'string' && v.length > 0),
  true,
)

// Similar leagues: eight peer groups, counts sum to 177, every league in
// exactly one group, peers exclude self and stay inside the group.
check(
  'peer group counts are 21/26/8/32/24/44/20/2 and sum to 177',
  JSON.stringify(peerGroupCounts().map((g) => g.count)) === JSON.stringify([21, 26, 8, 32, 24, 44, 20, 2]) &&
    peerGroupCounts().reduce((sum, g) => sum + g.count, 0) === 177,
  true,
)
check(
  'every league belongs to exactly one peer group',
  leagues.every((l) => PEER_GROUPS.filter((g) => g.match(l)).length === 1 && peerGroupFor(l) !== null),
  true,
)
check(
  'leaguesInPeerGroup matches the counts (d1 = 32, associations = NCAA + NAIA)',
  leaguesInPeerGroup('d1').length === 32 &&
    JSON.stringify(leaguesInPeerGroup('associations').map((l) => l.name).sort()) ===
      JSON.stringify(['NAIA', 'NCAA']) &&
    leaguesInPeerGroup('nope').length === 0,
  true,
)
check(
  'similarLeagues excludes self, stays in-group, captured first (NFL peers = 20 US pro)',
  (() => {
    const nfl = leagues.find((l) => l.name === 'NFL')
    const peers = similarLeagues(nfl)
    if (peers.length !== 20 || peers.some((l) => l.id === nfl.id)) return false
    if (!peers.every((l) => peerGroupFor(l).id === 'us-pro')) return false
    const acc = leagues.find((l) => l.name === 'ACC')
    if (similarLeagues(acc).length !== 31) return false
    return leagues.every((l) => similarLeagues(l).length === leaguesInPeerGroup(peerGroupFor(l).id).length - 1)
  })(),
  true,
)

console.log(`\n${passed} passed, ${failed} failed`)
if (failed > 0) process.exit(1)
