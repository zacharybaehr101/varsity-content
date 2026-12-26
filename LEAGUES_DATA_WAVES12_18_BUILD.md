# Leagues data update — Waves 12–18 (2026-12-15)

## What changed

`src/data/leagues.js`: 59 leagues flipped from `coming` to `captured`
(captureDate `2026-12-15`, waves 12–18) and 6 flipped to `blocked`,
transcribed from `varsity-leagues-wave12/13/14/15/16/17/18-sweep-2026-12-15.md`.
Header comment now reads "167 captured, 8 blocked, 0 capture-coming —
the 175-league index is complete" (174 filed + USL Championship
blocked). Page counts move 108/2/65 → 167/8/0.

- Wave 12 captured (10): Allegheny Mountain, American Rivers, American
  Southwest, Atlantic East, Centennial, CUNYAC, Coast to Coast, CCIW,
  Collegiate Conference of the South, Conference of New England.
- Wave 13 captured (10): Empire 8, Great Northeast, Heartland, Landmark,
  Liberty League, Little East, MAC Commonwealth, MAC Freedom, MASCAC,
  Michigan Intercollegiate.
- Wave 14 captured (10): Midwest, MIAC, NESCAC, NEWMAC, New Jersey
  Athletic, North Atlantic, North Coast, Northern Athletics, Northwest,
  Ohio Athletic.
- Wave 15 captured (10): Old Dominion, Presidents', Skyline, Southern
  Athletic Association, SCIAC, Southern Collegiate, SLIAC, SUNYAC,
  USA South, United East.
- Wave 16 captured (6): University Athletic Association, Upper Midwest,
  WIAC, American Midwest, Appalachian, Cascade. Blocked (4): D-III
  Independent (no league site), California Pacific, Chicagoland,
  Continental (blank soft-block after human verification, two attempts).
- Wave 17 captured (9): Crossroads, Frontier, Great Plains, Great
  Southwest, HBCU Athletic, Heart of America, Kansas Collegiate,
  Mid-South, River States. Blocked (1): Red River (blank soft-block).
- Wave 18 captured (4): NAIA association (id 55), Sooner (172),
  Southern States (173), Sun (174). Blocked (1): Wolverine–Hoosier
  (175; whacsports.com does not resolve → whac.net, blank soft-block
  after verification, gate solved twice).

`scripts/test-leagues.mjs`: expectations updated — captured 108 → 167,
blocked 2 → 8, coming 65 → 0; captureDate rule now allows 2026-12-15
for waves 12–18; waves check now …/10/10/10/10/6/9/4 for waves 12–18;
blocked check now expects USL Championship, both Independents, and the
five soft-blocked NAIA conferences. No rule was weakened.

`src/pages/Leagues.jsx`: footnote updated — captures dated
2026-11-30–2026-12-15, "D-II Independent and D-III Independent have no
league site at all," plus the five soft-blocked NAIA conferences. The
homepage count derives from the data, so it will read 167 captured
with no edit.

Method: one pass over each sweep file, following the waves 5–11 record
shape exactly (4 steals per record, first four of each section's Steals
list, verbatim; concise field phrases). Zachary approved transcribing
Waves 12–18 on 2026-12-15 ("Transcribe Waves 12–18 into PR #15 when
Wave 18 lands"); pushed to branch `leagues-page` (draft PR #15) the
same day. Zachary merges himself.

## Judgment calls

- **Blocked, not captured:** D-III Independent (no site, same treatment
  as D-II Independent) and Chicagoland / California Pacific /
  Continental / Red River / Wolverine–Hoosier (blank soft-block after
  passed verification; pillars blocked, not absent; nothing invented).
  Blocked records carry only a blockedNote (domain mentioned in note
  text), per the existing test rule. Sweeps count 174 filed plus USL
  Championship blocked; the page reads 167 captured / 8 blocked /
  0 coming.
- **Domain corrections recorded:** Conference of New England
  cnesports.org, Empire 8 empire8.com, Northern Athletics
  naccsports.org, Frontier fcsports.org, HBCU Athletic hbcuac.org,
  Chicagoland ccacsports.com and Wolverine–Hoosier whac.net
  (whacsports.com does not resolve; both in blockedNote).
- **Dual hero verdicts collapse to first value** (American Southwest,
  SCIAC, UAA, WIAC, Appalachian, SAA, USA South; Wave 18: NAIA
  association brand, Sun commercial). Verdict vocabulary
  normalized to the existing data set: "brand-led" → "brand" (CUNYAC,
  River States), "none" → "no single hero" (American Rivers, Ohio
  Athletic), Heartland kept as sweep's "score-led".
- **heroCopy where the sweep quotes no lead headline:** shortest
  verbatim hero text used (e.g. "Top Stories", "Championship Central",
  "Featured Headlines", "LATEST NEWS") — nothing invented.
- **BSN Sideline shops recorded as blocked** (Allegheny Mountain,
  MASCAC, North Coast, NEWMAC, Ohio Athletic, Old Dominion, WIAC, UAA,
  River States, Heart of America); Liberty League's BSN store loaded
  live with prices and is recorded live.
- **Prices kept where recorded,** with provenance flagged: UAA
  FloCollege $9.99/mo annual / $12.99 family / $29.99 monthly (first
  priced streaming in the college index); SLIAC $5/$3/free and United
  East $8/$5/free championship tickets; Frontier $15/$10/$45 and WIAC
  $20/$10/$10 marked search-snippet/past only; HBCU Athletic $5 marked
  stale (past championship); NAIA association football championship
  GoFan GA $32.50 all-in / student $22 / youth $16.75 / parking $11
  and shop naiaapparel.com $30–$60 (Wave 18 — the association is the
  wave's only priced tickets and only live shop).
- **CMS:** SIDEARM dominant (Wave 18: Southern States, Sun, Sooner);
  PrestoSports at Coast to Coast, Allegheny Mountain, Great Northeast,
  MASCAC, SUNYAC, Southern Collegiate, Appalachian, American Midwest,
  Crossroads, Great Plains, Heart of America; HBCU Athletic and NAIA
  association not credited → `cms: null`.
- **Fantasy:** "absent" on all 59 captured.

## Verification

- `node scripts/test-leagues.mjs` — **24 passed, 0 failed**.
- `node scripts/test-school-page.mjs` — **320 passed, 0 failed**.
- `node scripts/test-news.mjs` — **45 passed, 0 failed**.
- `npm run build` — succeeds.
- Counts from data: 167 captured / 8 blocked / 0 coming; waves
  10/10/10/9/10/10/10/10/10/10/9/10/10/10/10/6/9/4. All 59 new captured
  records carry exactly 4 steals, script-checked verbatim against the
  sweep files' first four per section (Wave 18 re-checked 2026-12-15).
