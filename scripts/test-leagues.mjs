// Verification for the Leagues & Conferences index (node scripts/test-leagues.mjs).
//
// Source of truth for names/grouping: varsity-league-index-2026-11-30.md
// (175 leagues: US pro 19, International & individual 26, Emerging 8,
// College 122 — associations 2, D-I 32, D-II 24, D-III 44, NAIA 20).
// Captured-league evidence: varsity-leagues-wave1/2/3/4-sweep-2026-11-30.md
// and varsity-leagues-wave5/6/7-sweep-2026-12-01.md
// (39 captured + USL Championship blocked, captures dated 2026-11-30;
// 30 more captured in waves 5–7, captures dated 2026-12-01;
// 30 more captured in waves 8–10, captures dated 2026-12-01;
// 9 more captured in wave 11, captures dated 2026-12-02, plus D-II
// Independent recorded as blocked — no league site exists.)
//
// Rules enforced here:
// - 175 records, ids 1–175 contiguous, groups/subgroups sum to 175.
// - Captured 108 + blocked 2 + coming 65.
// - No duplicate (name, subgroup) pairs. ("Independent" is legitimately
//   the index's literal name for both the D-II and the D-III independent
//   entries, so uniqueness is on the pair, not the bare name.)
// - Every captured record has heroVerdict + heroCopy + domain, 3–5 steals
//   with tags from the allowed set, and a captureDate/wave.
// - No 'coming' record carries hero/domain/findings fields — nothing is
//   invented for an uncaptured league.
// - The one blocked record (USL Championship) carries its blockedNote
//   and no evidence fields.
//
// If the data changes, these fail loudly on purpose.

import { leagues } from '../src/data/leagues.js'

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
check('total leagues', leagues.length, 175)
check(
  'ids 1–175 contiguous',
  JSON.stringify(leagues.map((l) => l.id)) === JSON.stringify(Array.from({ length: 175 }, (_, i) => i + 1)),
  true,
)

// --- Groups ----------------------------------------------------------------
const byGroup = (g) => leagues.filter((l) => l.group === g).length
check('US pro leagues', byGroup('us'), 19)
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
check('captured leagues', byStatus('captured'), 108)
check('blocked leagues', byStatus('blocked'), 2)
check('coming leagues', byStatus('coming'), 65)

// --- Uniqueness -------------------------------------------------------------
const pairs = leagues.map((l) => `${l.name}::${l.subgroup || ''}`)
check('no duplicate (name, subgroup) pairs', new Set(pairs).size, 175)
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
  'every captured record has captureDate 2026-11-30 (waves 1–4), 2026-12-01 (waves 5–10) or 2026-12-02 (wave 11) and a wave 1–11',
  captured.every(
    (l) =>
      (l.wave <= 4
        ? l.captureDate === '2026-11-30'
        : l.wave <= 10
          ? l.captureDate === '2026-12-01'
          : l.captureDate === '2026-12-02') &&
      l.wave >= 1 &&
      l.wave <= 11,
  ),
  true,
)
check(
  'captured waves are 10 / 10 / 10 / 9 / 10 / 10 / 10 / 10 / 10 / 10 / 9 (wave 11 is 9 captured + Independent blocked)',
  JSON.stringify([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((w) => captured.filter((l) => l.wave === w).length)),
  JSON.stringify([10, 10, 10, 9, 10, 10, 10, 10, 10, 10, 9]),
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
  'blocked records are USL Championship and D-II Independent (no league site)',
  blocked.length === 2 &&
    JSON.stringify(blocked.map((l) => `${l.name}::${l.subgroup || ''}`).sort()) ===
      JSON.stringify(['Independent::D-II', 'USL Championship::']),
  true,
)
check(
  'blocked record has a blockedNote and no evidence fields',
  blocked.every((l) => l.blockedNote && EVIDENCE_FIELDS.every((f) => !(f in l))),
  true,
)

console.log(`\n${passed} passed, ${failed} failed`)
if (failed > 0) process.exit(1)
