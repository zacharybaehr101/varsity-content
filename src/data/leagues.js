// Leagues & Conferences index — 177 leagues, conferences and associations.
// Source of truth for names/grouping: varsity-league-index-2026-11-30.md.
// Captured-league evidence: varsity-leagues-wave1/2/3/4-sweep-2026-11-30.md
// and varsity-leagues-wave5/6/7-sweep-2026-12-01.md (captures dated
// 2026-11-30 and 2026-12-01), plus varsity-leagues-wave8/9/10-sweep-
// 2026-12-01.md (captures dated 2026-12-01), varsity-leagues-wave11-sweep-
// 2026-12-02.md (captures dated 2026-12-02) and varsity-leagues-wave12/13/
// 14/15/16/17/18-sweep-2026-12-15.md (captures dated 2026-12-15).
// 169 captured, 8 blocked (USL Championship; D-II Independent and
// D-III Independent — no league site exists; Chicagoland, California
// Pacific, Continental, Red River and Wolverine–Hoosier — blank
// soft-block after human verification), 0 capture-coming — the
// 177-league index is complete.
// LOVB and Major League Volleyball (MLV, formerly Pro Volleyball
// Federation) added 2026-12-25 (wave 19, varsity-leagues-additions-
// 2026-12-25.md). The sweeps count 174 filed captures plus USL
// Championship blocked;
// the seven blocked investigations are recorded here as blocked, not
// captured, since there is no site content to capture.
// Steals are { tag, text } where tag is one of story / promotion / video /
// social / feature / commercial, as tagged in the sweep files.

