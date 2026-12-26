// Verification for the News feed classifier (node scripts/test-news.mjs).
// Asserts the classifier against the Sheet's own labels and the proven
// track examples — including the places where the Sheet's labels are
// WRONG, which the test documents rather than papers over:
//
// Sheet 'Game Recap' rows (4):
//   Michigan State "Advances to NCAA Finals" IS a result → game.
//   Iowa "Teeing Off: … Notebook", Oregon "Ready for NCAA Championships",
//   Minnesota "Sets Sights on Postseason Records" are plainly lookahead —
//   the Sheet label is wrong, so they must classify as preview.
// Sheet 'Matchup/Preview' rows (4):
//   Maryland / Washington / Northwestern are previews.
//   Indiana "Secure Your 2026 Season Football Tickets" is a ticket
//   on-sale announcement — the Sheet label is wrong.
// Sheet 'Feature Story' row (1): Wisconsin "How Taylor Volden…" → feature.
// Proof track examples: Dickinson (record chase), Cincinnati (coach
// extension), Mount Marty (All-American), WVU Tech (freshman) → feature.
//
// Counts below are the verified counts over the full 1,321-school list
// (1,052 schools with a quoted headline produce a feed item; 210 D-III +
// 59 NAIA schools have none). If the data changes, these fail loudly on
// purpose.
//
// Classifier retuned 2026-11-20 (built then, shipped 2026-12-25 on
// Zachary's word): the D-I rollout had left the unclear bucket at 140 of
// 434 — mostly game results phrased with verbs no rule covered (downed,
// felled, topped by, clinches…) and upcoming home games ("Hosts X
// Saturday", "Travels to…"). New GAME/PREVIEW patterns cover those
// phrasings; new FEATURE patterns cover title/award phrasings ("champs",
// "captures title", "of the Year", "record breaking",
// "surpasses/shatters record"). At 434 that took unclear 140 → 13.
//
// At the full 1,321 (1,052 feed items) the pre-retune classifier gave
// feature 225, announcement 64, preview 53, game 264, unclear 446; the
// retune alone gives 248/87/154/342/221. A small same-day addition for
// D-II/D-III/NAIA phrasings — weekly honours ("Player of the Week", 34
// items), Hall of Fame joins, all-conference teams, lifts/sends past,
// tops, edges, falling to, "Preview:" anywhere, gears up — lands at
// feature 288, announcement 87, preview 156, game 356, unclear 165.
// 288 items changed kind vs pre-retune; 281 came out of unclear and the
// 7 previously-classified changes are corrections bar two minor ones
// (Albany State "Set for SIAC Champ Morehouse" preview → feature on
// "champ"; UT Tyler "WELCOME HOME" game → preview on "welcomes…home").
// The feed stays feature-only, so only the new FEATURE patterns change
// what visitors see: 225 → 288 feature stories.
//
// The 8 ASUN schools classify as: feature 2 (FGCU — its "By The Numbers"
// strip beats the championship-run headline; North Florida — "Surpasses
// Program Record"), announcement 2 (Stetson schedule announcement;
// West Florida season-ticket on-sale), preview 2 (Bellarmine "RETURNS
// HOME TO HOST", Queens "Welcome Familiar Foe"), game 2 (Jacksonville
// result; Lipscomb "WINS THREE AWARDS" — the wins verb reads as a result).
//
// The 7 restored audited schools classify as: feature 3 (Rogers State
// academic honours, Washburn conference title, Missouri Southern
// "Capture Regional Crown"), preview 1 (Central Oklahoma — its hero
// copy "Broncho Football Prepares for Opener" beats the headline staff
// addition, the same best-candidate behaviour as Baylor), game 3
// (Alabama "Secures Top-Seed Berth" — the berth game rule; Central
// Missouri "Shines At National Preview Meet" — the shines game rule;
// Newman "Soar Past Opponent" — the soar-past game rule), unclear 0.

import { readFileSync } from 'node:fs'
import { schools } from '../src/data/schools.js'
import {
  classifyStory,
  normalizeSport,
  buildNewsFeed,
  newsCounts,
} from '../src/lib/news.js'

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
function headlineKind(name) {
  const s = byName(name)
  return classifyStory(s.headline, s.headlineCategory).kind
}
function feedKind(name) {
  const item = buildNewsFeed().find((i) => i.schoolName === name)
  return item ? item.kind : null
}

// --- Sheet labels ----------------------------------------------------------
check("Michigan State (Sheet: Game Recap) → game", headlineKind('Michigan State Spartans'), 'game')
// The other three 'Game Recap' labels are wrong on the text:
check("Iowa (Sheet: Game Recap, actually a notebook column) → preview", headlineKind('Iowa Hawkeyes'), 'preview')
check("Oregon (Sheet: Game Recap, actually lookahead) → preview", headlineKind('Oregon Ducks'), 'preview')
check("Minnesota (Sheet: Game Recap, actually lookahead) → preview", headlineKind('Minnesota Golden Gophers'), 'preview')

