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
// Counts below are the verified counts over the 709-school capture
// (148 audited + the 561 capture-only schools: the 8 ASUN proof schools
// plus the 278-school D-I rollout of Nov 20–21, 2026, plus the 275-school
// D-II rollout of Nov 20, 2026).
// If the data changes, these fail loudly on purpose.
//
// The 278 rollout schools classify as: feature 20, announcement 33,
// preview 24, game 74, unclear 135. The unclear bucket is large because
// most capture-only headlines are game recaps phrased in ways no rule
// covers ("FALLS TO", "TOPS", berth announcements, ticket promos) —
// pre-existing classifier behaviour, not retuned in the rollout.
//
// The 275 D-II schools classify as: feature 16, announcement 4,
// preview 18, game 115, unclear 122. Same pattern as D-I, heavier on
// game: D-II heroes are overwhelmingly game recaps ("WINS", "FALLS TO",
// "TOPS", "DOWNS", sweeps and upsets) that the game rules mostly do
// cover — 115 land as game — while the remaining 122 are phrased in
// ways no rule covers (berth announcements, "SOAR PAST", "SHINES AT",
// ticket promos, sponsor/award lines). The unclear bucket saying
// "needs a human look" is the honest output; no retune in this rollout.
//
// The 8 ASUN schools classify as: feature 1 (FGCU — its "By The Numbers"
// strip beats the championship-run headline), announcement 2 (Stetson
// schedule announcement; West Florida season-ticket on-sale),
// game 2 (Jacksonville result; Lipscomb "WINS THREE AWARDS" — the wins
// verb reads as a result), unclear 3 (Bellarmine, Queens, North Florida).
//
// The 7 new schools classify as: feature 2 (Rogers State academic
// honours, Washburn conference title), preview 1 (Central Oklahoma —
// its hero copy "Broncho Football Prepares for Opener" beats the
// headline staff addition, the same best-candidate behaviour as
// Baylor), game 1 (Missouri Southern sweep), unclear 3 (Alabama
// "Secures Top-Seed Berth" — a berth announcement no rule covers;
// Central Missouri "Shines At National Preview Meet" — a result
// verb at an event named a preview meet; Newman "Soar Past Opponent"
// — a result verb the game rules do not list). The unclear bucket
// saying "needs a human look" is the honest output for all three;
// adding a "soar past" game rule is a possible future tweak, not
// part of the add-schools change.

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
check('Missouri Southern feed item → game (sweep headline)', feedKind('Missouri Southern Lions'), 'game')
check('Rogers State feed item → feature (postseason academic honours)', feedKind('Rogers State Hillcats'), 'feature')
check('Washburn feed item → feature (conference title)', feedKind('Washburn Ichabods'), 'feature')
check('Alabama feed item → unclear (berth announcement, no rule matches)', feedKind('Alabama Crimson Tide'), 'unclear')
check('Central Missouri feed item → unclear (result verb at a "Preview Meet")', feedKind('Central Missouri Mules'), 'unclear')
check('Newman feed item → unclear ("soar past" is not a game rule)', feedKind('Newman Jets'), 'unclear')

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
check('feature items', counts.feature, 225)
check('announcement items', counts.announcement, 64)
check('preview items', counts.preview, 53)
check('game items', counts.game, 264)
check('unclear items', counts.unclear, 446)
const unclear = feed.filter((i) => i.kind === 'unclear').map((i) => i.schoolName).sort()
check('unclear items are the 446 the classifier has no rule for', JSON.stringify(unclear), JSON.stringify(["Abilene Christian Wildcats","Air Force Falcons","Alabama A&M Bulldogs","Alabama Crimson Tide","Alaska Fairbanks Nanooks","Albany Great Danes","Albertus Magnus College","Alcorn State Braves","Alfred University","Allen Yellow Jackets","American Eagles","Anderson University (Indiana)","Andrew College","Angelo State Rams","Arizona Christian University","Arkansas Baptist College","Arkansas State Red Wolves","Arkansas-Monticello Boll Weevils","Arkansas–Fort Smith Lions","Army Black Knights","Auburn Montgomery Warhawks","Averett University","Avila University","Azusa Pacific University","Babson College","Bard College","Barry Buccaneers","Belhaven University","Bellarmine Knights","Bellevue University","Bethel College (KS)","Bethel University (TN)","Binghamton Bearcats","Biola Eagles","Blue Mountain Christian University","Bluefield State Big Blue","Bowling Green Falcons","Bradley Braves","Brenau University","Brescia University","Brewton–Parker Christian University","Bridgewater State University","Brown Bears","Bucknell Bison","Buffalo State University","CSU Bakersfield Roadrunners","CSUN Matadors","Cairn University","Cal Poly Mustangs","Cal State Dominguez Hills Toros","Cal State East Bay Pioneers","Cal State LA Golden Eagles","Caldwell Cougars","California Baptist Lancers","California Lutheran University","Calumet College of St. Joseph (CCSJ)","Canisius Golden Griffins","Capital University","Carroll College","Carroll University","Carson–Newman Eagles","Cedarville Yellow Jackets","Centenary University (NJ)","Central Arkansas Bears","Central Baptist College","Central Methodist University","Central Missouri Mules","Chadron State Eagles","Chaminade Silverswords","Charleston Southern Buccaneers","Charlotte 49ers","Chattanooga Mocs","Chowan Hawks","Claflin Panthers","Clark University","College of Charleston Cougars","College of the Ozarks","Colorado Christian Cougars","Colorado Mesa Mavericks","Colorado State Rams","Columbia College (MO)","Columbus State Cougars","Concord Mountain Lions","Concordia Irvine Golden Eagles","Concordia–St. Paul Golden Bears","Converse Valkyries","Corban University","Cottey College","Covenant College","Culver–Stockton College","Curry College","Davis & Elkins Senators","Delta State Statesmen","Detroit Mercy Titans","Dickinson State University","Dillard University","Dominican Penguins","Dominican University New York Chargers","Drew University","Drury Panthers","Earlham College","East Carolina Pirates","East Stroudsburg Warriors","East Tennessee State Buccaneers","East Texas A&M Lions","East Texas Baptist University","Eastern Connecticut State University","Eastern Illinois Panthers","Eastern Oregon University","Eckerd Tritons","Elizabeth City State Vikings","Elizabethtown College","Embry-Riddle Eagles","Emmanuel Lions","Emory & Henry Wasps","Emory University","Evangel University","Evansville Purple Aces","Fairfield Stags","Faulkner University","Fayetteville State Broncos","Felician Golden Falcons","Findlay Oilers","Fisk University","Florida A&M Rattlers","Florida Atlantic Owls","Florida College","Florida National University","Florida Tech Panthers","Framingham State University","Francis Marion Patriots","Franciscan University of Steubenville","Fresno State Bulldogs","Furman Paladins","Gardner-Webb Runnin' Bulldogs","Georgetown College","Georgian Court Lions","Goldey-Beacom Lightning","Gordon College","Grand Canyon Lopes","Green Bay Phoenix","Gwynedd Mercy University","Harding Bisons","Hartwick College","Hawai'i Hilo Vulcans","Hawai'i Pacific Sharks","Hawaii Rainbow Warriors","Hendrix College","Hesston College","High Point Panthers","Hilbert College","Hillsdale Chargers","Holy Family University","Houston Christian Huskies","Howard Bison","Howard Payne University","Hunter College","Huston–Tillotson University","Idaho State Bengals","Illinois Springfield Prairie Stars","Incarnate Word Cardinals","Indiana PA Crimson Hawks","Indiana University South Bend (IU South Bend)","Indianapolis Greyhounds","Jamestown Jimmies","Johnson & Wales University Charlotte","Johnson & Wales University Providence","Johnson University","Judson University","Kansas City Roos","Keene State College","Kentucky State Thorobreds","Kentucky Wesleyan Panthers","Keystone College","King Tornado","La Roche University","La Salle Explorers","La Sierra University","LaGrange College","Lafayette Leopards","Lake Erie Storm","Lake Superior State Lakers","Lander Bearcats","Lane Dragons","Le Moyne Dolphins","LeTourneau University","Lebanon Valley College","Lesley University","Lewis Flyers","Lewis–Clark State College","Liberty Flames","Lincoln Lions","Lindenwood Lions","Louisiana Christian University","Louisiana Tech Bulldogs","Loyola Chicago Ramblers","Loyola Maryland Greyhounds","Loyola Marymount Lions","Loyola University New Orleans","Lubbock Christian Chaparrals","Lynn Fighting Knights","MSU Moorhead Dragons","Malone Pioneers","Mansfield Mountaineers","Maranatha Baptist University","Marian University (Indiana)","Marietta College","Marist Red Foxes","Mars Hill Lions","Maryland Eastern Shore Hawks","Marymount University","Marywood University","McKendree Bearcats","McNeese Cowboys","Memphis Tigers","Menlo Oaks","Mercer Bears","Mercyhurst Lakers","Messiah University","Methodist University","Miami RedHawks","Michigan Tech Huskies","Miles Golden Bears","Milligan University","Milwaukee Panthers","Minnesota Crookston Golden Eagles","Misericordia University","Missouri Baptist University","Missouri State Bears","Montana Grizzlies","Morehouse Maroon Tigers","Mount Mercy University","NJIT Highlanders","Navy Midshipmen","Nazareth University","Nelson University","Nevada State University","Nevada Wolf Pack","New England College","New Haven Chargers","New Mexico Lobos","Newman Jets","North Alabama Lions","North Carolina Wesleyan University","North Florida Ospreys","North Georgia Nighthawks","Northeastern Huskies","Northern Arizona Lumberjacks","Northern Colorado Bears","Northern Illinois Huskies","Northern Kentucky Norse","Northern New Mexico College","Northwest University","Northwestern State Demons","Nova Southeastern Sharks","Oakland Golden Grizzlies","Oglethorpe University","Ohio Bobcats","Ohio Wesleyan University","Oklahoma Christian Eagles","Oral Roberts Golden Eagles","Ottawa University","Our Lady of the Lake University","Pacific Tigers","Pacific Union College","Park University","Park University Gilbert","Paul Quinn College","Penn State Abington","Penn State Berks","PennWest California Vulcans","Peru State College","Pfeiffer University","Philander Smith University","Piedmont University","Pitt-Johnstown Mountain Cats","Point Park Pioneers","Portland State Vikings","Post Eagles","Presbyterian Blue Hose","Queens Royals","Quincy Hawks","Quinnipiac Bobcats","Radford Highlanders","Ramapo College","Regis Rangers","Reinhardt University","Rensselaer Polytechnic Institute (RPI)","Rhode Island Rams","Robert Morris Colonials","Rochester Christian University","Roger Williams University","Rollins Tars","Roosevelt Lakers","Rust College","Rutgers University–Newark","SIUE Cougars","SUNY Brockport","SUNY Cobleskill","SUNY Delhi","SUNY Fredonia","SUNY Geneseo","SUNY Morrisville","SUNY Oneonta","SUNY Oswego","SUNY Polytechnic Institute","Sacred Heart Pioneers","Saint Anselm Hawks","Saint Francis University (PA)","Saint John's University","Saint Mary's College (IN)","Saint Mary's Gaels","Saint Michael's Purple Knights","Saint Peter's Peacocks","Sam Houston Bearkats","San Francisco Dons","San Jose State Spartans","Savannah College of Art and Design","Savannah State Tigers","Schreiner University","Seattle Pacific Falcons","Seattle Redhawks","Seton Hill Griffins","Shepherd Rams","Shorter Hawks","Sioux Falls Cougars","Soka University of America","South Carolina State Bulldogs","Southern Arkansas Muleriders","Southern Illinois Salukis","Southern Indiana Screaming Eagles","Southern Jaguars","Southern Nazarene Crimson Storm","Southern University at New Orleans (SUNO)","Southern Utah Thunderbirds","Southern Wesleyan Warriors","Southwestern College","Spring Hill Badgers","St. Cloud State Huskies","St. Lawrence University","St. Mary's Rattlers","St. Thomas Tommies","Stanton University","Stephen F. Austin Lumberjacks","Stephens College","Sterling College","Stevens Institute of Technology","Stony Brook Seawolves","Sul Ross Lobos","Sweet Briar College","Tabor College","Tarleton State Texans","Temple Owls","Tennessee State Tigers","Tennessee Tech Golden Eagles","Tennessee Wesleyan University","Texas A&M International Dustdevils","Texas A&M–Corpus Christi Islanders","Texas Southern Tigers","Texas Tech Red Raiders","Texas Wesleyan University","The Citadel Bulldogs","The Evergreen State College","The Master's University","Tougaloo College","Towson Tigers","Transylvania University","Trevecca Nazarene Trojans","Trinity Western University","Troy Trojans","Truett McConnell University","Truman State Bulldogs","Tulane Green Wave","Tusculum Pioneers","Tuskegee Golden Tigers","UAB Blazers","UC Davis Aggies","UC San Diego Tritons","UIC Flames","UMass Lowell River Hawks","UNC Asheville Bulldogs","UNC Greensboro Spartans","UNLV Rebels","UPR Bayamón","UPR Mayagüez","UPR Río Piedras","UT Arlington Mavericks","UT Martin Skyhawks","UW-River Falls","UW-Stout","UW-Whitewater","Union Bulldogs","Union Commonwealth University","University of British Columbia","University of Health Sciences and Pharmacy in St. Louis","University of La Verne","University of Mary Hardin-Baylor","University of Massachusetts Dartmouth","University of Michigan–Dearborn","University of Minnesota Morris","University of Northwestern Ohio (UNOH)","University of Saint Mary","University of St. Francis","University of Victoria","University of the Southwest","University of the Virgin Islands","Upper Iowa Peacocks","Utah Tech Trailblazers","VMI Keydets","Valdosta State Blazers","Valley City State University","Valparaiso Beacons","Vanguard Lions","Vermont Catamounts","Vermont State University–Johnson","Virginia State Trojans","Virginia Union Panthers","Wagner Seahawks","Wartburg College","Washington and Lee University","Wayland Baptist University","Webster University","Wesleyan College","West Virginia State Yellow Jackets","Westcliff University","Western Connecticut State University","Western Illinois Leathernecks","Western Michigan Broncos","Western New Mexico Mustangs","Western Oregon Wolves","Westfield State University","Westmont Warriors","Wheeling Cardinals","Whitman Blues","Wiley University","William & Mary Tribe","William Woods University","Williams Baptist University","Wilmington Wildcats","Winston-Salem State Rams","Wright State Raiders","Xavier University of Louisiana","York College (CUNY)","York College of Pennsylvania","Young Harris Mountain Lions","Youngstown State Penguins"]))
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
