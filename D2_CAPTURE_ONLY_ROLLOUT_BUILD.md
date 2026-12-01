# D-II capture-only rollout — 275 schools listed (2026-11-20)

Zachary's "Yes, build the D-II listing rollout": the 275 captured-but-
unlisted Division II schools join the site as capture-only records
(ids 435–709), same shape as the D-I rollout (PR #13, merged). The
site goes 434 → **709 schools listed (148 audited)**; D-II is now
296/296 listed, not just captured. No push yet — this build is verified
locally for the parent to push as one draft PR.

## Scope

23 conferences, 275 schools, in this ID order (conference order fixed
at assembly; sweep-file order within each conference). All captures
are Nov 20, 2026 — there is no Nov 14 batch for D-II.

| Conference | IDs | Conference | IDs |
|---|---|---|---|
| CCAA | 435–448 | South Atlantic | 610–621 |
| CACC | 449–459 | Peach Belt | 622–631 |
| CIAA | 460–471 | Northern Sun | 632–647 |
| Conference Carolinas | 472–486 | RMAC | 648–662 |
| Great American | 487–498 | GNAC | 663–672 |
| GLIAC | 499–509 | Pacific West | 673–682 |
| GLVC | 510–524 | Northeast-10 | 683–692 |
| Great Midwest | 525–537 | Sunshine State | 693–703 |
| Lone Star | 538–555 | MIAA | 704–705 |
| Gulf South | 556–566 | Independent | 706–709 |
| SIAC | 567–581 | | |
| PSAC | 582–598 | | |
| Mountain East | 599–609 | | |

Sources: the 23 `varsity-*-sweep-2026-11-20.md` files in
`~/workspace/user/files/`. Ten writer subagents worked in parallel
(one per conference group); assembly validated every fragment before
writing: conference sequences, school/liveNotes name alignment via the
`// <Team Name>` comments, field rules, no duplicate names, no name
already listed. **Zero schools skipped** — all 275 sweep schools were
unlisted. The 21 D-II schools already on site and audited were
excluded by name (Emporia State, Fort Hays State, Missouri Western,
Nebraska-Kearney, Northwest Missouri State, Pittsburg State, College
of Staten Island, Daemen, D'Youville, Mercy, Molloy, Queens, Roberts,
St. Thomas Aquinas, UDC, Missouri Southern, Newman, Rogers State,
Central Missouri, Washburn, Central Oklahoma). The MIAA sweep file
already contains only the 2 new schools; the East Coast Conference
needs no records (all 9 already on site). Mercyhurst is not in the
D-II set at all — it now plays Division I and is already listed
(id 222, Northeast). Fragments kept at
`~/workspace/capture-only-fragments-d2/` (`a`–`f`, `g1`–`g4` schools +
liveNotes). Assembly script: `/tmp/assemble-d2.mjs`.

## What a record carries (D-I shape, unchanged)

Per record: name (team name), conf, div Division II, cms as observed,
url (bare domain), hero narrative mapped so themeFor lands on the
sweep verdict's theme, heroCopy + headline verbatim from the sweep,
headlineCategory only where the sweep states the sport, streaming (the
provider named, or "None named"), hasNIL (true only where a link
exists, incl. menu-only), hasTickets, hasLiveStream, hasVideo /
hasGalleries as observed, captureDate "2026-11-20", captureOnly: true.
Editorial (love/strengths/areas + Full) is empty; the page renders
"Full audit coming". Unrecorded Sheet fields are omitted and render
'—'. liveNotes entries are the same homepage-only shape as the D-I
rollout (media + four pillars + steal; roster/giving lines say plainly
those pages were not visited), with `audited: CAPTURE_ONLY_DATE`
(the existing '2026-11-20' constant — no new constant needed, since
every D-II capture is Nov 20).

CMS across the 275 D-II capture-only records: Sidearm Sports 261,
PrestoSports 9 (Dominican University New York, Bridgeport, Wilmington,
Northwood, Carson–Newman, Coker, Mars Hill, Tusculum, Tampa),
omitted 5 (Ferris State — no CMS named in the sweep; Emory & Henry —
no CMS named; the 3 UPR department pages). No WMT in D-II.

Theme tally over the 275 (themeFor, unchanged from main): Game action
178, Celebration / title 26, Identity / brand 22, Honors / academics
22, School news 15, Coach / staff 5, Ticket push 2, Event / ceremony
2, Schedule release 3. No theme looked wrong; the 15 School-news
fallbacks are previews/announcements/sponsor lines with no theme
keyword ("Meet Preview", "Road Trip Preview", "Sponsor Promotion",
"Advertisement Banner", "Empty Hero Carousel", "Informational") —
acceptable, and no change was made to `src/lib/schoolPage.js`.

## The UPR reduced shape (ids 707–709)

UPR Bayamón, UPR Mayagüez and UPR Río Piedras are Spanish-language
department pages, NOT athletics homepages. Their records omit cms,
streaming, hasNIL, hasTickets, hasLiveStream, hasVideo and
hasGalleries entirely; hero is "Informational" (Bayamón) or "Brand"
(Mayagüez, Río Piedras); heroCopy/headline are verbatim Spanish copy;
names are school names only — no mascot invented. Salem (706) is the
only Independent with a real homepage (Sidearm, story hero, streaming
"USCAA Network / MEC TV / WWPA TV" as literally named). Río Piedras's
URL uses the live misspelled slug
`estudiantes.uprrp.edu/desarollo-estudiantil/departamento-atletico/`
(the correctly spelled URL 404s in the sweep).

Consequence in the test suite: the old `hasGalleries present for all
434` check now scopes to the 706 schools with an athletics homepage,
and two new checks assert the 3 UPR records omit hasGalleries and the
other homepage-only fields. The UPR pages render "No" (not "—") for
Has NIL / Tickets / Live Stream / Video / Galleries in the Data Fields
table — that is the page's falsy fallback, and it matches what the
sweep observed (no NIL link, no ticketing, no video section, no
galleries). CMS Provider and Streaming Platform render blank on those
three pages (see Known loose ends).

## Field-mapping decisions and fixes at assembly

- **Headline "" (5):** Wilmington Wildcats, Emory & Henry Wasps,
  Westmont Warriors, Eckerd Tritons, Nova Southeastern Sharks — brand
  banners / empty slideshows with no verbatim story headline in the
  sweep. Emory & Henry's heroCopy is the dated calendar result
  ("EMORY & HENRY 64 / AT MOUNT OLIVE 68 — FINAL — MOUNT OLIVE
  PICKLE CLASSIC", Men's Basketball); Tampa's heroCopy is "" with the
  headline taken from the Athletics News carousel ("VOLLEYBALL
  ADVANCES WITH WIN OVER SPRING HILL", Women's Volleyball).
  **heroCopy "" (58):** the whole Northern Sun (11 of 16) and RMAC
  (12 of 15) plus most of GNAC, Pacific West, Northeast-10 and
  Sunshine State, where the sweeps record a verbatim headline but no
  deck/sub-copy. **Both present: 212 of 275.** No school lacks both.
- **Purdue Northwest "Pride" → "Lions"** (coordinator fix before
  assembly): writer c recorded "Purdue Northwest Pride", but the GLIAC
  sweep's own sections read "LIONS SOCIAL WALL" and "LIONS SPORTS
  VIDEOS". Fixed in both fragments.
- **Holy Family University / Clayton State — no mascot added.** Both
  sweeps never state a mascot anywhere (Holy Family's section heading
  is "Holy Family University"; Clayton State's is "Clayton State"), so
  the records keep the school name only rather than inventing one.
- **Corrected URLs:** Emmanuel goeulions.com (goeclions.com
  redirects); Erskine erskinesports.com (gofleet.com is a GPS
  company). No other URL corrections needed.
- **Streaming strings use the sweep's literal naming**, even where
  split or odd: "ESPN+ (baseball) / FloCollege" (Dallas Baptist),
  "FloCollege / GOSTATESMEN.TV" (Delta State), "FloSports /
  FloCollege" (Alabama Huntsville), "Flo" (Texas A&M–Kingsville —
  the sweep says only a "flo" logo), "Flo Sports" (Wingate) vs
  "FloSports" elsewhere, "MEC_TV" (Wheeling), "Mountain East TV"
  (Fairmont State), "NE10 NOW" (Assumption), "Sunshine State
  Conference TV" (Lynn), "Sailfish Sports Network" (Palm Beach
  Atlantic), "SIAC Network" (Miles), "Slippery Rock Video Network"
  (Slippery Rock — ESPN+ appears only inside a social post),
  "CACC Network" (Felician, footer logo only, per the sweep's own
  tally), "conferencecarolinasdn.com" (UNC Pembroke — least-clean
  call; the sweep says no platform named in homepage text),
  "WSSU Sports Network" (Winston-Salem State). Dual-network schools
  are recorded as FloCollege with the second network in live notes
  (Findlay alone recorded "Great Midwest Digital Network").
- **hasNIL true on thin links** (per "link exists, including
  menu-only"): UAFS (menu-only), Northeastern State (body-level
  Influxer panel), Tusculum (Influxer link only — the word NIL never
  appears), West Alabama (menu spells out "NAME, IMAGE, AND
  LIKENESS"), Minot State (full-phrase policy only), Winona State
  (MOGL Connect in Quick Links), Colorado Mesa (Opendorse). Counted
  **false** where the word NIL never appears and only a merch/store
  link exists: St. Edward's, Roosevelt, Stanislaus, Black Hills State
  (Influxer link; the RMAC sweep counts it NIL-absent), Mansfield
  (Influxer shop ad), Carson–Newman (menus could not be opened in the
  sweep, so menu status is unverified — noted in its live notes).
- **Thin hasLiveStream=true calls:** menu/footer-only provider naming
  (Lubbock Christian, UT Permian Basin, Texas Woman's, Auburn
  Montgomery), Winona State (Midco Sports Plus in Quick Links),
  Black Hills State ("Where to Watch" menu only), Chestnut Hill /
  Wilmington (scoreboard "Video" links), SF State ("LIVE GAME
  COVERAGE" menu item), Bluefield State / Lincoln (generic live-video
  links). Only hasLiveStream=false in the g2 group is Minnesota State
  Mankato (the sweep explicitly records no Watch link); Northern
  Michigan + SVSU false in group c.
- **Thin hasTickets=true calls:** LeMoyne–Owen ("BUY TICKETS" promo
  tile only), Franklin Pierce (splash-gate + social-post links only —
  kept as written; flip to false if a stricter menu/header-only rule
  is wanted), Belmont Abbey / King (TicketSmarter resale only).
  hasTickets=false only at Emmanuel + Lees-McRae (group b), Lee
  (zero ticket mentions), Slippery Rock (only "2026 Banquet Tickets"),
  PennWest California.
- **hasVideo=false where a section renders empty:** Adams State
  (VIDEOS heading, no thumbnails), East Central / NWOSU (empty
  sections), Truman (YouTube link inside a social post only). Stream-
  only video (inside the social feed) counts as hasVideo=true for
  Southwest Minnesota State, Mary, Winona State and Regis — flagged
  in their live notes. Saint Michael's hasVideo=true (clips only
  inside the Purple Knights Media stream).
- **hasGalleries=true on stale/broken galleries:** Wilmington
  (carousel exists, thumbnails never render, bulk 2015–2019), Simon
  Fraser (stale, thumbnails never loaded). Saint Michael's
  hasGalleries=false.
- **Other writer calls kept as written:** UAFS hasVideo=true
  (video-led hero with Play Video button, no dedicated section);
  Salem hasLiveStream=true on networks named only in the Fan Zone >
  Multimedia menu (thinnest call in the group); UAFS headlineCategory
  "" (sweep category "General"); MSU Moorhead hero split verbatim —
  headline "DRAGON GIVING DAY", heroCopy "MINNESOTA STATE MOORHEAD /
  NOVEMBER 18, 2026"; Colorado Mesa hero "All-Conference Honors"
  (lands Honors / academics via the "honor" keyword); Jamestown and
  South Dakota Mines "Game Preview" (lands Game action); Rockhurst
  heroCopy is the verbatim brand line "Lead with Courage | Live with
  Purpose." with the lead story as headline; UMSL heroCopy is the
  Central Bank promo, headline the lead Latest Story; William Jewell
  heroCopy is the banner "A Tradition Of Excellence Since 1883";
  Northwood headline is the first DOM slide ("D3 Hockey Moves Up to
  No. 8...") though it was never visible in the capture; Albany State
  heroCopy is the effective lead (empty slideshow; headline is
  verbatim graphic copy); Miles heroCopy truncated with the sweep's
  ellipsis; Catawba Indians / Emory & Henry Wasps mascots implied by
  the sweep (@CatawbaIndians, gowasps.com); "South Dakota Mines
  Hardrockers" (sweep shortens to "Rockers"), "Mary Marauders", "MSU
  Moorhead Dragons", "Jamestown Jimmies" — mascots as used in the
  sweeps; Southwest Minnesota State streaming "Midco Sports Plus"
  (sign-up information only); St. Cloud State "NSIC Network" (NCHC.tv
  also named, noted in live notes); Minnesota Duluth "NCHC.TV" (BTN+
  also named, noted in live notes); CSU Pueblo "BlueFrame" (footer
  logo only); Chadron State and Colorado Mesa streaming "None named"
  (fragmented per-event providers recorded in live notes); GVSU
  streaming "ESPN+" (also names Flo); SWOSU "BulldogTV" and UAM "GAC
  Sports Network" from link destinations only; Northern Michigan
  streaming "None named" (FloCollege only a menu list entry).

## Assembly-script fixes (coordinator, before the real run)

Three bugs in `/tmp/assemble-d2.mjs` were found by the dry run and
fixed before any file was written:

1. The comment-alignment regex expected two-space-indented `// Name`
   comments; writers used column-0, two-space, and (g2) header
   comments. Now matches a `// Name` line only when the next line is
   a `{` record, so header comments are skipped.
2. The exclusion check used substring matching — "Carson–Newman
   Eagles" falsely matched the excluded "Newman" (Newman Jets, MIAA,
   already on site). Now matches on name-start (`name === ex` or
   `name.startsWith(ex + ' ')`). Mercyhurst was verified absent from
   the PSAC sweep file (it now plays D-I); the Hawai'i Pacific
   headline mentioning "Newman" is a person's name, not a school.
3. The schools.js tail slice removed 4 chars (`}\n]\n`), eating the
   closing brace of the id-434 record. Fixed to slice 3 (`\n]\n`).
   The bad write was caught by `node --check` before any test ran;
   both files were restored from HEAD and assembly re-run clean.

## Counts — audited vs listed, kept honest (already wired by PR #12/#13)

- Home stats strip and hero still say 148 Schools Audited (computed).
  "See all N schools" is now the listed count (709). Index header:
  "… — 709 schools listed." Pricing directory: "Full school
  directory (709 schools)".
- News feed: one item per school, so the feed is 709 items; feature
  121, announcement 59, preview 53, game 214, unclear 262 (recomputed
  from main's PRE-retune classifier output, not guessed — the retune
  lives only in the dirty `varsity-content-build` tree and is NOT part
  of this PR). The 275 D-II schools classify as feature 16,
  announcement 4, preview 18, game 115, unclear 122. The unclear
  bucket is large because most capture-only headlines are game recaps
  phrased in ways no rule covers ("FALLS TO", "TOPS", berth
  announcements, ticket promos, "SOAR PAST", "SHINES AT") — pre-
  existing classifier behaviour, not retuned in this rollout.
- Test scoping: the Sheet-count checks (mobileSticky No 20 / Yes 128,
  heroAssetType "Image" 112, scoreboardPosition "Top" 102) remain
  scoped to the 148 audited schools; the hasGalleries check now scopes
  to the 706 homepage schools (see UPR section above).

## Tests

- school-page: **327 passed, 0 failed** (was 320 — liveNotes loop now
  covers 571 schools; new checks: schools 709, capture-only 561
  (D-I 286 / D-II 275), D-II ids 435–709 no gaps, both heroCopy+headline
  484 (D-II 212), CMS 537/7/11/6 overall and 261/9/5 D-II, per-
  conference counts for all 50 capture-only conferences, UPR field
  omissions, liveNotes[435–709] aggregate).
- news: **45 passed, 0 failed** (counts recomputed: 121/59/53/214/262
  over 709; unclear list is the 262 names the classifier has no rule
  for). my-ideas 23/23, mobile-nav 30/30, test-ideas exit 0.
- Build passes (1,622,929 bytes JS, gzip 372.96 kB; >500 kB chunk
  warning pre-existing — the bundle grew from 1,185,758 bytes because
  275 more schools' data now ships in it).
- Post-fix re-run (parent, after the SchoolDetail.jsx `|| '—'` fix):
  school-page 327/327, news 45/45, build passes (index-g7rNPRgv.js,
  1,622.95 kB). Visual re-check of /school/707 (UPR Bayamón) in the
  rendered DOM: CMS Provider → '—', Streaming Platform → '—', both
  pillar Streaming platform rows → '—', "Full audit coming" ×3, no
  "undefined", live-capture line 2026-11-20.

## Visual check (local headless Chromium, vite preview :4173)

- /school/435 (Cal Poly Humboldt Lumberjacks, CCAA, wave 1) at 1280px
  + 390px: live-capture line 2026-11-20, verbatim first-win hero,
  Celebration / title emphasis, 3 pending editorial blocks, sidebar
  '—' for unrecorded fields, FloCollege / NIL Yes / Tickets Yes,
  live notes audited 2026-11-20. Mobile stacks cleanly, hamburger nav.
- /school/707 (UPR Bayamón, Independent, wave 6) at 1280px + 390px:
  verbatim Spanish heroCopy with ellipsis, headline "Departamento
  Atlético", Informational → School news, 3 pending editorial blocks,
  CMS/Streaming rows blank (see loose ends), all other unrecorded
  fields '—', live notes describing the static department page.
- /school/538 (Angelo State Rams, Lone Star, wave 3) and /school/706
  (Salem Tigers, Independent): live-capture line 2026-11-20, "Full
  audit coming" ×3, no "undefined", no 2026-06-03 (DOM-checked).
- Homepage: "148 Schools Audited" + "See all 709 schools". Index:
  "709 schools listed" with Division I/II/III/NAIA and CMS filters.
  No "undefined" and no 2026-06-03 on any checked page.

## Known loose ends

- The news classifier's unclear bucket is now 262 (was 140) — honest
  output for headlines no rule covers; retuning it is a separate
  decision (PR #14, unpushed, in the other tree), not part of this
  rollout.
- "10 Conferences" / "26 Data Fields" stats untouched (deferred
  counts-copy issue). Pricing FAQ still says every audit covers 26
  data fields; capture-only pages carry fewer.
- Cosmetic, pre-existing: the Data Fields table renders
  `school.streaming` and `school.cms` raw (SchoolDetail.jsx), with no
  '—' fallback, so the 3 UPR pages show blank CMS Provider and
  Streaming Platform rows. The pillar section on the same pages
  correctly shows '—' for streaming. The same blank rendering already
  existed for Seattle (D-I, cms omitted). No code changed in this
  rollout; a one-line `|| '—'` on those two rows would fix it if
  Zachary wants it.
  - Parent's follow-up, verified: the fix was applied before push —
    `school.cms || '—'` and `school.streaming || '—'` in the Data
    Fields array, plus `school.streaming || '—'` in the pillar facts
    row (which also rendered the raw value). It fixes the 3 UPR pages
    and Seattle's blank CMS row. Tests re-run after the change (see
    below); SchoolDetail.jsx is a 6th file in this PR.
- Pre-existing local-tree drift is NOT part of this rollout: the clean
  worktree was built from origin/main (307e060), so the two drift CSS
  files (Footer.module.css, Navbar.module.css) are absent here, and
  the unpushed news retune (PR #14) is not in this tree. Only 5 files
  belong in this PR: src/data/schools.js, src/data/liveNotes.js,
  scripts/test-school-page.mjs, scripts/test-news.mjs, and this build
  note.
- Rollout complete: D-II is 296/296 listed. The audit dashboard
  artifact still shows the pre-rollout coverage and is the parent's
  job to refresh after this lands.
