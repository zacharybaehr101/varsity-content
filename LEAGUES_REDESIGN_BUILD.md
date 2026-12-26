# Leagues redesign — build notes

Zachary's direction (2026-12-25): "/leagues page is too long. Hit hard with
three random leagues highlighted in 50 words or less, then allow search and
comparisons. Dropdown is ok but very long — need dynamic typing search too."
Answers: highlights rotate random; comparison 2 free / more for paid;
individual league pages built now.

## What changed
- `/leagues` landing is short: header, **Three leagues, at random**
  (client-side shuffle of the 167 captured leagues, fresh per visit,
  "Show me three more" reshuffles; each highlight = name + category +
  first steal verbatim, ≤50 words enforced in tests; blocked leagues
  never highlighted), then **Find a league** (dynamic typing search over
  name + category, category filters + Captured-only retained, compact
  result rows linking to detail pages), then **Compare leagues**.
- **Individual pages** `/league/:id` for all 175 records, mirroring
  `/school/:id` routing. Captured: hero emphasis + hero copy, the doors
  (tickets/streaming/shop/fantasy/social/CMS), breakage, stealable ideas,
  capture date/wave/domain, compare section preselected with the league,
  prev/next nav. Blocked: blocked note only, nothing invented.
- **Comparison** with a type-ahead picker (dynamic typing search with
  suggestions, arrow-key/Enter/Escape; no 175-item dropdown). Same plan
  logic as school compare: 2 free, up to 4 Scout, up to 8 Agency; locked
  columns show padlock + "Locked" + upgrade prompt to /pricing. Rows:
  category, status, hero emphasis, hero copy, tickets/watch, streaming,
  shop, fantasy, social, top steal.
- LeagueCard names and a "View league →" link now point at detail pages,
  so the homepage "How the leagues say it" section links through.
- Pricing copy updated: comparison limits now read "school or league"
  (2 free / 4 Scout / 8 Agency) so the page stays accurate.
- `src/lib/leagues.js` holds the pure helpers (labels, highlights,
  search, compare tiers/rows); `scripts/test-leagues.mjs` extended
  24 → 35 checks (detail ids resolve, highlight word cap, search,
  compare tiers).

## Judgments
- No IdeaSaveButton on league steals: saved ideas render a
  `/school/:id` link in My Ideas, so a league save would point at the
  wrong school. Skipped rather than forced; revisit if My Ideas learns
  league records.
- Search matches name + category labels + domain, word-by-word, so
  "naia" finds the 20 NAIA conferences plus the NAIA association.
- Blocked leagues can be compared (category/status rows fill, evidence
  rows show "—") and have detail pages with the blocked note only.

## Verification
- Tests: test-leagues 35, test-school-page 335, test-news 45,
  test-mobile-nav 30, test-my-ideas 23, test-ideas exit 0. Lint clean on
  touched files. `npm run build` succeeds.
- Headless Chromium vs local preview: /leagues desktop + mobile, NFL and
  USL Championship (blocked) detail pages, compare flow (type NFL/NBA/MLB
  → table renders, third column Scout-locked), homepage leagues section.
  Mobile horizontal overflow 0. Desktop shows 109px overflow from the
  untouched navbar under headless fallback fonts (Google Fonts don't
  load headless; also present on Home) — not introduced by this change.
  Screenshots: ~/workspace/leagues-redesign-screenshots/.
