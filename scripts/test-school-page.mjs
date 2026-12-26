// Verification for the strong school page (node scripts/test-school-page.mjs).
//
// Checks the data the rebuilt SchoolDetail depends on, and that the page
// no longer hardcodes audit values:
//
// Data (all 709 schools: 148 audited + 561 capture-only — the ASUN proof
// 8 plus the Nov 20–21 rollout of the remaining 278 D-I schools, plus
// the Nov 20 D-II rollout of 275 schools in 23 conferences):
//   - the 9 restored fields are populated (heroAssetType, hasScoreboard,
//     scoreboardPosition, genderBalance, lazyLoading, hasGalleries,
//     captureDate, screenshotFile, headlineTone)
//   - mobileSticky matches the Sheet: every MIAA and Sun school is "No",
//     every other school is "Yes" (the conference-template fingerprint
//     from the 148-school content analysis) — Sheet-wide 20 No / 128 Yes,
//     and all 20 are on the site now that the 7 missing schools are in.
//     These counts are scoped to the 148 audited schools: Nov 14
//     capture-only records also carry mobileSticky/scoreboardPosition
//     where the sweep recorded them, and must not pollute Sheet counts.
//   - genderBalance has its 3 real variants, not a single hardcoded value
//   - captureDate is 2026-06-03 for all 148 audited schools
//     (capture-only schools carry 2026-11-20 or 2026-11-14: the 8
//     ASUN proof schools carry 2026-11-20, all 275 D-II schools
//     carry 2026-11-20)
// Lib (src/lib/schoolPage.js):
//   - themeFor covers the proven cases: Notre Dame ticket push, Purdue
//     honors, Cincinnati coach, Duke schedule, Dickinson record chase,
//     Texas A&M brand hub, Whitman tagline
//   - emphasisFor returns a theme + line + verbatim evidence for all 141
//   - pillarSignals returns all four pillars for all 141
//   - ideasFromSchool returns 1–2 ideas per school, each with an angle,
//     verbatim evidence, and a steal-it line
// Live notes (src/data/liveNotes.js):
//   - exactly 18 schools: the 3 fully audited live (Ohio State 13,
//     Fort Hays 65, Mount Marty 112) plus the 7 homepage-only audits
//     from the missing-7 run (142–148), plus the 8 homepage-only
//     captures from the ASUN proof run (149–156, audited 2026-11-20),
//     plus the 278 D-I rollout captures (157–434) and the 275 D-II
//     rollout captures (435–709, audited 2026-11-20), each with media
//     (audio/video/photos/social) and all four pillars
// Page (src/pages/SchoolDetail.jsx):
//   - contains no hardcoded audit values: no 'Image' / 'Balanced' /
//     'Top' literals in the fields list — every field reads school.*
//   - wires the new sections: words-first quote, media, pillars,
//     ideas, compare picker, capture line (no screenshot references)
//
// If the data changes, these fail loudly on purpose.

import { readFileSync } from 'node:fs'
import { schools } from '../src/data/schools.js'
import { themeFor, emphasisFor, pillarSignals, ideasFromSchool } from '../src/lib/schoolPage.js'
import { ideaFromEvidence, getIdeaByKey } from '../src/lib/ideas.js'
import { liveNotes, getLiveNotes } from '../src/data/liveNotes.js'
import {
  pillarsBySchoolId, getPillars, PILLAR_CAPTURE_DATE, PILLAR_KEYS,
} from '../src/data/pillars.js'
import {
  currentCapturesBySchoolId, getCurrentCapture, CURRENT_CAPTURE_DATE,
} from '../src/data/currentCaptures.js'

