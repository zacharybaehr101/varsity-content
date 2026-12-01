# Leagues & Conferences page — build notes

Branch: `leagues-page`, from origin/main `307e060` (verified via `git ls-remote`
before branching; main had not moved). **Not pushed, no PR created.**
Worktree: `~/workspace/varsity-content-leagues`. Nothing else was touched:
`~/workspace/varsity-content-build` (news retune) and
`~/workspace/varsity-content-d2-rollout` (draft PR #14) were left alone, and
the diff vs origin/main contains only the leagues feature.

## What was built

- Route `/leagues` (`src/pages/Leagues.jsx` + `Leagues.module.css`): dark
  header with live counts, one-line method explainer (homepage + up to 5
  pillar pages, no scores/grades/rankings), toolbar (search, group filter
  All / US Pro / International / Emerging / College, college subgroup
  select, "Captured only" checkbox, result count). Captured leagues sort
  first within group order, then by name. Per-league cards show the hero
  verdict + verbatim copy, facts grid (Tickets, Streaming, Shop, Fantasy,
  Social, CMS where named), breakage line, and stealable ideas with their
  tags. Coming leagues render a "Capture coming" note and nothing else.
- `src/data/leagues.js`: all 175 leagues, ids 1–175.
- `src/components/LeagueCard.jsx` (+ CSS): shared card, full on `/leagues`,
  compact (first steal only) on Home.
- `src/App.jsx`: `/leagues` route.
- `src/components/Navbar.jsx`: "Leagues" after "News" (before "My Ideas"),
  desktop links and mobile menu, existing active-state behavior.
- `src/components/Footer.jsx`: "Leagues" link in the Product column.
- `src/pages/Home.jsx`: "Leagues & Conferences" section after "From the
  Index", same shape — live counts, 4 featured captured leagues (NFL,
  Premier League, PPA Tour, Big Ten), "Browse All Leagues" button.
  Existing homepage counts/copy untouched (434 schools / 148 audited).
- `src/pages/Index.jsx`: cross-link line at the top ("Looking for leagues &
  conferences? See the Leagues & Conferences index →").
- `scripts/test-leagues.mjs`: 24 checks (see below).

## Counts verified (all by test + render)

- 175 records, ids 1–175 contiguous. Groups: US pro 19, International 26,
  Emerging 8, College 122 (associations 2, D-I 32, D-II 24, D-III 44,
  NAIA 20). Statuses: captured 39, blocked 1, coming 135.
  Captured by wave: 10 / 10 / 10 / 9.
- Every captured record has heroVerdict + heroCopy + domain, 3–5 steals
  with tags from {story, promotion, video, social, feature, commercial},
  captureDate 2026-11-30, wave 1–4. No 'coming' record carries any
  hero/domain/findings field. USL Championship is the one blocked record,
  with its blockedNote only.

## Tests

- `node scripts/test-leagues.mjs` — **24 passed, 0 failed** (new).
- `node scripts/test-school-page.mjs` — **320 passed, 0 failed** (no regression).
- `node scripts/test-news.mjs` — **45 passed, 0 failed** (no regression).

## Build

- `npm run build` — succeeds in 1.67s. Bundle: `dist/assets/index-*.js`
  **1,249,758 bytes** (gzip 315.07 kB); CSS 63,415 bytes. The pre-existing
  ">500 kB chunk" warning is unchanged (single-chunk app, not caused by
  this feature).

## Render check (vite preview :4173 + headless Chromium)

- `/leagues` renders all **175 `<article>` cards**; header counts read
  39 captured / 1 blocked / 135 coming / 175 total; nav shows LEAGUES
  active; tagged steal chips, breakage callouts and capture lines render.
  Screenshot verified visually (dark header, warm surround, cards).
- Homepage renders "From the Leagues" with "See all 175 leagues →",
  "39 captured" intro, and the 4 featured compact cards; 434 / 148
  figures intact.

## Judgment calls

- **Footer column:** the brief said "Explore column", but the footer on
  main has no Explore column — only Product and Coverage. Leagues went in
  Product.
- **Nav placement:** "Leagues" after "News", before "My Ideas", as briefed.
  The desktop bar has room (links row is flex:1); verified visually in the
  screenshot — no crowding.
- **Name normalization:** the league index is the source of truth;
  parentheticals that are descriptors were dropped ("La Liga" not
  "LaLiga", "PPA Tour", "APP Tour", "TGL", "League of Legends").
  Acronym parentheticals that are part of a name were kept (e.g.
  "Premier Lacrosse League (PLL)", "California Collegiate (CCAA)").
  "WGT — World Golf Tour" kept with em dash.
- **"Independent" twice:** the index literally names both the D-II and
  the D-III independent entries "Independent" — legitimate. The test
  checks (name, subgroup) uniqueness, not bare-name uniqueness.
- **Ligue 1 heroCopy:** the sweep file records no hero headline — the
  score strip IS the page. heroCopy uses the lead "Summaries" carousel
  title, verbatim from the homepage: "The Best of Matchday 12".
- **Pac-12 heroCopy:** the hero is a "Players of the Week" graphic with
  no headline quote recorded. heroCopy uses that verbatim graphic label.
- **Dual hero verdicts** in the wave-4 sweep ("gameday-live / story-led"
  for TGL, "gameday-live / commercial" for American, "commercial /
  gameday-live" for Mountain West) collapse to the first value.
- **Steal tags visible:** `LeagueCard` renders each steal with its tag as
  a small chip (`[story]`, `[commercial]`, …), in full and compact modes —
  the audit method says every finding ends as a tagged stealable idea.
- **Domains:** verified domains used — MLP `majorleaguepickleball.co`,
  APP Tour `theapp.global`, PWHL `thepwhl.com`. UCL domain recorded as
  `uefa.com` (its path is `/uefachampionsleague`).
- **Extraction:** evidence for the 39 captured leagues was extracted from
  the four wave sweep files by four subagents into `/tmp/leagues-wave*.json`
  and merged by `/tmp/merge-leagues.mjs` (fails loudly on any mismatch:
  id/name/count/field checks). No sweep detail was invented; `cms` and
  `breakage` are null where the sweep records none.

## Deliberately left out

- **Per-league detail pages** — the `/leagues` page is the index of
  captures; detail pages are a later step (noted in the page footnote).
- No change to `src/data/schools.js`, `src/data/liveNotes.js`,
  `src/lib/news.js`, or any existing test. No scores, grades, or rankings
  of leagues anywhere. No emojis.