export const leagues = [
  {
    "id": 1,
    "name": "NFL",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 1,
    "domain": "nfl.com",
    "heroVerdict": "gameday-live",
    "tickets": "light — header text link only, per-game Tickets/Hotel on Schedule",
    "streaming": "NFL+ Premium",
    "shop": "external NFLShop.com",
    "fantasy": "ESPN Fantasy + Pick'em widget",
    "social": "footer only — 7 icons",
    "heroCopy": "'MNF' Game Preview: Panthers-Buccaneers",
    "cms": null,
    "breakage": "Main-nav dropdowns (WATCH, GAMES, NEWS, TEAMS, STATS) expand but never render a menu panel",
    "steals": [
      {
        "tag": "story",
        "text": "Lead homepage with tonight's/next game as two-card centerpiece (game preview + outside-media analysis) instead of generic brand hero"
      },
      {
        "tag": "feature",
        "text": "Persistent full-width score strip above main nav, starting with next game then finals, visible from every page"
      },
      {
        "tag": "feature",
        "text": "Personalized 'Ways to Watch' tool: ask ZIP + TV/streaming services, then show only that fan's games"
      },
      {
        "tag": "video",
        "text": "\"WHAT'S LIVE\" video zone with PAUSE/UNMUTE + \"Explore Game\" button docking to mini-player on scroll"
      }
    ]
  },
  {
    "id": 2,
    "name": "NBA",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 1,
    "domain": "nba.com",
    "heroVerdict": "gameday-live",
    "tickets": "moderate — header link, hero TICKETS button, per-game TICKETS on Schedule; no prices",
    "streaming": "League Pass",
    "shop": "external Fanatics store (store.nba.com)",
    "fantasy": "Fantasy + Pick'Em links only",
    "social": "footer only — 'Follow the NBA' block + 9 footer icons",
    "heroCopy": "WEST'S NO. 2 AND NO. 3 TEAMS COLLIDE IN HOUSTON",
    "cms": null,
    "breakage": "Score strip and Schedule/Watch/News lists render blank then populate; typo \"sufferd\" in Avdija deck",
    "steals": [
      {
        "tag": "feature",
        "text": "Date-grouped score strip pinned under header on every page with records, times, broadcaster per game"
      },
      {
        "tag": "story",
        "text": "Rotating gameday hero leading with matchup + stakes in one line with PREVIEW + TICKETS side by side"
      },
      {
        "tag": "video",
        "text": "Daily video trio \"Top 10 Plays\" + \"Player of the Night\" + \"Nightly Recap\" with exact runtimes"
      },
      {
        "tag": "promotion",
        "text": "One persistent high-contrast subscription button (yellow League Pass) + seasonal price banner"
      }
    ]
  },
  {
    "id": 3,
    "name": "MLB",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 2,
    "domain": "mlb.com",
    "heroVerdict": "story-led",
    "tickets": "very light — tertiary-nav text link only, no prices",
    "streaming": "MLB.TV + MLB Network",
    "shop": "external store — Fanatics mlbshop.com",
    "fantasy": "absent",
    "social": "footer only",
    "heroCopy": "Is this busy club closing in on another big deal?",
    "cms": null,
    "breakage": "Homepage score strip still the World Series (Oct 23–28) and mlb.com/shop is a 404",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the offseason with a rumor/transaction hero instead of a generic brand hero when there is no live game"
      },
      {
        "tag": "story",
        "text": "A standing \"Hot Stove Coverage\" rail with five evergreen explainers: rumors, names to watch, qualifying-offer history, per-team tracker, free-agent list"
      },
      {
        "tag": "feature",
        "text": "\"Suggested Follows\" module — follow buttons on teams and named stars, turning readers into followers"
      },
      {
        "tag": "promotion",
        "text": "Cyber Monday takeover with one code (DEALS), a live countdown and a dated expiry, repeated in header, pop-up and hero"
      },
      {
        "tag": "commercial",
        "text": "\"Shop Your Team\" as a 30-logo carousel, not a dropdown — one click per club"
      }
    ]
  },
  {
    "id": 4,
    "name": "NHL",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 2,
    "domain": "nhl.com",
    "heroVerdict": "story-led",
    "tickets": "light — nav item plus Winter Classic side-rail ad, no prices",
    "streaming": "none named on homepage — Schedule page \"How to Watch & Stream\"",
    "shop": "external store — Fanatics shop.nhl.com",
    "fantasy": "real fantasy game — nhl.com/fantasy plus Fantasy Stars and Goal Chase",
    "social": "footer only",
    "heroCopy": "McDavid at the center of NHL's toughest stretch",
    "cms": null,
    "breakage": "Tickets page calls a Dec 31, 2026 event the \"2027 NHL Winter Classic\"; no score strip on homepage",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with one long-form star profile (\"WORKING MAN\" hero) instead of a live-score hero"
      },
      {
        "tag": "video",
        "text": "\"Got 5 Minutes? Get the Game\" — every recap framed as a 5-minute watch"
      },
      {
        "tag": "promotion",
        "text": "A persistent side-rail takeover for one tentpole event (Winter Classic: \"BLACK FRIDAY TICKET OFFER / NO FEES / BUY TICKETS\") on every page"
      },
      {
        "tag": "feature",
        "text": "Fantasy as a full destination — showcase list, ranked lists by position, official game (NHL Fantasy Stars), second game (Goal Chase) and a podcast"
      },
      {
        "tag": "video",
        "text": "\"Must Watch\" as a 16-card video rail with visible runtimes on every card"
      }
    ]
  },
  {
    "id": 5,
    "name": "MLS",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 1,
    "domain": "mlssoccer.com",
    "heroVerdict": "gameday-live",
    "tickets": "light — header link + small per-match links; no prices",
    "streaming": "MLS on Apple TV ($14.99/mo)",
    "shop": "external Fanatics store (mlsstore.com)",
    "fantasy": "absent",
    "social": "footer only",
    "heroCopy": "Win or go home: Massive Game 3s to complete Conference Semifinal field.",
    "cms": null,
    "breakage": "\"Latest Video\" and \"Featured Video\" sections render empty (black bar, no titles)",
    "steals": [
      {
        "tag": "story",
        "text": "Lead homepage with a stakes headline, not a brand slogan: \"Win or go home: Massive Game 3s…\""
      },
      {
        "tag": "feature",
        "text": "Score/schedule strip ABOVE the hero (date, matchup, time, broadcaster, ticket link per game)"
      },
      {
        "tag": "promotion",
        "text": "Single \"How to Watch\" page stating price plainly: \"$14.99 USD/month after a free 7-day trial\", \"no blackouts\""
      },
      {
        "tag": "commercial",
        "text": "Sponsor-named recurring rails (\"Walmart Saturday Showdown\", \"Sunday Night Soccer\") — repeatable, sponsorable, weekly"
      }
    ]
  },
  {
    "id": 6,
    "name": "NWSL",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 3,
    "domain": "nwslsoccer.com",
    "heroVerdict": "story-led",
    "tickets": "light — one plain nav item",
    "streaming": "NWSL+ (nav pill)",
    "shop": "external store (Shopify nwslshop.com)",
    "fantasy": "absent",
    "social": "embedded mid-page (Instagram award embeds) + footer FOLLOW US",
    "heroCopy": "A MOMVP, A CHAMP CELLY QUEEN, AND MORE KC CURRENT CHAMPIONSHIP STORYLINES",
    "cms": null,
    "breakage": "Instagram award embeds render as a large blank pale-blue area; How to Watch hero says 2027 while heading says 2026",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with one championship/story carousel (large lead + 4-item rail), all dated within the same week."
      },
      {
        "tag": "feature",
        "text": "Put the full standings table on the homepage mid-page, sponsored ('ROAD TO THE SHIELD PRESENTED BY CARMAX')."
      },
      {
        "tag": "feature",
        "text": "Create an awards moment as a homepage module ('YOUR 2026 AWARD WINNERS') with a 'SEE ALL WINNERS' link."
      },
      {
        "tag": "video",
        "text": "Lead video with a 15-card 'MATCH HIGHLIGHTS' carousel on the homepage, all labelled 'MATCH RECAP | NWSL+'."
      },
      {
        "tag": "commercial",
        "text": "Sell the title immediately as merch: a dedicated 'NWSL CHAMPIONS' shop row (tee, hoodie, hat, scarf) the week of the final."
      }
    ]
  },
  {
    "id": 7,
    "name": "WNBA",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 1,
    "domain": "wnba.com",
    "heroVerdict": "story-led",
    "tickets": "header icon only — no text button, no prices",
    "streaming": "WNBA League Pass",
    "shop": "external Fanatics store (wnbastore.nba.com)",
    "fantasy": "absent",
    "social": "big on-page band — full-width orange 'Follow us @WNBA' + 50-post grid, plus 7 footer icons",
    "heroCopy": "WNBA From Distance Week 2026: The Deep Threats",
    "cms": null,
    "breakage": "Store sells Cleveland Sirens and Houston Comets gear while standings list only 15 teams with neither",
    "steals": [
      {
        "tag": "story",
        "text": "Themed \"Week\" live blogs in the offseason — \"From Distance Week\", \"Defense Week\", \"Assists Week\" — dated, repeatable"
      },
      {
        "tag": "social",
        "text": "Full-width orange \"Follow us @WNBA\" band with 50-post Instagram-style grid of play-button video tiles"
      },
      {
        "tag": "promotion",
        "text": "\"PRESS PLAY ON THE WNBA\" marquee + League Pass card selling the archive in offseason (\"Explore hundreds of classic games\")"
      },
      {
        "tag": "feature",
        "text": "Standings page that teaches as well as tables — LEAGUE/CONFERENCE toggle, colour-coded L-10, \"Tiebreak Procedure\""
      }
    ]
  },
  {
    "id": 8,
    "name": "USL Championship",
    "group": "us",
    "status": "blocked",
    "blockedNote": "Could not be captured 2026-11-30: the site blocks automated browsing — a hard Cloudflare block on both routes tried, then a blank shell. Only the SportsEngine footer credit was verified."
  },
  {
    "id": 9,
    "name": "NBA G League",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 5,
    "domain": "gleague.nba.com",
    "heroVerdict": "score-led",
    "tickets": "light — header Tickets + per-game Buy Tickets in strip only, no hero CTA, no prices",
    "streaming": "ESPN+, Prime Video, NBA TV, Peacock, Roku, NBA.com / NBA App — named per game",
    "shop": "external Fanatics store — gleaguestore.nba.com",
    "fantasy": "absent as a game — only FANTASY POINTS PER GAME stats board",
    "social": "mid-page + footer — Follow Us card above the footer, no embedded feed",
    "heroCopy": "Raptors 905 vs. Stockton Kings — Finals Game 3",
    "cms": null,
    "breakage": "Schedule defaults to November on Dec 1; video carousels lead with last season's finals; store calls Rookie of the Year \"Sam Pedulla\" vs site's \"Sean Pedulla\"",
    "steals": [
      {
        "tag": "feature",
        "text": "Make the score strip the homepage — 67 games with per-game broadcaster + \"Buy Tickets\" on future games"
      },
      {
        "tag": "feature",
        "text": "Put the broadcaster on every single game card, not just on a watch page"
      },
      {
        "tag": "video",
        "text": "Run two 50-item video carousels (\"Game Recaps\", \"Top Plays\") as the homepage hero"
      },
      {
        "tag": "commercial",
        "text": "\"Shop by Team\" with all 30 teams as the store's first section"
      },
      {
        "tag": "feature",
        "text": "\"FANTASY POINTS PER GAME\" board on the stats page — fantasy as a stats lens, not a game"
      }
    ]
  },
  {
    "id": 10,
    "name": "Minor League Baseball",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 5,
    "domain": "milb.com",
    "heroVerdict": "commercial",
    "tickets": "light — header TICKETS only on homepage; 120-team Buy Tickets list on Tickets page, no prices",
    "streaming": "MiLB.TV is now MLB.TV — stream every game live with MLB.TV",
    "shop": "external store — milbshop.com, Cyber Week up to 40% off",
    "fantasy": "absent",
    "social": "mid-page + footer — MiLB on Social 6 posts + Follow @MiLB; footer Connect with MiLB, seven links",
    "heroCopy": "SHOP CYBER WEEK",
    "cms": null,
    "breakage": "Top score strip renders as an empty dark bar; shop payment icons read \"Translation missing: en.sections.footer.payment_methods.amex\"; milb.com redirects to mlb.com/milb",
    "steals": [
      {
        "tag": "commercial",
        "text": "Lead the homepage with a dated, expiring sale (\"SAVE UP TO 40%! DON'T WAIT. OFFER EXPIRES DEC. 1\") instead of a game story in the offseason"
      },
      {
        "tag": "commercial",
        "text": "\"Shop by team\" as primary store navigation: 119 teams, filterable by level (ALL / TRIPLE-A / DOUBLE-A / HIGH-A / SINGLE-A), each paired with its parent club"
      },
      {
        "tag": "commercial",
        "text": "Rotating top ticker stacking four offers at once: first-order code (WELCOME10, 10% off), Cyber Week (up to 40% off), \"Shop your team\", and a live auction (\"BID ON GAME-USED GEAR\")"
      },
      {
        "tag": "story",
        "text": "Offseason listicles built from league identity (\"7 Minor League team names that could've been\", \"10 of the funniest Minor League Baseball jerseys ever\", \"77 ballpark hot dogs … ranked\")"
      },
      {
        "tag": "feature",
        "text": "\"Tickets near you\" map of all ~120 ballparks with one \"Buy Tickets\" button per team/ballpark"
      }
    ]
  },
  {
    "id": 11,
    "name": "AHL",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 5,
    "domain": "theahl.com",
    "heroVerdict": "star-led",
    "tickets": "light — Tickets in main nav + 32-team ticket directory, no hero CTA, no prices",
    "streaming": "AHLTV on FloHockey",
    "shop": "external Shopify store — ahlstore.com; plus AHL Authentic auctions",
    "fantasy": "absent",
    "social": "header + footer — icons top right under the nav and in footer, no embedded feed",
    "heroCopy": "Stars' Seminoff named AHL Player of the Week",
    "cms": null,
    "breakage": "Score strip reads \"5:00 PM PCT\"; Nov 30 schedule empty with no message; shop popup covers homepage on first load",
    "steals": [
      {
        "tag": "story",
        "text": "Weekly award as the homepage hero (\"Player of the Week — Presented By Howies\" with a stat line)"
      },
      {
        "tag": "story",
        "text": "\"Graduates\" tracker (\"2026-27 #AHLGrads\" carousel, 40 items)"
      },
      {
        "tag": "feature",
        "text": "\"League Leaders\" as 9 stat categories with headshots and top-5 lists on the homepage, instead of a full standings table"
      },
      {
        "tag": "video",
        "text": "\"VideoCenter\" as a dated, 12-clip grid with a \"Show More\" button"
      },
      {
        "tag": "commercial",
        "text": "Live game-worn auctions with countdown and bid count (\"Ends in 13h 40m — Current Bid: $107 — 21 bids\")"
      }
    ]
  },
  {
    "id": 12,
    "name": "Premier Lacrosse League (PLL)",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 5,
    "domain": "premierlacrosseleague.com",
    "heroVerdict": "gameday-live",
    "tickets": "light — header Tickets links to /schedule, no hero CTA, no prices",
    "streaming": "via nav/pillar — ABC, ESPN, ESPN2, ESPN app; ESPN+ by plan on Where to Watch",
    "shop": "external Shopify store — shop.premierlacrosseleague.com, 40% off sale",
    "fantasy": "f2p hub — Fantasy, Pick'em, Predictor, Trivia, Helmet Hunt, Immaculate Grid",
    "social": "footer only — Instagram, X, TikTok, Discord, YouTube; no feed embed",
    "heroCopy": "SIX DAYS. FOUR NATIONS. ONE CHAMPION.",
    "cms": null,
    "breakage": "No dates on any article or video card; /news unlinked from nav and uses an older template; Schedule button reads \"Add to Cal\"",
    "steals": [
      {
        "tag": "story",
        "text": "Lead with a dated, place-named international event hero (\"SIX DAYS. FOUR NATIONS. ONE CHAMPION.\" / \"DEC 8-13 · WASHINGTON, D.C. · OLYMPIC SIXES\")"
      },
      {
        "tag": "story",
        "text": "Rotate the hero through three story tabs so one slot carries three narratives"
      },
      {
        "tag": "promotion",
        "text": "Put the sale above the hero as a full-width banner with a deadline (\"40% OFF SITEWIDE, TODAY ONLY\")"
      },
      {
        "tag": "promotion",
        "text": "Put a \"Join PLL Nation\" banner mid-homepage, then a second \"Pledge team allegiance\" block with clickable team logos"
      },
      {
        "tag": "feature",
        "text": "Put full standings AND season leaders on the homepage"
      }
    ]
  },
  {
    "id": 13,
    "name": "PWHL",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 4,
    "domain": "thepwhl.com",
    "heroVerdict": "brand",
    "tickets": "heavy — GET TICKETS in multiple places, no prices shown",
    "streaming": "Hockey Night in Canada (CBC)",
    "shop": "external store — Shopify (shop.thepwhl.com)",
    "fantasy": "absent",
    "social": "footer only",
    "heroCopy": "HOCKEY IS EVERYTHING",
    "cms": null,
    "breakage": "\"AQUIRE\" headline typo appears twice; hero YouTube embed took ~1 minute to render",
    "steals": [
      {
        "tag": "story",
        "text": "Lead with a brand-manifesto video, not a score"
      },
      {
        "tag": "feature",
        "text": "Put a live/upcoming score strip above the nav on every page"
      },
      {
        "tag": "commercial",
        "text": "Give every fixture the same four actions: calendar, tickets, watch, giveaway"
      },
      {
        "tag": "promotion",
        "text": "Anchor broadcast to one prestige partner and one date (Hockey Night in Canada, Dec 5)"
      },
      {
        "tag": "story",
        "text": "Run a dated transactions carousel above the news list"
      }
    ]
  },
  {
    "id": 14,
    "name": "Major League Rugby (MLR)",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 5,
    "domain": "majorleague.rugby",
    "heroVerdict": "story-led",
    "tickets": "zero on homepage — absent; red BUY TICKETS per team card on /teams, no prices",
    "streaming": "via footer/pillar — ESPN, ESPN2, ESPN+, The Rugby Network; per-match broadcaster on results",
    "shop": "absent — no shop anywhere; commercial play is the free app + sponsor commerce",
    "fantasy": "absent — only SCRUMMY Official Fantasy Partner sponsorship",
    "social": "header + footer — six icons in top red bar and footer, no embedded feed",
    "heroCopy": "NEW ENGLAND FREE JACKS — 2025 MLR Coach of the Year Ryan Martin Named Finalist at New Zealand Rugby Awards",
    "cms": null,
    "breakage": "Bare domain fails to load (cert error, wildcard doesn't cover it; www works); footer still reads © 2025; mid-page app image labelled \"MLR APP TEST\"",
    "steals": [
      {
        "tag": "story",
        "text": "5-slide story-only hero carousel, led by national-team (USA Eagles) stories rather than club content"
      },
      {
        "tag": "story",
        "text": "Signing news as hero material (\"The Core Returns: Six Free Jacks Re-Sign for 2027\")"
      },
      {
        "tag": "video",
        "text": "Dedicated Video hub with category tabs (Player Highlights, Full Game, Inside MLR) mixing Shorts-style vertical clips with full games"
      },
      {
        "tag": "feature",
        "text": "Publishing competition points and tie-break rules (\"f. Coin toss\") directly beneath the standings table"
      },
      {
        "tag": "commercial",
        "text": "Free app as the only thing the league itself sells — promoted in the top bar, mid-page and footer with Google Play and App Store badges"
      }
    ]
  },
  {
    "id": 15,
    "name": "National Lacrosse League (NLL)",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 5,
    "domain": "nll.com",
    "heroVerdict": "gameday-live",
    "tickets": "heavy — pink TICKETS utility button, per-game BUY TICKETS in the strip, EXPERIENCE THE ACTION block, no prices",
    "streaming": "FloLacrosse $9.99/mo, Prime Video, TSN",
    "shop": "external Amazon store",
    "fantasy": "absent — no fantasy game; WAYS TO PLAY leads to Betting 101",
    "social": "embedded feed — 20-tile #NLL Instagram feed + FOLLOW @NLL, plus footer icons",
    "heroCopy": "BEYOND THE BOX SCORE | NLL WEEK 1 RECAP",
    "cms": null,
    "breakage": "Standings still show 14 teams after the league announced 12; MUST WATCH 6–7 months stale",
    "steals": [
      {
        "tag": "feature",
        "text": "Full-width score strip under the header mixing the last final (\"GAME RECAP\") with upcoming fixtures (\"GAME INFO / BUY TICKETS\") and week labels"
      },
      {
        "tag": "story",
        "text": "3-slide hero carousel led by a named recap franchise (\"BEYOND THE BOX SCORE | NLL WEEK 1 RECAP\")"
      },
      {
        "tag": "commercial",
        "text": "Priced streaming banner above the header (\"WATCH ON FLO LACROSSE — USD $9.99 /MO, CAN $12.49 /MO, BILLED ANNUALLY\")"
      },
      {
        "tag": "social",
        "text": "Full-width embedded Instagram feed under \"#NLL\" with \"FOLLOW @NLL\", 20 tiles, \"Load More\""
      },
      {
        "tag": "feature",
        "text": "20-question Watch FAQ answering migration objections head-on, including \"WHAT HAPPENS TO NLL+?\""
      }
    ]
  },
  {
    "id": 16,
    "name": "UFL",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 5,
    "domain": "theufl.com",
    "heroVerdict": "story-led",
    "tickets": "heavy — header TICKETS button + 2027 season ticket memberships tile; $75 starting price only in a video description",
    "streaming": "none named on homepage — no FOX, ESPN or ABC anywhere on it",
    "shop": "external store — shop.theufl.com (Delaware North), free shipping over $99",
    "fantasy": "absent",
    "social": "footer only — FOLLOW US, Instagram, X, YouTube, Facebook, TikTok; no feed",
    "heroCopy": "REDMOND, TURPIN BOOM IN WEEK 12",
    "cms": "WMT Digital",
    "breakage": "Lead story illustrated with an NFL photo (Vikings vs Falcons); homepage news module is an empty white band; /stats loads blank; standings team set contradicts homepage team set",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with alumni in the bigger league (\"REDMOND, TURPIN BOOM IN WEEK 12\" — an offseason story that borrows the NFL's week)"
      },
      {
        "tag": "story",
        "text": "Frame the offseason as a pipeline (\"UFL-to-NFL Pipeline Delivers Big Plays in Week 11\")"
      },
      {
        "tag": "promotion",
        "text": "Lead tickets with a sellout crowd photo and the words \"SELL OUT!\" / \"WE HAVE A SELLOUT CROWD HERE AT AUDI\" instead of a price"
      },
      {
        "tag": "promotion",
        "text": "Sell memberships a year early in a promo tile (\"2027 SEASON TICKET MEMBERSHIPS AVAILABLE NOW — LEARN MORE\")"
      },
      {
        "tag": "video",
        "text": "Launch a new team as a video event (\"The Rush is Coming: UFL Introduces the Colorado Stampede\", \"The Tide is Turning: UFL Introduces the Rhode Island Breakers as the League's Newest Team\")"
      }
    ]
  },
  {
    "id": 17,
    "name": "PBR",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 5,
    "domain": "pbr.com",
    "heroVerdict": "gameday-live",
    "tickets": "heavy — red GET TICKETS in header, per-event in strip and hero cards, no prices",
    "streaming": "RidePass, PBR Apps; The CW only in news for 2027 Teams events",
    "shop": "external store — pbrshop.com, 30% off + free shipping over $75",
    "fantasy": "external Play PBR — nxtbets.com/playpbr, not on homepage",
    "social": "footer only — Facebook, Instagram, X, YouTube, TikTok, WhatsApp channel; no feed",
    "heroCopy": "THE END OF AN ERA / A LEGEND RIDES INTO THE SUNSET",
    "cms": null,
    "breakage": "Footer email embed fails (\"preferences.emails.pbr.com refused to connect.\"); schedule strip skips nearest events Dec 3 and Dec 4–5; shop footer reads \"© 2026 Your Store.\"",
    "steals": [
      {
        "tag": "story",
        "text": "Rotating hero video behind three labelled event cards — \"EVENT NEAR YOU\", \"WHAT TO WATCH\", \"FEATURED EVENT\" — so one hero sells a local game, a broadcast and a tentpole at once"
      },
      {
        "tag": "story",
        "text": "Leading with a retirement/legacy story (\"THE END OF AN ERA / A LEGEND RIDES INTO THE SUNSET\") instead of only the next fixture"
      },
      {
        "tag": "commercial",
        "text": "Red GET TICKETS button fixed in the header on every page, repeated per event in the strip and hero — ticket buying is never more than one click away"
      },
      {
        "tag": "feature",
        "text": "Schedule strip pinned directly under the header, tabbed by competition (\"Unleash The Beast\" / \"Velocity Tour\"), with a per-event Get Tickets + Event Details button on every card"
      },
      {
        "tag": "commercial",
        "text": "\"SHOP BY TEAM\" (10 team tiles) and \"SHOP BY ATHLETE\" with Riders/Bulls tabs — merch organised by people and teams, not product type"
      }
    ]
  },
  {
    "id": 18,
    "name": "NASCAR",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 2,
    "domain": "nascar.com",
    "heroVerdict": "brand",
    "tickets": "high in chrome, zero in body — persistent header pill, no prices",
    "streaming": "NASCAR Channel on Tubi/Pluto TV/Roku plus YouTube",
    "shop": "external store — Fanatics store.nascar.com",
    "fantasy": "real fantasy game — fantasygames.nascar.com",
    "social": "footer only",
    "heroCopy": "Chase Elliott through the years",
    "cms": null,
    "breakage": "Homepage carries no dates at all; Standings page still explains \"The Chase\"",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the offseason with one star's photo retrospective (\"Chase Elliott through the years\") instead of a news lead"
      },
      {
        "tag": "story",
        "text": "Emoji-titled, all-\"NEW\"-badged Top Stories carousel (13 items) to make a listicle feed feel fresh without dates"
      },
      {
        "tag": "promotion",
        "text": "A Fan Rewards membership section mid-homepage — \"EARN POINTS AND WIN BIG\" / \"JOIN FOR FREE\" / points \"for watching, predicting and more\""
      },
      {
        "tag": "commercial",
        "text": "\"Shop Your Driver\" by car number — identity is the number, not the name"
      },
      {
        "tag": "video",
        "text": "An own streaming channel as a homepage promo, not a player — \"Relive every race. Stream anytime\" / \"WATCH NOW\""
      }
    ]
  },
  {
    "id": 19,
    "name": "IndyCar",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 3,
    "domain": "indycar.com",
    "heroVerdict": "story-led",
    "tickets": "zero on homepage",
    "streaming": "FOX / FOX One",
    "shop": "external store (shop.indycar.com)",
    "fantasy": "real fantasy game via GridRival app",
    "social": "mid-page + footer (CONNECT WITH US row)",
    "heroCopy": "Dennis Hauger Eager To Embrace Team Leader Role at Foyt in 2027",
    "cms": null,
    "breakage": "How to Follow copy still says 'Beginning in 2025' and 'the 109th Running of the Indianapolis 500' (2027 is the 111th)",
    "steals": [
      {
        "tag": "story",
        "text": "Lead with one big photo-led feature story beside a text-only Top Stories rail, instead of a full-width hero banner."
      },
      {
        "tag": "feature",
        "text": "Make the next fixture a left-rail module with a live countdown timer ('COUNTDOWN TO GREEN') rather than a banner."
      },
      {
        "tag": "promotion",
        "text": "Give every fixture two equal CTAs — 'Buy Tickets' + 'Event Details' — repeated identically down the list."
      },
      {
        "tag": "feature",
        "text": "Build a 'How to Follow' hub that splits following into Watch / Listen / Online cards, each with its own CTA."
      },
      {
        "tag": "feature",
        "text": "Outsource fantasy to a partner app (GridRival) with a bold 'GET IN ON THE ACTION' graphic instead of building fantasy in-house."
      }
    ]
  },
  {
    "id": 20,
    "name": "Premier League",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 1,
    "domain": "premierleague.com",
    "heroVerdict": "fan-vote",
    "tickets": "absent — no Tickets link anywhere",
    "streaming": "none named on homepage",
    "shop": "link only in top utility bar",
    "fantasy": "Fantasy app (body stuck on Loading...)",
    "social": "none at all — zero icons/links; social as on-site story circles",
    "heroCopy": "VOTE: Who was the best player of Matchweek 12?",
    "cms": null,
    "breakage": "Fantasy app body reads only \"Loading...\" after a full reload",
    "steals": [
      {
        "tag": "feature",
        "text": "Lead with a fan vote, not a recap: \"Player of the Week\" hero with six headshots + VOTE prompt"
      },
      {
        "tag": "feature",
        "text": "\"Pick the Official Fan Team of the Week\" — weekly fan-selected XI alongside expert version"
      },
      {
        "tag": "video",
        "text": "\"Unmissable Moments\": 100-item vertical-clip rail with \"New\" tags + emoji-led captions hosted on-site"
      },
      {
        "tag": "social",
        "text": "\"Latest Stories\": 31 circular story tiles (Instagram-Stories format, incl. polls) embedded on homepage"
      }
    ]
  },
  {
    "id": 21,
    "name": "La Liga",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 2,
    "domain": "laliga.com",
    "heroVerdict": "score-led",
    "tickets": "zero on homepage",
    "streaming": "Where to Watch — US: ESPN+, ESPN, ESPN Deportes",
    "shop": "external store — laligastore.com",
    "fantasy": "real fantasy game — LALIGA Fantasy app + MILIGA",
    "social": "footer only",
    "heroCopy": "LALIGA 2026/27",
    "cms": null,
    "breakage": "\"NEXT MATCHES\" shows completed fixtures; video rail's newest item is 6.5 months old",
    "steals": [
      {
        "tag": "feature",
        "text": "Lead the homepage with a live gameday module (\"NEXT MATCHES\") instead of a story hero, with competition tabs above it"
      },
      {
        "tag": "feature",
        "text": "Hashtag, Compare / Result / TV / Bets + watch link on every single match card"
      },
      {
        "tag": "commercial",
        "text": "Accommodation-partner CTA (\"BOOK ACCOMMODATION WITH AIRBNB\") on every match card — travel monetization at fixture level"
      },
      {
        "tag": "feature",
        "text": "Multi-season \"STADIUM ATTENDANCES\" module with Attendance/Occupation toggles — transparency as content"
      },
      {
        "tag": "feature",
        "text": "Head-to-head \"TEAM COMPARISON\" tool (VS., two team search boxes, COMPARE) as a low-cost interactive homepage widget"
      }
    ]
  },
  {
    "id": 22,
    "name": "Serie A",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 2,
    "domain": "legaseriea.it",
    "heroVerdict": "score-led",
    "tickets": "none — no Tickets nav item, CTA or pricing",
    "streaming": "TV Radio Serie A — its own channel, stuck on a loading spinner",
    "shop": "no shop at all",
    "fantasy": "real fantasy game — Fantacalcio, Italian-only",
    "social": "footer only",
    "heroCopy": "CAGLIARI VS. AC MILAN BRINGS MATCHDAY 13 TO A CLOSE",
    "cms": null,
    "breakage": "Italian root loads blank white; \"TV Radio Serie A\" embed stuck on a loading spinner",
    "steals": [
      {
        "tag": "feature",
        "text": "Lead the homepage with a full-width, date-stamped results strip above the hero, every card linking to highlights"
      },
      {
        "tag": "story",
        "text": "Hero as an 8-slide auto-rotating carousel mixing result, preview and one player-feature slide, each tagged + dated"
      },
      {
        "tag": "feature",
        "text": "A monthly awards franchise with fixed slots — Player, Goal, Rising Star, Coach of the Month"
      },
      {
        "tag": "story",
        "text": "\"NOT TO BE MISSED\" vertical-story rail of 10 swipeable cards between hero and news list"
      },
      {
        "tag": "video",
        "text": "Embed the league's own live channel on the homepage with a \"LIVE\" badge"
      }
    ]
  },
  {
    "id": 23,
    "name": "Bundesliga",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 2,
    "domain": "bundesliga.com",
    "heroVerdict": "story-led",
    "tickets": "zero — no Tickets link anywhere",
    "streaming": "none named on homepage — Broadcasters page only",
    "shop": "no shop at all",
    "fantasy": "real fantasy game — Fantasy Manager, app-only",
    "social": "footer only",
    "heroCopy": "KOMPANY OUTLINES KANE, OLISE RETURNS",
    "cms": null,
    "breakage": "Both homepage ad slots render blank white; hero video loads as a black panel",
    "steals": [
      {
        "tag": "video",
        "text": "Lead with a coach/star injury-return story in video form, not a scoreboard"
      },
      {
        "tag": "feature",
        "text": "Results strip above the hero so the page is useful before it is editorial"
      },
      {
        "tag": "promotion",
        "text": "Monthly fan-vote franchise — \"VOTE FOR NOVEMBER'S GOAL OF THE MONTH!\" with 10 nominees"
      },
      {
        "tag": "feature",
        "text": "\"TABLE PREDICTOR\" interactive as a commercial hook on the standings page"
      },
      {
        "tag": "feature",
        "text": "One-click calendar subscription — \"SUBSCRIBE TO ALL MATCHES OF YOUR CLUB\""
      }
    ]
  },
  {
    "id": 24,
    "name": "Ligue 1",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 3,
    "domain": "ligue1.com",
    "heroVerdict": "score-led",
    "tickets": "zero on homepage",
    "streaming": "L1+ (beIN SPORTS in footer)",
    "shop": "none",
    "fantasy": "real fantasy game (pitch builder, BEST TEAM copy)",
    "social": "footer only",
    "heroCopy": "The Best of Matchday 12",
    "cms": null,
    "breakage": "Main content blank/black 15–20 seconds on load; FAQ accordions show raw keys ('section1_1.title'); Standings 'Season 00/NaN'",
    "steals": [
      {
        "tag": "feature",
        "text": "Make the score/schedule strip the literal top of the homepage, above any hero image."
      },
      {
        "tag": "video",
        "text": "Brand the recap format and repeat it every round: 'The Best of Matchday [n]' plus Top 5 Goals / Top 5 Saves / Top 10 Goals tiles."
      },
      {
        "tag": "commercial",
        "text": "Sell streaming as '100% [of the league] ON A SINGLE PLATFORM' with the price ladder directly under the hero."
      },
      {
        "tag": "feature",
        "text": "Fantasy: open on a live countdown to the next matchday and a pitch-builder with one-tap formations (3-4-3, 4-3-3, 4-4-2…)."
      },
      {
        "tag": "feature",
        "text": "Fantasy: a 'BEST TEAM' panel from the last round with a one-click 'Use' button to copy it."
      }
    ]
  },
  {
    "id": 25,
    "name": "UEFA Champions League",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 3,
    "domain": "uefa.com",
    "heroVerdict": "commercial",
    "tickets": "zero on homepage — only WIN UCL MATCH TICKETS competition ad",
    "streaming": "UEFA.tv",
    "shop": "external store (clubcompetitions-shop.com)",
    "fantasy": "real fantasy game (gaming.uefa.com, €100m squad builder)",
    "social": "footer only",
    "heroCopy": "Priceless Moments of the Week",
    "cms": null,
    "breakage": "Fixture strip shows clubs not in the league phase (Viking, Sabah); UEFA.tv has 'Extendex Highlights' typo",
    "steals": [
      {
        "tag": "social",
        "text": "Use a 'Stories' circle carousel (12 circles, emoji-titled) as the social-format layer on the homepage."
      },
      {
        "tag": "commercial",
        "text": "Make the hero a sponsor-branded moment ('Priceless Moments of the Week' — Mastercard, three-player image)."
      },
      {
        "tag": "video",
        "text": "Run two 20-card video carousels on the homepage ('Highlights' then 'Editor's pick') with durations and dates on every card."
      },
      {
        "tag": "feature",
        "text": "Band the table by qualification outcome ('STRAIGHT TO R16', 'KNOCKOUT PHASE PLAY-OFF PLACES', 'ELIMINATION PLACES')."
      },
      {
        "tag": "feature",
        "text": "Add a 'Results Simulator' pop-up on the table page ('See how it might unfold!') with 'Try it out' / 'Not now'."
      }
    ]
  },
  {
    "id": 26,
    "name": "Liga MX",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 6,
    "domain": "ligamx.net",
    "heroVerdict": "gameday-live",
    "tickets": "absent — no Boletos/Tickets link in nav, homepage, or Videos page",
    "streaming": "per-fixture Transmisión logos: CANAL 5, TUDN, Vix",
    "shop": "external store only — banner to bbva.mx/tiendaliga, no on-site store",
    "fantasy": "absent — no fantasy game; closest is SIMULADOR FASE FINAL bracket predictor",
    "social": "mid-page Plataforma Social band — three text links (Facebook, X, YouTube)",
    "heroCopy": "¡Horarios oficiales para las Semifinales del Apertura 2026!",
    "cms": null,
    "breakage": "Caliente betting popup blocks the whole homepage on first visit; Simulador page dead (\"La Fase Regular ha terminado.\"); homepage says 461 goals vs stats page 467",
    "steals": [
      {
        "tag": "feature",
        "text": "Every fixture card shows where to watch, a live-blog link, an officials report and the venue in one card"
      },
      {
        "tag": "feature",
        "text": "Publish the bracket simulator and the full tie-breaker list on the homepage, not buried in the rulebook"
      },
      {
        "tag": "feature",
        "text": "Four \"best of the season\" cards (top scorer, best attack, best defense, fair play) as a permanent homepage module"
      },
      {
        "tag": "feature",
        "text": "A one-tap \"sync every fixture to my calendar\" tool, promoted with an urgency line (\"¡Todos los horarios, todos los partidos, AHORA! »\")"
      },
      {
        "tag": "social",
        "text": "A \"Plataforma Social\" band that lists the league's three handles by name, rather than an auto-playing feed"
      }
    ]
  },
  {
    "id": 27,
    "name": "Brasileirão",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 6,
    "domain": "cbf.com.br",
    "heroVerdict": "brand",
    "tickets": "absent — no ticket sales of its own; clubs sell their own tickets",
    "streaming": "CBF TV (YouTube off-ramp); Onde Assistir grid names broadcasters as plain text",
    "shop": "none — no shop, fantasy, or membership on cbf.com.br",
    "fantasy": "absent — site search for fantasy returns zero results",
    "social": "footer-only — five unlabeled icon links (Facebook, Instagram, Twitter, YouTube, LinkedIn)",
    "heroCopy": "Bom futebol",
    "cms": null,
    "breakage": "No standalone homepage — the league lives inside the CBF federation site; header search broken until the term is re-typed; VAR headline reads \"Corinthinas\"; press accreditation still listed open a day after its deadline",
    "steals": [
      {
        "tag": "feature",
        "text": "Publish the official match sheet (\"DOCUMENTOS DO JOGO\") as a per-game link — a transparency artifact colleges can copy for every contest"
      },
      {
        "tag": "feature",
        "text": "Put discipline (cards) and form into the standings table itself instead of a separate stats page"
      },
      {
        "tag": "feature",
        "text": "A single date-filtered \"where to watch\" grid (channel + time + venue in one row) is the cleanest watch guide seen; make the channel names clickable and add a next-game pointer"
      },
      {
        "tag": "video",
        "text": "A \"VAR analysis\" franchise — publish the officials' own replay review per match, dated by round"
      },
      {
        "tag": "promotion",
        "text": "A simultaneous-kickoff final round presented as one rail (\"JOGOS DE AMANHÃ\", all 10 fixtures at 02/12/2026 – 21:30)"
      }
    ]
  },
  {
    "id": 28,
    "name": "Eredivisie",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 6,
    "domain": "eredivisie.com",
    "heroVerdict": "story-led",
    "tickets": "zero on homepage — Tickets routes to the 18 clubs' official outlets",
    "streaming": "via Broadcasters page (170+ countries, one broadcaster per country); no broadcaster named on homepage",
    "shop": "none — no shop anywhere; closest is Shirt Festival exhibition",
    "fantasy": "ESPN Fantasy Voetbal (outsourced to ESPN, badged in header)",
    "social": "embedded Social Wall (15 Instagram posts) + footer icon row",
    "heroCopy": "JOHAN PLAT NAMED RINUS MICHELS MANAGER OF THE MONTH",
    "cms": null,
    "breakage": "English site frozen at 7 Nov while the Dutch site published through 30 Nov; eredivisie.nl/en returns HTTP 500; footer reads \"All rights reserverd\"",
    "steals": [
      {
        "tag": "story",
        "text": "Make the monthly Player / Talent / Manager of the Month awards the hero and news spine every month, with a named trophy for each"
      },
      {
        "tag": "feature",
        "text": "Pair next-matchweek fixtures and the table side-by-side on the homepage so one glance answers \"who plays when, and where do they stand\""
      },
      {
        "tag": "feature",
        "text": "Give every stat leader a fan-friendly nickname and name the goals award after a legend (\"Willy van der Kuylen Trophy\")"
      },
      {
        "tag": "social",
        "text": "Embed a curated social wall on the homepage as the visual heartbeat of the round, captioned in the league's own voice"
      },
      {
        "tag": "promotion",
        "text": "An all-time Top 1000 fan vote, tied to an anniversary, turns history into a months-long participation campaign with vote milestones (200,000 → 500,000+ votes)"
      }
    ]
  },
  {
    "id": 29,
    "name": "Scottish Premiership",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 6,
    "domain": "spfl.co.uk",
    "heroVerdict": "story-led",
    "tickets": "absent — no tickets link, pricing, or venue-buying path",
    "streaming": "Live on Premier Sports; Sky Sports, BBC, BBC Alba",
    "shop": "none — no shop anywhere",
    "fantasy": "Fantasy Football + Score Predictor (top nav + right-rail promos)",
    "social": "footer-only — FOLLOW US with YouTube, @spfl, @spflnews, spflofficial",
    "heroCopy": "PITCH INSPECTION — Greenock Morton v Ayr United | 01-Dec-26",
    "cms": null,
    "breakage": "Fantasy never renders — spinner only, URL advanced to #/welcome/login with no visible form; SPFL Player geo-blocks the US yet still shows \"BUY 24 HOUR PASS\"",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a same-day operational story, not a generic welcome (\"PITCH INSPECTION — Greenock Morton v Ayr United | 01-Dec-26\")"
      },
      {
        "tag": "promotion",
        "text": "Run a live top-scorers ticker that cross-promotes the stats hub (\"SPFL top scorers | 17 Scott Williamson (Clyde) | 16 Brian Graham (Ross County)\", \"VISIT OUR STATS CENTRE\")"
      },
      {
        "tag": "story",
        "text": "A recurring \"Weekend in Numbers\" data roundup"
      },
      {
        "tag": "feature",
        "text": "A named player-stat franchise (\"Hot Shots\") with shot-map-style splits (total shots, shots on target, goals, conversion rate, mins per goal, left/right-foot, headed, inside/outside-box)"
      },
      {
        "tag": "feature",
        "text": "Fixtures + tables share one tabbed module, with a visible last-updated timestamp (\"UPDATED AT 01/12/2026 AT 11:48\")"
      }
    ]
  },
  {
    "id": 30,
    "name": "FIFA",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 6,
    "domain": "fifa.com",
    "heroVerdict": "story-led",
    "tickets": "heavy — hero ticketing line + Experience FIFA's tournaments cards + Tickets & Hospitality in main nav",
    "streaming": "FIFA+ (header/utility link); no dedicated Watch hub",
    "shop": "external store store.fifa.com, separate domain",
    "fantasy": "Fives prediction + Pairs memory game + Trivia in Play Zone",
    "social": "footer-only — icon-only links (X, Facebook, Instagram, YouTube, TikTok) + app download",
    "heroCopy": "The next generation of stars are in U-17 World Cup action",
    "cms": null,
    "breakage": "Homepage first loads as a dark page with a spinning loader behind a bot check, plus a popup; News list shows no publication dates",
    "steals": [
      {
        "tag": "commercial",
        "text": "Put rewards, streaming, shop, and collectibles in one persistent utility bar above the main nav, so commercial and membership routes are always one click away"
      },
      {
        "tag": "story",
        "text": "Run a dated, emoji-led daily story rail for a live tournament, mixing bracket, schedule, highlights, best goals, and viral moments in one strip"
      },
      {
        "tag": "promotion",
        "text": "Pair every hero with one live-coverage line and one ticketing line, so inspiration and conversion sit together"
      },
      {
        "tag": "feature",
        "text": "Put a 30-second memory game, a trivia game, and a one-match prediction prompt in one Play Zone, each with a single \"Play now\" action"
      },
      {
        "tag": "feature",
        "text": "Build one Match Centre with a Men/Women toggle, a competition-or-team search, a scrollable date strip, a Live-only toggle, and Sort/Filter, grouping fixtures by competition"
      }
    ]
  },
  {
    "id": 31,
    "name": "CONCACAF",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 6,
    "domain": "concacaf.com",
    "heroVerdict": "story-led",
    "tickets": "heavy — two dated GET TICKETS venue modules (W Championship, Nations League), no prices",
    "streaming": "named on every ticker slide; Concacaf GO streaming product",
    "shop": "none — no shop, fantasy, or membership anywhere",
    "fantasy": "absent — no fantasy game",
    "social": "footer-only — 8 icon links (Facebook, Instagram, YouTube, X, WhatsApp, LinkedIn, TikTok, Threads)",
    "heroCopy": "Canada, Mexico clash in the W Championship Semifinals",
    "cms": null,
    "breakage": "Headline drops its verb (\"Sanchez, Ovalle, Shaw Concacaf part of the W Championship Quarterfinals Best XI\"); \"Ashley Sanzhez\" misspelling; W Champions Cup Finals location listed as \"-\"",
    "steals": [
      {
        "tag": "story",
        "text": "Lead with one hero story + a 5-item Top Stories rail"
      },
      {
        "tag": "feature",
        "text": "Repeat one \"Road to the Final\" + one \"Best XI\" + one \"Top Moments/Top Goals\" package per competition"
      },
      {
        "tag": "promotion",
        "text": "Sell the next final with a dated venue ticket module (\"NOV 27 - DEC 5, 2026 / MANSFIELD & SHELL ENERGY STADIUMS / GET TICKETS\") months out"
      },
      {
        "tag": "promotion",
        "text": "Give a mascot a one-line mission (\"41 COUNTRIES. ONE GREAT FLOCK.\")"
      },
      {
        "tag": "story",
        "text": "Run a weekly \"This Week in [Conference]\" roundup"
      }
    ]
  },
  {
    "id": 32,
    "name": "PGA Tour",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 1,
    "domain": "pgatour.com",
    "heroVerdict": "commercial",
    "tickets": "absent on homepage — only in More menu and footer",
    "streaming": "PGA Tour LIVE",
    "shop": "footer links only ('Fan Shop' / 'Superstore') + Gift Guide banners",
    "fantasy": "Golfbet, Official Fantasy + Bet Calculator",
    "social": "footer only — 5 icons",
    "heroCopy": "Official Cruise Line of the PGA TOUR",
    "cms": null,
    "breakage": "Hero video reads \"Video Player Unable to play media.\" then blank white",
    "steals": [
      {
        "tag": "feature",
        "text": "Persistent right-rail next-event module on EVERY page — event, round/groupings, first tee times, \"View Tee Times\""
      },
      {
        "tag": "story",
        "text": "\"Power Rankings: How does the field stack up vs. world No. 1 [star]?\" framing every event around one star"
      },
      {
        "tag": "feature",
        "text": "Standings page explaining stakes in plain language + cut-lines drawn INTO table (\"Top 100 Earn PGA Tour Cards\")"
      },
      {
        "tag": "video",
        "text": "Watch hub with relative freshness on every card (\"9H AGO\", \"1D AGO\") + duration + filter pills"
      }
    ]
  },
  {
    "id": 33,
    "name": "LPGA",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 2,
    "domain": "lpga.com",
    "heroVerdict": "story-led",
    "tickets": "zero on homepage — BUY TICKETS only on Tournaments page",
    "streaming": "LPGA Live — international-only, geo-blocked from the US",
    "shop": "external store — Shopify lpgaproshop.com",
    "fantasy": "absent",
    "social": "mid-page + footer",
    "heroCopy": "One In A Milion: The Hope Biggs Coots Story",
    "cms": null,
    "breakage": "/stats and /live are 404s; Pro Shop header reads \"Translation missing: en.LPGA Pro Shop accessibility.home\"",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a human feature story, not a score — hero \"One In A Milion: The Hope Biggs Coots Story\" dated today, in a 3-slide story carousel"
      },
      {
        "tag": "story",
        "text": "Pair the hero with a dated \"Latest News\" rail beside it (6 items, Nov 23–29) so the page reads fresh even in the off-season"
      },
      {
        "tag": "commercial",
        "text": "Launch a sponsor-presented storytelling series — \"LPGA Drive On … a new storytelling series\" presented by Ford, with a \"VISIT NOW\" block"
      },
      {
        "tag": "feature",
        "text": "An \"UP NEXT\" event block directly under the hero — next event name, dates and place, no clutter"
      },
      {
        "tag": "promotion",
        "text": "Mission fundraising as a homepage block — \"Inspire 1 Million More Girls\" with a DONATE NOW call to action"
      }
    ]
  },
  {
    "id": 34,
    "name": "DP World Tour",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 3,
    "domain": "europeantour.com",
    "heroVerdict": "score-led",
    "tickets": "light — nav dropdown only",
    "streaming": "DP World Tour FAST Channel",
    "shop": "external store (Fanatics shop.europeantour.com)",
    "fantasy": "real fantasy game (fantasy.dpworldtour.com)",
    "social": "footer only",
    "heroCopy": "Nicolai von Dellingshausen wins in Sydney",
    "cms": null,
    "breakage": "Footer copyright ends 2023; six stat-leader photos labelled 'Photo of undefined undefined'; Watch hero renders black/blank",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with the last result, not the next fixture — full-width winner photo + 'wins in [city]' headline."
      },
      {
        "tag": "feature",
        "text": "Live top-5 leaderboard inside the hero headed 'RESULTS AVAILABLE' with 'See all Results'."
      },
      {
        "tag": "promotion",
        "text": "Membership in a bold band directly under the hero ('Join My Tour!' / 'Receive priority ticket access, exclusive content…')."
      },
      {
        "tag": "story",
        "text": "'Five things to know' preview format for every upcoming event, repeated in Top Stories, Latest News and the event feed."
      },
      {
        "tag": "story",
        "text": "Service journalism after every event — 'What's in the Bag' (winner's WITB) + 'Points and prize money'."
      }
    ]
  },
  {
    "id": 35,
    "name": "LIV Golf",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 3,
    "domain": "livgolf.com",
    "heroVerdict": "brand",
    "tickets": "zero — only footer Ticketing Terms link",
    "streaming": "none at all",
    "shop": "none",
    "fantasy": "absent",
    "social": "none",
    "heroCopy": "News & press releases",
    "cms": null,
    "breakage": "Article pages titled 'LIV Golf Temp Website' in the browser tab",
    "steals": [
      {
        "tag": "story",
        "text": "Lead a newsroom homepage with one short authority line — 'The official source of news for [League]' — instead of a hype headline."
      },
      {
        "tag": "feature",
        "text": "One-section homepage (hero + a single 'Latest' 3-card row + footer) — ruthless focus beats a crowded portal."
      },
      {
        "tag": "feature",
        "text": "Card pattern worth copying — pill label (PRESS RELEASE / NEWS) + date + title + one-line summary, whole card clickable."
      },
      {
        "tag": "story",
        "text": "A 'Letter to fans' news item ('The next phase of LIV Golf' / 'A Letter to LIV Golf Fans.') as a direct-address format."
      },
      {
        "tag": "feature",
        "text": "Date-first freshness — every card shows its date next to its label, so recency is scannable without opening anything."
      }
    ]
  },
  {
    "id": 36,
    "name": "ATP",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 2,
    "domain": "atptour.com",
    "heroVerdict": "story-led",
    "tickets": "light — \"Experiences\" pill only, ticketing on separate VIP site",
    "streaming": "Tennis TV",
    "shop": "external store — Levy atptourstore.com",
    "fantasy": "real fantasy game — fantasy.atptour.com",
    "social": "mid-page + footer",
    "heroCopy": "Musetti & Vavassori beat Alcaraz & Granollers to win Davis Cup for Italy",
    "cms": null,
    "breakage": "Every Davis Cup match card labelled \"Round Robin\"; no dates on any article card",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with one big photo-led championship story, bylined to staff, with a Getty-style credit line — not a scoreboard"
      },
      {
        "tag": "feature",
        "text": "Pair the hero story with a persistent live-scores rail so the page is both narrative and utility"
      },
      {
        "tag": "feature",
        "text": "Put a rival head-to-head widget in the header column every day (\"LEXUS ATP HEAD2HEAD — Alcaraz vs Sinner\")"
      },
      {
        "tag": "commercial",
        "text": "Sell hospitality as transformation, not seats — \"WHERE TENNIS TRANSFORMS\" / \"GET VIP ACCESS TO THE ATP TOUR\""
      },
      {
        "tag": "video",
        "text": "Brand a skills franchise with a sponsor in the title (\"Stella Artois ATP Perfect Serve\") and reuse it across video, cards and a carousel"
      }
    ]
  },
  {
    "id": 37,
    "name": "WTA",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 2,
    "domain": "wtatennis.com",
    "heroVerdict": "story-led",
    "tickets": "zero — absent entirely, verified by site search",
    "streaming": "125Live via free Unlocked membership",
    "shop": "no shop at all",
    "fantasy": "absent",
    "social": "footer only",
    "heroCopy": "Year in review: What was the best tournament of 2026?",
    "cms": null,
    "breakage": "\"MUST-WATCH STORIES\" stuck on \"Loading videos\"; Awards modal duplicated across pages",
    "steals": [
      {
        "tag": "story",
        "text": "An offseason \"Year in review\" hero series — best tournament, biggest surprise, most memorable moment, stats wrap — keeps a dead-season homepage current"
      },
      {
        "tag": "promotion",
        "text": "Fan-voted season awards as the hero's right-rail equal — \"YOUR SEASON. YOUR VOTE.\" with a hard deadline (\"Voting closes Dec 7\") and \"CAST YOUR VOTE\""
      },
      {
        "tag": "feature",
        "text": "A \"TODAY IN TENNIS\" hub — tournament-update ticker + \"WHAT'S ON\" 2-card carousel with SCORES / SCHEDULE / DRAWS per event + \"UPCOMING MATCHES\""
      },
      {
        "tag": "video",
        "text": "A gated \"EXCLUSIVE CONTENT\" rail — 12 interview/press-conference/highlight-show videos, all marked \"REGISTER TO VIEW\""
      },
      {
        "tag": "promotion",
        "text": "\"125Live\" streaming as the free-membership hook — \"stream up to two courts from each tournament\" for the lower tier"
      }
    ]
  },
  {
    "id": 38,
    "name": "Formula 1",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 3,
    "domain": "f1.com",
    "heroVerdict": "story-led",
    "tickets": "minimal — utility-bar text link only",
    "streaming": "F1 TV (logo + red Subscribe)",
    "shop": "external store (Fanatics f1store)",
    "fantasy": "real fantasy game (fantasy.formula1.com)",
    "social": "footer only",
    "heroCopy": "4 Winners and 5 Losers from Qatar",
    "cms": null,
    "breakage": "F1 TV first loads as a blank black page; Round 16 card reads 'FORMULA 1 GULF AIR BAHRAIN GRAND PRIX IN MALAYSIA 2026'",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with one huge post-race reaction story and a star trophy photo, not a scoreboard."
      },
      {
        "tag": "story",
        "text": "Use a numbered winners/losers verdict format as the recurring hero franchise after every event."
      },
      {
        "tag": "feature",
        "text": "Put the next event in a permanent one-line strip under the nav (round, dates, place + My Time / Track Time toggle)."
      },
      {
        "tag": "feature",
        "text": "Build a fantasy game around a live 'Team Lock Deadline' countdown and a single red 'Pick your team' button."
      },
      {
        "tag": "video",
        "text": "Give video two homepage rails with different jobs: 'MUST WATCH' and '2026 HIGHLIGHTS', both with runtimes on every tile."
      }
    ]
  },
  {
    "id": 39,
    "name": "MotoGP",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 6,
    "domain": "motogp.com",
    "heroVerdict": "gameday-live",
    "tickets": "heavy — top utility bar (Tickets, Hospitality, Packages) + per-round Tickets/Hospitality/Packages on calendar; separate tickets.motogp.com store",
    "streaming": "VideoPass (top nav + hero WATCH NOW); WATCH ON YOUTUBE for Midday Live",
    "shop": "external Store link in top utility bar",
    "fantasy": "Fantasy + Predictor + Guru Predict in Game Hub (fantasy.motogp.com)",
    "social": "footer-only — 13 icon links (Facebook, Instagram, Threads, X, TikTok, YouTube, LinkedIn, Podcast, Snapchat, Twitch, Spotify, WhatsApp, Telegram)",
    "heroCopy": "LIVE: Watch a new era begin at the Valencia Test!",
    "cms": null,
    "breakage": "\"Session Expired\" dialog with two buttons both labelled \"UNDEFINED\"; Long Reads newest item a year old",
    "steals": [
      {
        "tag": "feature",
        "text": "Live \"FOLLOW LIVE\" strip pinned above the hero, with the session name and date"
      },
      {
        "tag": "story",
        "text": "A named farewell/retirement content collection with its own hashtag (\"#ThankYouMarc\")"
      },
      {
        "tag": "feature",
        "text": "Grid/list toggle plus one-click \"SYNC CALENDAR\" to the fan's own calendar"
      },
      {
        "tag": "promotion",
        "text": "\"LOCK IN EARLY… Thank yourself later\" urgency banner over the full season list"
      },
      {
        "tag": "feature",
        "text": "A 7-step visual onboarding modal that teaches the game before asking for a login"
      }
    ]
  },
  {
    "id": 40,
    "name": "Formula E",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 6,
    "domain": "fiaformulae.com",
    "heroVerdict": "story-led",
    "tickets": "zero on homepage — tickets live on Calendar (Buy Tickets / Register Interest / Event Overview per round)",
    "streaming": "via Ways to Watch page; no broadcaster named on homepage",
    "shop": "external store shop.fiaformulae.com",
    "fantasy": "absent — /fantasy is a 404; closest is Gaming page",
    "social": "footer-only — icon-only links (Facebook, X, Instagram, TikTok, Snapchat)",
    "heroCopy": "CALENDAR: WHERE WILL FORMULA E BE RACING IN 2027",
    "cms": null,
    "breakage": "/events and /register-your-interest render blank bodies; /fantasy is a 404; British rounds are Brands Hatch on the calendar but LONDON on standings",
    "steals": [
      {
        "tag": "story",
        "text": "Lead with a rotating hero plus a five-story side rail, so one visit surfaces schedule, star, rookie, culture and team stories at once"
      },
      {
        "tag": "feature",
        "text": "A people-first homepage — driver and team carousels with a \"View All\" link — that introduces every roster member before any result"
      },
      {
        "tag": "commercial",
        "text": "Three ticket states per event — Buy Tickets / Register Interest / Event Overview — so unsold rounds still capture demand instead of showing a dead end"
      },
      {
        "tag": "feature",
        "text": "A \"My time\" countdown that converts the next event into the visitor's own timezone and pairs it with a Set Reminder button"
      },
      {
        "tag": "feature",
        "text": "A WhatsApp alerts signup as the homepage's single conversion ask, instead of an email newsletter box"
      }
    ]
  },
  {
    "id": 41,
    "name": "UFC",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 2,
    "domain": "ufc.com",
    "heroVerdict": "story-led",
    "tickets": "heavy — sticky red sitewide banner, no prices",
    "streaming": "Paramount+",
    "shop": "external store — Fanatics ufcstore.com",
    "fantasy": "absent",
    "social": "embedded in feed",
    "heroCopy": "Breaking Down Every Matchup Slated For UFC's Return To Riyadh",
    "cms": null,
    "breakage": "Rankings 9 days stale (last updated Nov 21); homepage modules change between loads",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a \"fight by fight\" matchup-by-matchup preview of the next event, not a generic news list"
      },
      {
        "tag": "promotion",
        "text": "A sticky, closable, sitewide ticket banner on every page with a fee hook — \"Get your [event] tickets with no additional fees!\""
      },
      {
        "tag": "video",
        "text": "Give away full past contests free (\"FREE FIGHT\" / \"FULL FIGHT\") as the freshest homepage content, time-stamped in minutes"
      },
      {
        "tag": "social",
        "text": "Embed the league's own social posts (Threads) and YouTube videos directly in the homepage feed, with a \"VIEW MORE\" link"
      },
      {
        "tag": "feature",
        "text": "Split the schedule page into UPCOMING / PAST tabs on one URL, with past cards offering \"FIGHT CARD\" and \"WATCH REPLAY\" side by side"
      }
    ]
  },
  {
    "id": 42,
    "name": "WWE",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 3,
    "domain": "wwe.com",
    "heroVerdict": "gameday-live",
    "tickets": "light — nav item only",
    "streaming": "Netflix (TONIGHT 8E/5P NETFLIX)",
    "shop": "external store (Fanatics shop.wwe.com)",
    "fantasy": "absent",
    "social": "share controls only",
    "heroCopy": "Will World Heavyweight Champion Roman Reigns continue the war alone?",
    "cms": null,
    "breakage": "Tickets page repeats the entire ~50-event list a second time verbatim",
    "steals": [
      {
        "tag": "promotion",
        "text": "Make tonight's event the whole hero: show logo, star's photo, time and network printed ON the image ('TONIGHT 8E/5P NETFLIX')."
      },
      {
        "tag": "video",
        "text": "Replace the score strip with a highlights strip: a black horizontal row of last-event video thumbnails with durations."
      },
      {
        "tag": "feature",
        "text": "Give every show its own one-line schedule card — day, time, network — on a single Shows page."
      },
      {
        "tag": "commercial",
        "text": "Run a membership waitlist, not a sign-up: 'CLUB WWE' with a $99/year price stated plainly and a 'Learn more' FAQ link."
      },
      {
        "tag": "commercial",
        "text": "Organise the store by superstar first ('SHOP BY SUPERSTAR') and by title ('SHOP BY TITLE'), not by product category."
      }
    ]
  },
  {
    "id": 43,
    "name": "World Surf League",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 6,
    "domain": "worldsurfleague.com",
    "heroVerdict": "gameday-live",
    "tickets": "absent — no Ticket anywhere on the homepage",
    "streaming": "OFFICIAL WSL BROADCAST named in hero; carriers on Ways to Watch page",
    "shop": "external store wslstore.com, SHOP BY LOCATION + custom-jersey builder",
    "fantasy": "pick-'em + Bracket Challenge (fantasy.worldsurfleague.com)",
    "social": "mid-page STORIES row of circular athlete handles + footer icons",
    "heroCopy": "NEXT EVENT / Lexus Pipe Masters / OFFICIAL WSL BROADCAST",
    "cms": null,
    "breakage": "Fantasy first loads as a blank dark-blue page; hero images render as empty blue rings; \"HOT DROPS\" is empty",
    "steals": [
      {
        "tag": "promotion",
        "text": "Lead with a next-event countdown hero that names the broadcast in the same line (\"NEXT EVENT / Lexus Pipe Masters / OFFICIAL WSL BROADCAST\", \"DAYS 06 HRS 16 MIN 52 SEC\")"
      },
      {
        "tag": "social",
        "text": "A \"STORIES\" row of circular athlete handles as the homepage's social surface, instead of a feed"
      },
      {
        "tag": "story",
        "text": "A long-form \"FEATURED ATHLETE\" bio that traces a star to their hometown spot and lineage"
      },
      {
        "tag": "video",
        "text": "A per-event video cluster (recap + vlog + finals day) ending in a \"WATCH ALL\" button"
      },
      {
        "tag": "feature",
        "text": "A pick-'em + Bracket Challenge fantasy pair under one Fantasy nav item"
      }
    ]
  },
  {
    "id": 44,
    "name": "World Rugby",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 7,
    "domain": "world.rugby",
    "heroVerdict": "story-led",
    "tickets": "zero on homepage — no ticket CTA, price or promo; delegated to external RWC 2027 site",
    "streaming": "Boxset only — STREAM EVERY EPISODE, 9 series, 217 videos",
    "shop": "external Fanatics store",
    "fantasy": "absent",
    "social": "footer-only — 7 icons",
    "heroCopy": "World Rugby Awards 2026: Barrett, Brau-Boirie, Storti and Rouet headline winners",
    "cms": null,
    "breakage": "RWC 2027 countdown reads 00 with start = end date (1st October 2027 - 1st October 2027); /news reads \"Page [blank] of 830\"",
    "steals": [
      {
        "tag": "story",
        "text": "Lead with a 3-story auto-rotating hero, each card carrying category kicker + date + read time"
      },
      {
        "tag": "story",
        "text": "Numbered \"Media Releases\" top-10 list as a scannable second news rail"
      },
      {
        "tag": "promotion",
        "text": "Four-card tournament-logo grid directly under the hero"
      },
      {
        "tag": "video",
        "text": "\"Boxset Series — Stream Every Episode\" with an explicit video count on each card and TV-borrowed series branding (\"Whistle Watch\", \"The Open Side\")"
      },
      {
        "tag": "feature",
        "text": "\"Download all fixtures to your calendar\" sync CTA as a homepage banner block"
      }
    ]
  },
  {
    "id": 45,
    "name": "World Athletics",
    "group": "intl",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 7,
    "domain": "worldathletics.org",
    "heroVerdict": "brand",
    "tickets": "zero on homepage — absent; /tickets still sells past Budapest and Oregon events",
    "streaming": "Watch — player reads \"Unable to play media.\"; every video sign-up-gated",
    "shop": "external subdomain store shop.worldathletics.org, every product labelled \"Sale price\"",
    "fantasy": "absent",
    "social": "footer-only",
    "heroCopy": "over 200 prizes",
    "cms": null,
    "breakage": "Watch page player reads \"Unable to play media.\"; /tickets still sells past Budapest and Oregon events; Stats page duplicates the Men's Marathon Top Rankings block twice",
    "steals": [
      {
        "tag": "promotion",
        "text": "Make the awards the hero: 5 of 6 hero slides as Awards press releases, turning a ceremony into a week of content"
      },
      {
        "tag": "promotion",
        "text": "A commercial advent-calendar hero slide (\"over 200 prizes\") inside the editorial rotation"
      },
      {
        "tag": "feature",
        "text": "A free membership tier (World Athletics+) with follow-athlete hearts and ticket presale as the signup incentive"
      },
      {
        "tag": "feature",
        "text": "A \"Watch\" nav item highlighted in green so streaming is findable from anywhere — then make the player work"
      },
      {
        "tag": "commercial",
        "text": "A shop where every product carries a \"Sale price\" label, so the whole store reads as a deal"
      }
    ]
  },
  {
    "id": 46,
    "name": "PPA Tour",
    "group": "emerging",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 1,
    "domain": "ppatour.com",
    "heroVerdict": "countdown",
    "tickets": "heavy — 'Buy Tickets — From $25' in hero, sticky bar",
    "streaming": "PickleballTV",
    "shop": "external Pickleball Central store (14 products)",
    "fantasy": "absent",
    "social": "footer only — text links",
    "heroCopy": "VEOLIA MALIBU SHOWCASE / DEC 14–20 | PEPPERDINE UNIVERSITY | 500 RANKING POINTS",
    "cms": null,
    "breakage": "Rankings boards leave lower-rank rows as empty links with no player name",
    "steals": [
      {
        "tag": "feature",
        "text": "\"WHY IT MATTERS\" new-fan explainer (4 numbered questions ending \"START WATCHING\") — first-timer on-ramp"
      },
      {
        "tag": "promotion",
        "text": "Persistent next-event bar + sticky bottom ticket bar with live countdown (\"13D : 5H : 50M : 41S\")"
      },
      {
        "tag": "feature",
        "text": "\"NEXT SIX ON TOUR\" cards with \"DAYS OUT\" badge + points/tier badge"
      },
      {
        "tag": "feature",
        "text": "Rankings page that teaches the system (\"HOW THE RANKING IS WEIGHTED — Doubles 50% / Mixed 35% / Singles 15%\")"
      }
    ]
  },
  {
    "id": 47,
    "name": "Major League Pickleball",
    "group": "emerging",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 4,
    "domain": "majorleaguepickleball.co",
    "heroVerdict": "commercial",
    "tickets": "zero on homepage",
    "streaming": "none named on homepage — replays via Watch page",
    "shop": "external store — Pickleball Central",
    "fantasy": "absent",
    "social": "header + footer icons",
    "heroCopy": "Jr. MLP is Back! Sign Up, Get Drafted – Registration Open Now",
    "cms": null,
    "breakage": "Watch page promises 'Live' but shows 2024 replays; Standings vs Stats avg points disagree (19.7 vs 14.8)",
    "steals": [
      {
        "tag": "promotion",
        "text": "Breaking-news ticker above the hero with a Dismiss button"
      },
      {
        "tag": "commercial",
        "text": "Hero that sells a paid participation product (Jr. MLP, \"$100 REGISTRATION TODAY\") instead of the next game"
      },
      {
        "tag": "promotion",
        "text": "Three-card right rail beside the hero: next season / email capture / stats"
      },
      {
        "tag": "feature",
        "text": "Whole-season city+date list inside the nav Schedule dropdown"
      },
      {
        "tag": "story",
        "text": "Permanent homepage \"How it works\" explainer, including a named signature tiebreaker (DreamBreaker)"
      }
    ]
  },
  {
    "id": 48,
    "name": "APP Tour",
    "group": "emerging",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 4,
    "domain": "theapp.global",
    "heroVerdict": "commercial",
    "tickets": "heavy — cyan TICKETS button on every page, GET TICKETS on featured events",
    "streaming": "CBS Sports Network, FOX Sports, ESPN, APPTV, YouTube",
    "shop": "external Shopify store",
    "fantasy": "absent",
    "social": "footer only",
    "heroCopy": "NO COURT REQUIRED / LIMITED STOCK LEFT",
    "cms": null,
    "breakage": "theapptour.com is dead (DNS) — the tour's real home is theapp.global; footer spells TikTok \"TikToc\"",
    "steals": [
      {
        "tag": "feature",
        "text": "Countdown hero for the next event (\"In 3 days\") on the schedule page"
      },
      {
        "tag": "commercial",
        "text": "Merch as a hero slide (\"NO COURT REQUIRED\" / \"LIMITED STOCK LEFT\")"
      },
      {
        "tag": "commercial",
        "text": "Ticket as a Shopify product with a day-picker that unlocks Add to cart; $26 GA with the $1 fee stated upfront"
      },
      {
        "tag": "promotion",
        "text": "\"Where to Watch\" partner strip — five broadcasters, one line each"
      },
      {
        "tag": "story",
        "text": "News filters that are jobs, not topics: Preview / Recap / Replay / Featured Player"
      }
    ]
  },
  {
    "id": 49,
    "name": "WGT — World Golf Tour",
    "group": "emerging",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 4,
    "domain": "wgt.com",
    "heroVerdict": "commercial",
    "tickets": "absent entirely",
    "streaming": "none at all",
    "shop": "on-site virtual shop",
    "fantasy": "absent",
    "social": "footer only",
    "heroCopy": "Play the online golf game loved by millions.",
    "cms": null,
    "breakage": "Results list shows closed events with \"ENTER\" buttons; news 6.5 months stale",
    "steals": [
      {
        "tag": "commercial",
        "text": "Lead with one free promise + a big social-proof number, repeated at header, mid-page and footer"
      },
      {
        "tag": "feature",
        "text": "Make the venue/course catalogue the homepage's main visual inventory — a 24-photo grid, not a headline list"
      },
      {
        "tag": "promotion",
        "text": "Anchor a sale to a calendar deadline in the hero — \"PLAY THROUGH 11/30 AND WIN BIG WITH CYBER WEEKEND SAVINGS!\""
      },
      {
        "tag": "feature",
        "text": "Give every event a one-line \"LEADER\" card (name, country, level/title, score) above the full leaderboard"
      },
      {
        "tag": "story",
        "text": "A weekly \"Drive\" post listing every event for the week, with dates, in one place — and keep it weekly"
      }
    ]
  },
  {
    "id": 50,
    "name": "TGL",
    "group": "emerging",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 4,
    "domain": "tglgolf.com",
    "heroVerdict": "gameday-live",
    "tickets": "heavy — GET TICKETS on every schedule card, plus Buy Tickets promo, no prices",
    "streaming": "ESPN, ABC, ESPN+",
    "shop": "external Fanatics store",
    "fantasy": "GameZone prediction, $500,000 Perfect Season",
    "social": "mid-page SOCIAL wall + footer icons",
    "heroCopy": "Vote: Moment of the Match Doubleheader",
    "cms": null,
    "breakage": "Explainer video reads \"Unable to play media.\"; Perfect Season date wrong (Dec. 28 vs Dec. 27 season start)",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a full-width vertical Stories carousel of yesterday's photos, highlights and a fan vote, NEW-tagged daily"
      },
      {
        "tag": "commercial",
        "text": "Put the next three fixtures directly under the news, every card carrying both GET TICKETS and MATCH INFO"
      },
      {
        "tag": "feature",
        "text": "Turn one proprietary stat into the whole stats page — leader cards (\"Hammers Won — 11\") with a top-4 table"
      },
      {
        "tag": "feature",
        "text": "Run a 7-question per-game Match Predictor with a $75 gift-card prize and a $500,000 Perfect Season prize"
      },
      {
        "tag": "commercial",
        "text": "Sell the venue, not just the game: a Ticket FAQ page answering when, where, gates, re-entry, kids-free and parking"
      }
    ]
  },
  {
    "id": 51,
    "name": "Athletes Unlimited",
    "group": "emerging",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 5,
    "domain": "auprosports.com",
    "heroVerdict": "brand",
    "tickets": "zero on homepage — absent; AUSL 2027 season-ticket deposits on theausl.com, no prices",
    "streaming": "via pillar — ESPN, MLB Network, MLB.tv, CBS Sports Network on AUSL How to Watch",
    "shop": "external shop — shop.auprosports.com, team-first, Quick Buy",
    "fantasy": "absent",
    "social": "mid-page + footer — FOLLOW US ON INSTAGRAM #BEUNLIMITED, no embedded feed",
    "heroCopy": "THE FUTURE IS UNLIMITED",
    "cms": null,
    "breakage": "/news/ is a 404 (\"FOUL BALL\"); homepage news shows no dates and no next-season date after the 2026 season ended Jul 26",
    "steals": [
      {
        "tag": "story",
        "text": "Rotating brand hero swapping a mission statement (\"PROFESSIONAL SPORTS, REIMAGINED IN PARTNERSHIP WITH ATHLETES\") with a league promise (\"THE FUTURE IS UNLIMITED\") on the same slot"
      },
      {
        "tag": "story",
        "text": "\"WNBA Watch\" alumni franchise keeping the league publishing in its off-season by tracking former athletes in other leagues"
      },
      {
        "tag": "promotion",
        "text": "Sell next season before this one is cold — a \"2027 AUSL SEASON TICKETS … Place your 2027 season ticket deposit today\" page with one deposit button per team"
      },
      {
        "tag": "promotion",
        "text": "Holiday gift-guide hero as the league site's top slot (\"THE HOLIDAY GIFT GUIDE IS HERE\")"
      },
      {
        "tag": "feature",
        "text": "\"Stats last updated Nov 30, 2026, 2:06 PM\" freshness stamp above the stats table"
      }
    ]
  },
  {
    "id": 52,
    "name": "X Games",
    "group": "emerging",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 5,
    "domain": "xgames.com",
    "heroVerdict": "gameday-live",
    "tickets": "heavy — hero GA sold out, Music Only on sale; TICKETS only underlined nav item, Ticketmaster",
    "streaming": "via pillar — ESPN+, ABC, ESPN, ESPN2 on Watch page; none named on homepage",
    "shop": "external Shopify store — xgamesmerch.myshopify.com",
    "fantasy": "absent",
    "social": "footer only — nine icons incl. Pinterest, Snapchat, Spotify, Strava; no feed",
    "heroCopy": "MOONPAY X GAMES CALGARY 2027",
    "cms": null,
    "breakage": "H1 still reads \"MoonPay X Games New Orleans 2026\" while the hero sells Calgary 2027; ticker spells \"INAGURAL\"; schedule card reads \"CALGARY 2026\"",
    "steals": [
      {
        "tag": "commercial",
        "text": "Sell scarcity in the hero (\"GA TICKETS – SOLD OUT\" / \"MUSIC ONLY TICKETS ON SALE!\") with a live countdown (80 DAYS / 00 HRS / 01 MINS / 11 SECS)"
      },
      {
        "tag": "story",
        "text": "Athlete-profile rail as the hero's right column (\"X Games Athletes to Know\")"
      },
      {
        "tag": "commercial",
        "text": "Put the event merch link on the tickets page, not just the shop (\"OFFICIAL X GAMES CALGARY 2027 EVENT MERCH\")"
      },
      {
        "tag": "commercial",
        "text": "Free-shipping threshold as a permanent shop announcement bar (\"FREE SHIPPING ON ORDERS OVER $75\")"
      },
      {
        "tag": "commercial",
        "text": "Keep the previous event's merch live as its own collection (\"X Games Osaka 2026\", \"SUMMER '26\")"
      }
    ]
  },
  {
    "id": 53,
    "name": "League of Legends",
    "group": "emerging",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 6,
    "domain": "lolesports.com",
    "heroVerdict": "no single hero",
    "tickets": "light — Tickets nav leaves for Ticketmaster, No Upcoming Events",
    "streaming": "Watch replay links on every past match",
    "shop": "none — no shop anywhere",
    "fantasy": "Pick'Ems (season ended — \"That's all for 2026!\")",
    "social": "none — no icons, handles or feeds on homepage",
    "heroCopy": "LoL Esports | SCHEDULE",
    "cms": null,
    "breakage": "Power Rankings snapshot reads \"Updated: 11/8/26\" — before the Nov 14 final; Rewards renders blank black after the sign-in redirect",
    "steals": [
      {
        "tag": "feature",
        "text": "Make the homepage the schedule itself when the season is the product, with a season-timeline rail on the left"
      },
      {
        "tag": "video",
        "text": "Every past match as a \"Watch\" replay link with stage + format labels and a \"Reveal spoilers\" toggle"
      },
      {
        "tag": "feature",
        "text": "A plain-language methodology explainer on a rankings page, \"powered by\" a named tech partner"
      },
      {
        "tag": "promotion",
        "text": "End a seasonal game with a friendly sign-off, not a dead page (\"That's all for 2026! Check back next year for more Pick'Ems.\")"
      },
      {
        "tag": "feature",
        "text": "A date picker that defaults to today, not to the last big event"
      }
    ]
  },
  {
    "id": 54,
    "name": "NCAA",
    "group": "college",
    "subgroup": "association",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 1,
    "domain": "ncaa.com",
    "heroVerdict": "story-led",
    "tickets": "light — header icon + dropdown to NCAATickets.com; no prices",
    "streaming": "Live Video — 16 always-on channels, no provider named",
    "shop": "external shop (shopncaasports.com, unreachable — privacy error)",
    "fantasy": "Bracket Challenge / Play Brackets",
    "social": "footer only — Follow NCAA, 5 icons",
    "heroCopy": "What the CFP top 25, bracket could look like entering conference title games",
    "cms": null,
    "breakage": "Shop unreachable (privacy error); \"Live Now\" player reads \"Unable to play media.\"",
    "steals": [
      {
        "tag": "story",
        "text": "Two-card hero pairing a rankings/bracket explainer with a calendar franchise (\"Advent calendar: 24 games for 24 days\")"
      },
      {
        "tag": "feature",
        "text": "Full-width score strip above header, defaulting to in-season sport, with 19-sport dropdown + \"VIEW ALL SCORES\""
      },
      {
        "tag": "video",
        "text": "\"Live Now\" rail of always-on, named channels with \"Watch Live\" / \"Play\" on every card"
      },
      {
        "tag": "feature",
        "text": "\"Championship Central\" as single filterable directory — 92 events, filter by sport/division, sort by popularity/date"
      }
    ]
  },
  {
    "id": 55,
    "name": "NAIA",
    "group": "college",
    "subgroup": "association",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 18,
    "domain": "naia.org",
    "heroVerdict": "brand",
    "tickets": "priced — football championship via GoFan, Dec 19, 2026: GA $32.50 all-in ($30 + $2.50 fee), student $22, youth $16.75, parking $11",
    "streaming": "NAIA Network (naianetwork.com) — \"WATCH FREE ON NAIANETWORK.COM\", no dollar price shown",
    "shop": "live — naiaapparel.com \"OFFICIAL EVENT APPAREL\" (Fine Designs), $30.00–$60.00, found via Football MERCH not main nav",
    "fantasy": "absent",
    "social": "footer only — six icons (facebook, twitter, instagram, youtube, linkedin, TikTok-style); no header/hero icons, no embedded feed",
    "heroCopy": "THE NAIA IS THE RIGHT WAY TO PLAY®",
    "cms": null,
    "breakage": "scoreboard strip stuck \"LOADING\" / defaults \"BASEBALL JAN 21\" in mid-December; hero video black first render; ended soccer creative \"Nov 30–Dec 7\" still rotating Dec 15; kickoff-time conflicts; GoFan labels college championship \"Football - Boys Varsity\"; \"Men's Baksetball\"/\"Student-Ahtlete\"/\"Champoinships\" typos; shop footer © 2025",
    "steals": [
      {
        "tag": "story",
        "text": "Make the values line the hero (\"THE NAIA IS THE RIGHT WAY TO PLAY®\") and repeat it across podcast, athlete quote and features so every surface reinforces one ownable phrase."
      },
      {
        "tag": "video",
        "text": "Put a free-stream CTA directly under the hero video (\"WATCH FREE ON NAIANETWORK.COM\") instead of burying watch links in nav."
      },
      {
        "tag": "promotion",
        "text": "Rotate championship-event creative in the hero during finals week, but date-gate it so ended events disappear automatically."
      },
      {
        "tag": "story",
        "text": "Use a holiday/seasonal podcast episode as the Dec 15 featured item to stay culturally current between games."
      }
    ]
  },
  {
    "id": 56,
    "name": "ASUN",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 8,
    "domain": "asunsports.org",
    "heroVerdict": "story-led",
    "tickets": "weak — no nav item, no hero, no pricing; only a small \"Buy tickets\" inside each upcoming game's \"...\" menu",
    "streaming": "header logos Unisun Sports + ESPN+; live video per game via the schedule widget \"...\" menu",
    "shop": "absent — no shop anywhere",
    "fantasy": "absent",
    "social": "embedded mid-page \"ASUN SOCIAL @asunsports\" wall (Instagram/Facebook/X, Nov. 26–30); no header/footer icon row",
    "heroCopy": "Dolphins, Eagles Sweep Weekly Basketball Awards",
    "cms": "SIDEARM",
    "breakage": "Videos stale (May 2025 baseball); social feed duplicates one post; Facebook handle renders as raw URL; guessed standalone URLs 404 to sorry.ashx",
    "steals": [
      {
        "tag": "story",
        "text": "Run a weekly-awards franchise as the hero engine — three of six hero slides are \"Players/Awards of the Week\" stories, so the homepage always has fresh, repeatable, school-agnostic lead content."
      },
      {
        "tag": "story",
        "text": "Lead the homepage with a multi-sport rotating story carousel with prev/next arrows and a \"MORE HEADLINES\" escape to the full archive."
      },
      {
        "tag": "story",
        "text": "Pair each hero story with a thumbnail rail of the next two stories so the hero never shows a single story."
      },
      {
        "tag": "promotion",
        "text": "Put the next-games widget directly under the hero with an Upcoming/Results toggle and a sport filter, so \"what's next\" and \"what just happened\" share one block."
      }
    ]
  },
  {
    "id": 57,
    "name": "America East",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 8,
    "domain": "americaeast.com",
    "heroVerdict": "story-led",
    "tickets": "absent — zero ticket CTA anywhere",
    "streaming": "ESPN+ header lockup (America East catalog) + AmericaEast.TV",
    "shop": "\"Official Store (Coming Soon)\" links back to the homepage itself",
    "fantasy": "absent",
    "social": "header icons + full-bleed \"SOCIAL MEDIA\" photo carousel with no post content or links",
    "heroCopy": "Men's #AEHoops Week 4: Five Teams Earn Wins",
    "cms": "SIDEARM",
    "breakage": "Feb. 28, 2027 track meet listed as \"Final\"; score-strip heading reads \"Scoreoard\"; schedule shows a 12:09 a.m. track time",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a weekly awards story over a big player photo instead of a marketing banner."
      },
      {
        "tag": "story",
        "text": "Run parallel men's/women's weekly award stories (\"Week 4\") as a repeatable content franchise."
      },
      {
        "tag": "story",
        "text": "Syndicate member-school stories in an \"Around the League\" right rail with school logos and dates."
      },
      {
        "tag": "story",
        "text": "Publish a \"This Week in"
      }
    ]
  },
  {
    "id": 58,
    "name": "American",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 4,
    "domain": "theamerican.org",
    "heroVerdict": "gameday-live",
    "tickets": "heavy — repeated Buy Tickets (Ticketmaster)",
    "streaming": "Watch on ABC + streamed on ESPN+",
    "shop": "external Fanatics store",
    "fantasy": "absent",
    "social": "embedded 8-tile Instagram feed",
    "heroCopy": "2026 AMERICAN CONFERENCE FOOTBALL CHAMPIONSHIP",
    "cms": "SIDEARM",
    "breakage": "Kickoff times conflict on same page: 7:30 PM CT vs 8 p.m. ET",
    "steals": [
      {
        "tag": "commercial",
        "text": "Take over the homepage for one championship game: full-bleed trophy photo + title-sponsor lockup, delete everything else"
      },
      {
        "tag": "commercial",
        "text": "Repeat one red Buy Tickets pill in the hero AND in the game card; send it straight to the ticket seller"
      },
      {
        "tag": "story",
        "text": "Give the venue its own section with a local hook plus Bag Policy / Parking / Map links — a gameday logistics block"
      },
      {
        "tag": "social",
        "text": "Embed the Instagram feed on the homepage under a \"CONNECT WITH US\" heading instead of just social icons"
      },
      {
        "tag": "feature",
        "text": "Put a \"VIEW A MEMBER:\" logo bar above the main nav on every page — 15 school marks"
      }
    ]
  },
  {
    "id": 59,
    "name": "Atlantic 10",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 7,
    "domain": "atlantic10.com",
    "heroVerdict": "story-led",
    "tickets": "heavy — TICKETS ON SALE! all-session Barclays Center March 10-14, 2027, no prices",
    "streaming": "ESPN+ — Watch the A10 on ESPN+; per-game Live video links",
    "shop": "external BSN Sports Sideline store — Cloudflare-blocked, never loaded",
    "fantasy": "absent",
    "social": "header + footer — fixed red left rail (Instagram, Facebook, X, YouTube) + footer icons; no social feed embedded",
    "heroCopy": "Chase Brooks Named VCU Men's Soccer Head Coach",
    "cms": "SIDEARM",
    "breakage": "Store Cloudflare-blocked after three attempts; schedule lists \"VCU vs. VCU\"; statistics default to 2025-2026",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with one big coaching/personnel story, not a score or a sale"
      },
      {
        "tag": "story",
        "text": "A school-filter row of 14 logos above the nav (\"FILTER CONTENT BY SCHOOL\") so fans self-personalise the whole site in one click"
      },
      {
        "tag": "promotion",
        "text": "Sell the tournament in the hero rail months early with venue + dates + short link (\"TICKETS ON SALE! ALL-SESSION / BARCLAYS CENTER / MARCH 10-14, 2027 / ATLANTIC10.COM/MBBTIX\")"
      },
      {
        "tag": "video",
        "text": "A \"SocialZone\" video rail with All/Videos filters and Load More, kept fresh (all 6 videos 11/24–11/30/2026)"
      },
      {
        "tag": "social",
        "text": "A slim red social rail fixed to the left of the hero (Instagram, Facebook, X, YouTube) plus trophy and ticket shortcuts"
      }
    ]
  },
  {
    "id": 60,
    "name": "ACC",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 3,
    "domain": "theacc.com",
    "heroVerdict": "gameday-live",
    "tickets": "heavy — persistent BUY TICKETS pill + BUY TICKETS NOW in hero",
    "streaming": "ACCN (ACC Network)",
    "shop": "external store (Fanatics shop.theacc.com)",
    "fantasy": "absent",
    "social": "embedded mid-page (Instagram rail beside Standings)",
    "heroCopy": "2026 ACC FOOTBALL CHAMPIONSHIP — Saturday, December 5, 2026 | Noon ET — Bank of America Stadium",
    "cms": "SIDEARM",
    "breakage": "Fan Fest copy says 'Saturday, December 6' while the game is Saturday, December 5",
    "steals": [
      {
        "tag": "promotion",
        "text": "Take over the root domain for the championship: when the title game is five days out, theacc.com IS the championship."
      },
      {
        "tag": "feature",
        "text": "Make the takeover a single-scroll funnel: hero matchup → Ticket Information → Premium Experiences → Gameday Fan Guide → Fan Fest."
      },
      {
        "tag": "commercial",
        "text": "Sell premium experiences as named products ('Registix Reserve', 'Gridiron Club', 'Pregame/Postgame Field Experiences')."
      },
      {
        "tag": "feature",
        "text": "Run a 'REIGNING CHAMPIONS' grid (all sports; full colour = played, greyed out = upcoming) as a visual trophy case."
      },
      {
        "tag": "commercial",
        "text": "Build Ticket Central as a grid of championship cards, each with date, venue and a 'BUY TICKETS' button to Ticketmaster."
      }
    ]
  },
  {
    "id": 61,
    "name": "Big 12",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 3,
    "domain": "big12sports.com",
    "heroVerdict": "commercial",
    "tickets": "heavy — full price ladder $109–$685, $75 student",
    "streaming": "ESPN+",
    "shop": "external store (Rally House shop.big12sports.com)",
    "fantasy": "absent",
    "social": "header only",
    "heroCopy": "YOUR PERSONALIZED BIG 12 EXPERIENCE LIVES HERE",
    "cms": "SIDEARM",
    "breakage": "Large blank white band above header on every page; /standings.aspx and /news both fail (error page / 404)",
    "steals": [
      {
        "tag": "feature",
        "text": "Pin the live scoreboard strip above the header on every page, with a sport filter and a 'View Full Schedule' pill at the end."
      },
      {
        "tag": "feature",
        "text": "Put a 16-school logo row directly under the main nav, each logo linking to that member's own athletics site."
      },
      {
        "tag": "story",
        "text": "Run 'PLAYERS OF THE WEEK' as a horizontal photo carousel with the sport, date and award on every card, refreshed weekly."
      },
      {
        "tag": "commercial",
        "text": "Publish the full price ladder on one Ticket Information page — every tier ($109–$685, $75 student) plus the Student Pass."
      },
      {
        "tag": "feature",
        "text": "Offer calendar subscriptions in five formats (Google Calendar, RSS, Download Excel, Text, iOS) on the schedule page."
      }
    ]
  },
  {
    "id": 62,
    "name": "Big East",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 4,
    "domain": "bigeast.com",
    "heroVerdict": "story-led",
    "tickets": "light — small Tickets links in Upcoming Events rail only, no prices",
    "streaming": "ESPN+, YouTube, Peacock (Watch menu)",
    "shop": "external store — All Colors (shop.bigeast.com)",
    "fantasy": "absent",
    "social": "footer only",
    "heroCopy": "UConn Sweeps BIG EAST Women's Basketball Weekly Awards",
    "cms": "SIDEARM",
    "breakage": "/news returns 404; schedule lists a 3:00 A.M. tip-off",
    "steals": [
      {
        "tag": "story",
        "text": "Weekly awards as the hero, with winners named in the image"
      },
      {
        "tag": "video",
        "text": "A daily 1-minute recap video (\"WBB Minute\") plus full postgame press conferences, published same-day"
      },
      {
        "tag": "feature",
        "text": "A right-rail \"Upcoming Events\" list with a Tickets link on every game"
      },
      {
        "tag": "feature",
        "text": "One composite calendar with per-game Watch / Tickets / Live Stats links and Google Calendar + RSS + Excel subscribe"
      },
      {
        "tag": "commercial",
        "text": "A championships table that is also the ticket shop, with a Buy Tickets link on every row and the presenting sponsor in the title"
      }
    ]
  },
  {
    "id": 63,
    "name": "Big Sky",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 8,
    "domain": "bigskyconf.com",
    "heroVerdict": "story-led",
    "tickets": "light — small \"Buy tickets\" links on 3 of 11 upcoming games + Boise Tickets Ticketmaster tile",
    "streaming": "ESPN+ per game (\"TV: ESPN+\" on schedule rows; \"Watch\" pill to plus.espn.com)",
    "shop": "absent — closest is the INFLCR NIL promo and a StarchMadness tile",
    "fantasy": "absent",
    "social": "floating right-edge rail + mid-page \"FOLLOW US ON SOCIAL MEDIA\" block, no feed",
    "heroCopy": "Men's Basketball Weekly Preview | Big Sky Play Begins - Dec. 1",
    "cms": "SIDEARM",
    "breakage": "Hero carousel desyncs (3rd-dot click leaves slide 2 showing); full calendar has zero ticket links while the homepage widget has three",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a 5-slide auto-rotating carousel of same-day stories, each dated on the tile (Dec. 1 stories led on Dec. 1)."
      },
      {
        "tag": "story",
        "text": "Put the same three \"Weekly Preview | Play Begins\" stories across men's basketball, women's basketball, and football on the same day so every sport gets a season-start moment."
      },
      {
        "tag": "story",
        "text": "Run a \"Top Stories\" rail of 4 dated stories with a single \"MORE STORIES\" link to a filterable archive instead of a long headline list."
      },
      {
        "tag": "promotion",
        "text": "Give standings the prime right-rail slot beside the hero, above the fold, with a \"SEE FULL STANDINGS\" escape hatch."
      }
    ]
  },
  {
    "id": 64,
    "name": "Big South",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 8,
    "domain": "bigsouthsports.com",
    "heroVerdict": "story-led",
    "tickets": "absent — no ticket CTA, price or promo; only Soldout.com/Vivenu sponsor presence",
    "streaming": "nav \"WATCH\" is a direct external link to espn.com/watch; on-site brand \"Big South Network\"",
    "shop": "absent — only 2008/2010 store-launch stories in search",
    "fantasy": "absent",
    "social": "floating right-edge rail on every page + footer icons; \"Instagram\" and \"Facebook\" headings with no content under either",
    "heroCopy": "Longwood's Brando Bedolla Named Top Drawer Soccer National Player of the Year Finalist",
    "cms": "SIDEARM",
    "breakage": "\"Members Feed\" entirely empty (all 9 tiles \"There is currently no headline available.\"); /scoreboard body blank; standings default to a finished season",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the hero with a named star + a national honour (\"Longwood's Brando Bedolla Named Top Drawer Soccer National Player of the Year Finalist\") — star-first hero copy."
      },
      {
        "tag": "story",
        "text": "Run an 8-slide auto-rotating \"Top Stories\" hero mixing championships and weekly awards, with Pause/prev/next controls."
      },
      {
        "tag": "story",
        "text": "Make weekly awards a hero device (\"Big South Women's Basketball Players of the Week - Nov. 30\")."
      },
      {
        "tag": "story",
        "text": "Brand a long-running student-athlete feature series (\"FACES of the Big South\") with the line \"spotlights … student-athletes who make a difference in their campus communities, hometowns, and beyond.\""
      }
    ]
  },
  {
    "id": 65,
    "name": "Big Ten",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 1,
    "domain": "bigten.org",
    "heroVerdict": "no single hero",
    "tickets": "strong in header, absent in body — no prices",
    "streaming": "B1G+ (Big Ten Network)",
    "shop": "external Rally House store (shop.bigtenstore.com)",
    "fantasy": "absent",
    "social": "mid-page 'Follow the B1G' — 5 icons, none in footer",
    "heroCopy": "2026 Week 14 Football Weekly Awards",
    "cms": "SIDEARM Sports",
    "breakage": "Homepage renders largely blank for ~10 seconds (\"There are currently no stories\")",
    "steals": [
      {
        "tag": "story",
        "text": "Lead with a weekly-awards franchise, not a single hero — 6-tile \"Latest News\" grid led by Week 14 Football Weekly Awards"
      },
      {
        "tag": "promotion",
        "text": "Championship-takeover splash + persistent leaderboard ad with \"Continue to Home\" escape"
      },
      {
        "tag": "feature",
        "text": "Single \"Tickets\" table mixing \"Get tickets\" / \"Get free Fan Fest passes\" / \"Send me ticket info\" / \"Admission is complimentary\""
      },
      {
        "tag": "feature",
        "text": "Composite score strip pinned above nav on EVERY page, with Sport/School filters + per-game + expander"
      }
    ]
  },
  {
    "id": 66,
    "name": "Big West",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 8,
    "domain": "bigwest.org",
    "heroVerdict": "story-led",
    "tickets": "nav-only — TICKETS nav item → Championship Tickets grid; no pricing or promo",
    "streaming": "\"BIG WEST ON ESPN+\" permanent lockup in the top nav",
    "shop": "external Shopify store bigwestshop.org (champion tees $40, event tees $35, hats $30, pullover $45)",
    "fantasy": "absent",
    "social": "\"FOLLOW THE BIG WEST\" icon row (Facebook, X, Instagram, YouTube, LinkedIn, TikTok) + WePlayed #MOMENTS clip feed",
    "heroCopy": "GRACIE GALLEGOS OF UC IRVINE SNAGS FIRST CAREER BIG WEST WOMEN'S BASKETBALL PLAYER OF THE WEEK AWARD",
    "cms": "SIDEARM",
    "breakage": "Standings widget defaults to 2026 baseball; Championship Tickets page still lists 2026 events as \"ON SALE NOW\" after their dates; slow first paint on a black logo loader",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a rotating Player of the Week hero — name the athlete, school, and award in the headline itself (\"GRACIE GALLEGOS OF UC IRVINE SNAGS FIRST CAREER BIG WEST WOMEN'S BASKETBALL PLAYER OF THE WEEK AWARD\")."
      },
      {
        "tag": "story",
        "text": "Give the commissioner a named weekly column franchise (\"The Bold Type, with Commissioner Dan Butterly\") and put it in the hero rotation."
      },
      {
        "tag": "story",
        "text": "Run an \"Around the League\" strip with exactly one headline per member school, so every school gets homepage real estate every day."
      },
      {
        "tag": "story",
        "text": "Publish a weekly awards franchise with a \"See Past Recipients\" archive, and repeat the same award story in the hero and in a dedicated awards block."
      }
    ]
  },
  {
    "id": 67,
    "name": "Coastal Athletic Association",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 8,
    "domain": "caasports.com",
    "heroVerdict": "score-led",
    "tickets": "absent — none anywhere, including the Championships page",
    "streaming": "header-right \"WATCH ON FLOCOLLEGE\" lockup; \"Watch\" appears nowhere else",
    "shop": "dead — only route is caa.event1teamstore.com (DNS failure)",
    "fantasy": "absent",
    "social": "no X/Instagram/Facebook icons or feeds; Social section is 3 embedded YouTube videos + a Social Media Directory link",
    "heroCopy": "#CAAHoops MBB Notebook – Dec. 1, 2026",
    "cms": "SIDEARM",
    "breakage": "No hero at all; schedule carousel shows an empty white card slot; strip cards show no date/time; social feed surfaced Nov. 22, 2025 videos on one load",
    "steals": [
      {
        "tag": "feature",
        "text": "Lead the homepage with a live score/schedule strip instead of a hero — results first, no brand banner needed."
      },
      {
        "tag": "feature",
        "text": "Make each score card expandable (\"+\" toggle) to reveal boxscore/media links without leaving the page."
      },
      {
        "tag": "feature",
        "text": "Put school + sport filters directly on the homepage score strip (All Schools / All Sports dropdowns)."
      },
      {
        "tag": "feature",
        "text": "Pair News (2/3 width) with a live standings table (1/3) in the same viewport so scores and stories share attention."
      }
    ]
  },
  {
    "id": 68,
    "name": "Conference USA",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 7,
    "domain": "conferenceusa.com",
    "heroVerdict": "brand",
    "tickets": "light — per-game Ticketmaster link only; Tickets For Less resale in SPORTS menu, no prices",
    "streaming": "ESPN+ per game; WATCH nav (CUSA on ESPN, CBS Sports Network, YouTube, CUSA TV Archive)",
    "shop": "external Event 1 store (7 products, $10–$48)",
    "fantasy": "absent",
    "social": "embedded feed — C-USA Social block renders no posts (blank white area)",
    "heroCopy": "CUSA No Limits On Us",
    "cms": "SIDEARM",
    "breakage": "Sitewide logo alt reads \"Conference USE - link tp home\"; Championships widget and social feed both render empty; /watch/ lists only 4 of 10 schools",
    "steals": [
      {
        "tag": "promotion",
        "text": "Brand a midweek inventory window as its own product — \"WEEKDAY CUSA\" as a main-nav item with its own schedule page and \"Weekday Warrior\" personality series"
      },
      {
        "tag": "feature",
        "text": "Build the homepage as a three-column utility (Events/Results | Headlines | Standings) so schedule, story and table are all above the fold"
      },
      {
        "tag": "feature",
        "text": "Give every game an expandable \"Game Media\" row (Video / Audio / Stats / Tickets) inside the homepage schedule strip"
      },
      {
        "tag": "feature",
        "text": "Offer the composite schedule as a subscribable product (Download, Import, Google Calendar, RSS, Excel, Text)"
      },
      {
        "tag": "promotion",
        "text": "Name a sponsor in the standings header itself (\"Maverick Awards\" logo above the table)"
      }
    ]
  },
  {
    "id": 69,
    "name": "Horizon League",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 7,
    "domain": "horizonleague.org",
    "heroVerdict": "story-led",
    "tickets": "absent — no Tickets word, CTA, promo or price anywhere",
    "streaming": "ESPN+ per game; WATCH links out to ESPN Watch schedule",
    "shop": "none — MERCH lands on a 2017 About Us page, no functioning shop",
    "fantasy": "absent",
    "social": "embedded mid-page SOCIAL / FOLLOW THE LEAGUE X + Facebook stream + footer icons",
    "heroCopy": "Under Armour #HLWBB / #HLMBB Players of the Week (November 30)",
    "cms": "SIDEARM",
    "breakage": "MERCH link lands on a 2017 About Us page; standings sponsor strip spells \"Fransiscan Health\"; stale \"IUPUI\" labeling persists",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a sponsored weekly-award hero pairing women's and men's winners in one slot"
      },
      {
        "tag": "feature",
        "text": "One side-by-side Schedule + Standings homepage widget with per-game TV/Stats/Radio/Video links and LIVE tags"
      },
      {
        "tag": "promotion",
        "text": "Build the championship hub months early with brackets, venue, fan hotel and code of conduct — then add the ticket link"
      },
      {
        "tag": "feature",
        "text": "A 12-school logo filter strip above the hero to re-scope content by school"
      },
      {
        "tag": "social",
        "text": "Embedded mid-page \"SOCIAL / FOLLOW THE LEAGUE\" stream plus icon-only footer links"
      }
    ]
  },
  {
    "id": 70,
    "name": "Ivy League",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 7,
    "domain": "ivyleague.com",
    "heroVerdict": "story-led",
    "tickets": "absent — the word \"Ticket\" never appears on the homepage",
    "streaming": "ESPN+-only — Ivy League on ESPN header lockup, SIGN UP NOW rotator slide",
    "shop": "none — SHOP link opens a Title IX story instead of any store",
    "fantasy": "absent",
    "social": "none — no icons or links in body or footer, only two text items in ABOUT menu",
    "heroCopy": "Ivy League Ranked Fifth-Strongest Division I Athletics Conference",
    "cms": "SIDEARM",
    "breakage": "Lead hero story is ~5 months old (June 25); shop link opens a Title IX story; bare /standings.aspx errors to sorry.ashx",
    "steals": [
      {
        "tag": "story",
        "text": "Lead with a prestige story, not a game — a conference-strength ranking as the hero"
      },
      {
        "tag": "story",
        "text": "A 5-story mosaic hero so five stories share the top slot instead of one"
      },
      {
        "tag": "feature",
        "text": "Header SCHEDULE/STANDINGS toggle panels so scores and tables are one click from anywhere"
      },
      {
        "tag": "commercial",
        "text": "An \"Ivy League on ESPN\" header lockup with a \"SIGN UP NOW\" rotator slide — one streaming partner, named everywhere"
      }
    ]
  },
  {
    "id": 71,
    "name": "Metro Conference",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 8,
    "domain": "themetro.org",
    "heroVerdict": "story-led",
    "tickets": "nav-only — header \"Tickets\" text link → \"Championship Tickets\" article reading \"ON SALE SOON\"",
    "streaming": "named only as \"Watch\" in the header, linking to the ESPN watch catalog (still carrying the \"maac\" category slug)",
    "shop": "external Merchmake store themetromerch.merchmake.com (championship merch $24.99–$54.99)",
    "fantasy": "absent",
    "social": "Instagram section, 2 tiles + \"Load More\"",
    "heroCopy": "Metro Conference announces men's and women's basketball weekly awards - Nov. 30",
    "cms": "SIDEARM",
    "breakage": "MAAC has rebranded as the Metro Conference — maacsports.com redirects to themetro.org, no MAAC name/logo left; ESPN catalog still uses category=maac; footer typo \"niagra\", partner alt \"NCCA\"; \"Promo A\" slider is an empty white band",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a 3-card Latest News block instead of a hero carousel — fresh, dated stories do the hero's job."
      },
      {
        "tag": "story",
        "text": "Put the league's identity line as a full-width red bar — \"OFFICIAL HOME OF THE METRO CONFERENCE\" — above the news, not inside a logo lockup."
      },
      {
        "tag": "promotion",
        "text": "Run a \"Quick Links\" bar as a second nav (Live Scoreboard, Live Stats, Composite Schedule, Broadcast Schedule, Social Media, Championship Tickets) so utility journeys never depend on the main menu."
      },
      {
        "tag": "feature",
        "text": "Build one Events & Results widget with Upcoming / Results tabs and per-game Watch Live / Live Stats / Box Score links, instead of separate schedule and score pages."
      }
    ]
  },
  {
    "id": 72,
    "name": "Mid-American",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 7,
    "domain": "getsomemaction.com",
    "heroVerdict": "commercial",
    "tickets": "absent — no Tickets nav item, no /tickets page (404), no price or promo",
    "streaming": "GET SOME MACTION | ESPN+ header lockup; per-game TV labels (B1G+, FloCollege, ESPN+)",
    "shop": "Rally House subdomain shop.getsomemaction.com, free shipping over $99 (SHIP99)",
    "fantasy": "TKN free-picks ad — Claim your 4 free tiles",
    "social": "embedded feed — right-rail #MACTION SOCIAL FEED + footer FOLLOW US ON SOCIAL MEDIA",
    "heroCopy": "ENTER TO WIN THE ULTIMATE MAC CHAMPIONSHIP EXPERIENCE",
    "cms": "SIDEARM",
    "breakage": "Assigned domain getsomemac.com does not resolve (live site is getsomemaction.com); /news and /tickets are 404s; archive typo \"Buffalo Defats Central Michigan, 28-23\"",
    "steals": [
      {
        "tag": "commercial",
        "text": "Put the shop in the hero: rotate shop/sweepstakes/sponsor slides in the main carousel instead of a news story"
      },
      {
        "tag": "commercial",
        "text": "Run a championship sweepstakes as the lead hero (\"ENTER TO WIN THE ULTIMATE MAC CHAMPIONSHIP EXPERIENCE\" / \"ENTER NOW\")"
      },
      {
        "tag": "feature",
        "text": "Scoreboard strip above the hero, full width, All Schools / All Sports filters, \"Full Calendar\" button"
      },
      {
        "tag": "feature",
        "text": "One Composite Schedule with Subscribe/Import/Google Calendar/RSS/Excel/Text export"
      },
      {
        "tag": "social",
        "text": "A social feed in the right rail beside Top Stories, re-promoting the same assets (award winners, coaching hire, fantasy ad) so one asset works twice"
      }
    ]
  },
  {
    "id": 73,
    "name": "MEAC",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 8,
    "domain": "meacsports.com",
    "heroVerdict": "commercial",
    "tickets": "absent on homepage — only per-game \"Tickets\" links on the scoreboard",
    "streaming": "\"MEAC NETWORK\" in nav → watch.meacsports.com (external subdomain)",
    "shop": "absent — only incidental \"shop\" search matches (\"Barbershop\", \"workshop\")",
    "fantasy": "absent",
    "social": "no header/footer icons; \"MEAC SOCIAL\" section is a heading + \"All\" filter with an empty white feed body",
    "heroCopy": "SUPPORT THE FUTURE. / GIVE TODAY. / #GIVINGTUESDAY / SUPPORT THE MEAC FOUNDATION.",
    "cms": "SIDEARM",
    "breakage": "MEAC SOCIAL feed empty; Championships block is a heading + link with no cards; ATHLETE AWARDS 7 months stale; newest video Aug. 7; Foundation hero video unplayable (\"Unable to play media.\")",
    "steals": [
      {
        "tag": "commercial",
        "text": "Lead the homepage hero with a dated giving moment (\"GIVE TODAY. / #GIVINGTUESDAY\") instead of a game — donation as the first story."
      },
      {
        "tag": "story",
        "text": "Run a 4-slide hero carousel mixing one commercial slide with weekly-honors, ranking and women's-basketball stories."
      },
      {
        "tag": "feature",
        "text": "Put an 8-school logo strip at the very top, each logo opening that school's athletics site, school site and Instagram/Facebook/Twitter."
      },
      {
        "tag": "feature",
        "text": "Put a live score strip above the hero, not below it, with finals and tonight's tip-offs side by side."
      }
    ]
  },
  {
    "id": 74,
    "name": "Missouri Valley",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 7,
    "domain": "mvc-sports.com",
    "heroVerdict": "story-led",
    "tickets": "light — small per-game Buy Tickets links to host schools, no prices",
    "streaming": "ESPN-branded — THE VALLEY ESPN header badge, ESPN+/ESPN3 per game",
    "shop": "external multi-conference Event 1 Team Store (7 MVC products, $10–$48)",
    "fantasy": "absent",
    "social": "embedded feed — Facebook-only Content Stream grid + header/footer icons via adhandler",
    "heroCopy": "Top Stories",
    "cms": "SIDEARM",
    "breakage": "SCORES page is a refused StatBroadcast iframe; homepage Championships section renders empty; duplicate Belmont story in Archives and a \"Quaterfinals\" headline typo",
    "steals": [
      {
        "tag": "story",
        "text": "A 9-slide Top Stories carousel that follows the season — volleyball-heavy right after the volleyball tournament"
      },
      {
        "tag": "feature",
        "text": "An Events calendar module with Upcoming/Results/Standings tabs and Watch Live / Stats / Buy Tickets on every game row"
      },
      {
        "tag": "promotion",
        "text": "A \"THE VALLEY ESPN\" header badge so the broadcast partner is part of the brand"
      },
      {
        "tag": "social",
        "text": "A Facebook-only \"Content Stream\" grid plus header/footer icons via adhandler redirects, so social clicks are tracked"
      },
      {
        "tag": "commercial",
        "text": "An external multi-conference Event 1 store with a small MVC range ($10–$48) — one store serves many conferences"
      }
    ]
  },
  {
    "id": 75,
    "name": "Mountain West",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 4,
    "domain": "themw.com",
    "heroVerdict": "commercial",
    "tickets": "heavy — hero Buy Tickets Now! plus Quick Links, no prices",
    "streaming": "MW+",
    "shop": "external Shopify store",
    "fantasy": "absent",
    "social": "footer only + Digital-menu list",
    "heroCopy": "WE'RE COMING, ABQ!",
    "cms": "SIDEARM",
    "breakage": "Homepage \"Full Standings\" link lands on sorry.ashx; Stats page redirects to schedule",
    "steals": [
      {
        "tag": "commercial",
        "text": "Lead the homepage with a single event, not a news list: one ticket-led hero (\"WE'RE COMING, ABQ!\") with one buy button"
      },
      {
        "tag": "commercial",
        "text": "Put a purple \"Quick Links\" rail beside the news: championship tickets, streaming, all-session tickets, interest form, archives"
      },
      {
        "tag": "commercial",
        "text": "Sell streaming as an annual-vs-monthly saving choice directly under the hero ($79.99 vs $10.99)"
      },
      {
        "tag": "video",
        "text": "Give replays a second life as \"Condensed Games\" (~20 minutes) beside full replays"
      },
      {
        "tag": "commercial",
        "text": "Make the store championship-first, not school-first: \"Featured Championship\" with both finalists' tees at the same $40"
      }
    ]
  },
  {
    "id": 76,
    "name": "Northeast",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 8,
    "domain": "necsports.com",
    "heroVerdict": "story-led",
    "tickets": "absent — zero ticket CTA, pricing, promo or \"Tickets\" nav item anywhere on the site",
    "streaming": "no \"Watch\" label; nav \"NEC FRONT ROW DIGITAL NETWORK\" → necfrontrow.com",
    "shop": "broken — header cart icon → shopnortheastconference.com, whose certificate fails (\"Your connection is not private\")",
    "fantasy": "absent",
    "social": "five icon links in the header top bar (Facebook, X, Instagram, YouTube, Flickr), repeated on every pillar page; no embedded feed",
    "heroCopy": "NEC Men's Basketball Weekly Release (11/30)",
    "cms": "SIDEARM",
    "breakage": "\"Athlete Quote\" section is a heading with nothing under it; Weekly Awards duplicates Jill Dingler in two categories with the same photo; shop certificate failure; SCHEDULES mega-menu stayed expanded after reload",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a dated weekly-awards rotator (\"NEC Men's Basketball Weekly Release (11/30)\") instead of a brand hero — freshness is the hero."
      },
      {
        "tag": "story",
        "text": "Run a second homepage tab for awards (\"WEEKLY AWARDS\" beside \"TOP STORIES\") so honors get their own front-door slot without a new page."
      },
      {
        "tag": "story",
        "text": "Name weekly awards after a sponsor (\"NEC WEEKLY AWARDS PRESENTED BY INFLUXER\") — sell the franchise, not a banner."
      },
      {
        "tag": "story",
        "text": "Keep a plain, filterable Story Archives table (Posted / Headline / Category, seasons back to 1997) as the news pillar — cheap, deep, and search-friendly."
      }
    ]
  },
  {
    "id": 77,
    "name": "Ohio Valley",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 8,
    "domain": "ovcsports.com",
    "heroVerdict": "score-led",
    "tickets": "light — per-game \"Tickets\" links to the school's tickets site + a rotating FCS championship ad",
    "streaming": "named only \"ESPN+\" — white \"ESPN+\" button in the header + \"The OVC on ESPN+\" in Quick Links",
    "shop": "absent — searches for \"Shop\", \"Fantasy\", \"Membership\" return nothing",
    "fantasy": "absent",
    "social": "4 icons in the maroon nav + \"Follow Us:\" footer; no social wall",
    "heroCopy": "OVC Women's Basketball Report - December 1",
    "cms": "SIDEARM",
    "breakage": "Site search returns 0 results for \"Championships\"; score-strip labels garbled (\"Houston Christian Men's Basketball versus Houston Christian\"); Newsletter and Countdown regions render as headings only",
    "steals": [
      {
        "tag": "story",
        "text": "Put the live score strip above the nav, not below the hero, so scores are the first thing a returning fan sees."
      },
      {
        "tag": "story",
        "text": "Lead the homepage with a full-bleed, image-first news triptych whose headline sits below the image — let the photo do the selling."
      },
      {
        "tag": "story",
        "text": "Publish same-day \"Report — [date]\" roundups plus dated \"Recap — [date]\" stories, timestamped in relative time (\"an hour ago\", \"6 hours ago\")."
      },
      {
        "tag": "story",
        "text": "Run a \"Players of the Week\" story in every sport on the same day, with a shared triptych image, to manufacture a weekly star moment."
      }
    ]
  },
  {
    "id": 78,
    "name": "Pac-12",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 4,
    "domain": "pac-12.com",
    "heroVerdict": "story-led",
    "tickets": "zero on homepage",
    "streaming": "none named on homepage",
    "shop": "external Shopify store",
    "fantasy": "absent",
    "social": "header + footer icons + right-rail FOLLOW block",
    "heroCopy": "Players of the Week",
    "cms": "SIDEARM",
    "breakage": "Main-nav buttons don't open on mouse click, only keyboard Enter; Promo region empty",
    "steals": [
      {
        "tag": "story",
        "text": "Lead with Players of the Week as a star-led hero with named players and photos"
      },
      {
        "tag": "commercial",
        "text": "A dedicated NIL section in the shop (\"SUPPORT PAC-12 ATHLETES\")"
      },
      {
        "tag": "social",
        "text": "A \"SPOTTED IN THE STANDS\" UGC wall of fan photos in the shop"
      },
      {
        "tag": "social",
        "text": "Put social in three places (header, right rail, footer) with no feed to maintain"
      }
    ]
  },
  {
    "id": 79,
    "name": "Patriot League",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 9,
    "domain": "patriotleague.org",
    "heroVerdict": "story-led",
    "tickets": "absent — none anywhere; championships sell tickets per event",
    "streaming": "ESPN+ (rotating \"WATCH PATRIOT LEAGUE ON ESPN+\" banner + TV column)",
    "shop": "blocked — BSN Sideline shop behind a Cloudflare Turnstile loop that never clears",
    "fantasy": "absent",
    "social": "mid-page Instagram/Twitter/Facebook section — headings and follow tiles load, feed area renders blank",
    "heroCopy": "PATRIOT LEAGUE WOMEN'S BASKETBALL PLAYERS OF THE WEEK ANNOUNCED (11.30.26)",
    "cms": "SIDEARM",
    "breakage": "BSN Sideline shop Cloudflare-blocked; social feed area blank; nav dropdown stays open and covers the hero tabs",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the hero with a weekly awards franchise — Players of the Week as the hero story, not a generic game photo."
      },
      {
        "tag": "story",
        "text": "Make the hero a three-tab panel (Headlines / Schedules-Results / Standings) so one hero slot serves news, scores and tables."
      },
      {
        "tag": "story",
        "text": "Run a dated weekly franchise headline format — \"PLAYERS OF THE WEEK ANNOUNCED (11.30.26)\" — refreshed every Monday."
      },
      {
        "tag": "promotion",
        "text": "Lead the schedule tab with Recent Results first, then Upcoming Events, so returning fans see outcomes before fixtures."
      }
    ]
  },
  {
    "id": 80,
    "name": "SEC",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-11-30",
    "wave": 1,
    "domain": "secsports.com",
    "heroVerdict": "gameday-live",
    "tickets": "light — nav + header icon; no hero CTA, no prices",
    "streaming": "SEC Network/ESPN per game",
    "shop": "external Fanatics store (secstore.com)",
    "fantasy": "absent",
    "social": "none at all",
    "heroCopy": "Georgia, Texas set for rematch in 35th and final SEC Football Championship Game",
    "cms": "WMT Digital",
    "breakage": "Scores page first loads essentially blank",
    "steals": [
      {
        "tag": "story",
        "text": "Lead every big week with one championship/rematch story in a 3-slide hero and repeat it as News-page hero"
      },
      {
        "tag": "feature",
        "text": "Persistent score strip above header on every page, with sport selector + \"Full Scoreboard\" button"
      },
      {
        "tag": "video",
        "text": "Circular-thumbnail video rail at very top of homepage, mixing \"NEW\" highlights with personality clips"
      },
      {
        "tag": "feature",
        "text": "Ticket Office lists every championship with date, venue, exact buying route, plus future-dates table"
      }
    ]
  },
  {
    "id": 81,
    "name": "Southern",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 9,
    "domain": "soconsports.com",
    "heroVerdict": "star-led",
    "tickets": "light — header Tickets pill → Vivenu event tiles with no prices as text",
    "streaming": "named per game, almost always ESPN+; no Watch hub",
    "shop": "external First Team Sports store soconstore.itemorder.com (champion tees flat $25, range $20–$42)",
    "fantasy": "absent",
    "social": "left-column \"SOCIAL ZONE\" embedded Instagram feed — the only homepage social anywhere",
    "heroCopy": "SOCON WOMEN'S BASKETBALL PLAYER OF THE WEEK ANNOUNCED",
    "cms": "SIDEARM",
    "breakage": "Score-strip data errors (\"Charleston Southern Men's Basketball versus Charleston Southern\"); RECENT CHAMPIONS carousel still shows only spring 2026 champions; hero images render as blank blue/grey rectangles on first load",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a weekly player-of-the-week hero, not a score — a star's face, a \"PLAYER OF THE WEEK\" graphic, and a one-line award citation."
      },
      {
        "tag": "promotion",
        "text": "Sell the weekly award to a sponsor and put the sponsor's name inside the hero graphic and headline (\"presented by Ingles\") — the award becomes inventory, not just content."
      },
      {
        "tag": "story",
        "text": "Run an \"On This Date\" history card in the social column (e.g. \"NOVEMBER 29, 1980 — Ronnie Carr made the first three-pointer in college basketball history\") to fill dead days with evergreen heritage."
      },
      {
        "tag": "social",
        "text": "Give Instagram a named, left-rail \"Social Zone\" with a \"Load More\" button instead of footer icons — social becomes a content column, not a link farm."
      }
    ]
  },
  {
    "id": 82,
    "name": "Southland",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 9,
    "domain": "southland.org",
    "heroVerdict": "story-led",
    "tickets": "absent — none anywhere; Vivenu only as a promo ad",
    "streaming": "ESPN+ / YouTube / International Broadcasts per game",
    "shop": "absent — none anywhere",
    "fantasy": "absent",
    "social": "right-rail \"Social Media\" module, 5 icons, no feed",
    "heroCopy": "Southland Announces 2026 Football All-Conference and Superlative Awards",
    "cms": "SIDEARM",
    "breakage": "Lead story 7 days stale while the Dec. 1 Player of the Week story sits unfeatured in the archives; archives Sports filter contains a bogus \"Android\" option; scoreboard media-expand buttons inconsistent",
    "steals": [
      {
        "tag": "story",
        "text": "Lead with an awards story as the hero — \"Southland Announces 2026 Football All-Conference and Superlative Awards\" as a full-width photo-collage hero, not a press-release link."
      },
      {
        "tag": "story",
        "text": "Run a weekly-awards headline franchise (\"…Named SLC Men's Basketball Player of the Week\", \"Season's Final Weekly Football Awards\") to manufacture a fresh star story every week."
      },
      {
        "tag": "story",
        "text": "Use a \"Three Selections in FCS Playoffs For Second Straight Season\" style proof-point headline to turn a selection announcement into a brand story."
      },
      {
        "tag": "promotion",
        "text": "Put the scoreboard in a persistent left rail with Events/Results tabs and school + sport filters, so the next game is always one glance away."
      }
    ]
  },
  {
    "id": 83,
    "name": "SWAC",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 9,
    "domain": "swac.org",
    "heroVerdict": "story-led",
    "tickets": "light — one per-event \"Buy tickets\" link + a Hall of Fame ticket story",
    "streaming": "SWAC TV + ESPN + HBCU GO + SWAC Digital Network",
    "shop": "outsourced entirely to Academy Sports HBCU category (318 items)",
    "fantasy": "absent",
    "social": "none on the homepage — no icons, links or feed anywhere; social lives only in the Fan Zone menu",
    "heroCopy": "SWAC ANNOUNCES FOOTBALL POSTSEASON INDIVIDUAL AWARDS",
    "cms": "SIDEARM",
    "breakage": "First visit lands on a full-screen championship splash gate; composite schedule lists \"Nov 29 Alabama A&M vs Alabama A&M 41-109\"; empty \"Countdown\" heading with no countdown",
    "steals": [
      {
        "tag": "story",
        "text": "Run the homepage as a 5-slide story carousel with previous/next/Pause and a same-day lead story (Dec 1 awards) — fresh news as the hero."
      },
      {
        "tag": "story",
        "text": "Keep an older brand story (Sep 17 SWAC TV FAST launch) in the hero rotation to keep a strategic announcement visible for ~10 weeks."
      },
      {
        "tag": "story",
        "text": "Use award announcements as same-day hero content (All-SWAC 11.30, Individual Awards 12.01, back-to-back)."
      },
      {
        "tag": "promotion",
        "text": "Gate the whole site once with a championship splash (date, time, TV, venue, matchup, \"Continue to Home\") — every visit becomes a championship ad."
      }
    ]
  },
  {
    "id": 84,
    "name": "Summit League",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 9,
    "domain": "thesummitleague.org",
    "heroVerdict": "score-led",
    "tickets": "priced — the wave's only priced tickets landing page, all-session from $134+ (top offer is the already-over 2026 Volleyball Championship)",
    "streaming": "branded \"Summit League Network\", powered by Midco Sports Plus",
    "shop": "absent — shop is a single 2022 merchandise story page",
    "fantasy": "absent — Fan Rewards app (FanMaker, points for check-ins/trivia) is the closest offer",
    "social": "header icons + a Social block that renders as an empty white rectangle",
    "heroCopy": "Kansas City's Smith named #SummitMBB Peak Performer for week four",
    "cms": "SIDEARM",
    "breakage": "No hero at all — the page opens on a Schedule | Headlines | Standings dashboard; tickets page lives at a reused Jan. 24, 2023 swimming URL and calls the over event \"2027\"; typo \"LIke Us\"",
    "steals": [
      {
        "tag": "story",
        "text": "Lead with a three-column live dashboard (Schedule | Headlines | Standings) instead of a hero story — the score is the homepage."
      },
      {
        "tag": "story",
        "text": "Date-tabbed schedule widget (Nov 29–Dec 5) with Final / upcoming in one column, so yesterday and tomorrow sit together."
      },
      {
        "tag": "story",
        "text": "Weekly-notebook franchise naming: \"#SummitMBB Weekly Notes: Week 4 Edition\" / \"#SummitMSOC Weekly Notebook: NCAA Tournament R3 Edition\" — a repeatable, numbered weekly note per sport."
      },
      {
        "tag": "story",
        "text": "\"Peak Performer\" weekly award headline format (\"Kansas City's Smith named #SummitMBB Peak Performer for week four\") as the daily star vehicle."
      }
    ]
  },
  {
    "id": 85,
    "name": "Sun Belt",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 7,
    "domain": "sunbeltsports.org",
    "heroVerdict": "story-led",
    "tickets": "light — one icon-only Buy tickets link in one schedule card; championship tickets via host school's eVenue",
    "streaming": "per-game Live video icons; TV: ESPN+ in Composite Schedule Links column",
    "shop": "external Inksoft store ($15.00–$76.50)",
    "fantasy": "absent",
    "social": "mid-page + footer — Stay Connected row, all counts read \"0\"",
    "heroCopy": "Sun Belt Stories",
    "cms": "SIDEARM",
    "breakage": "Homepage \"FULL STANDINGS\" link lands on sorry.ashx; \"Stay Connected\" social counts all read \"0\"; Headlines module 7 days stale",
    "steals": [
      {
        "tag": "story",
        "text": "Run the whole homepage news product as one auto-rotating Stories carousel with counter, progress line and pause"
      },
      {
        "tag": "feature",
        "text": "One composite schedule strip with date tabs and per-game Live video icons"
      },
      {
        "tag": "feature",
        "text": "Per-sport standings/stats pages with a season selector back to 2021"
      },
      {
        "tag": "commercial",
        "text": "Route championship tickets to the host school's eVenue while the conference keeps the link"
      },
      {
        "tag": "commercial",
        "text": "An external Inksoft shop with a plain price range and an explicit \"all sales are final\" policy"
      }
    ]
  },
  {
    "id": 86,
    "name": "United Athletic",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 9,
    "domain": "uacsports.com",
    "heroVerdict": "no single hero",
    "tickets": "absent — none anywhere; Vivenu only as a footer sponsor",
    "streaming": "ESPN+ + Unisun Sports header logos (ESPN+ logo is a dead \"#\" link)",
    "shop": "external Shopify-style store uacchampgear.com (championship tees $35, hoodies $45–$55, hat $30)",
    "fantasy": "absent",
    "social": "header-only X + Instagram icons beside the broadcast logos; no feed, follow count or share prompt",
    "heroCopy": "UNITED ATHLETIC CONFERENCE ANNOUNCES 2027 FOOTBALL SCHEDULE",
    "cms": "SIDEARM",
    "breakage": "No hero at all — the \"Promo\" region under the header is empty; ESPN+ header logo links to \"#\"; stale WAC branding lingers (\"2026 #WACVegas WBB Championship\"); wacsports.com redirects to uacsports.com",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a dated, news-first lead story and a 4-story rail — fresh daily news (two items dated today) does the work a hero would do."
      },
      {
        "tag": "story",
        "text": "Publish a forward-looking schedule announcement as the lead story (\"2027 Football Schedule\" announced Dec 1) to make routine admin news feel like an event."
      },
      {
        "tag": "story",
        "text": "Run short weekly cadence franchises: weekly awards (Nov 30 basketball awards naming four schools) and dated MBB/WBB previews (\"NOV. 27 - DEC. 2\")."
      },
      {
        "tag": "story",
        "text": "Turn a playoff upset into the #3 homepage story (\"AUSTIN PEAY TAKES DOWN #13 ILLINOIS STATE IN 2026 FCS PLAYOFFS FIRST ROUND\") — ranking + upset in one headline."
      }
    ]
  },
  {
    "id": 87,
    "name": "West Coast",
    "group": "college",
    "subgroup": "D-I",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 7,
    "domain": "wccsports.com",
    "heroVerdict": "score-led",
    "tickets": "light — single unlabelled nav icon to Tickets.com, no prices",
    "streaming": "ESPN+ for US viewers; on-site /watch geo-blocks US viewers",
    "shop": "external Shopify store wccchampgear.com",
    "fantasy": "absent",
    "social": "embedded feed — SOCIAL section renders empty (heading + one Instagram Follow Us link only)",
    "heroCopy": "THE COAST",
    "cms": "SIDEARM",
    "breakage": "Member-strip links labelled \"test\" (4 of 10) and hero image links to the sponsor, not the story; SOCIAL section renders empty; /watch geo-blocks US viewers",
    "steals": [
      {
        "tag": "feature",
        "text": "Lead the homepage with a full-width Scoreboard strip, scores before any story"
      },
      {
        "tag": "feature",
        "text": "A centre story column (\"THE COAST\") as the editorial spine under the scoreboard"
      },
      {
        "tag": "video",
        "text": "An interview series (\"WCC INSIDER\") inside news lists as the fresh video product, instead of a stale FEATURED VIDEOS rail"
      },
      {
        "tag": "feature",
        "text": "Split Watch by audience: an on-site platform for international viewers, ESPN+ for US viewers — and say so on the page"
      }
    ]
  },
  {
    "id": 88,
    "name": "California Collegiate (CCAA)",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 9,
    "domain": "goccaa.org",
    "heroVerdict": "story-led",
    "tickets": "light — Fan Zone Ticketing → Vivenu championships shop with only two already-over events",
    "streaming": "\"CCAA SPORTS STREAM HERE\" — FloCollege network, 1,200+ games, SIGN UP-heavy, no price on the landing",
    "shop": "external Athletic Solutions store (tees $26.99, crewnecks $52.99–$58.99, premium $96.99)",
    "fantasy": "absent",
    "social": "header black-pill icon set (Facebook, X, Instagram, YouTube); no feed, follow counts or social section",
    "heroCopy": "CAL POLY HUMBOLDT'S CHASE HENDERSON NAMED FLOCOLLEGE/CCAA PLAYER OF THE WEEK",
    "cms": "SIDEARM",
    "breakage": "Story date labels read \"Dec 1, 2025\" on stories the archives date 2026; Vivenu championships shop lists only two already-over events; first paint is a solid-blue splash with a blank white hero",
    "steals": [
      {
        "tag": "story",
        "text": "Rotating hero carousel that leads with a Player of the Week award story, not a score — hero as weekly honours vehicle."
      },
      {
        "tag": "story",
        "text": "Same-day awards cadence — 4 stories dated Dec 1, 2026 (Player of the Week, All-Region, Academic All-District) published the same day."
      },
      {
        "tag": "story",
        "text": "\"Athletes of the Week\" as a permanent homepage section with two cards (one men's, one women's sport)."
      },
      {
        "tag": "story",
        "text": "Story Archives with a \"What are you Looking for?\" search + Filter and 20-stories-per-page pagination."
      }
    ]
  },
  {
    "id": 89,
    "name": "Central Atlantic (CACC)",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 9,
    "domain": "caccathletics.org",
    "heroVerdict": "story-led",
    "tickets": "absent — no ticket CTA, page, pricing or promo; only Hometown Ticketing/TicketSmarter sponsor logos",
    "streaming": "named \"CACC Network\" — white pill button in the header; external Hudl TV site caccnetwork.com",
    "shop": "external Athletic Solutions storefront (18 sport tiles, blank imagery, no prices above the fold)",
    "fantasy": "absent",
    "social": "header + footer icon sets (Instagram, Facebook, X, YouTube); no embedded feed, handle text or share buttons",
    "heroCopy": "CACC Women's Basketball Weekly Awards - Nov. 30, 2026",
    "cms": "SIDEARM",
    "breakage": "\"Around The Conference\" has 8 links reading \"There is currently no headline available.\"; homepage vs Network times disagree (5:00 PM vs 3:45/4:45 pm EST); hero-area video reads \"Unable to play media.\"",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a weekly-awards hero that names and pictures the winners (Player / Rookie / Co-Defensive Player + Honor Roll) instead of a generic brand image."
      },
      {
        "tag": "story",
        "text": "Give the hero graphic a big in-image date stamp (\"NOVEMBER 30, 2026\") so freshness is visible without reading the caption."
      },
      {
        "tag": "story",
        "text": "Run the same awards story as three carousel slides (women's basketball, men's basketball, women's bowling) plus three thumbnails below the hero, so one newsroom asset fills the whole hero zone."
      },
      {
        "tag": "story",
        "text": "Use an \"Around The Conference\" right rail that aggregates member-school headlines with school logos, so the league homepage is fed by its members."
      }
    ]
  },
  {
    "id": 90,
    "name": "Central Intercollegiate (CIAA)",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 9,
    "domain": "theciaa.com",
    "heroVerdict": "story-led",
    "tickets": "light — small icon links in event cards + per-championship Ticketmaster links",
    "streaming": "main-nav \"WATCH\" — CIAA Sports Network (YouTube, Twitch.tv); watch destination theciaasn.com refuses HTTPS",
    "shop": "closed — shoptheciaa.merchorders.com reads only \"Site Closed\"",
    "fantasy": "absent",
    "social": "top-bar icons (Facebook, X, Instagram, YouTube) + mid-page Social Zone with YouTube embeds (\"CIAA TV\", 2.6K subscribers); no X/Facebook/Instagram feed",
    "heroCopy": "1912 — Honor the Legacy. Invest in the Future.",
    "cms": "SIDEARM",
    "breakage": "Empty \"Countdown\" heading with no countdown; championship carousel tiles render as blank white cards; shop \"Site Closed\"; watch destination insecure (refuses HTTPS)",
    "steals": [
      {
        "tag": "story",
        "text": "Rotating 8-slide hero mixing championship results, awards, weekly honors and a giving campaign, with a dated \"12.01.26\"-style dateline on each slide."
      },
      {
        "tag": "commercial",
        "text": "Make the first hero slide of the day a Giving Tuesday / anniversary fundraising ask (\"Honor the Legacy. Invest in the Future.\"), not a game story."
      },
      {
        "tag": "story",
        "text": "Pair the hero with a narrow NEWS rail of 5 truncated headlines + \"LOAD MORE\" instead of a second story grid."
      },
      {
        "tag": "feature",
        "text": "Put EVENTS / STANDINGS / RESULTS as one tab bar directly under the hero, so scores, standings and fixtures share one strip."
      }
    ]
  },
  {
    "id": 91,
    "name": "Conference Carolinas",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 9,
    "domain": "conferencecarolinas.com",
    "heroVerdict": "story-led",
    "tickets": "broken — \"Online Ticketing\" page is an empty heading + broken-image icon (2020 URL); only live route is the sibling HomeTown Ticketing link",
    "streaming": "named \"Conference Carolinas Digital Network\" (conferencecarolinasdn.com) + \"Video\" link per game on the Scoreboard",
    "shop": "absent — none anywhere; only a 2015 store-launch story",
    "fantasy": "absent",
    "social": "right-rail \"Follow Us\" module, 4 icons, no feed",
    "heroCopy": "Conference Carolinas Monday Weekly Award Winners",
    "cms": "SIDEARM",
    "breakage": "Championship Tickets page effectively empty (heading + broken-image icon); central Stories/hero area rendered blank for a time on first load (54 images pending)",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a dated weekly-awards roundup (\"Monday Weekly Award Winners\") instead of a generic hero — it refreshes itself every week and names players."
      },
      {
        "tag": "story",
        "text": "Run a \"Featured Athletes\" rail of Player / Defensive Player of the Week cards with headshot, school, and award label, and let one star legitimately take two cards."
      },
      {
        "tag": "story",
        "text": "Use all-caps, exclamatory playoff headlines (\"SURVIVE AND ADVANCE! Braves Through To Third Round…\") as the emotional peak of the story list."
      },
      {
        "tag": "story",
        "text": "Publish a short, dated weekly release per sport (\"Football Weekly Release - Week 13\") on a fixed weekday cadence."
      }
    ]
  },
  {
    "id": 92,
    "name": "East Coast",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 10,
    "domain": "eccsports.org",
    "heroVerdict": "story-led",
    "tickets": "absent — the word \"Tickets\" does not appear on the homepage",
    "streaming": "no \"Watch\" button on the homepage; FloCollege is the streaming partner",
    "shop": "external Athletic Solutions store (eccsports.athsolutions.shop) — homepage shows zero products or prices",
    "fantasy": "absent",
    "social": "\"Social Media\" section is an empty white box",
    "heroCopy": "ECC SAAC Announces Conference-Wide Fall Drive Initiative from Nov. 30-Dec. 6",
    "cms": "SIDEARM",
    "breakage": "\"Social Media\" feed loads empty; shop homepage has zero products or prices; composite schedule defaults to Oct. 2; footer reads \"NCAA Divison 2\"",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with one big story, not a carousel."
      },
      {
        "tag": "story",
        "text": "Put a community/cause story in the hero slot (SAAC Fall Drive, Nov 30–Dec 6)."
      },
      {
        "tag": "story",
        "text": "Use a dated weekly-report franchise as the recurring top-right rail (Women's/Men's Basketball Weekly Report – November 30)."
      },
      {
        "tag": "story",
        "text": "Name a single player in a headline to carry star promotion (\"Mercy's Grace Dilena Headlines…\")."
      }
    ]
  },
  {
    "id": 93,
    "name": "Great American",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 10,
    "domain": "greatamericanconference.com",
    "heroVerdict": "story-led",
    "tickets": "buried — TICKETS nav dropdown with one item, \"HomeTown Tickets\", that did not navigate",
    "streaming": "header \"GAC Sports Network\" logo/button → gacsportsnetwork.com (Hudl TV)",
    "shop": "blocked — STORE in the main nav links to a BSN Sideline store behind Cloudflare Turnstile",
    "fantasy": "absent",
    "social": "tabbed Facebook/Twitter/Instagram panel (embedded Facebook feed contains repeated blank posts)",
    "heroCopy": "No. 2 Harding Mounts Comeback, Advances to Super Region 4 Championship Game",
    "cms": "SIDEARM",
    "breakage": "Standings filter defaults to \"2019 GAC MEN'S TENNIS STANDINGS\"; BSN Sideline shop Cloudflare-blocked; \"The GAC\" tab panel is empty",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a 6-slide story carousel, not a scoreboard — newest story first, dated by sport and day."
      },
      {
        "tag": "story",
        "text": "Rotate Players of the Week into the hero as named, school-tagged slides (Offensive/Defensive) instead of burying awards in a news list."
      },
      {
        "tag": "story",
        "text": "Use one trophy/award story (Harlon Hill nominees) as a hero slide to make an individual honor feel like a league event."
      },
      {
        "tag": "story",
        "text": "Put a single championship-hub page in the main nav that states the whole season in one line (\"10 championship events … for 14 of its 15 sports\") and lists every event with date, host and venue."
      }
    ]
  },
  {
    "id": 94,
    "name": "GLIAC",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 10,
    "domain": "gliac.org",
    "heroVerdict": "brand",
    "tickets": "light — top-nav word-link to TicketSmarter; per-game \"Tickets\" links go to the host school",
    "streaming": "branded \"FloCollege\" (\"FLO|COLLEGE\") in the top nav, linking to flosports.link/GLIAC",
    "shop": "absent — none in nav, homepage or footer",
    "fantasy": "absent",
    "social": "embedded feed in the left rail under \"SOCIAL MEDIA\" (Instagram/Facebook toggles, \"@gliacsports\", \"Load More Posts\"); no X, YouTube or TikTok",
    "heroCopy": "60 NATIONAL CHAMPIONSHIPS",
    "cms": "SIDEARM",
    "breakage": "Standings tab defaults to \"2025-26 Men's Tennis Standings\" on the men's basketball page while the page says \"There are no current standings for this sport\"; championships video block is \"FILM COMING SOON\"; Top Stories area renders blank on first load",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a weekly awards franchise (\"Players of the Week\") instead of a single match report — it refreshes every week and names multiple schools."
      },
      {
        "tag": "story",
        "text": "Stack two brand promos above the news (\"60 NATIONAL CHAMPIONSHIPS\" + \"2026-27 CHAMPIONSHIPS\") so heritage and the current season share the first screen."
      },
      {
        "tag": "story",
        "text": "Put an All-Conference team announcement and a national-poll story in the same Top Stories row as the weekly awards — awards, not results, are the news engine."
      },
      {
        "tag": "promotion",
        "text": "Give the whole left rail to a results/events calendar that runs the full height of the homepage, so scores are always visible without a top strip."
      }
    ]
  },
  {
    "id": 95,
    "name": "Great Lakes Valley (GLVC)",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 10,
    "domain": "glvcsports.com",
    "heroVerdict": "story-led",
    "tickets": "buried — FAN ZONE menu + a Hudl Tickets partner story; no ticket CTA, promo or pricing on the homepage",
    "streaming": "branded \"GLVC Sports Network\" (GLVCSN) everywhere; no \"Watch\" item in the main nav",
    "shop": "external Primo Designs store (shop.primodesigns.net/glvc; District Made Ladies Perfect Tri Crew Tee $25.00)",
    "fantasy": "absent",
    "social": "\"Social Wall\" band renders zero posts",
    "heroCopy": "Roach, UMSL Sweep Weekly Men's Basketball Awards",
    "cms": "SIDEARM",
    "breakage": "\"Social Wall\" loads with zero posts; standings default to 2026 baseball; footer reads \"© 2026132969\" and labels an image \"NCAA Division Three\" for a D-II league; hero carousel images blank on first load",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a rotating story carousel whose lead changes daily, with pause/prev/next controls and a short story rail beneath it."
      },
      {
        "tag": "story",
        "text": "Date-stamp every story card (\"Women's Volleyball | December 1\") so freshness is visible at a glance."
      },
      {
        "tag": "story",
        "text": "Publish a same-day \"Players of the Week\" story in every in-season sport as a repeatable star-making slot."
      },
      {
        "tag": "story",
        "text": "Keep a paginated, filterable story archive (search + school + sport + season back to 2006) — 4,125 stories deep."
      }
    ]
  },
  {
    "id": 96,
    "name": "Great Midwest",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 10,
    "domain": "greatmidwestsports.com",
    "heroVerdict": "story-led",
    "tickets": "buried — \"Event Tickets\" in the Championships menu → Hudl embed",
    "streaming": "top-right \"WATCH ON FLO|COLLEGE\" logo + white \"Watch Now\" button → go.flocollege.com/partner/g-mac",
    "shop": "absent — only a Dec. 31, 2015 store-launch story in search",
    "fantasy": "absent",
    "social": "header icons (Instagram, Facebook, X) beside the FloCollege logo; footer repeats them + YouTube; no embedded feed",
    "heroCopy": "G-MAC Men's Basketball: Week 3 Recap",
    "cms": "SIDEARM",
    "breakage": "Homepage and /archives.aspx first render as a blank page of grey skeleton placeholders; championship date typo \"3/5/37\"; bare /standings.aspx redirects to sorry.ashx",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a dated weekly recap story (\"Week 3 Recap\") instead of a brand banner, so the hero is always fresh."
      },
      {
        "tag": "story",
        "text": "Put All-Region / awards honours stories in the hero-adjacent slots to turn a press release into player promotion."
      },
      {
        "tag": "story",
        "text": "Run a ranked-team headline in all caps (\"WALSH MEN'S BASKETBALL KEEPS RISING, RANKED 7TH IN THE COUNTRY\") as a free hype slot."
      },
      {
        "tag": "story",
        "text": "Keep a plain, filterable Story Archives table (Search / School / Sport / Season back to 2012) as the evergreen news hub."
      }
    ]
  },
  {
    "id": 97,
    "name": "Great Northwest (GNAC)",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 10,
    "domain": "gnacsports.com",
    "heroVerdict": "story-led",
    "tickets": "light — plain \"Tickets\" text link in Quick Links to a 2024-dated page; HomeTown Ticketing iframe \"refused to connect\"",
    "streaming": "called \"GNAC Network\" / \"Watch The GNAC Network\"; no Watch button in the header nav",
    "shop": "absent — only sponsor logos (Game One, adidas, Barnes & Noble College) and a Sep. 16, 2026 store story",
    "fantasy": "absent",
    "social": "\"Follow GNAC\" in the left rail — four icon-only links, no handles, text or embedded feed",
    "heroCopy": "Nighthawk women ride 2 wins into a home matchup with their rival",
    "cms": "SIDEARM",
    "breakage": "\"Championship Central\" renders as three blank rectangles; HomeTown Ticketing iframe refused to connect; composite schedule defaults to Oct. 2; typo \"Ellensurg, WA\"",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with one big team story and photo instead of a rotating hero carousel; GNAC's lead is \"Nighthawk women ride 2 wins into a home matchup with their rival.\""
      },
      {
        "tag": "story",
        "text": "Pair the lead story with exactly three smaller dated story cards plus two text-only items — a compact 1+3+2 news block."
      },
      {
        "tag": "feature",
        "text": "Put a full-width, filterable scoreboard strip directly under the nav and above the hero, with prev/next arrows and a calendar-icon link to the composite schedule."
      },
      {
        "tag": "feature",
        "text": "Give every scoreboard game an expand control that reveals its media links (GNAC shows a Boxscore link; add Video/Stats/Recap where available)."
      }
    ]
  },
  {
    "id": 98,
    "name": "Gulf South",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 10,
    "domain": "gscsports.org",
    "heroVerdict": "story-led",
    "tickets": "light — \"Buy tickets\" pills on some home games inside the EVENTS panel",
    "streaming": "FloCollege logo link in the main nav (go.flocollege.com/partner/gsc, \"600+ Gulf South games\"); no \"Watch\" word on the homepage",
    "shop": "external Athletic Solutions store (gscsports.athsolutions.shop; tees $34.99, hoodies $59.99–$96.99, free shipping over $150)",
    "fantasy": "absent",
    "social": "vertical Facebook/Instagram/X/YouTube icon column down the left edge of the hero + SOCIAL MEDIA section with ALL/INSTAGRAM filters and 4 embedded posts",
    "heroCopy": "GSC Women's Basketball Weekly Awards: Dec. 1",
    "cms": "SIDEARM",
    "breakage": "Standings default to out-of-season 2026 baseball in December; AROUND THE LEAGUE shows 11 school links reading \"There is currently no headline available.\"; social feed duplicates the Nov. 24 weekly-awards post",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a rotating Top Stories hero of weekly awards/recaps, dated the same day, with Pause and dot navigation."
      },
      {
        "tag": "story",
        "text": "Put a \"More Headlines\" red button directly under the hero to funnel to a searchable Story Archives page."
      },
      {
        "tag": "story",
        "text": "Publish a same-day Weekly Awards story per sport, with a named sponsor in the deck (\"presented by Athletic Solutions\")."
      },
      {
        "tag": "story",
        "text": "Run an \"Around the League\" strip giving every member school one headline slot — but only if the feed is populated (GSC's is empty)."
      }
    ]
  },
  {
    "id": 99,
    "name": "Lone Star",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 10,
    "domain": "lonestarconference.org",
    "heroVerdict": "brand",
    "tickets": "light — per-game \"Buy Tickets\" links to the schools",
    "streaming": "branded \"FloCollege\" everywhere, never \"Watch\" as a standalone product",
    "shop": "external Athletic Solutions store (golsc.athsolutions.shop; \"LSC CHAMPIONSHIP APPAREL\")",
    "fantasy": "absent",
    "social": "\"Social Media\" heading with no feed under it",
    "heroCopy": "LSC Indoor Track and Field Athletes to Watch lists announced",
    "cms": "SIDEARM",
    "breakage": "/news 404s; \"Social Media\" heading has no feed under it; three TRENDING boxes empty; hero a white box for roughly a minute on first load",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the hero with a logo-led brand graphic tied to a dated editorial list (\"Athletes to Watch\") instead of a score or ticket pitch."
      },
      {
        "tag": "story",
        "text": "Run a rotating hero of 5 story slides so one slot covers multiple sports without a headline dump."
      },
      {
        "tag": "story",
        "text": "Make \"Players of the Week\" a weekly graphic-led release franchise for every sport (WBB/MBB Week 4 model)."
      },
      {
        "tag": "story",
        "text": "Keep a 9-story \"Top Stories\" list as the homepage's main editorial engine, mixing releases, results stories, and individual-title stories."
      }
    ]
  },
  {
    "id": 100,
    "name": "Mid-America (MIAA)",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 10,
    "domain": "themiaa.com",
    "heroVerdict": "star-led",
    "tickets": "light — per-game links hidden behind scoreboard toggles",
    "streaming": "no \"Watch\" button on the homepage; \"MIAA Network\" is the Hudl TV streaming home",
    "shop": "blocked — \"MIAA Store\" in the Fan Zone menu links to a BSN Sideline store behind Cloudflare Turnstile",
    "fantasy": "absent",
    "social": "\"Connect\" region under Top Stories with text-plus-icon links (Facebook, Twitter, Instagram, YouTube)",
    "heroCopy": "Washburn's Bachelor Claims Second MIAA Men's Basketball Athlete of the Week Honor",
    "cms": "SIDEARM",
    "breakage": "Two literal \"Optional Link +\" placeholder links on a scoreboard card; sport pages default standings to 2026 baseball; BSN Sideline shop Cloudflare-blocked; TRENDING box empty",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a rotating Athlete of the Week award hero: big award graphic (season, award, name, school, class, position) plus the story headline and date."
      },
      {
        "tag": "story",
        "text": "Run the same award-hero template across sports (men's basketball, women's basketball, wrestling) so the hero refreshes weekly without new creative."
      },
      {
        "tag": "story",
        "text": "Put 3 dated secondary stories under the hero with sport eyebrow labels (FOOTBALL / WRESTLING) and short dates (11.30.26)."
      },
      {
        "tag": "story",
        "text": "Give the weekly-award stories a second life as the newest items in the story archive the next day."
      }
    ]
  },
  {
    "id": 101,
    "name": "Mountain East",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-01",
    "wave": 10,
    "domain": "mountaineast.org",
    "heroVerdict": "story-led",
    "tickets": "absent — only a Hometown logo in the footer sponsor row",
    "streaming": "own platform \"MOUNTAINEAST.TV\" — \"WATCH LIVE OR REPLAY GAMES\"; Monthly Pass $9.99/mo vs free Basic Pass",
    "shop": "external Inksoft store (stores.inksoft.com/mountain_east; Under Armour polos $67, quarter-zips $70–$95, backpack $109)",
    "fantasy": "absent",
    "social": "four icon-only links in the header (X, Facebook, Instagram, YouTube), repeated in the footer; no embedded feed",
    "heroCopy": "Nine MEC Women's Soccer Players Named to 2026 D2CCA All-Atlantic Region Team",
    "cms": "SIDEARM",
    "breakage": "Scoreboard shows \"There are no events to display for this date range\" even though the homepage strip lists five Dec. 2 games in that range; hero carousel and scoreboard strip blank white for ~10 seconds on first load",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with an awards/recognition story (\"Nine MEC Women's Soccer Players Named to 2026 D2CCA All-Atlantic Region Team\") instead of a game recap — earned media as the hero."
      },
      {
        "tag": "story",
        "text": "Run a 5-slide auto-rotating Top Stories hero with Pause and prev/next controls, backed by a 6-card story grid, all dated within the last 8 days."
      },
      {
        "tag": "feature",
        "text": "Pin a 5-game scoreboard strip directly under the nav, above the hero, so scores/schedules outrank the hero."
      },
      {
        "tag": "feature",
        "text": "Give every scoreboard-strip game a toggle revealing Box Score / Watch / Listen / Stats links instead of sending users to a separate page."
      }
    ]
  },
  {
    "id": 102,
    "name": "Northeast-10",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-02",
    "wave": 11,
    "domain": "northeast10.org",
    "heroVerdict": "story-led",
    "tickets": "absent — no ticket sales, pricing or Tickets link anywhere; championships are streamed, not ticketed",
    "streaming": "NE10 NOW on FloSports — $9.99 with an NE10 member .edu email / $19.99 monthly (from a 2024 FAQ PDF, possibly stale)",
    "shop": "live — Athletic Solutions NIL store, prices shown (Classic Tee $34.99, Classic Hoodie $59.99); part of proceeds go to the NE10",
    "fantasy": "absent",
    "social": "STAY CONNECTED embedded feed (All / Instagram, Load More) mid-homepage; Twitter link in header; no footer icons",
    "heroCopy": "Eight Soccer Players Advance to Academic All-America Ballot",
    "cms": "SIDEARM",
    "breakage": "/news 404s — no general news landing page, news only via the archive; FloSports FAQ PDF dated Sep 4, 2024; center promos link to Apr/Jun 2026 stories",
    "steals": [
      {
        "tag": "story",
        "text": "Lead-story hero: one large-image story with a dateline, then a short list of dated secondary stories, above the scoreboard."
      },
      {
        "tag": "story",
        "text": "\"Faces in the Crowd\" weekly recognition franchise, sponsored and repeated across stories, videos and the shop."
      },
      {
        "tag": "story",
        "text": "Sideline Stories: a dedicated first-person student-athlete series hub (\"Life of an NE10 Student-Athlete\") with a submit-your-story call-to-action (\"Submit your story idea!\")."
      },
      {
        "tag": "story",
        "text": "\"This Week's Athletic Solutions Faces in the Crowd\" as a recurring dated weekly story slot."
      }
    ]
  },
  {
    "id": 103,
    "name": "Northern Sun",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-02",
    "wave": 11,
    "domain": "northernsun.org",
    "heroVerdict": "star-led",
    "tickets": "buried/broken — Fan Zone ticket link is a 2021 article with no prices, no event list and no working buy link; Hometown iframe \"refused to connect\"",
    "streaming": "NSIC Network via Midco Sports Plus — $19/$19/$15/mo tiers, $10 single-game pass with 48-hour replay access",
    "shop": "blocked — BSN Sideline store, Cloudflare verification never cleared; no store content or prices recorded",
    "fantasy": "absent",
    "social": "menu-only — social links only inside the Fan Zone mega-menu (X, Facebook, Instagram, YouTube, RSS, GIPHY); none in header, hero or footer",
    "heroCopy": "WSU's Heartle Named NABC/D2CIDA National Player of the Week",
    "cms": "SIDEARM",
    "breakage": "Homepage VIDEOS module empty (\"There are currently no videos\"); ticketing destination is a 2021 article; Story Archives rendered blank on first load; standings table rendered twice",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a national-award player graphic and headline instead of a generic hero banner."
      },
      {
        "tag": "story",
        "text": "Make all five top stories awards and weekly releases on a big news day."
      },
      {
        "tag": "story",
        "text": "Publish a short \"Game Day — click for scoreboard\" story as a daily traffic driver."
      },
      {
        "tag": "story",
        "text": "Run a weekly numbered \"Weekly Release\" per sport as a repeatable news product."
      }
    ]
  },
  {
    "id": 104,
    "name": "Pacific West",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-02",
    "wave": 11,
    "domain": "thepacwest.com",
    "heroVerdict": "star-led",
    "tickets": "buried/broken — /tickets redirects to a blank Hudl Fan page (spinner only, still blank after reload); no ticket pricing anywhere",
    "streaming": "PacWest Network, powered by Hudl TV — paywalled (\"Log in to Purchase\"), no price shown anywhere on the Network homepage",
    "shop": "absent",
    "fantasy": "absent",
    "social": "embedded Social stream with All Posts / Instagram / Facebook filters and Load More; header icons with handles",
    "heroCopy": "Sea Lions and Vulcans Go 2-0, Woodward Rebounds, Weir Scores Way to Awards",
    "cms": "SIDEARM",
    "breakage": "Tickets page blank black with only a spinner after reload; Member Feed flaky — two pills read \"There is currently no headline available\" on one load; Videos all labelled \"1 months ago\"",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a weekly-awards graphic that names Player / Defender / Team of the Week in one image."
      },
      {
        "tag": "story",
        "text": "Run a \"Top Stories\" rail of exactly 7 dated, sport-tagged headlines with a large lead image and smaller tiles."
      },
      {
        "tag": "story",
        "text": "Use a \"PACWEST NEWS AND NOTES\" + \"WHAT'S NEXT\" closing block in every weekly-awards story."
      },
      {
        "tag": "story",
        "text": "Publish a filterable Story Archives table (Search / School / Sport / Season back to 2000-01) with POSTED / HEADLINE / CATEGORY columns."
      }
    ]
  },
  {
    "id": 105,
    "name": "Peach Belt",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-02",
    "wave": 11,
    "domain": "peachbeltconference.org",
    "heroVerdict": "story-led",
    "tickets": "buried/broken — main-nav TICKETS lands on a Nov 9 story for a volleyball tournament that ended Nov 14; Weekend/Single Day passes via HomeTown Ticketing, no prices shown",
    "streaming": "PBC Sports Network, powered by Hudl TV",
    "shop": "blocked — BSN Sideline store, Cloudflare Turnstile never cleared; no products or prices recorded",
    "fantasy": "absent",
    "social": "footer-only — six icon links with handles (Facebook, TikTok, X, Instagram, YouTube, Twitch); no header social",
    "heroCopy": "PBC INDOOR TRACK & FIELD SEASON PREVIEW",
    "cms": "SIDEARM",
    "breakage": "peachbelt.com is dead (ERR_CONNECTION_CLOSED) — live site is peachbeltconference.org; TICKETS link points at a finished Nov 12–14 tournament; Featured Videos are March/April 2026 Play of the Month items",
    "steals": [
      {
        "tag": "story",
        "text": "Six-slide, story-only hero carousel with dot navigation, Previous/Next arrows and a Pause button — no score or commercial hero."
      },
      {
        "tag": "story",
        "text": "A season-preview story as the lead hero slot, dated the day before capture, to open a new season."
      },
      {
        "tag": "story",
        "text": "Weekly \"Players of the Week\" as both a hero slide and a dated card rail with a \"VIEW ALL ARCHIVES\" link."
      },
      {
        "tag": "story",
        "text": "Sponsored awards framing: \"fall Team Sportsmanship Awards presented by Athletic Solutions\"."
      }
    ]
  },
  {
    "id": 106,
    "name": "PSAC",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-02",
    "wave": 11,
    "domain": "psacsports.org",
    "heroVerdict": "story-led",
    "tickets": "no central tickets page — per-championship only, via Hudl Tickets; Adults $12 / Student K-12 $7 (2027 women's lacrosse championship)",
    "streaming": "PSAC Sports Digital Network, powered by Hudl TV",
    "shop": "link-only — sponsor link to the BSN Sideline Store, store never opened",
    "fantasy": "absent",
    "social": "homepage Social tab (Facebook/Instagram toggle) beside Standings — blank/empty; footer icons",
    "heroCopy": "East Stroudsburg Leads Dixon Trophy Standings After Fall Championships",
    "cms": "SIDEARM",
    "breakage": "Scoreboard says \"There are no events to display for this date range\" while the homepage Calendar lists five Dec. 3 games; Social panel blank; Videos module \"There are currently no videos\"; hero image files named \"2024\" on 2026 stories",
    "steals": [
      {
        "tag": "story",
        "text": "Five-slide rotating \"Top Story\" hero with vertical dot rail, pause/previous/next controls and a \"STORY ARCHIVES\" button under the headline."
      },
      {
        "tag": "story",
        "text": "Weekly \"Athletes of the Week\" franchise as the hero engine — separate men's/women's basketball editions plus a general weekly edition, each with a branded cover graphic and #PSACPROUD tag."
      },
      {
        "tag": "story",
        "text": "\"PSAC Weekly Highlights\" dated roundup series (e.g. \"PSAC Weekly Highlights 11.19\") as a recurring news product."
      },
      {
        "tag": "feature",
        "text": "Story Archives with \"Filter by Sport\" (27 options), Most Recent/Oldest sort, items-per-page and a search box — \"Showing 1-10 out of 197\" over 20 pages."
      }
    ]
  },
  {
    "id": 107,
    "name": "Rocky Mountain (RMAC)",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-02",
    "wave": 11,
    "domain": "rmacsports.org",
    "heroVerdict": "story-led",
    "tickets": "buried/broken — Championship Ticketing page renders no ticket links; copy still says \"during the 2024-25 season\"",
    "streaming": "RMAC Network, powered by Hudl TV — $25/mo, $130/yr, $12.50 single-game, $15 championship day, $300 commercial",
    "shop": "live — Game One store, prices shown (Gildan tee $22.70, Heavy Blend Hoodie $42.94)",
    "fantasy": "absent",
    "social": "Social Stream section with FOLLOW US / Follow @RMACsports; header + footer icons",
    "heroCopy": "13 RMAC Men's Soccer Athletes Named to D2CCA All-South Central Region Team",
    "cms": "SIDEARM",
    "breakage": "Championship Ticketing page copy still says \"2024-25 season\" and renders no ticket links; Member Updates images carry alt=\"undefined\"; Network featured stream has no free preview — \"Log in to Purchase\" wall",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a single branded awards-announcement hero graphic (e.g. \"2026 ALL-REGION\") instead of a live-score hero."
      },
      {
        "tag": "story",
        "text": "Run a \"Players of the Week - Week 4\" recurring series for each sport, with a matching academic-player-of-the-year series."
      },
      {
        "tag": "story",
        "text": "Pair every All-Region / Player of the Year announcement with a same-day region-player-of-the-year story to double the news surface."
      },
      {
        "tag": "feature",
        "text": "Three-column homepage: Events/Results rail left, story hero center, standings rail right."
      }
    ]
  },
  {
    "id": 108,
    "name": "South Atlantic",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-02",
    "wave": 11,
    "domain": "thesac.com",
    "heroVerdict": "story-led",
    "tickets": "light — header Tickets pill to tickets.thesac.com (TicketSauce); one event only, SAC Official Passes, no price shown",
    "streaming": "FloCollege, named in the main nav",
    "shop": "blocked — header Shop pill to BSN Sideline, Cloudflare Turnstile never cleared; no shop copy, products or prices recorded",
    "fantasy": "absent",
    "social": "nav + footer icons (Facebook, Twitter, Instagram, YouTube); Stay Connected newsletter block",
    "heroCopy": "Eight SAC Men's Soccer Student-Athletes Earn D2CCA All-Region Honors",
    "cms": "SIDEARM",
    "breakage": "\"Content Stream\" and \"Countdown\" headings empty; \"Dummy Awards Header Ad\" placeholder; galleries newest Jul 2, 2024; bare /standings.aspx redirects to sorry.ashx",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a \"Top Stories\" rail headed by one large story image and a timestamped headline list, with an \"All News\" archive link."
      },
      {
        "tag": "story",
        "text": "Publish a daily \"All-Academic Team\" story per sport as a repeatable news franchise."
      },
      {
        "tag": "story",
        "text": "Run a \"League Buzz\" column for off-field league news (sponsorships, new members, commissioner, SAAC board)."
      },
      {
        "tag": "story",
        "text": "Aggregate \"Member Headlines\" — pull each member school's latest story into one league feed with school + sport + date."
      }
    ]
  },
  {
    "id": 109,
    "name": "SIAC",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-02",
    "wave": 11,
    "domain": "thesiac.com",
    "heroVerdict": "story-led",
    "tickets": "per-championship only — \"Purchase Here\" on the tournament hub, no ticket prices published anywhere",
    "streaming": "SIAC Network (primary), ESPN+ for championship rounds, FloCollege for one game",
    "shop": "live — BSN/Nike landing page (\"JUST DO IT — SIAC OFFICIAL NIKE ONLINE STORES\"), no prices on-site",
    "fantasy": "absent",
    "social": "fixed bottom ticker-bar icons on every page; MORE FROM THE SIAC media hub with filters",
    "heroCopy": "VOLLEYBALL CHAMPS CROWNED: CLARK ATLANTA SWEEPS SIAC CHAMPIONSHIP",
    "cms": "SIDEARM",
    "breakage": "TICKETS menu item does not navigate; SHOP links to the Commissioner's Cup page, not a shop; YouTube module all 10 videos \"0 views\"; share tools still offer Google+",
    "steals": [
      {
        "tag": "story",
        "text": "Rotating recap-led hero: full-bleed action photo + one-line recap headline + date + \"Read More\" per slide, refreshed daily."
      },
      {
        "tag": "story",
        "text": "\"Weekly Honors\" headshot graphics as hero slides (two-player, star-led) — a recurring, ownable weekly content slot."
      },
      {
        "tag": "story",
        "text": "\"Players to Watch\" announcement post as a season-preview tentpole (\"SIAC ANNOUNCES 2026-27 WOMEN'S BASKETBALL PLAYERS TO WATCH\")."
      },
      {
        "tag": "story",
        "text": "Championship recap as the top news slot (\"VOLLEYBALL CHAMPS CROWNED…\") with a matching hero image."
      }
    ]
  },
  {
    "id": 110,
    "name": "Sunshine State",
    "group": "college",
    "subgroup": "D-II",
    "status": "captured",
    "captureDate": "2026-12-02",
    "wave": 11,
    "domain": "sunshinestateconference.com",
    "heroVerdict": "story-led",
    "tickets": "absent — no ticket CTA, shop or fantasy on the homepage; site searches found none",
    "streaming": "SSC Digital Network, powered by Hudl TV (sunshinestateconference.tv)",
    "shop": "absent",
    "fantasy": "absent",
    "social": "none on homepage — icons only on the streaming site's header",
    "heroCopy": "Twelve SSC Men's Soccer Players Earn D2 CCA All-South Region Honors",
    "cms": "SIDEARM",
    "breakage": "Digital Network player renders as a black void with no live event and no \"coming up\" copy; homepage standings module defaults to 2026 Women's Soccer Standings",
    "steals": [
      {
        "tag": "story",
        "text": "Rotating Top Stories photo carousel with pause/previous/next controls and a single bold headline per slide."
      },
      {
        "tag": "story",
        "text": "Weekly-honours / all-region honours graphics as hero slides (named-player photo strips under a \"MEN'S SOCCER ALL-REGION\" banner)."
      },
      {
        "tag": "story",
        "text": "A \"Story Archives\" page with category, sport, school, keyword and date-range filters, kept fresh with same-week stories."
      },
      {
        "tag": "story",
        "text": "Academic honours given hero treatment alongside on-field honours (\"CSC Academic All-District Honors\")."
      }
    ]
  },
  {
    "id": 111,
    "name": "Independent",
    "group": "college",
    "subgroup": "D-II",
    "status": "blocked",
    "blockedNote": "No league site exists — D-II Independents are unaffiliated schools with no league office or official homepage, verified by search 2026-12-02; all five pillars absent by definition, 0 steals. Filed as a Wave 11 capture in the sweep (109/175), recorded here as blocked since there is no site to capture."
  },
  {
    "id": 112,
    "name": "Allegheny Mountain",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 12,
    "domain": "amccsports.org",
    "heroVerdict": "story-led",
    "tickets": "dead — only \"TicketSmarter - Official Ticket Resale Marketplace\" in Championships menu → \"Oops! Page Not Found\"; no pricing",
    "streaming": "AMCC TV on BoxCast, no price shown; unexplained FloCollege header logo linking to flofootball.com",
    "shop": "blocked — BSN Sideline \"BSN AMCC Shop\" Cloudflare-blocked; Fine Designs championship store at amccstore.com loaded, no prices on landing",
    "fantasy": "absent",
    "social": "header + footer icons; no embedded feed",
    "heroCopy": "TOP STORIES",
    "cms": "PrestoSports",
    "breakage": "hero/supporting images failed to load; newest story seven days old; blank NEXT EVENT despite Dec 15 game; standings default Baseball, \"View More\" Not Found; dead TicketSmarter link",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a clearly labeled \"TOP STORIES\" hero: one featured story plus three supporting story cards."
      },
      {
        "tag": "story",
        "text": "Date-stamp every homepage story card with weekday and day number so freshness is visible at a glance."
      },
      {
        "tag": "story",
        "text": "Use player-of-the-week announcements as recurring homepage story inventory across men's and women's sports."
      },
      {
        "tag": "story",
        "text": "Give general/honors stories a \"General\" kicker so non-game news still has a home in the hero rail."
      }
    ]
  },
  {
    "id": 113,
    "name": "American Rivers",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 12,
    "domain": "rollrivers.com",
    "heroVerdict": "no single hero",
    "tickets": "absent — no tickets anywhere, no pricing",
    "streaming": "American Rivers Sports Network (rollriversnetwork.com), provider not named, no price shown",
    "shop": "live — Game One gear store via cart icon, prices shown ($22.99 tee, $85.99 hoodie)",
    "fantasy": "absent",
    "social": "header icons only (Facebook/X/Instagram); no footer social",
    "heroCopy": "Championship Central",
    "cms": "SIDEARM",
    "breakage": "blank TRENDING module; standings default \"2026 Football\" in mid-December; Feature Friday duplicated in Latest News and Features; members bar 9 schools then 8; slow/blank first paint",
    "steals": [
      {
        "tag": "feature",
        "text": "\"Championship Central\" as the homepage lead: future championship cards with date, city, and host school — turns the homepage into a season-long event calendar."
      },
      {
        "tag": "feature",
        "text": "Upcoming Events ticker with sport filter, \"Expand/Collapse Game Media\" per game, and a Calendar shortcut — gameday utility without a score-led hero."
      },
      {
        "tag": "feature",
        "text": "Standings module with sport/season dropdown sitting beside Championship Central (steal the module; fix the stale fall default)."
      },
      {
        "tag": "story",
        "text": "\"Feature Friday\" weekly named franchise (Emma Parker, Kaitlyn Powell) — a repeatable athlete-profile slot with consistent branding."
      }
    ]
  },
  {
    "id": 114,
    "name": "American Southwest",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 12,
    "domain": "ascsports.org",
    "heroVerdict": "story-led",
    "tickets": "buried — only a hidden per-game \"buy tickets\" bit.ly link in the schedule carousel; no hub, no pricing",
    "streaming": "FloCollege via top-level WATCH nav — Standard Annual $107.88 / Monthly $19.99; Student Annual $71.88 / Monthly $9.99; Family Annual $155.88 (pricing in a Google Drive PDF, not on-site)",
    "shop": "live — Game One championship store buried under CHAMPIONSHIPS, prices shown ($22.99 tees, $42.99 hoodies)",
    "fantasy": "absent",
    "social": "footer icons only; no embedded feed",
    "heroCopy": "ASC Women's Basketball Player of the Week (6) | Bryant",
    "cms": "SIDEARM",
    "breakage": "Championship Central rotating completed Oct 31–Nov 14, 2026 championships; \"Grandbury, Texas\" [sic]; composite schedule opens two months in the past; \"Sequin, TX\" / \"Kerville, TX\" typos; sponsor alt text \"Wison\"",
    "steals": [
      {
        "tag": "story",
        "text": "Rotating Top Stories grid (1 lead + 4) pairing men's/women's Player of the Week as the hero franchise."
      },
      {
        "tag": "story",
        "text": "Numbered weekly award cadence — \"Player of the Week (6)\" — as a predictable, collectible content series."
      },
      {
        "tag": "promotion",
        "text": "\"Championship Central\" rail: every championship with date, city, \"FULL SCHEDULE\" + \"BRACKET\" in one persistent homepage module."
      },
      {
        "tag": "promotion",
        "text": "Holiday-delivery urgency banner on the shop (\"On track for holiday delivery — Shop now for on-time gift arrival!\")."
      }
    ]
  },
  {
    "id": 115,
    "name": "Atlantic East",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 12,
    "domain": "atlanticeast.com",
    "heroVerdict": "story-led",
    "tickets": "absent — no tickets anywhere, no pricing",
    "streaming": "Atlantic East Network (atlanticeastnetwork.com, Powered By Hudl TV), no price shown",
    "shop": "live — SquadLocker TeamLocker store, sport collections, no prices on landing grid",
    "fantasy": "absent",
    "social": "blank FACEBOOK and INSTAGRAM modules low on homepage; icons in member-school strip",
    "heroCopy": "Atlantic East Weekly Awards (Week ending December 13, 2026)",
    "cms": "SIDEARM",
    "breakage": "blank social modules; standings default \"2026 Baseball\" in December; hero rotated to Dec 6 story; \"2024 Career in Sports Symposium\" still in About menu; footer \"©ATLANTIC EASTCONFERENCE\" spacing",
    "steals": [
      {
        "tag": "story",
        "text": "Make the homepage hero a rotating \"TOP HEADLINES\" carousel led by a weekly awards franchise with a clear week-ending date."
      },
      {
        "tag": "story",
        "text": "Pair the hero with a compact dated headline list so the newest story remains visible even while the carousel rotates."
      },
      {
        "tag": "story",
        "text": "Add an \"AROUND THE ATLANTIC EAST\"-style member-school rail to aggregate campus stories without writing every item centrally."
      },
      {
        "tag": "story",
        "text": "Turn weekly honors into a repeatable multi-sport awards package, then spin out sport-specific honors headlines from the same reporting."
      }
    ]
  },
  {
    "id": 116,
    "name": "Centennial",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 12,
    "domain": "centennial.org",
    "heroVerdict": "story-led",
    "tickets": "light — only per-event \"Tickets\" links on championship calendar rows; no tickets pillar, no prices",
    "streaming": "CENTENNIAL TV → CC Digital Network (centennialconference.tv, Hudl TV), no price shown",
    "shop": "live — SquadLocker, 184 items, prices shown (tee $39.04, jacket $331.20)",
    "fantasy": "absent",
    "social": "black social/utility pill under nav (X, Facebook, Instagram, YouTube); no embedded feed",
    "heroCopy": "BLUE JAYS SWEEP USTFCCCA NATIONAL AWARDS",
    "cms": "SIDEARM",
    "breakage": "composite schedule defaults to October 16, 2026; standings default Football in mid-December; blank TRENDING rail; \"ELITE EIIGHT\" typo; stray markup leak above sponsor row; sticky social pill overlaps content",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a member-school feature/awards story (\"BLUE JAYS SWEEP USTFCCCA NATIONAL AWARDS\") instead of a scoreboard — story-led hero for a values-driven league."
      },
      {
        "tag": "story",
        "text": "Rotating hero rail pairing the lead feature with dated secondary headlines (Athletes of the Week, All-America, Academic Honors) so honors content stays above the fold."
      },
      {
        "tag": "story",
        "text": "Weekly \"ATHLETES OF THE WEEK: [date range]\" franchise as a recurring, multi-sport honors story with a collage thumbnail."
      },
      {
        "tag": "story",
        "text": "\"AROUND THE CENTENNIAL\" syndication rail aggregating member-school headlines with school attribution — free daily freshness without conference staff writing."
      }
    ]
  },
  {
    "id": 117,
    "name": "CUNYAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 12,
    "domain": "cunyathletics.com",
    "heroVerdict": "brand",
    "tickets": "dead — \"FREE Tickets\" in Championships menu → Hometown Ticketing embed \"refused to connect\", blank page, no fallback",
    "streaming": "none named — Watch page lists only November 2026 championship YouTube replays; homepage live-video links go to FloCollege/FloSports undisclosed",
    "shop": "absent — no live shop; NIL store announced for future CITY conference only",
    "fantasy": "absent",
    "social": "three-column hashtag social wall (#CUNYAC / #CUNYCHAMPS / #TheCityPlaysHere), one column empty; no header/footer icons",
    "heroCopy": "AMERICA'S DREAM MACHINE IN THE HEART OF THE BIG APPLE",
    "cms": "SIDEARM",
    "breakage": "standings default completed \"2026 WOMEN'S VOLLEYBALL\" in basketball season; blank Athletes of the Week / Awards Quote modules; self-vs-self fixtures; \"FIeld\" and \"Medgasr Ever\" typos; dead FREE Tickets embed",
    "steals": [
      {
        "tag": "story",
        "text": "Lead with a place-based identity slogan (\"AMERICA'S DREAM MACHINE IN THE HEART OF THE BIG APPLE\") as a brand hero when no single story owns the day."
      },
      {
        "tag": "feature",
        "text": "Three-column first screen — Events | Top News | Standings — putting utility, story, and table above the fold simultaneously."
      },
      {
        "tag": "feature",
        "text": "Events/Results toggle with school + sport filters directly on the homepage schedule rail."
      },
      {
        "tag": "feature",
        "text": "Per-event \"Live video\" + \"Live stats\" links inside homepage schedule rows."
      }
    ]
  },
  {
    "id": 118,
    "name": "Coast to Coast",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 12,
    "domain": "c2csports.com",
    "heroVerdict": "story-led",
    "tickets": "absent — no ticket links or pricing anywhere",
    "streaming": "none named — per-event Video links leave for school Hudl pages, destination loaded blank black",
    "shop": "absent — no commercial module of any kind",
    "fantasy": "absent",
    "social": "Instagram embed (\"c2cathconf\") clipped at half width; Facebook/X/Instagram icons in orange header segment",
    "heroCopy": "Top Stories",
    "cms": "PrestoSports",
    "breakage": "blank black hero image and thumbnails; empty Scoreboard Events/Results tabs despite five games that day; Stats Leaders defaults to \"W SOCCER\" with \"${statName}\" placeholders; newest story December 9; human-verification gate",
    "steals": [
      {
        "tag": "story",
        "text": "Story-led \"Top Stories\" hero: one large story + three dated cards + \"MORE STORIES\" — a clean editorial hierarchy to copy (with working imagery)."
      },
      {
        "tag": "story",
        "text": "Player-of-the-Week as the recurring homepage story engine across sports, dated and school-tagged."
      },
      {
        "tag": "story",
        "text": "Awards/honors release cadence (All-Conference, Scholar All-America) filling a \"Recent News\" archive with list/grid toggle and \"Load more\"."
      },
      {
        "tag": "feature",
        "text": "Eight-member logo strip above the nav with the full conference wordmark — instant league identity and school wayfinding."
      }
    ]
  },
  {
    "id": 119,
    "name": "CCIW",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 12,
    "domain": "cciw.org",
    "heroVerdict": "story-led",
    "tickets": "absent — no tickets anywhere, no pricing",
    "streaming": "CCIW Network (cciwnetwork.com, Hudl TV), no price shown",
    "shop": "live — Game One shop buried in slide-out Menu, prices shown, \"Start Designing\" print-on-demand",
    "fantasy": "absent",
    "social": "blank Social Media section with Instagram/Twitter/Facebook tabs; per-sport social links in dropdowns; footer \"Follow Us On Social:\"",
    "heroCopy": "Top Stories",
    "cms": "SIDEARM",
    "breakage": "\"Vidoes\" [sic] heading; blank Social Media and Sponsors modules; standings default prior season 2025-26; composite schedule defaults to October 16, 2026; \"Caroll University\" [sic] alt text",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a dated \"Top Stories\" rail mixing weekly honors, a postseason football feature and recurring Notebook columns — freshness is provable at a glance (Dec 14 / Dec 12 / Dec 11)."
      },
      {
        "tag": "story",
        "text": "Make \"Student-Athlete of the Week\" a templated, multi-sport content engine: one format recycled across basketball, swimming & diving, wrestling and bowling in the same week."
      },
      {
        "tag": "story",
        "text": "Run a named weekly Notebook per marquee sport (\"The CCIW Women's Basketball Notebook: Anyone's Game\") as a habit-forming feature franchise."
      },
      {
        "tag": "feature",
        "text": "Put every member-school logo in a permanent masthead strip so school identity is one click from anywhere."
      }
    ]
  },
  {
    "id": 120,
    "name": "Collegiate Conference of the South",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 12,
    "domain": "collegiateconferenceofthesouth.com",
    "heroVerdict": "star-led",
    "tickets": "absent — no tickets anywhere",
    "streaming": "CCS Network (theccsnetwork.com, powered by VISAIC), gated \"Get access\", no price pre-login",
    "shop": "live — Athletic Solutions championship gear buried under Championships, prices $29.99–$70.99",
    "fantasy": "absent",
    "social": "embedded filterable Social Media stream (@ccofsouth); Facebook handle renders as raw URL",
    "heroCopy": "Week 6: CCS Women's Basketball Players of the Week",
    "cms": "SIDEARM",
    "breakage": "\"Full Standings\" link points to calendar.aspx schedule; composite schedule defaults two months in past; \"Asbury vs Asbury\" fixture; \"Huntsvile / Nortfield / Champioship\" typos; hero thumbnails crop to \"AYERS OF THE WEE\"",
    "steals": [
      {
        "tag": "story",
        "text": "One awards franchise owning the entire hero rail (Week 4/5/6 Players of the Week) — a repeatable, graphic-led weekly template any league can run."
      },
      {
        "tag": "story",
        "text": "Named weekly feature franchises (\"The Next Chapter: Friday Feature,\" \"Wellness Wednesday\") giving the news feed a predictable cadence."
      },
      {
        "tag": "promotion",
        "text": "\"Players of the Week\" split into Player + Rookie with paired headshot graphics — sponsor-ready, social-native creative."
      },
      {
        "tag": "promotion",
        "text": "Championship-gear shop timed to title events (\"CCS Champions Gear\") with a free-shipping threshold banner (\"over $150\")."
      }
    ]
  },
  {
    "id": 121,
    "name": "Conference of New England",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 12,
    "domain": "cnesports.org",
    "heroVerdict": "story-led",
    "tickets": "dead — one \"Buy Tickets\" card → Nichols HomeTown Ticketing subdomain did not resolve; no pricing",
    "streaming": "CNE Sports Network (cnesportsnet.com, Hudl TV), no price shown",
    "shop": "dead — \"Shop\" nav link to conferenceofnewenglandshop.merchorders.com did not resolve",
    "fantasy": "absent",
    "social": "one large embedded Instagram module (\"@cne_sports\") low on homepage; no header/footer icons",
    "heroCopy": "CNE Announces Weekly Award Winners for Dec. 14",
    "cms": "SIDEARM",
    "breakage": "primary-nav \"Schedule & Results\" 404; dead shop and ticketing subdomains; standings default \"2027 Baseball\"; blank Trending; Athletes of the Week logo placeholders; \"EVERLY, Mass.\" dateline typo",
    "steals": [
      {
        "tag": "story",
        "text": "Make a recurring weekly-awards franchise the hero when there is no live game: dated graphic (\"WEEKLY AWARDS / DEC. 7 - 13\"), kicker + date, one-line deck, single archive CTA."
      },
      {
        "tag": "story",
        "text": "Run Top Stories as a 1+4 editorial grid (one lead, four dated secondary cards) so recaps and awards share one scannable surface."
      },
      {
        "tag": "story",
        "text": "Date-stamp every story card (\"General / Dec 14\", \"Football / Dec 5\") to make freshness auditable at a glance."
      },
      {
        "tag": "story",
        "text": "Keep a single chronological \"Story Archives\" wire with search placeholder \"What are you looking for?\", Filter, and numbered pagination — steal the structure, but populate \"Trending\" or remove it."
      }
    ]
  },
  {
    "id": 122,
    "name": "Empire 8",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 13,
    "domain": "empire8.com",
    "heroVerdict": "star-led",
    "tickets": "absent — no tickets, no pricing",
    "streaming": "Empire 8 Network (Hudl TV), no price shown",
    "shop": "absent — no shop anywhere",
    "fantasy": "absent",
    "social": "header icons (X, Facebook, Instagram, YouTube); \"#E8 FAN ZONE\" social wall blank",
    "heroCopy": "Top Stories",
    "cms": "SIDEARM",
    "breakage": "empire8athletics.com does not resolve (live empire8.com); blank FAN ZONE and TRENDING; standings default fall men's soccer; sponsor tiles named \"Sponsor TEST 1–6\"; \"SATURDAYT\" / \"Horiztonal\" typos",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a weekly Players of the Week multi-athlete collage — star-led hero that refreshes every week without needing a live game."
      },
      {
        "tag": "story",
        "text": "Date-stamp every Top Stories item (\"DECEMBER 14\") so freshness is visible at a glance."
      },
      {
        "tag": "promotion",
        "text": "Put one tall \"DON'T MISS ANY OF THE ACTION!\" Watch promo in the hero right rail instead of scattering video CTAs."
      },
      {
        "tag": "feature",
        "text": "Give every sport the identical \"Schedule / Standings / Stats / News\" quartet so fans learn one pattern for all sports."
      }
    ]
  },
  {
    "id": 123,
    "name": "Great Northeast",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 13,
    "domain": "thegnac.com",
    "heroVerdict": "story-led",
    "tickets": "absent — no tickets, no pricing",
    "streaming": "none named — per-game Video links outsource to host schools (one to NESN 360 $239.99/year paywall, one 404)",
    "shop": "dead — gnacstore.com does not resolve",
    "fantasy": "absent",
    "social": "embedded Social Stream (Instagram grid + \"Tweets by @TheGNAC\") low on page; footer X/Instagram/Facebook",
    "heroCopy": "Top Stories",
    "cms": "PrestoSports",
    "breakage": "full-viewport black blank hero image; Events leads with Oct 06 Final; field hockey standings default; blank Sponsors module; Championship Central 404; dead store domain; news a week stale",
    "steals": [
      {
        "tag": "story",
        "text": "Story-led \"Top Stories\" 3-slide hero carousel with date + sport kicker + headline and Play/Pause control — steal the format, but fix the blank hero image and put the headline in the first viewport."
      },
      {
        "tag": "story",
        "text": "Numbered weekly franchise: \"GNAC Men's Basketball Athlete of the Week Report #5\" — a repeatable, collectible weekly report naming convention worth copying per sport."
      },
      {
        "tag": "story",
        "text": "Honours-led news engine: all-region/weekly-honours headlines (NFHCA, United Soccer Coaches, Indoor Track & Field) as the default news diet when there is no live content."
      },
      {
        "tag": "story",
        "text": "Alumni/institutional feature with a named \"Storytelling Intern\" byline and a past-and-present frame (\"GNAC Connects Past and Present at Inaugural Alumni Event\") — steal the low-cost storytelling-intern feature pipeline."
      }
    ]
  },
  {
    "id": 124,
    "name": "Heartland",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 13,
    "domain": "heartlandconf.org",
    "heroVerdict": "score-led",
    "tickets": "absent — Hometown Tickets in sponsor carousel only; no hub, no pricing",
    "streaming": "HCAC.TV (Powered By Hudl TV), no price stated",
    "shop": "absent — no shop; sponsor carousel and Official Ball Partners only",
    "fantasy": "absent",
    "social": "\"Stay Up to Date with Heartland\" block, one handle HCACDIII across Facebook/Twitter/Instagram; no embed",
    "heroCopy": "SCHEDULE",
    "cms": "SIDEARM",
    "breakage": "dead \"View Full Standings\" (sorry.ashx, twice); \"All Championships\" → \"#\"; logo alt \"Hearland\"; \"#THeHeartOfD3\" casing; football standings default; self-vs-self fixtures",
    "steals": [
      {
        "tag": "feature",
        "text": "Member-logo strip as the first homepage module, giving every school equal above-the-fold presence."
      },
      {
        "tag": "feature",
        "text": "Score-led homepage: filterable Schedule module (All Sports / All Schools) with expandable per-game media, ahead of stories."
      },
      {
        "tag": "feature",
        "text": "\"View Full Schedule\" composite calendar with sport/school/date filters and Subscribe options (iOS/Windows download, Google Calendar import, RSS, Excel, Text)."
      },
      {
        "tag": "video",
        "text": "Per-game \"Stats\" + \"Video\" links on every schedule row, routing to school streams (e.g. Team1 Sports)."
      }
    ]
  },
  {
    "id": 125,
    "name": "Landmark",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 13,
    "domain": "landmarkconference.org",
    "heroVerdict": "story-led",
    "tickets": "broken — Hometown Ticketing embed \"refused to connect\", storefront Cloudflare-blocked; no pricing or copy",
    "streaming": "Landmark Digital Network (Hudl TV) dormant; \"WATCH ON FLOCOLLEGE\" nav link 404s at FloCollege; no price shown",
    "shop": "live — Athletic Solutions, prices shown ($34.99 champion tees, $29.99 logo hat), free domestic shipping $150+",
    "fantasy": "absent",
    "social": "none — no social icons in header or footer; hashtag brand (#MAKEYOURMARK, #LandmarkFAM)",
    "heroCopy": "#MAKEYOURMARK",
    "cms": "SIDEARM",
    "breakage": "dead FloCollege primary-nav link; broken tickets embed; dormant LDN (latest video Dec 6); empty Trending; \"story.story_headline\" alt text; stats \"Updated 11/14/1926\" [sic]",
    "steals": [
      {
        "tag": "story",
        "text": "Three-column homepage: schedule rail + story-led centre + standings rail — scores, stories, and table above the fold without a hero banner."
      },
      {
        "tag": "story",
        "text": "\"ATHLETES OF THE WEEK\" as the hero story with \"#MAKEYOURMARK\" hashtag burned into the graphic and a dated kicker (\"NEWS · 12.14.26\")."
      },
      {
        "tag": "story",
        "text": "Named franchises: \"FRIDAY FOCUS WITH [athlete]\" profile series and \"#LandmarkFAM: [Month] Edition\" community roundup."
      },
      {
        "tag": "feature",
        "text": "\"FILTER BY TEAM\" member-logo strip in the header to personalise/filter by school."
      }
    ]
  },
  {
    "id": 126,
    "name": "Liberty League",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 13,
    "domain": "libertyleagueathletics.com",
    "heroVerdict": "story-led",
    "tickets": "absent — no tickets, no pricing",
    "streaming": "none named — per-game Video links to host platforms (Team1Sports, FloCollege)",
    "shop": "live — BSN Sideline store buried under About, prices verified (hoodie $64.99 → $48.74), 25% OFF SPRINT items",
    "fantasy": "absent",
    "social": "footer-only icons (Facebook, Twitter, Instagram); no header presence or feed",
    "heroCopy": "LIBERTY ★ LEAGUE PERFORMERS OF THE WEEK",
    "cms": "SIDEARM",
    "breakage": "three dead homepage exit links (COMPOSITE CALENDAR 404, MORE STANDINGS 404, View Scoreboard error); blank TRENDING; \"story.story_headline\" alt sitewide; \"fourdifferent\" / \"Shenendoah\" typos; splash every navigation",
    "steals": [
      {
        "tag": "story",
        "text": "Weekly \"PERFORMERS OF THE WEEK\" branded graphic banner as the hero franchise — a repeatable Monday tentpole with one athlete photo."
      },
      {
        "tag": "story",
        "text": "MORE NEWS in-place card loading (3 at a time) instead of sending readers to an archive."
      },
      {
        "tag": "feature",
        "text": "Standings module in the right rail beside the hero, above the fold, with sport-switcher dropdown."
      },
      {
        "tag": "feature",
        "text": "Schedule module with Events/Results tabs + Choose Sport / Choose School filters on the homepage."
      }
    ]
  },
  {
    "id": 127,
    "name": "Little East",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 13,
    "domain": "littleeast.com",
    "heroVerdict": "story-led",
    "tickets": "absent — no nav item, no pricing anywhere",
    "streaming": "FloCollege — header logo-link, promo tile and scoreboard links; \"1000+ Little East games\", no price shown",
    "shop": "live — SquadLocker \"Little East Championships\" print-on-demand store, \"Starting at\" category prices",
    "fantasy": "absent",
    "social": "\"FOLLOW THE LEC\" social strip directly under hero",
    "heroCopy": "Women's Ice Hockey Weekly Awards – Week Ending Dec. 13, 2026",
    "cms": "SIDEARM",
    "breakage": "blank white hero on first paint; standings default \"2026 Field Hockey\" in December; Championship Central defaults Fall tab; FloCollege landing white-on-white headline, \"can Iuse\" / \"Can Iaccess\" typos; blank shop category tiles",
    "steals": [
      {
        "tag": "story",
        "text": "Weekly-awards hero template: split action photo + branded award card (\"DEFENDER OF THE WEEK\" + name + \"PRESENTED BY\" sponsor) that makes a routine awards release look like a campaign."
      },
      {
        "tag": "story",
        "text": "Anniversary editorial strand \"40 FOR 40\" / \"LEC 40 SINCE 1986\" used as a homepage promo tile and baked into award graphics."
      },
      {
        "tag": "feature",
        "text": "Stories + Standings split hero: editorial left, data rail right, so the homepage serves readers and score-checkers in one viewport."
      },
      {
        "tag": "feature",
        "text": "Member-school logo strip as the very top bar — instant conference identity and school navigation."
      }
    ]
  },
  {
    "id": 128,
    "name": "MAC Commonwealth",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 13,
    "domain": "gomacsports.com",
    "heroVerdict": "story-led",
    "tickets": "light — per-game scoreboard Tickets links plus championship admission $8 adults / $6 seniors / $4 students, 5 & under free; no online buy button",
    "streaming": "MACtv (gomacsports.tv, Hudl TV), no price shown",
    "shop": "live — Athletic Solutions, $25–65 range, Christmas-delivery deadline banner",
    "fantasy": "absent",
    "social": "fixed right-edge social rail (X/Instagram/Facebook/YouTube) plus rotating \"FOLLOW US\" tile",
    "heroCopy": "Top Stories",
    "cms": "SIDEARM",
    "breakage": "blank Athlete Quote / Weekly Awards / Trending modules; future games labeled live; unexplained \"3 CONFERENCES\" and C/F chips; \"WILL BEE SOLD\" typo; season dropdown skips 2022-23",
    "steals": [
      {
        "tag": "story",
        "text": "One \"Top Stories\" carousel as the entire hero, newest-first with dates on every slide and an \"All +\" archive link — simple, current, zero production overhead."
      },
      {
        "tag": "story",
        "text": "Weekly-awards franchise (\"MAC Announces Weekly Awards,\" #MACpotw) feeding the hero every week in-season."
      },
      {
        "tag": "promotion",
        "text": "\"BRING YOUR BEST\" slogan + stat strip (\"3 CONFERENCES | 18 INSTITUTIONS | 29 SPORTS | 42 CHAMPIONSHIPS\") as instant scale/brand proof in the header."
      },
      {
        "tag": "promotion",
        "text": "12-tile rotating promo carousel packing shop, MACtv, scoreboard, officiating recruitment, rings, DEI, community, Hall of Fame, and photo store into one homepage slot."
      }
    ]
  },
  {
    "id": 129,
    "name": "MAC Freedom",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 13,
    "domain": "gomacsports.com",
    "heroVerdict": "story-led",
    "tickets": "light — championship admission pricing only ($6 adults / $4 students / $2 under 6), no buy button, no tickets pillar",
    "streaming": "MACtv (gomacsports.tv, Hudl TV), no price shown",
    "shop": "live — Athletic Solutions division+sport collections, prices shown, Christmas-delivery banner",
    "fantasy": "absent",
    "social": "fixed right-edge rail (X, Instagram, Facebook, YouTube, Flickr) + Follow Us tile + footer icons",
    "heroCopy": "12 Named to NFHCA Division III Senior Team",
    "cms": "SIDEARM",
    "breakage": "blank Athlete Quote / Weekly Awards / TRENDING modules; unexplained C/F chips; DeSales vs DeSales fixture, 5:00 a.m. tip-off; \"story.story_headline\" alt; \"hasbeen\" missing space",
    "steals": [
      {
        "tag": "story",
        "text": "6-slide \"Top Stories\" hero with photo-left/text-card-right, sport+date tag, dots, Pause and \"All +\" — a disciplined honors/awards rotation for quiet weeks."
      },
      {
        "tag": "story",
        "text": "Dateline template \"Newtown, Pa. (Sport) - …\" giving every release a consistent, scannable voice."
      },
      {
        "tag": "story",
        "text": "Weekly Awards as a named, recurring franchise (homepage slide + archives cadence) rather than ad-hoc releases."
      },
      {
        "tag": "story",
        "text": "Separate Commonwealth and Freedom coaches'-poll stories — division-specific editorial even on a shared site."
      }
    ]
  },
  {
    "id": 130,
    "name": "MASCAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 13,
    "domain": "mascac.com",
    "heroVerdict": "story-led",
    "tickets": "absent — no tickets, no pricing",
    "streaming": "named but absent — MASCAC.TV page reads \"Mascac.tv is currently under construction\"; no service or price",
    "shop": "blocked — BSN Sideline \"MASCAC STORE\" behind Cloudflare check that did not clear; pricing unverified; CHAMP STORES page blank",
    "fantasy": "absent",
    "social": "Social Stream module with blank embeds; Social Profiles popover in nav plus footer icons",
    "heroCopy": "MASCAC SA Spotlight",
    "cms": "PrestoSports",
    "breakage": "human-verification interstitial; black/broken story imagery (8 of 8 news cards); blank Social Stream and Champ Stores; standings default FOOTBALL; news 5 days stale; empty Events panel",
    "steals": [
      {
        "tag": "story",
        "text": "Weekly \"SA Spotlight\" student-athlete video as hero slide 1 — a named human, not a score, leads the homepage."
      },
      {
        "tag": "video",
        "text": "SA Spotlight as a repeatable weekly video franchise with a fixed standfirst formula (\"Each week, the MASCAC highlights an amazing student…\")."
      },
      {
        "tag": "story",
        "text": "Weekly Awards as an industrial content engine: every sport, every week, same headline grammar (\"…Weekly Awards 12/7\") feeding hero, Recent News and Featured Athletes from one template."
      },
      {
        "tag": "feature",
        "text": "\"ATHLETES OF THE WEEK\" carousel aggregating all sports' weekly winners into one homepage module."
      }
    ]
  },
  {
    "id": 131,
    "name": "Michigan Intercollegiate",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 13,
    "domain": "miaa.org",
    "heroVerdict": "story-led",
    "tickets": "dead — Tickets in CHAMPIONSHIPS nav 404s; no pricing anywhere",
    "streaming": "MIAA Sports Network (Hudl TV), no price shown",
    "shop": "absent — no shop; newsletter capture and sponsor ads only",
    "fantasy": "absent",
    "social": "\"MIAA MEDIA\" Instagram embed (@d3miaa) paired with YouTube card; no header/footer icons",
    "heroCopy": "Top Stories",
    "cms": "SIDEARM",
    "breakage": "dead Tickets link (404); standings default indoor track placeholder zeros; full-screen splash every load; Adrian vs Adrian self-matchups; high-school events under Women's Basketball; \"Assocation\" [sic] alt text",
    "steals": [
      {
        "tag": "story",
        "text": "Awards-template hero: one reusable \"MIAA 1888\" graphic system turns every Athlete/Coach of the Week into a hero story with zero photoshoot cost."
      },
      {
        "tag": "story",
        "text": "Daily awards cadence (Athletes of the Week, Coaching Staff of the Year, CSC Academic All-District) keeps a D3 homepage fresh without game coverage."
      },
      {
        "tag": "feature",
        "text": "Schedule rail beside the hero with Upcoming/Results tabs — fixtures visible above the fold without making the hero score-led."
      },
      {
        "tag": "feature",
        "text": "Composite calendar with team/sport/date filters, Grid/List views, and \"Add to Calendar / Subscribe / Print\" — steal the subscribe-to-calendar utility."
      }
    ]
  },
  {
    "id": 132,
    "name": "Midwest",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 14,
    "domain": "midwestconference.org",
    "heroVerdict": "story-led",
    "tickets": "absent — no nav item, link or pricing anywhere; championship cards carry no buy/attend CTA",
    "streaming": "Watch MWC Sports (watchmidwestsports.com), Powered By Hudl TV — Live/Upcoming (102), Recent (1,832), no price shown",
    "shop": "absent",
    "fantasy": "absent",
    "social": "footer-only — \"FOLLOW US ON SOCIAL:\" X/Instagram/YouTube; no header icons or embedded feed",
    "heroCopy": "MWC Performers of the Week - December 14, 2026",
    "cms": "SIDEARM",
    "breakage": "\"MWC LINK\" gold nav pill leads public to internal Google admin sign-in; blank white hero/logo splash on first load; empty \"Story Links\"/\"NOW PLAYING:\"/TRENDING rails; \"story.story_headline\" alt text; five of six championship cards with no date/venue; upcoming fixtures' empty Links cells",
    "steals": [
      {
        "tag": "story",
        "text": "Awards-led hero: make the weekly Performers of the Week graphic the homepage lead story every Monday, dated (\"WEEK OF DECEMBER 7 - 13\"), so the fold always has a fresh, ownable franchise."
      },
      {
        "tag": "story",
        "text": "Four-story Top Stories stack mixing awards, national honours and polls, all within the last seven days — a freshness guarantee above the fold."
      },
      {
        "tag": "story",
        "text": "\"AROUND THE LEAGUE\": exactly one story per member school, logo-badged — guaranteed equal representation no member can complain about."
      },
      {
        "tag": "story",
        "text": "Publish the awards process in the article itself (who nominates, which day each sport is announced) — transparency copy that turns a list into a franchise."
      }
    ]
  },
  {
    "id": 133,
    "name": "MIAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 14,
    "domain": "miacathletics.com",
    "heroVerdict": "story-led",
    "tickets": "light/icon-only — \"Buy tickets\" on 2 of 6 homepage events, no pricing anywhere, one destination opened blank",
    "streaming": "MIAC Sports Network (miacsportsnetwork.com), Powered By Hudl TV — Live & Upcoming (242), Recent Broadcasts (4,473), no price shown",
    "shop": "live — UNR Made \"MIAC Official Gear Store\", prices shown ($30 tee / $40 long sleeve / $45 polo / $50 hoodie); account required, 2–4 week delivery",
    "fantasy": "absent",
    "social": "icons top-right header (X/Instagram/Facebook/Flickr); no footer icons or embedded feed",
    "heroCopy": "MIAC Athletes of the Week - December 14, 2026",
    "cms": "SIDEARM",
    "breakage": "blank hero/story imagery on first load, hero still blank after ~1 minute; empty Trending; football standings default in mid-December; cross-country shop collection featured in December; run-together icon labels reversing home/away; typos \"Quarter- Zip\", \"WomenTrack&Field\", \"PrivacyPolicy\"",
    "steals": [
      {
        "tag": "story",
        "text": "Make a dated weekly franchise the hero (\"Athletes of the Week - December 14, 2026\") so the front page always has a fresh, predictable lead story."
      },
      {
        "tag": "story",
        "text": "Pair the hero franchise with an \"Awards\" headshot module naming four athletes across sports, plus a \"Read The Story\" button — star faces without a star-led hero."
      },
      {
        "tag": "feature",
        "text": "One right-rail widget with \"Standings / Events / Results\" tabs and school + sport filters, so utility data never pushes stories off the front page."
      },
      {
        "tag": "feature",
        "text": "Per-event icon row (live video, live stats, live audio, buy tickets) on every fixture, so each game is one click from watching."
      }
    ]
  },
  {
    "id": 134,
    "name": "NESCAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 14,
    "domain": "nescac.com",
    "heroVerdict": "story-led",
    "tickets": "buried but priced — championship semifinal/final $10 for adults; $5 for seniors/students/children 5 and older; children 4 and under are free, no buy button",
    "streaming": "NESCAC NETWORK powered by NSN — championships channel plus 11 institutional webcast pages, free OTT/mobile apps; homepage promo links to parked nescacnetwork.com",
    "shop": "live — SquadLocker, 25 storefronts, prices shown ($23.05–$65.95), code WINTERSEASON10 for 10% off",
    "fantasy": "absent",
    "social": "header icons beside search (Facebook/X/Instagram/LinkedIn, X labelled \"Twitter\"); no footer icons or embedded feed",
    "heroCopy": "NESCAC Weekly Release - Dec. 14, 2026",
    "cms": "SIDEARM",
    "breakage": "flagship watch promo links to parked GoDaddy domain; Quick Links merchandise 404s; direct /calendar 404s; blank \"Slideshow A\" and empty sponsor rail; scoreboard empty-day state with no next-game prompt; Dec 11 Friday Feature missing from main archive",
    "steals": [
      {
        "tag": "story",
        "text": "Story-led \"Top Headlines\" grid as the entire hero — 2 large cards + 6 smaller, each with section + date, \"More News\" exit; no score strip competing above the fold."
      },
      {
        "tag": "story",
        "text": "\"NESCAC Friday Feature: [Name], [School] [Sport]\" — a named, weekly, athlete-first franchise with its own homepage promo tile, nav item, and archive."
      },
      {
        "tag": "story",
        "text": "Monday \"NESCAC Weekly Release / Players of the Week\" as the recurring lead story anchoring the homepage week."
      },
      {
        "tag": "story",
        "text": "Awards-season headline formula: \"Student-Athletes Earn All-America and All-Region Honors in [Sport]\" / \"NESCAC Boasts 24 NFHCA All-Region Honorees\" — counts + honors as headlines."
      }
    ]
  },
  {
    "id": 135,
    "name": "NEWMAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 14,
    "domain": "newmacsports.com",
    "heroVerdict": "story-led",
    "tickets": "icon-only — header \"Box Office\"/\"Championship Box Office\" to Hometown Ticketing, Cloudflare-blocked, pricing unaudited",
    "streaming": "dual — FloCollege regular season (no price before sign-up), NSN championships (\"NO BROADCASTS TO SHOW\")",
    "shop": "blocked — BSN Sideline via header cart icon, Cloudflare-blocked; internal \"NEWMAC Merchandise\" page with blank modules",
    "fantasy": "absent",
    "social": "header/footer icons only (Instagram/X, footer CONNECT, X labelled \"TWITTER\"); no embedded feed",
    "heroCopy": "Women's Basketball Weekly #6",
    "cms": "SIDEARM",
    "breakage": "\"Load More\" 404s; 2026 Field Hockey standings default in December; Championship Central FALL default with past dates; sport page a week behind homepage; NSN \"NO BROADCASTS TO SHOW\"; blank merch modules, spring champions stores in December",
    "steals": [
      {
        "tag": "story",
        "text": "Weekly numbered awards franchise as hero system — \"Women's Basketball Weekly #6\" / \"Men's Basketball Weekly #6,\" dated and recurring."
      },
      {
        "tag": "story",
        "text": "Let a partner-proof business story into the hero rotation: \"NEWMAC Has Second Straight Record-Breaking Property Year on FloSports.\""
      },
      {
        "tag": "story",
        "text": "Academic honours as first-class editorial beside athletic awards, tied to the tagline \"CHAMPIONS OF ACADEMIC AND ATHLETIC EXCELLENCE.\""
      },
      {
        "tag": "feature",
        "text": "\"FILTER CONTENT / BY SCHOOL\" member-logo strip above the header for instant school personalisation."
      }
    ]
  },
  {
    "id": 136,
    "name": "New Jersey Athletic",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 14,
    "domain": "njacsports.com",
    "heroVerdict": "story-led",
    "tickets": "light/icon-only — per-game icons to member Hometown box offices (Rowan link 404s, Stockton Cloudflare-blocked), no pricing confirmed",
    "streaming": "none named — per-game Live video icons to member-school YouTube; no league streaming service",
    "shop": "absent — only \"Championship Merchandise\"/championship photos menu items, no store",
    "fantasy": "absent",
    "social": "embedded \"Social\" wall (ALL/INSTAGRAM filters, @njacsports, LOAD MORE) plus header Facebook/X/Instagram icons",
    "heroCopy": "NJAC Top 70-in-70",
    "cms": "SIDEARM",
    "breakage": "main-nav \"Scoreboard\" 404s and the 404 page's own Schedule links 404 too; footer \"GAME MEDIA\" tile errors; Rowan Buy tickets 404; blank Athlete Quote/TRENDING NOW; Related Videos all July 2021; logo alt \"New Jersey Athletic Conferece\"",
    "steals": [
      {
        "tag": "story",
        "text": "\"Top 70-in-70\" anniversary countdown: one all-time great per day for 70 days, numbered series with \"Previous Announcements\" chain — a ready-made daily feature franchise."
      },
      {
        "tag": "story",
        "text": "Hero as rotating \"Top Stories\" carousel mixing the anniversary feature with same-day weekly-honors releases, each slide dated and sport-tagged."
      },
      {
        "tag": "promotion",
        "text": "70th-anniversary lockup (\"70TH NJAC 1957–2027\") baked into hero, social, and article artwork so every asset carries the milestone."
      },
      {
        "tag": "promotion",
        "text": "Weekly-honors machine: multi-athlete, multi-school honors releases per sport per week, feeding hero, news archive, and social simultaneously."
      }
    ]
  },
  {
    "id": 137,
    "name": "North Atlantic",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 14,
    "domain": "nacathletics.com",
    "heroVerdict": "story-led",
    "tickets": "absent — no nav item, hub or pricing",
    "streaming": "none named — per-fixture \"WATCH\" buttons to host-school providers (FloSports, BallerTV), provider unlabelled, no price shown",
    "shop": "absent",
    "fantasy": "absent",
    "social": "icons only — Instagram/Facebook top-right; blank \"Instagram\" region, no populated feed",
    "heroCopy": "NAC Women's Basketball Weekly Awards (12/14/26)",
    "cms": "SIDEARM",
    "breakage": "loader labelled \"Colonial Athletic Association Homepage Loading\"; \"30TH ANNIVERSARY 1997 — 2021\" crest live in Dec 2026; blank Weekly Awards/Instagram/Trending modules; empty scoreboard with no next-game card; alt \"Say Yes To Officiation\"; members rail 8 schools vs 11+ in schedule filter",
    "steals": [
      {
        "tag": "story",
        "text": "Same-day paired weekly-awards franchise: men's + women's \"Athletes of the Week\" triptych graphics published together (Dec 14) as the hero — a repeatable Monday content drumbeat."
      },
      {
        "tag": "story",
        "text": "Hero = dated award story with sport + date kicker (\"WOMEN'S BASKETBALL • DEC 14\") instead of an evergreen brand banner; freshness is visible above the fold."
      },
      {
        "tag": "story",
        "text": "External-honour amplification: \"Evans secures second NEWBA weekly award\" / \"TEAM OF THE WEEK\" graphic — repost regional/national honours as conference stories."
      },
      {
        "tag": "story",
        "text": "Championship-recap + major-awards + all-conference sequence in November as a templated end-of-season story ladder."
      }
    ]
  },
  {
    "id": 138,
    "name": "North Coast",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 14,
    "domain": "northcoast.org",
    "heroVerdict": "story-led",
    "tickets": "buried but priced — tournament Adult $10 / Children 12 & under $5 / students and faculty/staff with NCAC ID free; \"Buy Tickets!\" target essentially blank",
    "streaming": "North Coast Network (northcoastnetwork.com), Powered by Hudl — app badges, no price shown",
    "shop": "blocked — BSN Sideline store, Cloudflare check did not clear; products/pricing unverified",
    "fantasy": "absent",
    "social": "utility-strip icons top-right (X/Instagram/Facebook/YouTube); no embedded feed",
    "heroCopy": "NCAC ATHLETES OF THE WEEK | DEC. 15",
    "cms": "SIDEARM",
    "breakage": "blank white hero/loading spinner on first loads; Video Zone 8 months stale (newest Apr 12, 2026) and duplicated; calendar defaults Oct 16, 2026 with duplicate/self-vs-self fixtures; blank Buy Tickets page; typos \"Indoor Track & FIeld\", \"NCCA Tourney Final\"",
    "steals": [
      {
        "tag": "story",
        "text": "Same-day templated \"Athletes of the Week\" hero graphic with date in headline — a repeatable weekly franchise that always looks fresh."
      },
      {
        "tag": "commercial",
        "text": "Sponsor logo (Athletic Solutions) baked into the hero template itself, not a detachable banner."
      },
      {
        "tag": "feature",
        "text": "Grid-view / single-view toggle on Top Stories plus \"MORE NEWS\" archive link."
      },
      {
        "tag": "promotion",
        "text": "\"Promo Spots\" rail mixing brand, mentor program (Branch Rickey), SAAC, and All-Sports Champs — values content given homepage real estate."
      }
    ]
  },
  {
    "id": 139,
    "name": "Northern Athletics",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 14,
    "domain": "naccsports.org",
    "heroVerdict": "story-led",
    "tickets": "icon-only but priced on linked Hudl page — Adult $9 ($8 + $1 fee) / Seniors/Youth $7 ($6 + $1) / students/faculty free with access code",
    "streaming": "none named — per-game Video to Sidearm showcase player, host-school YouTube or school watch pages; no hub",
    "shop": "absent",
    "fantasy": "absent",
    "social": "embedded \"Social Media\" wall (All/Instagram filters, @naccsports, Load More); gold footer icons, handles split @nacc_sports vs @naccsports",
    "heroCopy": "Student-Athletes of the Week",
    "cms": "SIDEARM",
    "breakage": "naccsports.com does not resolve (live at naccsports.org); homepage \"Full Standings\" error page twice; hero/news a week stale (newest Dec 8); 2017 \"Cans Across The Conference\" promo landing; footer \"List Sign Up\" dead \"#\"; October schedule default, duplicate fixtures",
    "steals": [
      {
        "tag": "story",
        "text": "Rotating \"Top Stories\" hero of dated award releases with a \"Full Story\" CTA — steal the cadence, but refresh daily so the lead is never a week old."
      },
      {
        "tag": "story",
        "text": "\"Student-Athletes of the Week\" as a repeatable, sponsor-ready graphic franchise across every sport — one template, many weekly hits."
      },
      {
        "tag": "feature",
        "text": "Events rail pinned beside the hero with date tabs (Dec 15–19) and \"Full Calendar\" — gameday utility without leaving the story hero."
      },
      {
        "tag": "commercial",
        "text": "Icon-level Livestats / Video / Buy tickets inside each fixture — steal the trio, but label them in text and show price before the click."
      }
    ]
  },
  {
    "id": 140,
    "name": "Northwest",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 14,
    "domain": "nwcsports.com",
    "heroVerdict": "story-led",
    "tickets": "broken — Hometown embed \"refused to connect\", blank grey box, no events or pricing, buried in Menu drawer",
    "streaming": "FloCollege — \"NWC SPORTS STREAM HERE\", \"800+ Northwest Conference games\", no price shown, pricing behind account creation",
    "shop": "absent",
    "fantasy": "absent",
    "social": "\"Social Media Zone\" tabs (Twitter/Instagram/Facebook) empty on all three; header and per-school icons",
    "heroCopy": "FRANCO & MILLER SELECTED AS NWC BASKETBALL STUDENT-ATHLETES OF THE WEEK",
    "cms": "SIDEARM",
    "breakage": "dead tickets embed; hero placeholder art, alt \"Main Story Place holder - no story\"; empty Social Media Zone/Content Stream/Awards modules; 2026 Baseball standings default in December; stale \"2019-21 Sports Annual\"; \"WOMENS SPORTS\" missing apostrophe",
    "steals": [
      {
        "tag": "story",
        "text": "Six-slide \"Top Stories\" hero pairing a standings rail with rotating headlines — steal the split hero, but rotate franchises instead of running four near-identical weekly-award slides."
      },
      {
        "tag": "story",
        "text": "\"Student-Athlete of the Week\" as a repeatable designed-graphic franchise (men's + women's winners in one template, headshots, school colours) that can fill the hero every week."
      },
      {
        "tag": "feature",
        "text": "Member-school strip across the top with hover cards linking each school's athletics site, institution site and social accounts — one-glance league identity plus outbound utility."
      },
      {
        "tag": "feature",
        "text": "SPORTS mega-menu giving every sport the same four doors: Schedule / Standings / Stats / News."
      }
    ]
  },
  {
    "id": 141,
    "name": "Ohio Athletic",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 14,
    "domain": "oac.org",
    "heroVerdict": "no single hero",
    "tickets": "broken — in nav but Hometown embed \"oac.hometownticketing.com refused to connect\", no fixtures or pricing",
    "streaming": "FloCollege — persistent left-rail \"FLO COLLEGE\" pill and per-fixture Video links, no on-site hub or price stated",
    "shop": "blocked — BSN Sideline store via homepage carousel slide, Cloudflare-blocked; no nav/footer shop link",
    "fantasy": "absent",
    "social": "fixed left-rail icons (X/Instagram/YouTube), X icon mislinks to Instagram; no feed",
    "heroCopy": "There is currently no headline available",
    "cms": "SIDEARM",
    "breakage": "hero placeholder \"There is currently no headline available\" sitewide; broken tickets embed; X icon links to Instagram; blank Around the OAC/Shop regions, logo-only Promo; stale sport-hub news; standings selector omits 2024-25",
    "steals": [
      {
        "tag": "feature",
        "text": "Persistent left-rail navigation with the streaming pill (\"FLO COLLEGE\") pinned above the menu on every page — watch CTA never scrolls away."
      },
      {
        "tag": "video",
        "text": "Per-fixture \"Video / Stats / Tickets\" utility trio on scoreboard cards — one-tap path from fixture to stream."
      },
      {
        "tag": "feature",
        "text": "Homepage \"STANDINGS\" module with a sport selector covering 13 competitions in one slot instead of a single-sport table."
      },
      {
        "tag": "story",
        "text": "Weekly franchise \"Athletes of the Week | December 14\" as the lead Top Story, with a dated, repeatable format and matching archive."
      }
    ]
  },
  {
    "id": 142,
    "name": "Old Dominion",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 15,
    "domain": "odaconline.com",
    "heroVerdict": "story-led",
    "tickets": "present but unpriced/blocked — header \"ODAC TICKETS\" to Hometown Ticketing, Cloudflare-blocked, no pricing on site",
    "streaming": "FloCollege named but header \"WATCH LIVE ON FloCollege\" 404s; per-game Live video links only, no pricing on site",
    "shop": "blocked — \"ODAC Store on BSN\" BSN Sideline, Cloudflare check did not clear; Athletic Solutions NIL store promo alongside",
    "fantasy": "absent",
    "social": "text-only links buried in ENGAGE dropdown; no icons anywhere in the chrome",
    "heroCopy": "ODAC Athletes of the Week: Week 15",
    "cms": "SIDEARM",
    "breakage": "dead primary watch CTA (FloCollege 404); \"FULL STANDINGS\" redirects to blank error page; blank AWARDS band, empty TRENDING; 2026 baseball standings default in December; Championship Zone carrying Nov 22, 2025 event; Dec 15 fixture Lynchburg vs Lynchburg",
    "steals": [
      {
        "tag": "story",
        "text": "Weekly-report machine: every sport gets a numbered \"ODAC [SPORT] REPORT: WEEK N\" on a fixed Monday cadence, plus one cross-sport \"Athletes of the Week: Week N\" — predictable, sponsor-friendly, fills hero + archive year-round."
      },
      {
        "tag": "story",
        "text": "Templated hero graphics: greyscale athlete cutouts + huge \"WEEK 15\" type + streaming bug baked in — one template serves every sport/week."
      },
      {
        "tag": "story",
        "text": "Sportsmanship as content: \"ODAC Announces Fall Sportsmanship Teams\" with a named presenting sponsor (Athletic Solutions) in the excerpt — values content that is also sold."
      },
      {
        "tag": "story",
        "text": "History/legacy franchises in ENGAGE: \"ODAC Hall of Fame\" and \"ODAC Podcast\" as named, menu-level products."
      }
    ]
  },
  {
    "id": 143,
    "name": "Presidents'",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 15,
    "domain": "pacathletics.org",
    "heroVerdict": "story-led",
    "tickets": "absent — no nav, hub, calendar column or current price",
    "streaming": "PAC Digital Network on Hudl TV — free-led (\"FREE LIVE EVENTS on the PAC Digital Network\"), OTT apps, no paywall presented",
    "shop": "absent",
    "fantasy": "absent",
    "social": "buried — no header/footer icons; About > \"Social Media and Streaming\" (@PAC_Athletics, #PACtion)",
    "heroCopy": "This Week in PAC Women's Basketball",
    "cms": "SIDEARM",
    "breakage": "H1 \"President's Athletic Conference\" singular possessive; hero/Newsstand/scoreboard blank or black for seconds; sticky header overlapping Newsstand cards; missing-space typos \"forwardMaria\", \"offersFree-To-View\"; duplicate/mislabeled stream listings",
    "steals": [
      {
        "tag": "story",
        "text": "Templated \"This Week in PAC [Sport]\" weekly franchise: one repeatable awards story per sport per week (Player + Newcomer + Honor Rolls + Records & Milestones) that reliably fills the hero."
      },
      {
        "tag": "story",
        "text": "Hero graphic system: \"WEEKLY AWARDS\" lockup with two athlete cards (Player/Newcomer of the Week, name + school) — instantly scannable, reusable across sports."
      },
      {
        "tag": "promotion",
        "text": "\"FREE LIVE EVENTS on the PAC Digital Network\" banner directly above the hero — free-streaming value prop before any story."
      },
      {
        "tag": "video",
        "text": "Single free OTT destination (PAC Digital Network on Hudl TV) with Live & Upcoming, school filter, Browse All Content, and Recent rail; no paywall friction."
      }
    ]
  },
  {
    "id": 144,
    "name": "Skyline",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 15,
    "domain": "skylineconference.org",
    "heroVerdict": "story-led",
    "tickets": "present as page, absent as inventory — Hudl embed \"No Tickets Available\", no pricing anywhere",
    "streaming": "none named — \"SKYLIVE\" menu item lands on the Bylaws PDF; per-game live-video icons to member-school streams",
    "shop": "broken — \"CHAMPIONSHIP STORE\" to Athletic Solutions 404s (\"LOST TRAIL / THIS PAGE IS OFF THE ROSTER\"); no products or prices reachable",
    "fantasy": "absent",
    "social": "gold vertical X/Instagram strip on hero edge, \"SOCIAL ZONE\" Instagram module, footer icons (@SkylineConfD3)",
    "heroCopy": "WEEKLY AWARDS",
    "cms": "SIDEARM",
    "breakage": "dead Full Standings link; 2026 Men's Lacrosse standings default in December; SKYLIVE lands on Bylaws PDF; shop 404; empty tickets shell; Championship Central headed \"2025-2026\" a season stale; raw HTML in venue fields",
    "steals": [
      {
        "tag": "story",
        "text": "Monday \"Weekly Awards\" franchise across every in-season sport simultaneously (4 sports, same day) — a predictable, sponsor-ready content drumbeat."
      },
      {
        "tag": "story",
        "text": "Templated \"WEEKLY REPORT\" hero graphics per sport — cheap, instantly recognizable story packaging."
      },
      {
        "tag": "story",
        "text": "News rail of 8 headlines beside the hero with \"See More\" into a filterable archive (school/sport/season back to 2003)."
      },
      {
        "tag": "promotion",
        "text": "\"CHAMPIONSHIP CENTRAL\" full-width skyline-photo promo banner rotating with \"PHOTO GALLERIES\" directly under the hero."
      }
    ]
  },
  {
    "id": 145,
    "name": "Southern Athletic Association",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 15,
    "domain": "saa-sports.com",
    "heroVerdict": "story-led",
    "tickets": "absent — including the Feb 25–27, 2027 championship page, no ticket or watch link",
    "streaming": "FloCollege — \"SAA SPORTS STREAM HERE\", \"1000+ Live Events / Every School / All Sports\", no price shown",
    "shop": "live — \"GEAR\" in main nav to Athletic Solutions, prices shown ($26.99–$70.99), Gift Card, NIL athlete storefronts",
    "fantasy": "absent",
    "social": "header utility icons (@SAA_Sports); no embedded feed",
    "heroCopy": "WOMEN'S BASKETBALL / ATHLETE / OF THE WEEK / WBB . AOW . 06",
    "cms": "SIDEARM",
    "breakage": "blank Media Content tab and Promo Rotator band; black shop hero; empty TRENDING; heading \"Southern Athletic Assocation Members\"; \"QUATERFINALS\"/\"Seminfal\" typos; FloCollege school list missing two members",
    "steals": [
      {
        "tag": "story",
        "text": "Tabbed hero module (\"Top Stories / Weekly Awards / Live Action & Standings / Media Content\") that lets one homepage slot serve news, awards, fixtures and video without a long scroll."
      },
      {
        "tag": "story",
        "text": "Dated weekly \"Report\" franchise per sport (\"SAA Men's Basketball Report - Dec. 14, 2026\") as a predictable, sponsorable content drumbeat."
      },
      {
        "tag": "story",
        "text": "\"More Than the Finish Line\" athlete-feature franchise naming pattern (More Than + sport metaphor + personal hook) with a named staff byline."
      },
      {
        "tag": "story",
        "text": "Values strapline baked into every awards graphic: \"ACADEMIC EXCELLENCE. ATHLETIC EXCELLENCE. EXCEPTIONAL CULTURE. CO-CURRICULAR LEARNING.\""
      }
    ]
  },
  {
    "id": 146,
    "name": "SCIAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 15,
    "domain": "thesciac.org",
    "heroVerdict": "story-led",
    "tickets": "absent — no nav item, ticket link or pricing anywhere",
    "streaming": "FloCollege — \"SCIAC SPORTS STREAM HERE\", \"1200+ SCIAC games\", price gated behind SIGN UP",
    "shop": "live — Athletic Solutions \"CONFERENCE STORE\", prices shown ($7.82–$135.99), Gift Card, NIL athlete storefronts",
    "fantasy": "absent",
    "social": "\"#SCIACTION\" Instagram embed in left rail (@thesciac); no header/footer icons",
    "heroCopy": "MEN'S BASKETBALL ATHLETES OF THE WEEK",
    "cms": "SIDEARM",
    "breakage": "2026 Baseball standings default in December; Photo Galleries/Videos stale (2024/2023); October calendar default, duplicate fixtures; sponsor \"Moltena\"; store heading \"SHOP BYDEPARTMENT\"",
    "steals": [
      {
        "tag": "feature",
        "text": "Persistent scoreboard strip above the masthead with \"Filter by Sport\" and per-game \"Expand/Collapse Game Media\" toggles hiding Live video + Live stats until tapped."
      },
      {
        "tag": "story",
        "text": "Star-led rotating hero built entirely from dated award graphics (\"ATHLETES OF THE WEEK\", \"ALL-REGION\") with athlete faces — no score or sales CTA needed."
      },
      {
        "tag": "story",
        "text": "\"Athletes of the Week\" as a weekly franchise in every in-season sport, reused as hero slide, headline, social post, and a rotating \"Read Feature\" card."
      },
      {
        "tag": "social",
        "text": "Branded hashtag rail \"#SCIACTION\" embedding @thesciac Instagram in the left rail under Standings, with \"Load More Posts\" instead of header/footer icon clutter."
      }
    ]
  },
  {
    "id": 147,
    "name": "Southern Collegiate",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 15,
    "domain": "scacsports.com",
    "heroVerdict": "story-led",
    "tickets": "absent — no tickets link or text",
    "streaming": "FloCollege branded \"SCAC Network\" — \"Watch SCAC Athletics Live & On Demand\", no price shown; landing claims no upcoming events despite Dec 16 fixtures",
    "shop": "live — Athletic Solutions \"Official Online Store\", prices shown ($29.99–$74.99, gift card $25–$100), NIL athlete storefronts",
    "fantasy": "absent",
    "social": "six-icon nav row (network/Facebook/Twitter/podcast/Instagram/YouTube) rendering as blank white circles; \"#SCACPRIDE\" module",
    "heroCopy": "SCAC Men's Basketball Student-Athlete of the Week - Week 6",
    "cms": "PrestoSports",
    "breakage": "SPORTS nav opens raw unstyled dropdown page; blank VIDEOS rail/tabs/Championship Central; \"30th Anniversary 1991-2021\" module live in Dec 2026; ARCHIVES lands on 2021-22 news; intermittent blank homepage reload",
    "steals": [
      {
        "tag": "story",
        "text": "Story-led HEADLINES carousel as the hero, dated award/week-in-review headlines rotating above the fold, with \"MORE HEADLINES\" repeating the same six for scannability."
      },
      {
        "tag": "story",
        "text": "Weekly awards franchise (\"Student-Athlete of the Week\", \"Player of the Week\" by sport) as the recurring news engine in a quiet December week."
      },
      {
        "tag": "story",
        "text": "Values story as headline (\"2025-26 Winter All-Sportsmanship Teams\") — sportsmanship as publishable content, not a PDF."
      },
      {
        "tag": "promotion",
        "text": "Member-school logo strip across the very top of every page — instant league identity and school click-through."
      }
    ]
  },
  {
    "id": 148,
    "name": "SLIAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 15,
    "domain": "sliac.org",
    "heroVerdict": "story-led",
    "tickets": "championship-only, priced — HomeTown Ticketing only, no cash sales, General Admission: $5 / Students with ID: $3 / Children 5 and Under: Free",
    "streaming": "CollegeCasts — \"Official Broadcast Partner of the SLIAC\", banner/footer presence, no watch hub or pricing",
    "shop": "absent",
    "fantasy": "absent",
    "social": "header icons (X/Instagram/Facebook) plus embedded \"Social Media\" stream (All/Facebook filters)",
    "heroCopy": "SLIAC Players of the Week",
    "cms": "SIDEARM",
    "breakage": "\"View Full Schedule\" 404s; \"Jan 2 / FINAL\" future fixture leads scoreboard; logo alt \"Coastal Collegiate Sports Association\" wrong conference; women's soccer standings default; blank Athlete of the Week; splash stuck >10 seconds",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a weekly awards story, not a score — \"SLIAC Players of the Week\" as the hero card, refreshed every Monday."
      },
      {
        "tag": "story",
        "text": "Run a named athlete Q&A franchise (\"Eye on the SLIAC\") with fixed subheads and a \"Quick Questions\" closer (hype song / pregame ritual / biggest fan) — repeatable, low-lift, personality-led."
      },
      {
        "tag": "story",
        "text": "Pair every feature with a \"Related Stories\" rail mixing awards, features, and season previews to keep readers circulating."
      },
      {
        "tag": "promotion",
        "text": "Championship countdown header (\"59 DAYS / NEXT CHAMPIONSHIP\") with date, sport, and host city — turns a schedule page into a campaign."
      }
    ]
  },
  {
    "id": 149,
    "name": "SUNYAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 15,
    "domain": "sunyacsports.com",
    "heroVerdict": "story-led",
    "tickets": "absent — no nav item or pricing anywhere",
    "streaming": "SUNYAC Sports Network on Hudl TV — Live/Upcoming 211, Recent 3,677 replays, no price or sign-in prompt",
    "shop": "absent",
    "fantasy": "absent",
    "social": "header Facebook/X/Instagram icons (X labelled \"Twitter\") plus oversized yellow \"FOLLOW US ON FACEBOOK / X / INSTAGRAM\" banners",
    "heroCopy": "SPRY SUNYAC ATHLETES OF THE WEEK - DECEMBER 15",
    "cms": "PrestoSports",
    "breakage": "blank hero imagery on every carousel slide; blank Stat Leaders/Scoreboard Events/Videos tabs; broken school logos in standings/schedule/news; Photos stale since Oct 31, 2026; \"Dehli\", \"OFTHEWEEK\" typos; duplicate broadcasts",
    "steals": [
      {
        "tag": "story",
        "text": "Story-led rotating \"Top Stories\" hero with date, sport label, \"Line Score\" button, Play/Pause and \"More headlines\" — lead with the championship/weekly-honours narrative, not a scoreboard."
      },
      {
        "tag": "story",
        "text": "Same-day \"Spry SUNYAC Athletes of the Week - December 15\" as the top story: a dated weekly franchise that guarantees fresh hero content every week."
      },
      {
        "tag": "story",
        "text": "Championship arc told across consecutive headlines (\"Hutter's Overtime Winner…\" then \"NATIONAL CHAMPS!!…First National Title\") — sequence stories as a journey, not isolated releases."
      },
      {
        "tag": "promotion",
        "text": "Sponsor-named weekly property: Spry owns Athletes of the Week in the headline itself, in the module sponsor slot and in the Sponsors row."
      }
    ]
  },
  {
    "id": 150,
    "name": "USA South",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 15,
    "domain": "usasouth.net",
    "heroVerdict": "story-led",
    "tickets": "absent — including the championships page",
    "streaming": "FloCollege named in member strip/footer but main partner link 404s on a game day; per-game Video links, no price before sign-up",
    "shop": "absent",
    "fantasy": "absent",
    "social": "top-nav icons only (Facebook/X/Instagram/YouTube, X labelled \"Twitter\"); no feed embed",
    "heroCopy": "USA South Athletes of the Week - December 14, 2026",
    "cms": "SIDEARM",
    "breakage": "dead primary FloCollege partner link; completed 2026 Football standings default; November calendar default burying today; championships links promised but absent; duplicated sportsmanship bullet; hero auto-rotates under cursor",
    "steals": [
      {
        "tag": "story",
        "text": "Four-card auto-rotating NEWS hero with date/category kickers, thumbnail rail, pause control, and \"READ MORE\" — yesterday's Athletes of the Week leads."
      },
      {
        "tag": "story",
        "text": "Weekly Athletes of the Week as a dated, graphic-led franchise (\"ATHLETES OF THE WEEK / DECEMBER 14, 2026\") anchoring the hero every Monday."
      },
      {
        "tag": "social",
        "text": "#WhyD3Wednesday: one named student-athlete + school per episode, reused as hero story, all 3 homepage Videos tiles, and Related Videos — a single hashtag franchise filling every video slot."
      },
      {
        "tag": "social",
        "text": "#FlashbackFriday alumni/history feature (#FlashbackFriday: Darilyn Nieto (Salem)) as the second recurring weekday franchise."
      }
    ]
  },
  {
    "id": 151,
    "name": "United East",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 15,
    "domain": "gounitedeast.com",
    "heroVerdict": "story-led",
    "tickets": "championship-only, priced — Hudl Tickets, $8 – Adults / $5 – Students (17 & under); Seniors (60 & older) / Free – United East Students, Faculty, and Staff with valid campus ID; Children (5 & under)",
    "streaming": "none named — no watch hub, per-event video icons to host schools",
    "shop": "absent",
    "fantasy": "absent",
    "social": "Instagram embed only (@gounitedeast); no header/footer icons",
    "heroCopy": "United East Players of the Week - December 14, 2026",
    "cms": "SIDEARM",
    "breakage": "ticket menu links hardcoded to http:// triggering \"Site is not secure\"; blank Hudl ticket iframe; hero text covering lead athlete's face; NEAC legacy residue (hero alt \"NEAC\"); sponsor alt \"Test 2 / Test 3 / Test 4\"",
    "steals": [
      {
        "tag": "story",
        "text": "Lead the homepage with a rotating Top Stories carousel whose first slide is yesterday's Players of the Week, with date, headline, and a two-sentence datelined excerpt."
      },
      {
        "tag": "story",
        "text": "Run a fixed weekly honors franchise (\"United East Players of the Week - December 14, 2026\") so the homepage always has a fresh, predictable story."
      },
      {
        "tag": "story",
        "text": "Pair men's and women's preseason polls as twin homepage stories to fill the winter calendar."
      },
      {
        "tag": "story",
        "text": "Use an all-sports cup announcement (\"2026-27 Presidents' Cup Fall Standings\") as a mid-December story when few games are played."
      }
    ]
  },
  {
    "id": 152,
    "name": "University Athletic Association",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 16,
    "domain": "uaasports.info",
    "heroVerdict": "story-led",
    "tickets": "absent — no tickets link or pricing anywhere",
    "streaming": "FloCollege — $9.99/mo annual, $12.99 family, $29.99 monthly, \"GET 8 MONTHS FREE\"; header logo link 404s",
    "shop": "blocked — BSN Sideline store (\"SHOP UAA GEAR\", hamburger-only), Cloudflare wall; no products or prices recorded",
    "fantasy": "absent",
    "social": "absent entirely — no social icons anywhere on the homepage",
    "heroCopy": "NCAA Story: Washington University in St. Louis soccer star Kate Martin Focused on her Environment as NCAA Champion, Elite Scholar-Athlete",
    "cms": "SIDEARM",
    "breakage": "FloCollege header link 404s; empty Athletes of the Week region; mobile Scoreboard/schedule/standings 404s; stale Dec 10 hero; no social presence",
    "steals": [
      {
        "tag": "story",
        "text": "Lead with scholar-athlete/human-interest features in a two-thirds hero with thumbnail shortcuts and a dated category eyebrow."
      },
      {
        "tag": "story",
        "text": "Make member-school identity the header itself — pennants with location + university/athletics/staff quick links."
      },
      {
        "tag": "feature",
        "text": "Default the right rail to standings with Schedule/Results tabs and a sport selector, keeping utility beside story."
      },
      {
        "tag": "feature",
        "text": "One composite schedule with sport/school/date filters plus calendar/RSS/Excel/text subscribe options."
      }
    ]
  },
  {
    "id": 153,
    "name": "Upper Midwest",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 16,
    "domain": "umacathletics.com",
    "heroVerdict": "story-led",
    "tickets": "absent as a league product — per-event school links only, no prices",
    "streaming": "UMAC Sports Network on Hudl — \"Watch UMAC Broadcasts All in One Place\", free app, no subscription price; banner destination 404s",
    "shop": "live but buried under ABOUT — Athletic Solutions store, $10.99–$135.99, gift card, NIL storefronts",
    "fantasy": "absent",
    "social": "header icons (Instagram/Facebook/X/YouTube) + \"Social Media Central\" in MEDIA menu; SOCIAL MEDIA wall rendered empty",
    "heroCopy": "D3football.com All-Region honors announced",
    "cms": "SIDEARM",
    "breakage": "streaming banner 404s; empty SOCIAL MEDIA wall; empty TRENDING rail; stale Dec 9 hero; shop run-togethers (\"SHOP BYDEPARTMENT\")",
    "steals": [
      {
        "tag": "story",
        "text": "Awards/honors carousel as the hero during a quiet fixture week — keeps the homepage feeling alive without live games."
      },
      {
        "tag": "feature",
        "text": "Member-logo strip above the nav as permanent federation identity."
      },
      {
        "tag": "feature",
        "text": "Standings rail pinned beside the hero, tabbed by sport with \"Full Standings\" exits."
      },
      {
        "tag": "feature",
        "text": "Schedule with Upcoming/Results toggle plus sport AND school filters on the homepage itself."
      }
    ]
  },
  {
    "id": 154,
    "name": "WIAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 16,
    "domain": "wiacsports.com",
    "heroVerdict": "story-led",
    "tickets": "absent, host-delegated — no current pricing (past championship \"Adults $20, Students $10, Children $10\" in search only)",
    "streaming": "WIAC Network on Hudl TV — presented free, no price shown; schedule flags some streams \"Video ($)\"",
    "shop": "blocked — BSN Sideline store linked from nav (BSN block #13), Cloudflare wall; pricing unverified",
    "fantasy": "absent",
    "social": "vertical red icon rail left of hero — X/Facebook/Instagram only, no YouTube/TikTok",
    "heroCopy": "WIAC ANNOUNCES CONFERENCE-WIDE PARTNERSHIP WITH TEAMWORKS",
    "cms": "SIDEARM",
    "breakage": "footer alt names wrong conference (\"Western Intercollegiate Athletic Conference\"); insecure-http stats link; Championship Central spacing collapses; free-vs-paid streaming contradiction",
    "steals": [
      {
        "tag": "commercial",
        "text": "Give Watch + Shop top-nav parity with sports — WIAC NETWORK and SHOP sit in the primary bar, not buried in About."
      },
      {
        "tag": "story",
        "text": "Lead the hero with a conference-wide partnership announcement as a brand/commercial story, with a co-branded lockup graphic instead of a photo."
      },
      {
        "tag": "feature",
        "text": "Member-school logo rail above the nav as a permanent \"who we are\" strip and school-navigation shortcut."
      },
      {
        "tag": "feature",
        "text": "Upcoming-default scoreboard rail with Results/Standings tabs + sport filter beside the hero — utility without letting scores own the page."
      }
    ]
  },
  {
    "id": 155,
    "name": "Independent",
    "group": "college",
    "subgroup": "D-III",
    "status": "blocked",
    "blockedNote": "No league site exists — D-III Independents are unaffiliated schools with no league office or official homepage, verified by search 2026-12-15; all five pillars absent by definition, 0 steals. Filed as a Wave 16 capture in the sweep, recorded here as blocked since there is no site to capture."
  },
  {
    "id": 156,
    "name": "American Midwest",
    "group": "college",
    "subgroup": "NAIA",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 16,
    "domain": "amcsportsonline.com",
    "heroVerdict": "story-led",
    "tickets": "absent — no nav item, no pricing, tickets search blank",
    "streaming": "Watch AMC on Urban Edge Network — \"FREE TO WATCH\", generic landing, no price",
    "shop": "live via banner only — Athletic Solutions store, $24.99–$94.99, \"ORDER BY DECEMBER 15 TO ENSURE CHRISTMAS DELIVERY\", NIL storefronts",
    "fantasy": "absent",
    "social": "hidden behind header grid icon + footer row + Media-menu Social Media Index; \"Twitter\" label vs X icon; no feed/handles",
    "heroCopy": "American Midwest Conference Announces Leadership Transition, Interim Commissioner and Executive Search",
    "cms": "PrestoSports",
    "breakage": "every news image black/broken; empty Events tabs vs live composite schedule; dead /landing/archive route; footer placeholder \"Link | Link | Link\"; finished-season volleyball standings default",
    "steals": [
      {
        "tag": "story",
        "text": "Lead with one oversized institutional story card + 4 honors cards when there's no marquee game — but date-stamp it and rotate same-day content above it."
      },
      {
        "tag": "feature",
        "text": "Member-school logo strip directly under the nav as instant conference identity/social proof."
      },
      {
        "tag": "feature",
        "text": "Composite all-sports schedule defaulting to today with Event Type/Sport filters and List/Calendar toggle (/composite)."
      },
      {
        "tag": "feature",
        "text": "Per-sport \"Schedule | Stats | News\" triplets in the Sports mega-menu for deep utility without a stats hub."
      }
    ]
  },
  {
    "id": 157,
    "name": "Appalachian",
    "group": "college",
    "subgroup": "NAIA",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 16,
    "domain": "aacsports.com",
    "heroVerdict": "story-led",
    "tickets": "present but dead — nav TICKETS 404s, no pricing",
    "streaming": "none current — \"AAC Digital Network\" only in old snippets, no service or price promoted",
    "shop": "absent",
    "fantasy": "absent",
    "social": "header icons (Facebook/Twitter/YouTube/Instagram/Threads) + five oversized \"Follow Us On…\" pre-footer cards; still \"Twitter\", not X",
    "heroCopy": "WEEK 6: AAC MEN'S WRESTLER OF THE WEEK",
    "cms": "PrestoSports",
    "breakage": "TICKETS and More headlines both 404; black hero with no photography, duplicate slides; empty Schedule panel and Featured Athletes; football standings default in December",
    "steals": [
      {
        "tag": "story",
        "text": "Full-viewport award-of-the-week hero with same-day date — steal the freshness cadence, but pair it with real photography and a CTA."
      },
      {
        "tag": "story",
        "text": "Three-headline rotator strip at the hero foot for secondary stories without shrinking the lead."
      },
      {
        "tag": "promotion",
        "text": "Member-school logo strip immediately under the hero as instant conference-identity proof."
      },
      {
        "tag": "feature",
        "text": "Events/Results schedule tabs with an All Sports dropdown and a single \"COMPOSITE\" escape hatch to the full calendar."
      }
    ]
  },
  {
    "id": 158,
    "name": "California Pacific",
    "group": "college",
    "subgroup": "NAIA",
    "status": "blocked",
    "blockedNote": "Could not be captured 2026-12-15: calpacathletics.com blank soft-block after human verification on two capture attempts — verification passed, then a blank /landing/index on every route. Homepage and all five pillars blocked, not absent; nothing invented."
  },
  {
    "id": 159,
    "name": "Cascade",
    "group": "college",
    "subgroup": "NAIA",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 16,
    "domain": "cascadeconference.org",
    "heroVerdict": "story-led",
    "tickets": "absent — sporadic school buy-tickets icons only, no pricing",
    "streaming": "Cascade Sports Network on Hudl TV — per-school + Championships + podcast channels, no price shown",
    "shop": "absent — announced Athletic Solutions NIL store, generic search \"Found 0 athletes\", no CCC product or price",
    "fantasy": "absent",
    "social": "nav icons + \"#ThisIsTheCCC\" parallax band + Instagram Social Zone; none in footer",
    "heroCopy": "FIVE BATTLIN' BEARS EARN 2026 NAIA MEN'S SOCCER ALL-AMERICAN HONORS",
    "cms": "SIDEARM",
    "breakage": "empty Featured Athletes box; alt text \"Cascade Collegeiate Conference\" and hero alt \"dfgfsf\"; duplicate fixtures; typos (\"Cakdwell, Idaho\", \"Evergreen State Collge\")",
    "steals": [
      {
        "tag": "story",
        "text": "5-slide dated Top Stories hero carousel with pause/dots — steal the format, but add a same-day gameday slide so it isn't yesterday's honors on a game day."
      },
      {
        "tag": "story",
        "text": "Honors/All-American and sponsored weekly-award stories as the default hero/news diet — a low-cost daily content engine."
      },
      {
        "tag": "feature",
        "text": "Tabbed Upcoming Events / Recent Results / Standings module with Filter By School directly under the hero."
      },
      {
        "tag": "feature",
        "text": "Per-event live video/audio/stats icon links on every schedule card."
      }
    ]
  },
  {
    "id": 160,
    "name": "Chicagoland",
    "group": "college",
    "subgroup": "NAIA",
    "status": "blocked",
    "blockedNote": "Could not be captured 2026-12-15: live domain ccacsports.com (chicagolandccac.com does not resolve) blank soft-block after human verification on two capture attempts — \"Max challenge attempts exceeded. Please refresh the page to try again!\" Homepage and all five pillars blocked, not absent; nothing invented."
  },
  {
    "id": 161,
    "name": "Continental",
    "group": "college",
    "subgroup": "NAIA",
    "status": "blocked",
    "blockedNote": "Could not be captured 2026-12-15: continentalathletics.com blank soft-block after human verification on two capture attempts — verification passed, then a blank /landing/index domain-wide. Homepage and all five pillars blocked, not absent; nothing invented."
  },
  {
    "id": 162,
    "name": "Crossroads",
    "group": "college",
    "subgroup": "NAIA",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 17,
    "domain": "crossroadsleague.com",
    "heroVerdict": "story-led",
    "tickets": "absent — \"Purchase Tickets\" once as non-linked text, no seller or pricing",
    "streaming": "none named — per-event Video links are opaque redirects to host schools",
    "shop": "absent",
    "fantasy": "absent",
    "social": "header icons (Facebook, X-Twitter, email, RSS) beside member logos + \"TWITTER / @Crossroads_NAIA\" banner tile; no footer social",
    "heroCopy": "Featured Headlines",
    "cms": "PrestoSports",
    "breakage": "league logo broken site-wide (alt text in nav); hero/news thumbnails black boxes; \"7events\" [sic]; Championship Central intro names wrong season (2025-2026), unfinished sentence",
    "steals": [
      {
        "tag": "story",
        "text": "1-large + 3-stacked \"Featured Headlines\" hero that gives four recaps above the fold without a carousel."
      },
      {
        "tag": "story",
        "text": "Awards as permanent homepage tiles: \"ATHLETE OF THE WEEK\" and \"ACADEMIC HONORS\" beside Championship Central."
      },
      {
        "tag": "feature",
        "text": "One composite schedule for all sports with List/Calendar views, Event Type + Sport filters, venue lines, and RSS/Calendar export."
      },
      {
        "tag": "feature",
        "text": "Tabbed Standings / Rankings / Past Champions module plus an All-Sports Standings sidebar, reused identically on homepage and sport hubs."
      }
    ]
  },
  {
    "id": 163,
    "name": "Frontier",
    "group": "college",
    "subgroup": "NAIA",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 17,
    "domain": "fcsports.org",
    "heroVerdict": "story-led",
    "tickets": "fragmented/blocked — no nav item; 2026 softball ladder \"$15.00 Adults • $10.00 K-12 and Seniors • $45.00 All-Tournament Pass • FREE: FC students with ID's\" in search snippet only, championship page errors",
    "streaming": "Frontier Streaming Central — directory of 12 member schools' YouTube channels, no price shown",
    "shop": "absent",
    "fantasy": "absent",
    "social": "4×2 icon grid in hero right rail (Facebook, X, Instagram, YouTube, RSS, email, map pin, trophy); no top-nav social row",
    "heroCopy": "THREE DECADES IN THE MAKING. NATION'S TOP DEFENSE FUELS MONTANA TECH'S TITLE RUN",
    "cms": "SIDEARM",
    "breakage": "sport-schedule and championship routes return sorry.ashx error; Campus Headlines empty (\"THERE IS CURRENTLY NO HEADLINE AVAILABLE.\"); streaming directory lists 12 schools vs 17 in filter; stale season labels",
    "steals": [
      {
        "tag": "story",
        "text": "One oversized, dated, narrative hero (\"THREE DECADES IN THE MAKING…\") instead of a rotating scoreboard — championship-week storytelling as the homepage."
      },
      {
        "tag": "story",
        "text": "\"Campus Headlines\" all-member aggregation giving every school homepage equity in one long module."
      },
      {
        "tag": "feature",
        "text": "\"FILTER CONTENT BY SCHOOL:\" 17-logo strip at the very top, personalizing a conference site by school before any nav."
      },
      {
        "tag": "social",
        "text": "Social icon grid in the hero right rail (not buried in footer), treating follow actions as above-fold inventory."
      }
    ]
  },
  {
    "id": 164,
    "name": "Great Plains",
    "group": "college",
    "subgroup": "NAIA",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 17,
    "domain": "gpacsports.com",
    "heroVerdict": "story-led",
    "tickets": "absent everywhere checked, no pricing",
    "streaming": "GPAC Network on Hudl — \"OFFICIAL STREAMING HOME OF GPAC SPORTS\", TV-app badges, no price shown (lock icon implies some gating)",
    "shop": "absent",
    "fantasy": "absent",
    "social": "X/Instagram icons top-right and footer, both linking to platform homepages with no handle",
    "heroCopy": "Featured Headlines",
    "cms": "PrestoSports",
    "breakage": "hero photo panel blank on all slides; member logos broken (alt text); \"Next Event\" countdown zeroed on gameday; duplicate news/stream listings; stale Dec 9 hero",
    "steals": [
      {
        "tag": "story",
        "text": "Six-slide \"Featured Headlines\" hero that auto-mirrors the six newest news posts — zero extra curation to keep the hero fresh."
      },
      {
        "tag": "story",
        "text": "Sponsor-named weekly awards across every sport (\"Hauff Mid-America Sports ...-of-the-Week\") as a reliable, sellable content drumbeat."
      },
      {
        "tag": "promotion",
        "text": "\"GPAC Unpacked\" as a named video/feature franchise promoted in a homepage banner tile, housed as a YouTube playlist."
      },
      {
        "tag": "video",
        "text": "Single conference streaming home (GPAC Network on Hudl) with \"OFFICIAL STREAMING HOME OF GPAC SPORTS\" branding, member-school filter, Live/Upcoming + deep Recent archive, and TV-app badges (Apple TV/Roku/Fire TV/Android TV) promoted on the league homepage."
      }
    ]
  },
  {
    "id": 165,
    "name": "Great Southwest",
    "group": "college",
    "subgroup": "NAIA",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 17,
    "domain": "gsacsports.org",
    "heroVerdict": "story-led",
    "tickets": "present but empty — tickets.gsacsports.org \"Check Back Soon!\", no events, no pricing",
    "streaming": "Overnght — \"Subscription required\" badges, no price shown; nav \"WATCH LIVE\" subdomain does not resolve",
    "shop": "absent",
    "fantasy": "absent",
    "social": "persistent floating right-edge rail (X labelled \"Twitter\", Instagram, Facebook, Video); no footer social",
    "heroCopy": "GSAC PLAYERS OF THE WEEK — DECEMBER 7, 2026 — WEEK 16",
    "cms": "SIDEARM",
    "breakage": "Full Calendar 404s; All News errors at sorry.ashx; WATCH LIVE subdomain DNS-dead; tickets store empty in basketball season; homepage H1 still \"Golden State Athletic Conference\"",
    "steals": [
      {
        "tag": "feature",
        "text": "SPORTS mega-menu organized by Fall/Winter/Spring with Schedule / Standings / Stats / News links per sport — one hover to any pillar."
      },
      {
        "tag": "feature",
        "text": "Homepage scoreboard rail with Upcoming/Results/Standings tabs, sport filter, and per-game live-video + live-stats icon links."
      },
      {
        "tag": "story",
        "text": "Sponsored weekly franchise \"GSAC Announces Players of the Week — Week 16, Presented by Athletic Solutions\" as the hero graphic template."
      },
      {
        "tag": "commercial",
        "text": "Tan \"TICKETS\" and \"WATCH LIVE\" pills permanently in the primary nav."
      }
    ]
  },
  {
    "id": 166,
    "name": "HBCU Athletic",
    "group": "college",
    "subgroup": "NAIA",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 17,
    "domain": "hbcuac.org",
    "heroVerdict": "story-led",
    "tickets": "present but stale — past championships still on sale (\"$5 Admission\" Cheer & Dance, February 2026; hotel blocks \"$68.00 – $159.00\", cutoffs February 2025), no 2027 info",
    "streaming": "Urban Edge Network / HBCU+ — \"FREE TO WATCH\", no price shown; \"HBCUAC TV\" nav route renders blank",
    "shop": "absent",
    "fantasy": "absent",
    "social": "nav icons (Facebook, X, Instagram, LinkedIn, email) + \"#WhereWinnersThrive\" section",
    "heroCopy": "TALLADEGA, HUSTON-TILLOTSON, JARVIS CHRISTIAN GRAB WEEK 7 HBCUAC MEN'S BASKETBALL HONORS",
    "cms": null,
    "breakage": "blank/black hero and news images; men's basketball template error (\"OOOPS!\"); HBCUAC TV blank route; empty Featured Athletes/Photo Gallery; footer template leak \"${altText} Logo\"; volleyball standings default",
    "steals": [
      {
        "tag": "story",
        "text": "Weekly honors as a multi-school hero franchise: \"Week 7\" men's + women's awards naming 2–3 schools per headline spreads homepage glory across members on a predictable Monday cadence."
      },
      {
        "tag": "story",
        "text": "\"Inaugural\" awards for a new sport (indoor track) as a launch story — manufacture a first-ever moment instead of waiting for a championship."
      },
      {
        "tag": "promotion",
        "text": "\"#WhereWinnersThrive\" as a single ownable hashtag anchoring the social section and footer identity."
      },
      {
        "tag": "promotion",
        "text": "\"#ChampionshipSZN\" championship-week branding on Tournament Central, with per-sport championship logo lockups."
      }
    ]
  },
  {
    "id": 167,
    "name": "Heart of America",
    "group": "college",
    "subgroup": "NAIA",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 17,
    "domain": "heartofamericaconference.com",
    "heroVerdict": "story-led",
    "tickets": "present but article-buried — no hub, nav entry, or pricing",
    "streaming": "Heart Conference Network on Hudl TV — \"OFFICIAL DIGITAL NETWORK OF THE HEART OF AMERICA ATHLETIC CONFERENCE\", no price shown; banner says \"HEART NETWORK ON UEN\"",
    "shop": "blocked — BSN Sideline \"SIDELINE STORE\" (BSN block #16), Cloudflare \"Verify you are human\" wall; no products or prices recorded",
    "fantasy": "absent",
    "social": "triple placement — nav icons, oversized \"FOLLOW US ON …\" cards, footer row",
    "heroCopy": "CENTRAL METHODIST PLACES THREE ON 2026 NAIA WOMEN'S SOCCER ALL-AMERICA TEAMS",
    "cms": "PrestoSports",
    "breakage": "all five hero thumbnails broken/black; three member logos broken site-wide; empty VIDEOS section; football standings default in mid-December; Championship Central wrong year",
    "steals": [
      {
        "tag": "story",
        "text": "One-big/four-small \"Top Stories\" grid with date+sport kicker on every tile — instant freshness proof; lead story dated today."
      },
      {
        "tag": "story",
        "text": "Awards/All-America wire as the default news engine in the off-season gaps — cheap, school-supplied, keeps hero current daily."
      },
      {
        "tag": "promotion",
        "text": "Member-school logo strip as the very first homepage element — every school sees itself above the fold."
      },
      {
        "tag": "feature",
        "text": "Composite schedule with List/Calendar toggle, Event Type filter, Print/Download, and \"Live stats\" on every event."
      }
    ]
  },
  {
    "id": 168,
    "name": "Kansas Collegiate",
    "group": "college",
    "subgroup": "NAIA",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 17,
    "domain": "kcacsports.com",
    "heroVerdict": "story-led",
    "tickets": "present but blocked — orange nav TICKETS lands on blank embed, \"kcac.hometownticketing.com refused to connect\", no pricing; TicketSmarter named official resale marketplace",
    "streaming": "KCAC Network on Urban Edge Network — \"FREE TO WATCH\", generic landing, no price",
    "shop": "not live — \"Official KCAC Championship Merchandise Stores, Powered by Game One - Coming Soon!\"",
    "fantasy": "absent",
    "social": "filterable Social Media wall below hero (Show All/Instagram/Facebook + Load More); no social icons in top nav",
    "heroCopy": "Five KCAC Student-Athletes Earn NAIA Men's Soccer All-America Honors",
    "cms": "SIDEARM",
    "breakage": "tickets embed refused to connect; stats + ticketing Cloudflare walls; empty Countdown band; football standings default; alt typos (\"Hometown TIcketing\", \"Dodge CIty, Kan.\")",
    "steals": [
      {
        "tag": "story",
        "text": "Monday honors batch as hero rotation: one Dec. 14 date stamp across soccer/football/wrestling makes the league feel alive daily."
      },
      {
        "tag": "story",
        "text": "\"Players of the Week\" + \"Past Recipients\" rail pairing current stars with an archive."
      },
      {
        "tag": "promotion",
        "text": "Sponsor carousel above the nav with pause/prev/next — premium inventory without interrupting the hero."
      },
      {
        "tag": "promotion",
        "text": "Named presenting sponsor on weekly honors graphics (\"presented by Athletic Solutions\" on sport pages)."
      }
    ]
  },
  {
    "id": 169,
    "name": "Mid-South",
    "group": "college",
    "subgroup": "NAIA",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 17,
    "domain": "mid-southconference.org",
    "heroVerdict": "story-led",
    "tickets": "present but broken/blocked — HomeTown embed \"msc.hometownticketing.com refused to connect\", storefront Cloudflare-walled, no pricing",
    "streaming": "MSC Sports Network on Team1Sports/Hudl TV — no price shown, newest broadcast Nov 13, 2026",
    "shop": "absent",
    "fantasy": "absent",
    "social": "five icons top-right of sticky header (Instagram, Facebook, Twitter/X, YouTube, Flickr); no feed/embed or follow prompt in body/footer",
    "heroCopy": "LATEST NEWS",
    "cms": "SIDEARM",
    "breakage": "tickets embed refused to connect; stats stale 2024-25 URL + Cloudflare loop; STANDINGS tab defaults to \"2021-22 Women's Tennis Standings\"; composite schedule opens on October fixtures",
    "steals": [
      {
        "tag": "story",
        "text": "Awards-led hero rotation: turn weekly honors into the homepage lead with branded \"SWIMMER OF THE WEEK\" athlete graphics — cheap, repeatable star-making for a small league."
      },
      {
        "tag": "story",
        "text": "\"ATHLETES OF THE WEEK\" card carousel with \"View Past Winners\" archive — a season-long recognition franchise from existing releases."
      },
      {
        "tag": "feature",
        "text": "Above-the-fold SCHEDULE / RESULTS / STANDINGS tab panel with sport + date filters beside the hero — utility data without leaving the homepage."
      },
      {
        "tag": "feature",
        "text": "Composite calendar with \"Subscribe With...\" iOS/Windows, Google Calendar, RSS, Excel, and Text Schedule exports — steal the multi-format subscribe row."
      }
    ]
  },
  {
    "id": 170,
    "name": "Red River",
    "group": "college",
    "subgroup": "NAIA",
    "status": "blocked",
    "blockedNote": "Could not be captured 2026-12-15: redriverconference.com blank soft-block after human verification on two capture attempts — verification passed, then a blank /landing/index on every route. Homepage and all five pillars blocked, not absent; nothing invented."
  },
  {
    "id": 171,
    "name": "River States",
    "group": "college",
    "subgroup": "NAIA",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 17,
    "domain": "riverstatesconference.com",
    "heroVerdict": "brand",
    "tickets": "absent — no Tickets nav, no pricing",
    "streaming": "none named — no Watch nav or streaming service on checked surfaces",
    "shop": "blocked — BSN Sideline \"Conference Store\" (BSN block #15), Cloudflare \"Verify you are human\" wall; price range unconfirmed",
    "fantasy": "absent",
    "social": "single Facebook link in header/footer; interior pages show YouTube in same slots instead",
    "heroCopy": "PLAYERS OF THE WEEK",
    "cms": "SIDEARM",
    "breakage": "hero/news 8 days stale, same hero image reused two weeks; \"Feburary 19-20\" typos; game labels \"on 12/15/2026 at null\"; Facebook/YouTube icon inconsistency; stats Cloudflare-blocked",
    "steals": [
      {
        "tag": "story",
        "text": "One templated weekly Players of the Week graphic as the permanent hero — a repeatable, low-lift star-recognition franchise any league can run weekly."
      },
      {
        "tag": "story",
        "text": "Pun-driven championship recap headlines (\"Turns the Tide\", \"Rio Run Continues\") as a house headline style."
      },
      {
        "tag": "feature",
        "text": "Events/Results tabbed schedule rail pinned beside the hero so gameday is always one glance away."
      },
      {
        "tag": "feature",
        "text": "Standings widget with a cross-sport selector on the homepage, not buried per-sport."
      }
    ]
  },
  {
    "id": 172,
    "name": "Sooner",
    "group": "college",
    "subgroup": "NAIA",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 18,
    "domain": "soonerathletic.org",
    "heroVerdict": "story-led",
    "tickets": "present but buried — \"Ticketing Partners\" logo page (Hometown Ticketing + TicketSmarter), no events or pricing",
    "streaming": "SAC Sports Network (sacsportsnetwork.com) on Hudl TV, all 12 school streams — no price and no \"free\" label shown",
    "shop": "absent",
    "fantasy": "absent",
    "social": "header icons only — Instagram, Facebook, X (labelled \"Twitter\"), RSS; no feed/embed",
    "heroCopy": "Snodgrass and Holmes Claim SAC Digital Scoreboards Women's Basketball Player of the Week Honors",
    "cms": "SIDEARM",
    "breakage": "red \"SAC\" splash delays every page load; \"Upcoming\" led with Dec 14 fixture on Dec 15; Videos rail led by Apr/May/Feb items; calendar defaults 10/16/2026 with duplicate rows; \"Atheltic\"/\"Waxhachie\"/\"Vancover\" typos; ticketing alt text \"4190\"/\"4191\", slug \"general-untitled-sportfile\"",
    "steals": [
      {
        "tag": "story",
        "text": "Sponsor-named weekly awards franchise (\"SAC Digital Scoreboards … Player of the Week Honors\") as the hero — a repeatable, sellable content series."
      },
      {
        "tag": "story",
        "text": "\"We Belong Here\" attendance-award and Champions of Character five-star stories — values/attendance proof points beyond results."
      },
      {
        "tag": "promotion",
        "text": "Commissioner's Cup standings reveal after fall championships — an all-sports race that gives every school a storyline."
      },
      {
        "tag": "feature",
        "text": "Member-logo strip above the nav — instant league geography/membership proof on every page."
      }
    ]
  },
  {
    "id": 173,
    "name": "Southern States",
    "group": "college",
    "subgroup": "NAIA",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 18,
    "domain": "ssacsports.com",
    "heroVerdict": "story-led",
    "tickets": "present but dead both routes — nav Tickets → sorry.ashx \"Something went wrong\"; HomeTown iframe refused to connect; no pricing",
    "streaming": "Urban Edge Network — \"FREE TO WATCH\", generic landing despite SSAC parameter",
    "shop": "absent",
    "fantasy": "absent",
    "social": "full-width embedded social wall mid-homepage plus header/footer icons (labelled \"Twiiter\")",
    "heroCopy": "Eleven Earn 2026 NAIA Men's Soccer All-America Honors",
    "cms": "SIDEARM",
    "breakage": "tickets dead on both routes; blank hero/stories until reload; empty trending/Award Winners/Championship Central modules; archive alt \"story.story_headline\"; \"Twiiter\"/\"Challenege\"/\"Vinaore\"/\"Brandon Bums\" typos; standings default finished men's soccer; double header on inner pages",
    "steals": [
      {
        "tag": "story",
        "text": "One-graphic honors hero: a single templated \"ALL-AMERICANS\" artwork + count-led headline (\"Eleven Earn…\") makes a release feel like a marquee moment without a photo shoot."
      },
      {
        "tag": "story",
        "text": "Lead + 4 dated cards + \"All Stories\" bar: a compact, always-fresh story package that proves recency with visible dates on every card."
      },
      {
        "tag": "feature",
        "text": "Composite schedule with sport + school filters and \"Subscribe With...\" (Google Calendar / RSS / Excel / iOS) — steal the subscribe menu, fix the default window to start today."
      },
      {
        "tag": "feature",
        "text": "Sports mega-menu organised Fall / Winter / Spring, each sport with Schedule + News + championship trophy link — seasonal IA a fan can scan in seconds."
      }
    ]
  },
  {
    "id": 174,
    "name": "Sun",
    "group": "college",
    "subgroup": "NAIA",
    "status": "captured",
    "captureDate": "2026-12-15",
    "wave": 18,
    "domain": "thesunconference.com",
    "heroVerdict": "commercial",
    "tickets": "present but empty — tickets.thesunconference.com \"Check Back Soon!\", zero events, no pricing; categories incl. Rodeo/Comedy/Nightlife",
    "streaming": "Sun Digital Network (thesundigitalnetwork.com) on Hudl TV, 4,813 recent broadcasts — no price shown",
    "shop": "absent",
    "fantasy": "absent",
    "social": "right-rail \"Social Media\" column \"@SUNCONFERENCE\" (~1/3 homepage width, embedded, LOAD MORE); no header/footer icons",
    "heroCopy": "LIVE SUN ACTION all season long",
    "cms": "SIDEARM",
    "breakage": "self-fixture \"Southeastern vs Southeastern\" with matching Buy-tickets link text; standings default \"2026 FOOTBALL STANDINGS\" + stale 2024 Esports; empty Countdown heading; SUN Stats a season stale (2025-26); \"Point Universiry\"/\"Jacksonvill\"/\"SCF-Brdaenton\" typos; news newest Dec 8; \"All right reserved.\"",
    "steals": [
      {
        "tag": "video",
        "text": "One league-branded network aggregating every school's Hudl TV feeds under a single domain (thesundigitalnetwork.com) with Live/Upcoming + Recent archive and per-school \"Sites\" selector — steal the aggregation, not the naming hygiene."
      },
      {
        "tag": "commercial",
        "text": "Hero given entirely to streaming: \"LIVE SUN ACTION all season long / Watch Now\" banner above all editorial — a clear, ownable watch-first hierarchy for a small league."
      },
      {
        "tag": "social",
        "text": "Social rail at ~1/3 of homepage width beside Stories, headed by the handle \"@SUNCONFERENCE\" with LOAD MORE — social treated as a primary content column, not footer icons."
      },
      {
        "tag": "story",
        "text": "Original athlete-interview series \"SUN PRESENTS / BEHIND THE BOX SCORE\" promoted inside the social rail — a named, repeatable feature franchise."
      }
    ]
  },
  {
    "id": 175,
    "name": "Wolverine–Hoosier",
    "group": "college",
    "subgroup": "NAIA",
    "status": "blocked",
    "blockedNote": "Could not be captured 2026-12-15: assigned whacsports.com does not resolve; live domain whac.net blank soft-block after human verification (gate solved twice, then blank /landing/index and /landing/headlines-featured on every route). Homepage and all five pillars blocked, not absent; nothing invented."
  },
  {
    "id": 176,
    "name": "LOVB (League One Volleyball)",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-12-25",
    "wave": 19,
    "domain": "lovb.com",
    "heroVerdict": "story-led",
    "tickets": "broken menu door — Tickets → tickets.lovb.com does not resolve; working Season Memberships page for 10 teams (no pricing) + per-match Buy Tickets on Schedule, no prices shown",
    "streaming": "USA Network Match of the Week; ESPN+ (36 matches); Yahoo! Sports, Fandango Stream (23 matches) and YouTube free — partner named per match on Schedule",
    "shop": "external Shopify shop.lovb.com — Shop by Team, replica jerseys $50.00 USD, free shipping on orders $75+",
    "fantasy": "absent — no fantasy game found; Season Memberships + free LOVB Insider email program",
    "social": "footer only — X, YouTube, TikTok, Instagram, Facebook icons",
    "heroCopy": "A New Era of LOVB Begins: 2026-27 Season Preview",
    "cms": null,
    "breakage": "ticker still says \"SIX VIBRANT TEAMS / ONE NEW LEAGUE\" against \"10 pro teams\" copy on the same homepage; Standings and Statistics menu doors land on \"Ball Out!\" error page (working /2027/standings and /2027/league-statistics found via search only); tickets.lovb.com DNS dead; \"A New Chapter Begin\" typo on Watch",
    "steals": [
      {
        "tag": "promotion",
        "text": "A named weekly tentpole — \"LOVB Match of the Week\" on a fixed Wednesday night, repeated on Schedule and in the How to Watch partner copy — gives one appointment window a broadcast identity."
      },
      {
        "tag": "feature",
        "text": "Put the watch door inside every fixture card (\"Watch Live On\" / \"Watch Replay On\" with the partner named per match) so the schedule itself answers where to watch, instead of sending fans to a separate guide."
      },
      {
        "tag": "commercial",
        "text": "Lead the shop with \"Shop by Team\" identity tiles and replica jerseys at a flat \"$50.00 USD\", using the persistent Shop pill on every page."
      }
    ]
  },
  {
    "id": 177,
    "name": "Major League Volleyball (MLV)",
    "group": "us",
    "status": "captured",
    "captureDate": "2026-12-25",
    "wave": 19,
    "domain": "mlvb.com",
    "heroVerdict": "brand",
    "tickets": "route-to-clubs — Ticketing Center tiles out to 12 club doors, no prices at league level; BUY TICKETS on only a subset of schedule cards",
    "streaming": "NBC/Peacock/NBCSN, ESPN platforms (ESPN+ Match of the Week), CBS Sports Network, ION, Scripps Sports and YouTube — 134 national broadcasts claimed, no prices stated",
    "shop": "external Shopify shopmlv.com — 2027 team apparel, hoodies $40.00, T-shirts $21.00, premium REN Athletics oversized hoodie $110.00",
    "fantasy": "absent — no fantasy game or membership door found",
    "social": "header + footer icons — Facebook, X, Instagram, YouTube, TikTok",
    "heroCopy": "SEE YOU IN THE MAJORS",
    "cms": "SportsEngine",
    "breakage": "formerly Pro Volleyball Federation — provolleyball.com redirects to mlvb.com, PVF branding replaced by MLV throughout; standings default to 2027 \"No standings to display\" while stats default to stale \"2026 MLV Regular Season\"; schedule start times largely \"TBA\" with no team or month filter; duplicated \"more more\" in How to Watch copy; SYITM hat sold at /products/mlv-2027-crew-socks",
    "steals": [
      {
        "tag": "feature",
        "text": "A single \"How to Watch\" page that turns a fragmented rights map into named weekly rituals — \"THURSDAY NIGHT RIVALRIES\", \"SUNDAY SHOWDOWNS\", \"FRIDAY NIGHTS ALL SEASON LONG\" — each with a \"How do I get …?\" door."
      },
      {
        "tag": "commercial",
        "text": "An off-season rebrand drop: \"2027 MLV Team Apparel Available Now!\" with uniform $40.00 hoodies / $21.00 T-shirts across every club plus one premium $110.00 designer line."
      },
      {
        "tag": "promotion",
        "text": "\"ADD TO CALENDAR\" on every fixture card paired with the watch-platform logo on the same card, so the schedule itself is the reminder and tune-in surface."
      }
    ]
  }
]
