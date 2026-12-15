# Leagues data update — waves 5–7 (2026-12-01)

## What changed

`src/data/leagues.js`: 30 leagues flipped from `coming` to `captured`
(captureDate `2026-12-01`), transcribed from the three wave sweep files.
Header comment now reads "69 captured, 1 blocked (USL Championship),
105 capture-coming". No other record touched: the 105 still-coming leagues
carry name + group/subgroup only, and USL Championship stays blocked.

- Wave 5 (10): NBA G League, Minor League Baseball, AHL, Premier Lacrosse
  League, Major League Rugby, National Lacrosse League, UFL, PBR,
  Athletes Unlimited, X Games.
- Wave 6 (10): Liga MX, Brasileirão, Eredivisie, Scottish Premiership,
  FIFA, CONCACAF, MotoGP, Formula E, World Surf League, League of Legends.
- Wave 7 (10): World Rugby, World Athletics, Sun Belt, Mid-American,
  Conference USA, West Coast, Atlantic 10, Missouri Valley, Ivy League,
  Horizon League.

`scripts/test-leagues.mjs`: expectations updated for the new data —
captured 39 → 69, coming 135 → 105, captureDate rule now allows
2026-11-30 for waves 1–4 and 2026-12-01 for waves 5–7, waves check now
10 / 10 / 10 / 9 / 10 / 10 / 10. No rule was weakened: the test still
requires every captured record to carry heroVerdict + heroCopy + domain,
3–5 steals with allowed tags, tickets/streaming/shop/fantasy/social, and
still forbids any evidence field on a coming record.

Method: three subagents transcribed one wave each from the sweep files
into record blocks (following the TGL wave-4 record shape exactly);
the coordinator spliced the 30 blocks into leagues.js by id, then
verified independently (below). Nothing was pushed — this is still the
uncommitted leagues-page working tree (draft PR #15).

## Per-wave counts (from the sweep headers, now reflected in the data)

- Wave 5 heroes: gameday-live 4, story-led 2, brand 1, score-led 1,
  star-led 1, commercial 1. CMS named 1/10 (UFL, WMT Digital).
- Wave 6 heroes: story-led 5, gameday-live 3, brand 1, no single hero 1.
  CMS named 0/10.
- Wave 7 heroes: story-led 6, brand 1, score-led 1, commercial 1,
  brand/commercial 1. CMS named 8/10 (SIDEARM on all eight conferences).

## Judgment calls

- **League of Legends heroVerdict "no single hero"**: the homepage IS the
  schedule — no hero exists. "no single hero" is an existing verdict value
  in the data (Big Ten), so no new value was invented. heroCopy is the
  page title from the sweep, "LoL Esports | SCHEDULE".
- **World Surf League heroVerdict "gameday-live"**: the section heading
  reads "VIDEO-LED / EVENT-LED (next-event countdown)", but the sweep's
  own wave totals classify it gameday-live, and a next-event countdown
  hero is gameday-live in the established taxonomy. The rollup governed.
- **Eredivisie heroVerdict "story-led"**: the section heading reads
  "AWARD-LED / STORY-LED", but the sweep's wave totals classify it
  story-led. The rollup governed.
- **Dual verdicts collapse to first value** (as in the original build):
  CUSA "brand/commercial" → "brand"; FIFA "story-led / tournament-live"
  → "story-led"; NLL "gameday-live / story-led recap" → "gameday-live";
  X Games "gameday-live / event-commercial" → "gameday-live"; Liga MX
  "gameday-live / score-led" → "gameday-live"; PLL "gameday-live /
  event-led" → "gameday-live"; World Athletics "brand / awards-story-led"
  → "brand". AHL "star-led" is a new verdict value, taken verbatim from
  the sweep's wave totals (the test does not restrict verdict values and
  LeagueCard renders the string raw).