check("Maryland (Sheet: Matchup/Preview) → preview", headlineKind('Maryland Terrapins'), 'preview')
check("Washington (Sheet: Matchup/Preview) → preview", headlineKind('Washington Huskies'), 'preview')
check("Northwestern (Sheet: Matchup/Preview) → preview", headlineKind('Northwestern Wildcats'), 'preview')
// Indiana's headline is a ticket on-sale announcement, not a preview:
check("Indiana (Sheet: Matchup/Preview, actually tickets) → announcement", headlineKind('Indiana Hoosiers'), 'announcement')

check("Wisconsin (Sheet: Feature Story) → feature", headlineKind('Wisconsin Badgers'), 'feature')

// --- Proof track examples --------------------------------------------------
check('Dickinson record chase → feature', headlineKind('Dickinson Red Devils'), 'feature')
check('Cincinnati coach extension → feature', headlineKind('Cincinnati Bearcats'), 'feature')
check('Mount Marty All-American → feature', headlineKind('Mount Marty Lancers'), 'feature')
check('WVU Tech freshman breakthrough → feature', headlineKind('WVU Tech Golden Bears'), 'feature')

// --- Best-candidate picks (headline vs hero copy) ---------------------------
check('Notre Dame feed item → feature (headline award beats hero ticket ad)', feedKind('Notre Dame Fighting Irish'), 'feature')
check('Clemson feed item → feature (headline title beats hero signing)', feedKind('Clemson Tigers'), 'feature')
check('Baylor feed item → announcement (hero ticket ad beats postgame headline)', feedKind('Baylor Bears'), 'announcement')
check('Fort Hays feed item → preview (headline preview beats hero result line)', feedKind('Fort Hays State Tigers'), 'preview')
check('Central Oklahoma feed item → preview (hero copy "Prepares for Opener" beats headline staff addition)', feedKind('Central Oklahoma Bronchos'), 'preview')
check('Missouri Southern feed item → feature ("Capture Regional Crown" title win)', feedKind('Missouri Southern Lions'), 'feature')
check('Rogers State feed item → feature (postseason academic honours)', feedKind('Rogers State Hillcats'), 'feature')
check('Washburn feed item → feature (conference title)', feedKind('Washburn Ichabods'), 'feature')
check('Alabama feed item → game (berth result, "berth" game rule)', feedKind('Alabama Crimson Tide'), 'game')
check('Central Missouri feed item → game ("Shines" result verb)', feedKind('Central Missouri Mules'), 'game')
check('Newman feed item → game ("soar past" game rule)', feedKind('Newman Jets'), 'game')

// --- Retune spot checks (2026-11-20, shipped 2026-12-25) ---------------------
check('Iona feed item → announcement (signing period)', feedKind('Iona Gaels'), 'announcement')
check('Texas State feed item → preview ("Travels to" away game)', feedKind('Texas State Bobcats'), 'preview')
check('South Carolina State feed item → feature ("Capturing Third Straight MEAC Title")', feedKind('South Carolina State Bulldogs'), 'feature')
check('Stephen F. Austin feed item → feature ("SLC CHAMPS")', feedKind('Stephen F. Austin Lumberjacks'), 'feature')
check('Alfred feed item → feature ("Player of the Week" weekly honours)', feedKind('Alfred University'), 'feature')

// --- Sport normalisation ----------------------------------------------------
check("normalizeSport('Track & field')", normalizeSport('Track & field'), 'Track & Field')
check("normalizeSport(\"Men's Basketball\")", normalizeSport("Men's Basketball"), 'Basketball')
check("normalizeSport('General')", normalizeSport('General'), 'General Athletics')
check("normalizeSport('Baseball')", normalizeSport('Baseball'), 'Baseball')

