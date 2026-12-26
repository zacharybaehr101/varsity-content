# Leagues data update — waves 8–10 (2026-12-01)

## What changed

`src/data/leagues.js`: 30 leagues flipped from `coming` to `captured`
(captureDate `2026-12-01`), transcribed from the three wave sweep files.
Header comment now reads "99 captured, 1 blocked (USL Championship),
75 capture-coming". No other record touched: the 75 still-coming leagues
carry name + group/subgroup only, and USL Championship stays blocked.

- Wave 8 (10): ASUN, America East, Big Sky, Big South, Big West, Coastal
  Athletic Association, Metro Conference, MEAC, Northeast, Ohio Valley.
- Wave 9 (10): Patriot League, Southern, Southland, SWAC, Summit League,
  United Athletic, CCAA, CACC, CIAA, Conference Carolinas.
- Wave 10 (10): East Coast, Great American, GLIAC, GLVC, Great Midwest,
  GNAC, Gulf South, Lone Star, MIAA, Mountain East.

`scripts/test-leagues.mjs`: expectations updated for the new data —
captured 69 → 99, coming 105 → 75, captureDate rule now allows
2026-11-30 for waves 1–4 and 2026-12-01 for waves 5–10, waves check now
10 / 10 / 10 / 9 / 10 / 10 / 10 / 10 / 10 / 10. No rule was weakened: the
test still requires every captured record to carry heroVerdict + heroCopy
+ domain, 3–5 steals with allowed tags, tickets/streaming/shop/fantasy/
social, and still forbids any evidence field on a coming record.

Method: one pass over the three sweep files, following the waves 5–7
record shape exactly (4 steals per record, taken as the first four of
each section's Steals list; concise field phrases in the established
style). Nothing was pushed — this is still the uncommitted leagues-page
working tree (draft PR #15). Pushing needs Zachary's GitHub approval,
as with the waves 5–7 update.

## Per-wave counts (from the sweep headers, now reflected in the data)

- Wave 8 heroes: story-led 6, score-led 1, commercial 1, score+story 1,
  story/star 1. CMS named 10/10 (SIDEARM on all ten).
- Wave 9 heroes: story-led 8, score-led/dashboard 1, none 1. CMS named
  10/10 (SIDEARM on all ten).
- Wave 10 heroes: story-led 7, star-led/story 1, brand 1, brand/story 1.
  CMS named 10/10 (SIDEARM on all ten).

## Judgment calls

- **MAAC renamed to "Metro Conference" (id 71).** The sweep is explicit:
  maacsports.com redirects to themetro.org, no MAAC name/logo remains on
  the live site, and "the league record name 'MAAC' in the index is now
  stale." Domain recorded as themetro.org. Revert to "MAAC" in one edit
  if Zachary prefers the index name kept.
- **United Athletic heroVerdict "no single hero".** The homepage has no
  hero at all (empty Promo region, opens on news). "no single hero" is an
  existing verdict value in the data (Big Ten, League of Legends), so no
  new value was invented. heroCopy is the lead news story,
  "UNITED ATHLETIC CONFERENCE ANNOUNCES 2027 FOOTBALL SCHEDULE".
- **Dual verdicts collapse to first value** (as in the waves 5–7 build):
  Ohio Valley "score-led + story-led" → "score-led"; Big West
  "story / star-led" → "story-led"; SoCon "star / story-led" →
  "star-led"; CCAA "story / star-led" → "story-led"; Lone Star
  "brand / story" → "brand"; MIAA "star-led / story" → "star-led".
- **heroCopy where the sweep quotes no single hero headline:** CAA uses
  its lead news story ("#CAAHoops MBB Notebook – Dec. 1, 2026"); Summit
  League uses its first Latest Headline ("Kansas City's Smith named
  #SummitMBB Peak Performer for week four"); Metro Conference uses its
  weekly-awards announcement ("Metro Conference announces men's and
  women's basketball weekly awards - Nov. 30"); GLIAC uses its brand
  promo ("60 NATIONAL CHAMPIONSHIPS").
- **Domains:** Metro recorded as themetro.org (maacsports.com is a legacy
  redirect); Northeast as necsports.com (northeastconference.org
  redirects); United Athletic as uacsports.com (wacsports.com redirects
  there). All noted in breakage.
- **BSN Sideline shops recorded as blocked, not absent:** Patriot
  League, MIAA and Great American are all Cloudflare-blocked (Turnstile
  loop) — three blocks across waves 9–10, matching the Atlantic 10
  precedent from wave 7.
- **CIAA shop "closed", not absent:** shoptheciaa.merchorders.com reads
  only "Site Closed". Summit League fantasy notes the Fan Rewards app
  (FanMaker) as the closest offer; every other fantasy field is "absent"
  (fantasy real 0/10 in all three waves).
- **Fantasy:** "absent" throughout, except Summit League (see above).

## Verification (independent, after the splice)

- `node scripts/test-leagues.mjs` — **24 passed, 0 failed**.
- `node scripts/test-school-page.mjs` — **320 passed, 0 failed** (no regression).
- `node scripts/test-news.mjs` — **45 passed, 0 failed** (no regression).
- `npm run build` — succeeds in 1.46s; the built bundle contains the new
  data (Metro Conference, uacsports.com, themetro.org present in
  `dist/assets/index-*.js`).
- `src/pages/Leagues.jsx` derives its header counts from the data, so the
  page will read 99 captured / 1 blocked / 75 coming / 175 total.
- Read-back spot checks: Metro Conference → themetro.org / story-led;
  United Athletic → uacsports.com / "no single hero"; Summit League →
  thesummitleague.org / score-led; Mountain East → mountaineast.org;
  Lone Star → lonestarconference.org / brand. All 30 new records carry
  exactly 4 steals.
