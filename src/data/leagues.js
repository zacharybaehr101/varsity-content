// Leagues & Conferences index — 175 leagues, conferences and associations.
// Source of truth for names/grouping: varsity-league-index-2026-11-30.md.
// Captured-league evidence: varsity-leagues-wave1/2/3/4-sweep-2026-11-30.md
// (captures dated 2026-11-30). 39 captured, 1 blocked (USL Championship),
// 135 capture-coming. Coming leagues carry name + group/subgroup ONLY —
// no domain, hero or findings are invented for an uncaptured league.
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
    "status": "coming"
  },
  {
    "id": 10,
    "name": "Minor League Baseball",
    "group": "us",
    "status": "coming"
  },
  {
    "id": 11,
    "name": "AHL",
    "group": "us",
    "status": "coming"
  },
  {
    "id": 12,
    "name": "Premier Lacrosse League (PLL)",
    "group": "us",
    "status": "coming"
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
    "status": "coming"
  },
  {
    "id": 15,
    "name": "National Lacrosse League (NLL)",
    "group": "us",
    "status": "coming"
  },
  {
    "id": 16,
    "name": "UFL",
    "group": "us",
    "status": "coming"
  },
  {
    "id": 17,
    "name": "PBR",
    "group": "us",
    "status": "coming"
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
    "status": "coming"
  },
  {
    "id": 27,
    "name": "Brasileirão",
    "group": "intl",
    "status": "coming"
  },
  {
    "id": 28,
    "name": "Eredivisie",
    "group": "intl",
    "status": "coming"
  },
  {
    "id": 29,
    "name": "Scottish Premiership",
    "group": "intl",
    "status": "coming"
  },
  {
    "id": 30,
    "name": "FIFA",
    "group": "intl",
    "status": "coming"
  },
  {
    "id": 31,
    "name": "CONCACAF",
    "group": "intl",
    "status": "coming"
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
    "status": "coming"
  },
  {
    "id": 40,
    "name": "Formula E",
    "group": "intl",
    "status": "coming"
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
    "status": "coming"
  },
  {
    "id": 44,
    "name": "World Rugby",
    "group": "intl",
    "status": "coming"
  },
  {
    "id": 45,
    "name": "World Athletics",
    "group": "intl",
    "status": "coming"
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
    "status": "coming"
  },
  {
    "id": 52,
    "name": "X Games",
    "group": "emerging",
    "status": "coming"
  },
  {
    "id": 53,
    "name": "League of Legends",
    "group": "emerging",
    "status": "coming"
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
    "status": "coming"
  },
  {
    "id": 56,
    "name": "ASUN",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
  },
  {
    "id": 57,
    "name": "America East",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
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
    "status": "coming"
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
    "status": "coming"
  },
  {
    "id": 64,
    "name": "Big South",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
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
    "status": "coming"
  },
  {
    "id": 67,
    "name": "Coastal Athletic Association",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
  },
  {
    "id": 68,
    "name": "Conference USA",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
  },
  {
    "id": 69,
    "name": "Horizon League",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
  },
  {
    "id": 70,
    "name": "Ivy League",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
  },
  {
    "id": 71,
    "name": "MAAC",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
  },
  {
    "id": 72,
    "name": "Mid-American",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
  },
  {
    "id": 73,
    "name": "MEAC",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
  },
  {
    "id": 74,
    "name": "Missouri Valley",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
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
    "status": "coming"
  },
  {
    "id": 77,
    "name": "Ohio Valley",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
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
    "status": "coming"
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
    "status": "coming"
  },
  {
    "id": 82,
    "name": "Southland",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
  },
  {
    "id": 83,
    "name": "SWAC",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
  },
  {
    "id": 84,
    "name": "Summit League",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
  },
  {
    "id": 85,
    "name": "Sun Belt",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
  },
  {
    "id": 86,
    "name": "United Athletic",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
  },
  {
    "id": 87,
    "name": "West Coast",
    "group": "college",
    "subgroup": "D-I",
    "status": "coming"
  },
  {
    "id": 88,
    "name": "California Collegiate (CCAA)",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 89,
    "name": "Central Atlantic (CACC)",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 90,
    "name": "Central Intercollegiate (CIAA)",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 91,
    "name": "Conference Carolinas",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 92,
    "name": "East Coast",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 93,
    "name": "Great American",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 94,
    "name": "GLIAC",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 95,
    "name": "GLVC",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 96,
    "name": "Great Midwest",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 97,
    "name": "Great Northwest (GNAC)",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 98,
    "name": "Gulf South",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 99,
    "name": "Lone Star",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 100,
    "name": "Mid-America (MIAA)",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 101,
    "name": "Mountain East",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 102,
    "name": "Northeast-10",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 103,
    "name": "Northern Sun",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 104,
    "name": "Pacific West",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 105,
    "name": "Peach Belt",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 106,
    "name": "PSAC",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 107,
    "name": "Rocky Mountain (RMAC)",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 108,
    "name": "South Atlantic",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 109,
    "name": "SIAC",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 110,
    "name": "Sunshine State",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 111,
    "name": "Independent",
    "group": "college",
    "subgroup": "D-II",
    "status": "coming"
  },
  {
    "id": 112,
    "name": "Allegheny Mountain",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 113,
    "name": "American Rivers",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 114,
    "name": "American Southwest",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 115,
    "name": "Atlantic East",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 116,
    "name": "Centennial",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 117,
    "name": "CUNYAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 118,
    "name": "Coast to Coast",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 119,
    "name": "CCIW",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 120,
    "name": "Collegiate Conference of the South",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 121,
    "name": "Conference of New England",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 122,
    "name": "Empire 8",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 123,
    "name": "Great Northeast",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 124,
    "name": "Heartland",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 125,
    "name": "Landmark",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 126,
    "name": "Liberty League",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 127,
    "name": "Little East",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 128,
    "name": "MAC Commonwealth",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 129,
    "name": "MAC Freedom",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 130,
    "name": "MASCAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 131,
    "name": "Michigan Intercollegiate",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 132,
    "name": "Midwest",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 133,
    "name": "MIAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 134,
    "name": "NESCAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 135,
    "name": "NEWMAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 136,
    "name": "New Jersey Athletic",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 137,
    "name": "North Atlantic",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 138,
    "name": "North Coast",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 139,
    "name": "Northern Athletics",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 140,
    "name": "Northwest",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 141,
    "name": "Ohio Athletic",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 142,
    "name": "Old Dominion",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 143,
    "name": "Presidents'",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 144,
    "name": "Skyline",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 145,
    "name": "Southern Athletic Association",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 146,
    "name": "SCIAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 147,
    "name": "Southern Collegiate",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 148,
    "name": "SLIAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 149,
    "name": "SUNYAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 150,
    "name": "USA South",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 151,
    "name": "United East",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 152,
    "name": "University Athletic Association",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 153,
    "name": "Upper Midwest",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 154,
    "name": "WIAC",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 155,
    "name": "Independent",
    "group": "college",
    "subgroup": "D-III",
    "status": "coming"
  },
  {
    "id": 156,
    "name": "American Midwest",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 157,
    "name": "Appalachian",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 158,
    "name": "California Pacific",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 159,
    "name": "Cascade",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 160,
    "name": "Chicagoland",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 161,
    "name": "Continental",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 162,
    "name": "Crossroads",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 163,
    "name": "Frontier",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 164,
    "name": "Great Plains",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 165,
    "name": "Great Southwest",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 166,
    "name": "HBCU Athletic",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 167,
    "name": "Heart of America",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 168,
    "name": "Kansas Collegiate",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 169,
    "name": "Mid-South",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 170,
    "name": "Red River",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 171,
    "name": "River States",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 172,
    "name": "Sooner",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 173,
    "name": "Southern States",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 174,
    "name": "Sun",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  },
  {
    "id": 175,
    "name": "Wolverine–Hoosier",
    "group": "college",
    "subgroup": "NAIA",
    "status": "coming"
  }
]