// --- Feed shape + counts ------------------------------------------------------
const feed = buildNewsFeed()
const counts = newsCounts()
// 210 D-III + 59 NAIA schools have no quoted headline in their sweep, so no feed item.
check('feed items (schools with a quoted headline)', feed.length, 1052)
check('feed schoolIds are unique', new Set(feed.map((i) => i.schoolId)).size, 1052)
check('total schools', counts.total, 1321)
check('feature items', counts.feature, 288)
check('announcement items', counts.announcement, 87)
check('preview items', counts.preview, 156)
check('game items', counts.game, 356)
check('unclear items', counts.unclear, 165)
const unclear = feed.filter((i) => i.kind === 'unclear').map((i) => i.schoolName).sort()
check('unclear items are the 165 the classifier has no rule for', JSON.stringify(unclear), JSON.stringify(["Abilene Christian Wildcats","Alabama A&M Bulldogs","Alaska Fairbanks Nanooks","Anderson University (Indiana)","Arkansas–Fort Smith Lions","Averett University","Barry Buccaneers","Bellevue University","Bethel College (KS)","Bethel University (TN)","Bluefield State Big Blue","Brewton–Parker Christian University","Bridgewater State University","Buffalo State University","Cairn University","Cal State East Bay Pioneers","Caldwell Cougars","California Lutheran University","Capital University","Carroll University","Chattanooga Mocs","Chowan Hawks","College of the Ozarks","Columbia College (MO)","Concordia–St. Paul Golden Bears","Corban University","Cottey College","Covenant College","Delta State Statesmen","Drury Panthers","Earlham College","East Texas Baptist University","Eastern Oregon University","Eckerd Tritons","Elizabethtown College","Emmanuel Lions","Emory & Henry Wasps","Emory University","Faulkner University","Fisk University","Florida College","Florida Tech Panthers","Francis Marion Patriots","Franciscan University of Steubenville","Georgian Court Lions","Goldey-Beacom Lightning","Gordon College","Grand Canyon Lopes","Harding Bisons","Hawai'i Hilo Vulcans","Hawai'i Pacific Sharks","Holy Family University","Howard Payne University","Hunter College","Huston–Tillotson University","Indiana PA Crimson Hawks","Johnson & Wales University Charlotte","Johnson & Wales University Providence","Johnson University","Judson University","Kansas City Roos","Kentucky Wesleyan Panthers","King Tornado","LaGrange College","Lake Superior State Lakers","Lander Bearcats","Lane Dragons","Lebanon Valley College","Louisiana Christian University","Loyola Marymount Lions","Lynn Fighting Knights","MSU Moorhead Dragons","Malone Pioneers","Mansfield Mountaineers","Maranatha Baptist University","Marian University (Indiana)","Marietta College","Marywood University","Menlo Oaks","Michigan Tech Huskies","Miles Golden Bears","Milligan University","Minnesota Crookston Golden Eagles","Montana Grizzlies","Navy Midshipmen","Nevada State University","Northern Colorado Bears","Nova Southeastern Sharks","Ohio Wesleyan University","Oklahoma Christian Eagles","Pacific Union College","Park University","Paul Quinn College","Penn State Berks","PennWest California Vulcans","Philander Smith University","Piedmont University","Pitt-Johnstown Mountain Cats","Post Eagles","Ramapo College","Regis Rangers","Rensselaer Polytechnic Institute (RPI)","Roger Williams University","Rollins Tars","Rutgers University–Newark","SUNY Brockport","SUNY Fredonia","SUNY Oneonta","SUNY Polytechnic Institute","Saint Francis University (PA)","Saint John's University","Saint Michael's Purple Knights","Savannah College of Art and Design","Schreiner University","Seattle Pacific Falcons","Shepherd Rams","Sioux Falls Cougars","Soka University of America","Southern Nazarene Crimson Storm","Southern Utah Thunderbirds","Southwestern College","Spring Hill Badgers","St. Cloud State Huskies","St. Lawrence University","Stanton University","Sterling College","Sul Ross Lobos","Sweet Briar College","Tennessee Wesleyan University","Texas Tech Red Raiders","The Evergreen State College","Trevecca Nazarene Trojans","Trinity Western University","Truett McConnell University","Truman State Bulldogs","UPR Bayamón","UPR Mayagüez","UPR Río Piedras","UW-River Falls","Union Bulldogs","University of British Columbia","University of Health Sciences and Pharmacy in St. Louis","University of Mary Hardin-Baylor","University of Massachusetts Dartmouth","University of Minnesota Morris","University of Saint Mary","University of St. Francis","University of Victoria","Vanguard Lions","Vermont State University–Johnson","Virginia Union Panthers","Wartburg College","Washington and Lee University","Wayland Baptist University","Westcliff University","Western Connecticut State University","Westfield State University","Westmont Warriors","Wheeling Cardinals","Whitman Blues","Wiley University","William & Mary Tribe","William Woods University","Wilmington Wildcats","York College of Pennsylvania"]))
check('feed is A–Z by school', JSON.stringify(feed.map((i) => i.schoolName)) === JSON.stringify([...feed.map((i) => i.schoolName)].sort((a, b) => a.localeCompare(b))), true)

// --- Categories hidden from the page (2026-11-20) ---------------------------
// The classifier still runs (the counts above prove it), but the News page
// no longer surfaces the kinds: no announcement toggle, no kind tag, no
// category counts in the capture note. The feed is feature-only.
const newsPage = readFileSync(new URL('../src/pages/News.jsx', import.meta.url), 'utf8')
for (const frag of ['kindTag', 'Include announcements', 'includeAnnouncements', 'counts.announcement', 'counts.preview', 'counts.game']) {
  check(`news page hides ${frag}`, newsPage.includes(frag), false)
}
check('news page is feature-only', newsPage.includes("item.kind !== 'feature'"), true)

console.log('\n--- Feed counts ---')
console.log(counts)
console.log('\n--- Top 10 feature items (A–Z by school) ---')
feed.filter((i) => i.kind === 'feature').slice(0, 10).forEach((i, n) => {
  console.log(`${n + 1}. ${i.schoolName} — "${i.title}" [${i.sport}] — ${i.reason}`)
})

console.log(`\n${passed} passed, ${failed} failed`)
if (failed > 0) process.exit(1)