- **Domains**: Mid-American recorded as getsomemaction.com — the assigned
  getsomemac.com does not resolve (noted in breakage). MLR recorded as
  majorleague.rugby — the bare domain fails to load (cert error, wildcard
  doesn't cover it; www works; noted in breakage). Eredivisie recorded as
  eredivisie.com — the English site lives there while the Dutch site is
  eredivisie.nl, and eredivisie.nl/en returns HTTP 500 (noted in
  breakage). Brasileirão recorded as cbf.com.br — there is no standalone
  Brasileirão homepage; the league lives inside the CBF federation site
  (noted in breakage). MiLB recorded as milb.com (redirects to
  mlb.com/milb; noted in breakage).
- **CMS**: UFL "WMT Digital" (sweep: "Powered by WMT Digital"; SEC
  already uses the same value). Wave-7 conferences "SIDEARM" (matching
  the wave-4 conference precedent). NLL left null despite /wp-content/
  asset paths — no named CMS credit in the sweep.
- **heroCopy where the sweep quotes no single hero headline**: closest
  verbatim label used and documented per wave — G League lead video
  title "Raptors 905 vs. Stockton Kings — Finals Game 3"; PBR rotating
  story slide "THE END OF AN ERA / A LEGEND RIDES INTO THE SUNSET"; AU
  Slide A "THE FUTURE IS UNLIMITED"; MLR slide 1 (Free Jacks / Ryan
  Martin); MiLB "SHOP CYBER WEEK"; WSL countdown line "NEXT EVENT /
  Lexus Pipe Masters / OFFICIAL WSL BROADCAST"; Liga MX lead story
  "¡Horarios oficiales para las Semifinales del Apertura 2026!";
  Brasileirão CBF hero slide 1 "Bom futebol"; Eredivisie first award
  slide "JOHAN PLAT NAMED RINUS MICHELS MANAGER OF THE MONTH";
  Formula E first carousel slide "CALENDAR: WHERE WILL FORMULA E BE
  RACING IN 2027"; Sun Belt "Sun Belt Stories"; World Athletics "over
  200 prizes"; West Coast "THE COAST"; Missouri Valley "Top Stories";
  CUSA "CUSA No Limits On Us"; Horizon weekly-award line "Under Armour
  #HLWBB / #HLMBB Players of the Week (November 30)".
- **Steals**: 5 per league (Ivy and West Coast 4), transcribed from each
  section's Steals list with tags preserved. Cautionary "do the opposite"
  steals (CUSA anti-pattern, A-10 "do NOT copy") were not used; the most
  distinctive positive steals were picked instead. WSL's "HOT DROPS"
  steal was dropped because the sweep itself flags the rail as empty.
- **AHL tickets "light"**: the sweep notes HIGH nav weight but LOW body
  weight; recorded as light per the wave totals, with the nav + 32-team
  directory noted. **UFL shop free shipping**: top banner says over $99,
  footer marquee says over $75 — the top banner ($99) is recorded.
- **West Coast & CUSA social "embedded feed"**: both sections say the
  feed renders empty/blank, but the wave totals classify them as
  embedded feed — kept the weight and included the empty-render fact in
  the same phrase rather than reclassifying.

## Verification

- `node scripts/test-leagues.mjs` — **24 passed, 0 failed** (175 records,
  ids contiguous, groups 19/26/8/122, subgroups 2/32/24/44/20, statuses
  69/1/105, waves 10/10/10/9/10/10/10).
- `node scripts/test-school-page.mjs` — **320 passed, 0 failed**.
- `node scripts/test-news.mjs` — **45 passed, 0 failed**.
- `npm run build` — passes; bundle dist/assets/index-msJb6o-W.js
  1,289.96 kB (was 1,249.75 kB at 39 captured; chunk-size warning
  pre-existing).
- Independent data import check — 175 records, ids contiguous, groups
  us 19 / intl 26 / emerging 8 / college 122, statuses captured 69 /
  blocked 1 / coming 105, waves 5/6/7 each 10, no captured record missing
  hero/domain/steals (or tickets/streaming/shop/fantasy/social/breakage/
  cms key), no bad steal tags, no coming record carrying captured fields.
  New-record heroVerdicts: score-led, commercial, star-led, gameday-live,
  story-led, brand, no single hero.
- Spot-checks (7 records read back against their sweep sections, verbatim
  fidelity confirmed): UFL, MLR, League of Legends, MotoGP, Mid-American,
  Atlantic 10, World Rugby — heroCopy, verdict, domain, CMS, breakage
  and steals all trace to the sweep.
- Render check (vite preview :4173 + Playwright headless shell):
  /leagues renders **175 `<article>` cards**, header counts **69 CAPTURED
  | 1 BLOCKED | 105 COMING | 175 TOTAL**, "Capture coming" ×105,
  MotoGP / League of Legends / Mid-American / World Rugby all present as
  captured. The only 2 "undefined" strings are inside DP World's quoted
  breakage ("Photo of undefined undefined") — the same pre-existing
  quoted defect as the original build. Homepage renders "From the
  Leagues" + "See all 175 leagues →" + "69 captured so far", with
  "148 Schools Audited" intact.