let passed = 0
let failed = 0
function check(name, actual, expected) {
  const ok = actual === expected
  if (ok) passed += 1
  else failed += 1
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name} — got ${JSON.stringify(actual)}, want ${JSON.stringify(expected)}`)
}

function byName(name) {
  const school = schools.find((s) => s.name === name)
  if (!school) throw new Error(`school not found: ${name}`)
  return school
}

// --- data: all 709 populated (148 audited + 561 capture-only) ----------------
check('schools count', schools.length, 1321)
// Sheet-only fields: the 561 capture-only schools were never in the
// Sheet, so these are asserted over the 148 audited schools only.
// Capture-only schools omit them (undefined), and the page renders '—'.
// (Nov 14 capture-only records DO carry hasScoreboard, scoreboardPosition,
// hasMerch, hasRecruiting, ticketWeight and mobileSticky where the sweep
// recorded them — those are capture facts, not Sheet facts.)
const audited = schools.filter((s) => !s.captureOnly)
const newFields = ['heroAssetType', 'scoreboardPosition', 'genderBalance', 'lazyLoading', 'captureDate', 'screenshotFile', 'headlineTone']
for (const f of newFields) {
  const missing = audited.filter((s) => !(s[f] || '').trim()).length
  check(`field ${f} populated for all audited (missing)`, missing, 0)
}
check('hasScoreboard present for all audited', audited.filter((s) => typeof s.hasScoreboard !== 'boolean').length, 0)
// hasGalleries is boolean for every school with an athletics homepage.
// The 3 UPR department pages (707–709) are not athletics homepages and
// omit hasGalleries (like cms/streaming/NIL/tickets/video) entirely —
// the page renders '—' for them instead of a Yes/No it never observed.
const withHomepage = schools.filter((s) => !s.blocked && !['UPR Bayamón', 'UPR Mayagüez', 'UPR Río Piedras'].includes(s.name))
check('hasGalleries present for all homepage schools (excl. UPR + 9 blocked D-III)', withHomepage.filter((s) => typeof s.hasGalleries !== 'boolean').length, 0)
check('UPR pages omit hasGalleries', schools.filter((s) => ['UPR Bayamón', 'UPR Mayagüez', 'UPR Río Piedras'].includes(s.name) && 'hasGalleries' in s).length, 0)
check('UPR pages omit cms/streaming/NIL/tickets/video', schools.filter((s) => ['UPR Bayamón', 'UPR Mayagüez', 'UPR Río Piedras'].includes(s.name) && ('cms' in s || 'streaming' in s || 'hasNIL' in s || 'hasTickets' in s || 'hasLiveStream' in s || 'hasVideo' in s)).length, 0)
check('captureDate is 2026-06-03 for all audited', audited.filter((s) => s.captureDate !== '2026-06-03').length, 0)
check('captureDate is 2026-11-20 for all 485 Nov 20 capture-only', schools.filter((s) => s.captureOnly && s.captureDate === '2026-11-20').length, 485)
check('captureDate is 2026-11-14 for all 76 Nov 14 capture-only', schools.filter((s) => s.captureOnly && s.captureDate === '2026-11-14').length, 76)

// --- capture-only rollout (ids 149–709) --------------------------------------
// Records built from the live sweeps only: no Sheet row, no editorial
// audit yet. The page must say so (pending text) instead of rendering
// empty blocks, and must never claim a field the capture didn't record.
const captureOnly = schools.filter((s) => s.captureOnly)
check('capture-only count', captureOnly.length, 1173)
check('capture-only D-I count', captureOnly.filter((s) => s.div === 'Division I').length, 286)
check('capture-only D-II count', captureOnly.filter((s) => s.div === 'Division II').length, 275)
check('capture-only D-II ids are 435–709 with no gaps',
  new Set(captureOnly.filter((s) => s.div === 'Division II').map((s) => s.id)).size === 275 && Math.min(...captureOnly.filter((s) => s.div === 'Division II').map((s) => s.id)) === 435 && Math.max(...captureOnly.filter((s) => s.div === 'Division II').map((s) => s.id)) === 709, true)
check('capture-only editorial is empty (pending, not invented)',
  captureOnly.filter((s) => (s.love || s.strengths || s.areas || s.loveFull || s.strengthsFull || s.areasFull).trim()).length, 0)
// Every capture-only school has at least one of heroCopy/headline verbatim.
// D-I, 14 have only one: headline "" at Eastern Michigan, Kansas City,
// Omaha, Eastern Washington, Abilene Christian, Eastern Kentucky;
// heroCopy "" at Bethune-Cookman, Northwestern State, UIC, Northern Iowa,
// Monmouth, North Carolina A&T, Memphis, Charlotte. Eastern Washington's
// heroCopy is the verbatim first promo tile ("Football Season Tickets
// Available Now").
// D-II, 63 have only one: headline "" at Wilmington, Emory & Henry,
// Westmont, Eckerd, Nova Southeastern; heroCopy "" at 58 schools — the
// whole Northern Sun (11 of 16) and RMAC (12 of 15) plus most of GNAC,
// Pacific West, Northeast-10 and Sunshine State, where the sweeps record
// a verbatim headline but no deck/sub-copy.
// D-III sweeps often record hero freshness without quoting the headline:
// 210 of the 403 have neither heroCopy nor headline (incl. 9 blocked).
// NAIA sweeps likewise: 59 of 209 have neither (incl. 1 blocked and 2
// headlines left empty where stripping a ranking/score omission would
// have left broken copy).
check('capture-only heroCopy or headline present (missing both)',
  captureOnly.filter((s) => !(s.heroCopy || '').trim() && !(s.headline || '').trim()).length, 269)
check('capture-only with both heroCopy and headline', captureOnly.filter((s) => (s.heroCopy || '').trim() && (s.headline || '').trim()).length, 827)
check('capture-only D-II with both heroCopy and headline', captureOnly.filter((s) => s.div === 'Division II' && (s.heroCopy || '').trim() && (s.headline || '').trim()).length, 212)
check('capture-only ids are 149–1321 with no gaps',
  new Set(captureOnly.map((s) => s.id)).size === 1173 && Math.min(...captureOnly.map((s) => s.id)) === 149 && Math.max(...captureOnly.map((s) => s.id)) === 1321, true)
check('capture-only D-III count', captureOnly.filter((s) => s.div === 'Division III').length, 403)
check('D-III total is 423 (403 capture-only + 20 audited)', schools.filter((s) => s.div === 'Division III').length, 423)
check('blocked count (9 D-III + 1 NAIA)', schools.filter((s) => s.blocked).length, 10)
check('capture-only NAIA count', captureOnly.filter((s) => s.div === 'NAIA').length, 209)
check('NAIA total is 237 (209 capture-only + 28 audited)', schools.filter((s) => s.div === 'NAIA').length, 237)
check('captureDate is 2026-12-25 for all 209 NAIA capture-only', schools.filter((s) => s.captureOnly && s.captureDate === '2026-12-25').length, 209)
check('capture-only CMS is Sidearm 537 / WMT 7 / PrestoSports 11 / omitted 6',
  JSON.stringify([captureOnly.filter((s) => s.cms === 'Sidearm Sports').length, captureOnly.filter((s) => s.cms === 'WMT Digital').length, captureOnly.filter((s) => s.cms === 'PrestoSports').length, captureOnly.filter((s) => !s.cms).length]),
  JSON.stringify([1018, 7, 89, 59]))
check('capture-only D-II CMS is Sidearm 261 / PrestoSports 9 / omitted 5',
  JSON.stringify([captureOnly.filter((s) => s.div === 'Division II' && s.cms === 'Sidearm Sports').length, captureOnly.filter((s) => s.div === 'Division II' && s.cms === 'PrestoSports').length, captureOnly.filter((s) => s.div === 'Division II' && !s.cms).length]),
  JSON.stringify([261, 9, 5]))
const expectedConfCounts = {"ASUN": 8, "SWAC": 12, "Southland": 12, "MAC": 12, "Horizon League": 12, "Big West": 12, "Northeast": 9, "Ivy League": 8, "Ohio Valley": 9, "Southern": 11, "Summit League": 8, "West Coast": 10, "America East": 9, "Big Sky": 11, "CUSA": 10, "Missouri Valley": 11, "Patriot League": 10, "Big South": 9, "MEAC": 8, "Mountain West": 10, "United Athletic": 9, "Pac-12": 9, "Atlantic 10": 14, "Sun Belt": 14, "MAAC": 13, "CAA": 13, "American": 13, "CCAA": 14, "CACC": 11, "CIAA": 12, "Conference Carolinas": 15, "Great American": 12, "GLIAC": 11, "GLVC": 15, "Great Midwest": 13, "Lone Star": 18, "Gulf South": 11, "SIAC": 15, "PSAC": 17, "Mountain East": 11, "South Atlantic": 12, "Peach Belt": 10, "Northern Sun": 16, "RMAC": 15, "GNAC": 10, "Pacific West": 10, "Northeast-10": 10, "Sunshine State": 11, "MIAA": 2, "Independent": 5, "Allegheny Mountain Collegiate Conference": 8, "American Rivers Conference": 8, "American Southwest Conference": 6, "Atlantic East Conference": 6, "City University of New York Athletic Conference": 8, "Coast to Coast Athletic Conference": 8, "College Conference of Illinois and Wisconsin": 9, "Collegiate Conference of the South": 7, "Conference of New England": 11, "Empire 8": 12, "Great Northeast Athletic Conference": 14, "Heartland Collegiate Athletic Conference": 10, "Landmark Conference": 10, "Liberty League": 11, "Little East Conference": 9, "MAC Commonwealth": 9, "MAC Freedom": 9, "Massachusetts State Collegiate Athletic Conference": 8, "Michigan Intercollegiate Athletic Association": 9, "Midwest Conference": 10, "Minnesota Intercollegiate Athletic Conference": 13, "New England Small College Athletic Conference": 11, "New England Women's and Men's Athletic Conference": 12, "New Jersey Athletic Conference": 10, "North Atlantic Conference": 8, "North Coast Athletic Conference": 9, "Northern Athletics Collegiate Conference": 13, "Ohio Athletic Conference": 9, "Old Dominion Athletic Conference": 14, "Presidents' Athletic Conference": 13, "Skyline Conference": 12, "Southern Athletic Association": 9, "Southern California Intercollegiate Athletic Conference": 10, "Southern Collegiate Athletic Conference": 10, "St. Louis Intercollegiate Athletic Conference": 9, "State University of New York Athletic Conference": 12, "USA South Athletic Conference": 10, "United East Conference": 13, "University Athletic Association": 8, "Upper Midwest Athletic Conference": 7, "Wisconsin Intercollegiate Athletic Conference": 8, "American Midwest Conference": 10, "Appalachian Athletic Conference": 14, "California Pacific Conference": 5, "Cascade Collegiate Conference": 13, "Chicagoland Collegiate Athletic Conference": 11, "Continental Athletic Conference": 14, "Crossroads League": 10, "Frontier Conference": 12, "Great Plains Athletic Conference": 2, "Great Southwest Athletic Conference": 11, "HBCU Athletic Conference": 16, "Heart of America Athletic Conference": 16, "Kansas Collegiate Athletic Conference": 14, "Mid-South Conference": 7, "Red River Athletic Conference": 11, "River States Conference": 4, "Sooner Athletic Conference": 12, "Southern States Athletic Conference": 15, "The Sun Conference": 2, "Wolverine–Hoosier Athletic Conference": 10}
const confCounts = captureOnly.reduce((m, s) => { m[s.conf] = (m[s.conf] || 0) + 1; return m }, {})
const sortedCounts = (o) => JSON.stringify(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)))
check('capture-only per-conference counts', sortedCounts(confCounts), sortedCounts(expectedConfCounts))

// Mobile sticky is a conference template: MIAA + Sun are all "No", rest "Yes".
// Sheet-wide that is 20 No / 128 Yes — and all 20 No schools are on the
// site now, since the 6 missing MIAA schools (all sticky-No) are in.
// Scoped to the 148 audited schools: Nov 14 capture-only records also
// carry mobileSticky where the sweep recorded it.
const stickyNo = audited.filter((s) => s.mobileSticky === 'No')
check('mobileSticky No count (audited)', stickyNo.length, 20)
check('mobileSticky No are all MIAA or Sun (audited)',
  stickyNo.filter((s) => !['MIAA', 'The Sun Conference'].includes(s.conf)).length, 0)
check('mobileSticky Yes count (audited)', audited.filter((s) => s.mobileSticky === 'Yes').length, 128)

// Gender balance is real Sheet data with 3 variants, not one hardcoded value.
const genders = [...new Set(audited.map((s) => s.genderBalance))].sort()
check('genderBalance variants', JSON.stringify(genders),
  JSON.stringify(['Balanced', 'Balanced Representation', 'Equitable Split']))
check('heroAssetType "Image" count (Sheet: 112, audited)', audited.filter((s) => s.heroAssetType === 'Image').length, 112)
check('scoreboardPosition "Top" count (Sheet: 102, audited)', audited.filter((s) => s.scoreboardPosition === 'Top').length, 102)
check('lazyLoading all "No" (Sheet truth, not a default)', audited.filter((s) => s.lazyLoading !== 'No').length, 0)

// --- themeFor: proven cases -------------------------------------------------
check('Notre Dame (Single Game Tickets) → Ticket push', themeFor('Single Game Tickets'), 'Ticket push')
check('Purdue (Academic Honors) → Honors / academics', themeFor('Academic Honors'), 'Honors / academics')
check('Cincinnati (Coaching Update) → Coach / staff', themeFor('Coaching Update'), 'Coach / staff')
check('Duke (Schedule Release) → Schedule release', themeFor('Schedule Release'), 'Schedule release')
check('Dickinson (record chase narrative) → Celebration / title', themeFor('National Championships'), 'Celebration / title')
check('Texas A&M (12th Man Culture) → Identity / brand', themeFor('12th Man Culture'), 'Identity / brand')
check('Auburn (War Eagle Tradition) → Identity / brand', themeFor('War Eagle Tradition'), 'Identity / brand')
check('Whitman (General News) → School news', themeFor('General News'), 'School news')
check('Mount Marty (All-American Honors) → Honors / academics', themeFor('All-American Honors'), 'Honors / academics')
check('Fort Hays (Athlete Spotlight) → Identity / brand', themeFor('Athlete Spotlight'), 'Identity / brand')
// Gameday hubs land Identity / brand, not Game action: "Gameday" contains
// "game", so the gameday/hub check runs before the generic game check
// (2026-11-21 reorder — the Identity / brand theme line explicitly covers
// "a slogan or a gameday hub"). This flips one audited school too:
// Nebraska-Kearney's "Gameday Coverage" was Game action, now Identity /
// brand — a correction, not a regression.
check('Gameday Hub → Identity / brand', themeFor('Gameday Hub'), 'Identity / brand')
check('Nebraska-Kearney (Gameday Coverage) → Identity / brand', themeFor('Gameday Coverage'), 'Identity / brand')

// Every school's narrative maps to a known theme (no undefined).
const themes = new Set(schools.map((s) => themeFor(s.hero)))
const known = new Set(['Ticket push', 'Honors / academics', 'Celebration / title', 'Coach / staff', 'Schedule release', 'Game action', 'Event / ceremony', 'Recruiting / roster', 'Identity / brand', 'School news'])
check('all themes are known', [...themes].filter((t) => !known.has(t)).length, 0)

// --- emphasisFor / pillarSignals / ideasFromSchool for all 709 -------------
let emphasisBad = 0
let pillarBad = 0
let ideasBad = 0
for (const s of schools) {
  const e = emphasisFor(s)
  if (!known.has(e.theme) || !e.line || !(e.heroCopy || e.headline)) emphasisBad++
  const p = pillarSignals(s)
  if (!p.tickets || !p.sportHub || !p.roster || !p.giving) pillarBad++
  for (const k of ['tickets', 'sportHub', 'roster', 'giving']) {
    if (!p[k].facts || !p[k].facts.length || !p[k].note) pillarBad++
  }
  const ideas = ideasFromSchool(s)
  if (ideas.length < 1 || ideas.length > 2) ideasBad++
  for (const idea of ideas) {
    if (!idea.angle || !idea.evidence || !idea.ideaKey) ideasBad++
    // No generic steal-it line: generic angles carry stealIt '' and render
    // without a Steal-it row. The generic line must never appear.
    if (idea.stealIt === 'Copy the layout, not the copy — adapt what they did to your school.') ideasBad++
  }
}
// 210 D-III schools have no quoted headline, so no verbatim evidence.
check('emphasisFor valid (bad = 269 no-headline D-III + NAIA)', emphasisBad, 269)
check('pillarSignals valid for all 1321 (bad)', pillarBad, 0)
check('ideasFromSchool 1–2 valid ideas (bad = 269 no-headline D-III + NAIA)', ideasBad, 269)

// Spot checks on the derived ideas.
const nd = ideasFromSchool(byName('Notre Dame Fighting Irish'))
check('Notre Dame ideas include a ticket angle', nd.some((i) => /ticket/i.test(i.angle) || /ticket/i.test(i.evidence)), true)
const ind = ideasFromSchool(byName('Indiana Hoosiers'))
check('Indiana idea angle is Floating ticket pane', ind[0].angle, 'Floating ticket pane')
const dick = ideasFromSchool(byName('Dickinson Red Devils'))
check('Dickinson idea angle is Record chase', dick.some((i) => i.angle === 'Record chase'), true)
const bama = emphasisFor(byName('Alabama Crimson Tide'))
check('Alabama emphasis theme is Celebration / title', bama.theme, 'Celebration / title')
check('Alabama live notes steal mentions the hero ticket sale', /hero/i.test(getLiveNotes(148).steal), true)
const fgcu = emphasisFor(byName('Florida Gulf Coast Eagles'))
check('FGCU emphasis theme is Celebration / title', fgcu.theme, 'Celebration / title')
const ju = emphasisFor(byName('Jacksonville Dolphins'))
check('Jacksonville emphasis theme is Identity / brand', ju.theme, 'Identity / brand')
const unf = emphasisFor(byName('North Florida Ospreys'))
check('North Florida emphasis theme is Ticket push', unf.theme, 'Ticket push')
const fgcuIdeas = ideasFromSchool(byName('Florida Gulf Coast Eagles'))
check('FGCU ideas carry the Nov 20 capture date', fgcuIdeas.every((i) => i.captureDate === '2026-11-20'), true)

// --- live notes --------------------------------------------------------------
// 571 schools: the 3 fully audited live (Ohio State 13, Fort Hays 65,
// Mount Marty 112), the 7 homepage-only audits from the missing-7 run
// (142–148), the 8 ASUN proof captures (149–156), the 278 D-I rollout
// captures (157–434) and the 275 D-II rollout captures (435–709). The
// original 18 keep per-id checks; the 278 + 275 new ones are checked in
// aggregate (per-id lines for 571 schools would be ~5,000 lines of
// output).
check('liveNotes covers exactly 1183 schools', Object.keys(liveNotes).length, 1183)
for (const id of [13, 65, 112, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156]) {
  const n = getLiveNotes(id)
  check(`liveNotes[${id}] exists`, !!n, true)
  check(`liveNotes[${id}] school id matches`, n && n.schoolId, id)
  check(`liveNotes[${id}] audited date`, n && n.audited, id >= 149 ? '2026-11-20' : '2026-11-14')
  for (const k of ['audio', 'video', 'photos', 'social']) {
    check(`liveNotes[${id}] media.${k} present`, !!(n && n.media[k]), true)
  }
  for (const k of ['tickets', 'sportHub', 'roster', 'giving']) {
    check(`liveNotes[${id}] pillars.${k} present`, !!(n && n.pillars[k]), true)
  }
  check(`liveNotes[${id}] steal present`, !!(n && n.steal), true)
}
{
  // Rollout entries 157–434: audited date by capture run — Nov 20 for
  // ids 157–358, Nov 14 for 359–434.
  let bad = 0
  for (let id = 157; id <= 434; id++) {
    const n = getLiveNotes(id)
    if (!n || n.schoolId !== id) { bad++; continue }
    if (n.audited !== (id <= 358 ? '2026-11-20' : '2026-11-14')) bad++
    for (const k of ['audio', 'video', 'photos', 'social']) if (!n.media[k]) bad++
    for (const k of ['tickets', 'sportHub', 'roster', 'giving']) if (!n.pillars[k]) bad++
    if (!n.steal) bad++
  }
  check('liveNotes[157–434] all present with right date, media, pillars, steal (bad)', bad, 0)
}
{
  // D-II rollout entries 435–709: all Nov 20 captures.
  let bad = 0
  for (let id = 435; id <= 709; id++) {
    const n = getLiveNotes(id)
    if (!n || n.schoolId !== id) { bad++; continue }
    if (n.audited !== '2026-11-20') bad++
    for (const k of ['audio', 'video', 'photos', 'social']) if (!n.media[k]) bad++
    for (const k of ['tickets', 'sportHub', 'roster', 'giving']) if (!n.pillars[k]) bad++
    if (!n.steal) bad++
  }
  check('liveNotes[435–709] all present with right date, media, pillars, steal (bad)', bad, 0)
}
{
  // D-III rollout entries 710–1112: Dec 15–16, 2026 captures.
  let bad = 0
  for (let id = 710; id <= 1112; id++) {
    const n = getLiveNotes(id)
    if (!n || n.schoolId !== id) { bad++; continue }
    if (!['2026-12-15', '2026-12-16'].includes(n.audited)) bad++
    for (const k of ['audio', 'video', 'photos', 'social']) if (!n.media[k]) bad++
    for (const k of ['tickets', 'sportHub', 'roster', 'giving']) if (!n.pillars[k]) bad++
    if (!n.steal) bad++
  }
  check('liveNotes[710–1112] all present with right date, media, pillars, steal (bad)', bad, 0)
}
{
  // NAIA rollout entries 1113–1321: Dec 25, 2026 captures.
  let bad = 0
  for (let id = 1113; id <= 1321; id++) {
    const n = getLiveNotes(id)
    if (!n || n.schoolId !== id) { bad++; continue }
    if (n.audited !== '2026-12-25') bad++
    for (const k of ['audio', 'video', 'photos', 'social']) if (!n.media[k]) bad++
    for (const k of ['tickets', 'sportHub', 'roster', 'giving']) if (!n.pillars[k]) bad++
    if (!n.steal) bad++
  }
  check('liveNotes[1113–1321] all present with right date, media, pillars, steal (bad)', bad, 0)
}
check('no live notes for Nebraska (not audited live)', getLiveNotes(1), null)
check('liveNotes ids all exist in schools.js',
  Object.keys(liveNotes).filter((id) => !schools.some((s) => s.id === parseInt(id))).length, 0)

// --- SchoolDetail.jsx: no hardcoded audit values ------------------------------
const page = readFileSync(new URL('../src/pages/SchoolDetail.jsx', import.meta.url), 'utf8')
check('page has no hardcoded Hero Asset Image', page.includes("['Hero Asset', 'Image']"), false)
check('page has no hardcoded Gender Balanced', page.includes("['Gender Representation', 'Balanced']"), false)
check('page has no hardcoded Scoreboard Top', page.includes("['Scoreboard Position', 'Top']"), false)
check('page has no hardcoded Mobile Sticky Yes', page.includes("['Mobile Sticky Tickets', 'Yes']"), false)
check('page has no hardcoded Lazy Loading No', page.includes("['Lazy Loading Issues', 'No']"), false)
check('page has no hardcoded Scoreboard Yes', page.includes("['Has Live Scoreboard', 'Yes']"), false)
for (const frag of ['school.heroAssetType', 'school.scoreboardPosition', 'school.genderBalance', 'school.lazyLoading', 'school.mobileSticky', 'school.hasGalleries', 'school.captureDate', 'emphasis.headlineTone', 'emphasisFor', 'pillarSignals', 'ideasFromSchool', 'getLiveNotes', 'compareIds', 'MAX_COMPARE', 'tierForSlot', 'compareRowsFor', 'compareOptions', 'rowSpan', 'compareLockCell', 'compareUnlockBtn', 'Add another school', 'In their own words', 'The four pillars', 'Ideas from this school', 'Compare']) {
  check(`page wires ${frag}`, page.includes(frag), true)
}
// The four differentiating rows must be in the compare block itself, not
// just in the sidebar data fields (which share the same labels).
{
  const block = page.slice(page.indexOf('const compareRowsFor'))
  const rowsBlock = block.slice(0, block.indexOf('\n  ]'))
  for (const label of ['Has Tickets CTA', 'Mobile Sticky Tickets', 'Photo Galleries', 'Video Highlights']) {
    check(`compare rows include ${label}`, rowsBlock.includes(`'${label}'`), true)
  }
  check('compare rows count is 11', (rowsBlock.match(/\['/g) || []).length, 11)
}
// Tier gates: slot 0 free, slots 1-2 Scout (up to 4 schools), slots 3-6
// Agency (up to 8). Locked columns show a lock + upgrade prompt, never
// scrambled or blurred data.
check('compare tier gate: slot 0 free', page.includes("i === 0 ? null"), true)
check('compare tier gate: slots 1-2 Scout', page.includes("i <= 2 ? 'Scout' : 'Agency'"), true)
check('compare lock mentions Scout limit', page.includes('Compare up to 4 schools with Scout'), true)
check('compare lock mentions Agency limit', page.includes('Compare up to 8 schools with Agency'), true)
check('compare lock links to pricing', page.includes('to="/pricing" className={styles.compareUnlockBtn}'), true)
check('compare has no blurred/scrambled lock', /blur|scramble/i.test(page), false)
// Screenshots are not referenced anywhere on the page (2026-11-14: the
// screenshot placeholder block was removed; the data field stays in schools.js).
check('page has no screenshot references', /screenshot/i.test(page), false)
check('page uses the lightbulb save button', page.includes('IdeaSaveButton'), true)
// One bulb per block: the three editorial blocks must have distinct idea
// keys, or saving one lights all three (Nebraska: all three fell back to
// the "From the audit" angle and shared one key).
{
  const nebraska = byName('Nebraska Huskers')
  const blockKeys = [
    ideaFromEvidence(nebraska, nebraska.loveFull || nebraska.love, 'What We Love').ideaKey,
    ideaFromEvidence(nebraska, nebraska.strengthsFull || nebraska.strengths, 'Strengths').ideaKey,
    ideaFromEvidence(nebraska, nebraska.areasFull || nebraska.areas, 'Areas of Opportunity').ideaKey,
  ]
  check('school page block ideas have distinct keys', new Set(blockKeys).size, 3)
  check('new-format key migrates to the right block',
    getIdeaByKey(1, blockKeys[1], schools).evidenceSource, 'Strengths')
  check('legacy key still migrates as before',
    getIdeaByKey(1, '1-from-the-audit', schools).evidenceSource, 'What We Love')
}

// --- pillar-page deep dive Wave 1 (src/data/pillars.js) -----------------------
// 20 schools × 4 pillars, captured 2026-12-25. Counts must match the Wave 1
// report recount: 72 captured / 8 captured-in-part / 0 blocked / 0 absent;
// ticket pricing shown 11/20; giving tiers dollars 6 / named 4 / none 10.
{
  const ids = Object.keys(pillarsBySchoolId).map(Number)
  check('pillar deep dive covers exactly 20 schools', ids.length, 20)
  check('pillar capture date', PILLAR_CAPTURE_DATE, '2026-12-25')
  check('pillar school ids all exist in schools.js',
    ids.filter((id) => !schools.some((s) => s.id === id)).length, 0)
  check('pillar domains match schools.js urls',
    ids.filter((id) => pillarsBySchoolId[id].domain !== schools.find((s) => s.id === id).url).length, 0)
  const all = ids.flatMap((id) => PILLAR_KEYS.map((k) => pillarsBySchoolId[id].pillars[k]))
  check('pillar count is 80', all.length, 80)
  check('pillars captured', all.filter((p) => p.status === 'captured').length, 72)
  check('pillars captured-in-part', all.filter((p) => p.status === 'captured-in-part').length, 8)
  check('pillars blocked', all.filter((p) => p.status === 'blocked').length, 0)
  check('pillars absent', all.filter((p) => p.status === 'absent').length, 0)
  check('every captured-in-part pillar has a blockedNote',
    all.filter((p) => p.status === 'captured-in-part' && !(p.blockedNote || '').trim()).length, 0)
  check('every pillar has emphasis, evidence, and a steal',
    all.filter((p) => !(p.emphasis || '').trim() || !p.evidence.length || !(p.steal || '').trim()).length, 0)
  check('ticket pricing shown count is 11',
    ids.filter((id) => pillarsBySchoolId[id].pillars.tickets.pricingShown).length, 11)
  const tiers = ids.map((id) => pillarsBySchoolId[id].pillars.support.givingTiers)
  check('giving tiers with dollars', tiers.filter((t) => t === 'dollars').length, 6)
  check('giving tiers named-no-dollars', tiers.filter((t) => t === 'named-no-dollars').length, 4)
  check('giving tiers none', tiers.filter((t) => t === 'none').length, 10)
  const nilCounts = {}
  for (const id of ids) {
    const n = pillarsBySchoolId[id].pillars.support.nilPresence
    nilCounts[n] = (nilCounts[n] || 0) + 1
  }
  check('NIL taxonomy matches the report recount',
    JSON.stringify(Object.entries(nilCounts).sort()),
    JSON.stringify(Object.entries({
      marketplace: 8, agency: 1, collective: 2, 'policy-only': 3,
      'announcements-only': 2, 'none-found': 2, 'dead-route': 1, blank: 1,
    }).sort()))
  // No score/ranking language anywhere in the pillar strings. ("grade
  // band" for youth groups and "placeholder-grade" are report wording,
  // not a grade assigned to a school, so bare "grade" is not banned.)
  const pillarText = JSON.stringify(pillarsBySchoolId)
  check('no score/ranking language in pillar data',
    /\b(scores?|scored|rankings?|ranked|graded|grading)\b/i.test(pillarText), false)
  check('getPillars returns null outside the wave', getPillars(2), null)
  check('page wires the pillar deep dive section',
    page.includes('Pillar pages · deep dive') && page.includes('getPillars(school.id)'), true)
  check('pillar saves carry a pillar source block in the key',
    page.includes('-pillar-${key}'), true)
}

// --- current-capture layer (Track C, src/data/currentCaptures.js) -----------
// November 14, 2026 homepage re-captures of the 148 June-audited schools.
// Counts must match the sweep recount: 147 captured / 1 blocked (Oakland
// City, site down); verdicts story 76 / gameday 36 / commercial 26 /
// brand 9; ticket weight 52/54/26/15; NIL 82/61/5; streaming not named
// 50; per-school steal recorded 38.
{
  const ids = Object.keys(currentCapturesBySchoolId).map(Number)
  const audited = schools.filter((s) => !s.captureOnly)
  check('current capture covers exactly 148 schools', ids.length, 148)
  check('current capture date is honest November', CURRENT_CAPTURE_DATE, '2026-11-14')
  check('current capture ids are exactly the audited 148',
    ids.filter((id) => !audited.some((s) => s.id === id)).length, 0)
  check('every audited school has a current capture',
    audited.filter((s) => !currentCapturesBySchoolId[s.id]).length, 0)
  const all = ids.map((id) => currentCapturesBySchoolId[id])
  check('current captures captured', all.filter((c) => c.status === 'captured').length, 147)
  check('current captures blocked', all.filter((c) => c.status === 'blocked').length, 1)
  check('blocked record is Oakland City with a breakage note',
    currentCapturesBySchoolId[120].status === 'blocked'
      && !!(currentCapturesBySchoolId[120].breakage || '').trim(), true)
  check('blocked record invents no fields',
    [currentCapturesBySchoolId[120].heroVerdict, currentCapturesBySchoolId[120].heroCopy,
      currentCapturesBySchoolId[120].ticketWeight, currentCapturesBySchoolId[120].steal]
      .every((v) => v === null), true)
  const verdicts = {}
  for (const c of all) if (c.heroVerdict) verdicts[c.heroVerdict] = (verdicts[c.heroVerdict] || 0) + 1
  check('hero verdict recount', JSON.stringify(Object.entries(verdicts).sort()),
    JSON.stringify(Object.entries({ story: 76, gameday: 36, commercial: 26, brand: 9 }).sort()))
  check('every captured school has a valid hero verdict',
    all.filter((c) => c.status === 'captured'
      && !['story', 'gameday', 'commercial', 'brand'].includes(c.heroVerdict)).length, 0)
  const tickets = {}
  for (const c of all) if (c.ticketWeight) tickets[c.ticketWeight] = (tickets[c.ticketWeight] || 0) + 1
  check('ticket weight recount', JSON.stringify(Object.entries(tickets).sort()),
    JSON.stringify(Object.entries({
      'High Contrast': 52, Present: 54, 'Menu only': 26, None: 15,
    }).sort()))
  check('NIL named yes', all.filter((c) => c.hasNIL === true).length, 82)
  check('NIL named no', all.filter((c) => c.hasNIL === false).length, 61)
  check('NIL not recorded', all.filter((c) => c.hasNIL === null).length, 5)
  check('streaming not named', all.filter((c) => c.streamingNamed === 'Not named').length, 50)
  check('per-school steal recorded', all.filter((c) => c.steal).length, 38)
  check('hero copy recorded', all.filter((c) => c.heroCopy).length, 137)
  check('headline recorded', all.filter((c) => c.headline).length, 146)
  // No ranking prefixes or score lines in quoted copy. (The verb
  // "scores" and live-score modules are sweep wording, not a score
  // assigned to a school, so bare "score" is not banned.)
  const quoted = all.flatMap((c) => [c.heroCopy, c.headline]).filter(Boolean).join(' ')
  check('no ranking prefixes in quoted copy', /\bNo\.\s*\d|#\d|top-ranked/i.test(quoted), false)
  check('getCurrentCapture returns null outside the 148', getCurrentCapture(149), null)
  check('page wires the current capture section',
    page.includes('Current capture') && page.includes('getCurrentCapture(school.id)'), true)
  check('current capture saves carry a source block in the key',
    page.includes('-current-capture'), true)
}

console.log(`\n${passed} passed, ${failed} failed`)
process.exit(failed ? 1 : 0)
