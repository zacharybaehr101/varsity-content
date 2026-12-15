# Leagues data update — Wave 11 (2026-12-02)

## What changed

`src/data/leagues.js`: 9 leagues flipped from `coming` to `captured`
(captureDate `2026-12-02`, wave 11), transcribed from
`varsity-leagues-wave11-sweep-2026-12-02.md`. Header comment now reads
"108 captured, 2 blocked, 65 capture-coming". No other record touched:
the 65 still-coming leagues carry name + group/subgroup only.

- Wave 11 captured (9): Northeast-10, Northern Sun, Pacific West,
  Peach Belt, PSAC, Rocky Mountain (RMAC), South Atlantic, SIAC,
  Sunshine State.
- D-II Independent (id 111) is **blocked, not captured** — see below.

`scripts/test-leagues.mjs`: expectations updated — captured 99 → 108,
blocked 1 → 2, coming 75 → 65; captureDate rule now allows 2026-12-02
for wave 11; waves check now 10 / 10 / 10 / 9 / 10 / 10 / 10 / 10 / 10 /
10 / 9; blocked check now expects USL Championship + D-II Independent.
No rule was weakened: the test still requires every captured record to
carry heroVerdict + heroCopy + domain, 3–5 steals with allowed tags,
tickets/streaming/shop/fantasy/social, and still forbids any evidence
field on a coming or blocked record.

`src/pages/Leagues.jsx`: footnote updated — captures dated
2026-11-30–2026-12-02, and "D-II Independent has no league site at
all." The homepage count derives from the data, so it will read 108
captured with no edit.

Method: one pass over the Wave 11 sweep file, following the waves 5–7
and 8–10 record shape exactly (4 steals per record, taken as the first
four of each section's Steals list; concise field phrases in the
established style). Nothing has been pushed — this is still the
uncommitted leagues-page working tree (draft PR #15). Pushing needs
Zachary's GitHub approval, as with the waves 5–7 and 8–10 updates.

## Per-wave counts (from the sweep header, now reflected in the data)

- Wave 11 heroes: story-led 7, star-led/story 2 (Pacific West, Northern
  Sun — collapsed to "star-led", first value, per the waves 8–10 rule).
  CMS named 9/9 sited leagues (SIDEARM on all nine).
- D-II conferences now 24/24. Remaining leagues 65 coming: 44 D-III,
  20 NAIA, 1 NAIA association.

## Judgment calls

- **Independent recorded as blocked, not captured.** The sweep is
  explicit: no league site exists (verified by search), all five pillars
  absent by definition, 0 steals. A captured record requires a domain,
  hero verdict/copy and 3–5 steals, and none of those exist to record —
  inventing them would break the evidence rules. The blockedNote says
  so and notes the counting difference: the sweep counts 109 filed
  captures, the site reads 108 captured / 2 blocked. Revert to captured
  in one edit if Zachary prefers the sweep count on the page (it would
  need a hero/domain invented, so flag it as his call).
- **Dual verdicts collapse to first value** (as in the waves 8–10
  build): Pacific West "star-led / story-led" → "star-led"; Northern
  Sun "star-led / story-led" → "star-led".
- **Peach Belt domain is peachbeltconference.org** — peachbelt.com is
  dead (ERR_CONNECTION_CLOSED), per the sweep.
- **BSN Sideline shops recorded as blocked, not absent:** South
  Atlantic, Northern Sun and Peach Belt are all Cloudflare-blocked
  (Turnstile loop) — six BSN blocks across waves 9–11, matching the
  Atlantic 10 precedent from wave 7.
- **SIAC shop is live** (BSN/Nike landing page, no prices on-site);
  **Northeast-10 shop is live** (Athletic Solutions, prices shown);
  **RMAC shop is live** (Game One, prices shown). PSAC shop is
  link-only (sponsor link, store never opened).
- **Streaming prices kept where the sweep recorded them:** RMAC
  $25/mo, $130/yr, $12.50 single-game, $15 championship day, $300
  commercial; Midco $19/$19/$15/mo, $10 single-game; Northeast-10
  $9.99 .edu / $19.99 monthly, flagged as from a 2024 PDF (possibly
  stale).
- **Fantasy:** "absent" throughout (real 0/10 in the wave).

## Verification (independent, after the splice)

- `node scripts/test-leagues.mjs` — **24 passed, 0 failed**.
- `node scripts/test-school-page.mjs` — **320 passed, 0 failed** (no regression).
- `node scripts/test-news.mjs` — **45 passed, 0 failed** (no regression).
- `npm run build` — succeeds in 1.51s; the built bundle contains the new
  data (peachbeltconference.org, northernsun.org, thepacwest.com,
  psacsports.org, sunshinestateconference.com present in
  `dist/assets/index-*.js`).
- `src/pages/Leagues.jsx` derives its header counts from the data, so the
  page will read 108 captured / 2 blocked / 65 coming / 175 total.
- Read-back spot checks: Peach Belt → peachbeltconference.org /
  story-led / "PBC INDOOR TRACK & FIELD SEASON PREVIEW"; PSAC →
  psacsports.org / story-led / Dixon Trophy hero; RMAC → rmacsports.org
  / $25-mo streaming ladder; Independent (id 111) → blocked with the
  no-site note. All 9 new captured records carry exactly 4 steals.
