// Pillar-page deep dive, Wave 1 — captured 2026-12-25 (America/Chicago).
//
// Four pillar pages per school (Tickets / Ticket Central, sport schedule
// hub, roster / player profiles, Support / Giving / NIL) for 20 schools,
// from the Wave 1 report (varsity-pillars-wave1-2026-12-25.md). Evidence
// strings are verbatim copy/pricing as quoted in that report; emphasis
// and steal lines are drafted from its per-school sections. Blocked or
// partial routes are stated honestly — nothing is invented for a route
// that could not be reached. No scores, grades, or rankings.
//
// Wave recount (asserted in scripts/test-school-page.mjs):
//   80 pillars — 72 captured, 8 captured-in-part, 0 blocked/absent.
//   Ticket pricing shown anywhere: 11 of 20 schools.
//   Giving tiers with dollars: 6 of 20; named without dollars: 4; none: 10.

export const PILLAR_CAPTURE_DATE = '2026-12-25'

export const PILLAR_KEYS = ['tickets', 'schedule', 'roster', 'support']

export const PILLAR_TITLES = {
  tickets: 'Tickets / Ticket Central',
  schedule: 'Sport schedule hub',
  roster: 'Roster / player profiles',
  support: 'Support / Giving / NIL',
}

export const pillarsBySchoolId = {
  // University of Nebraska (D-I) — huskers.com, WMT Digital
  1: {
    domain: 'huskers.com',
    cms: 'WMT Digital',
    pillars: {
      tickets: {
        status: 'captured',
        url: 'https://huskers.com/tickets',
        emphasis: 'A sport-by-sport storefront grid, not a sales pitch — large "TICKET CENTRAL" hero, then "Buy Tickets" tiles by sport, with service and policy doors below. No pricing is shown on the page.',
        evidence: ['TICKET CENTRAL', 'Season Ticket Account / Manage Tickets / Fan Account', 'All sales are final. There are no refunds or exchanges.'],
        pricingShown: false,
        breakage: ['Policy boilerplate is buried below the tiles.'],
        steal: 'Put "Season Ticket Account / Manage Tickets / Fan Account" as first-class tiles beside the sport tiles — servicing existing buyers gets equal placement with selling new tickets.',
      },
      schedule: {
        status: 'captured',
        url: 'https://huskers.com/all-sports-schedule?eventTime=upcoming',
        emphasis: 'A filterable all-sports event list — "ALL SPORTS SCHEDULE," then Sport / Game Type / Event Time filters and a date jump above date-grouped events running into spring 2027.',
        evidence: ['ALL SPORTS SCHEDULE', 'Jump to a date', 'Buy Tickets / Watch / Listen / Live Stats'],
        breakage: ['"Women\'s Bowling at Big Red Invite / vs N vs N" — duplicated placeholder opponent.', 'A softball entry with a blank opponent ("vs" with no team named).'],
        steal: 'The three-filter stack (Sport / Game Type / Event Time) plus a date jump above a single chronological list — one hub answers "what\'s on, where, and how do I watch" without sport-by-sport hunting.',
      },
      roster: {
        status: 'captured',
        url: 'https://huskers.com/sports/football/roster',
        emphasis: 'A dense, searchable data table first, storytelling second — "FOOTBALL 2026," season selector, "Search roster...," and a "Connect" strip carrying Opendorse and social icons above the table.',
        evidence: ['FOOTBALL 2026', 'Search roster...', 'Connect — Opendorse'],
        breakage: ['Biography line "2024, 202, 2026" (truncated year).', 'Profile hero rendered as a large black/blank area in the viewport (photo present in the page).'],
        steal: 'The roster-level "Connect" strip with Opendorse beside social icons — NIL contact is normalized at the team level, not hidden on individual profiles only.',
      },
      support: {
        status: 'captured',
        url: 'https://huskersathleticfund.com/index.html',
        emphasis: 'Brand and priorities first, transaction second, on a separate fund property — "THE HUSKERS ATHLETIC FUND" with named, priced annual tiers and a "DONATE NOW" ask. NIL lives apart, as the "1890 Nebraska" collective and roster Opendorse links.',
        evidence: ['THE HUSKERS ATHLETIC FUND', '"Husker" ($50–$149)', '"Legend" ($6,000+)', '1890 Nebraska'],
        breakage: ['Giving and NIL live on separate properties with no visible bridge copy between them.'],
        steal: 'Named, benefit-described annual tiers at modest entry amounts ("Husker" starting at $50) — the ladder is legible in one screen without a PDF.',
        givingTiers: 'dollars',
        nilPresence: 'marketplace',
      },
    },
  },

  // University of Michigan (D-I) — mgoblue.com, SIDEARM
  5: {
    domain: 'mgoblue.com',
    cms: 'SIDEARM Sports',
    pillars: {
      tickets: {
        status: 'captured',
        url: 'https://mgoblue.evenue.net/list/GS?RSRC=WebTicketsRedirect&RDAT=ATH',
        emphasis: 'There is no editorial Ticket Central — "Tickets" goes straight to the Paciolan/eVenue storefront. Transaction first: upcoming events and term-based season doors, no pricing on the landing.',
        evidence: ['Michigan Athletics Events', 'Fall Season Tickets / Winter Season Tickets / Spring Season Tickets', 'Football Tickets on SeatGeek'],
        pricingShown: false,
        breakage: ['The redirect drops the mgoblue.com chrome entirely — no Michigan editorial framing, policies, or help content at the point of sale.'],
        steal: 'Season doors organized by academic term ("Fall / Winter / Spring Season Tickets") — matches how fans actually plan a year, beside "Manage My Account" and "Buy Parking" as equal tasks.',
      },
      schedule: {
        status: 'captured',
        url: 'https://mgoblue.com/calendar?vtype=list',
        emphasis: 'A week-at-a-time composite calendar — "All Sports" filter, week navigation, then day-grouped events with per-event buy/watch/listen doors.',
        evidence: ['Composite Schedule', 'Previous Week / Next Week', 'Buy Tickets / Watch / Listen / Live Stats'],
        breakage: ['Event doors are inconsistent — some events carry no ticket/watch/listen door at all.'],
        steal: 'The header calendar dropdown itself — "Upcoming / Results" plus a sport filter and a mini event list without leaving the page, with "All Events" as the escape hatch.',
      },
      roster: {
        status: 'captured',
        url: 'https://mgoblue.com/sports/football/roster',
        emphasis: 'Recruiting-class presentation first: the default football roster at capture is the "2027 Signing Day Roster," incoming freshmen only, with the collective promoted inside profiles.',
        evidence: ['2027 Signing Day Roster', 'CHAMPIONS CIRCLE® MEMBER!'],
        breakage: ['Profile page title initially rendered as "@fullname - Football - University of Michigan Athletics" (unreplaced placeholder).', 'The current full roster is one dropdown change away, not the landing view.'],
        steal: 'Making "Signing Day Roster" the default roster view in late December — the roster page doubles as a recruiting announcement surface at exactly the moment fans look for it.',
      },
      support: {
        status: 'captured',
        url: 'https://support.mgoblue.com/look-to-michigan/index.html',
        emphasis: 'Campaign storytelling first — "LOOK TO MICHIGAN" with priority-area cards before giving mechanics and a plain "Give Now" ask. No dollar tiers on the landing; NIL is the separate "Champions Circle" collective.',
        evidence: ['LOOK TO MICHIGAN', 'Give Now', 'Champions Circle'],
        breakage: ['Homepage typo "Introducton"; a homepage countdown rendered all zeros at capture.', 'Support, ticket-store donations, and NIL are three separate doors with no unifying copy.'],
        steal: 'A named campaign ("LOOK TO MICHIGAN") as the support pillar\'s headline instead of a generic "Donate" — the ask carries a brand fans can repeat.',
        givingTiers: 'none',
        nilPresence: 'collective',
      },
    },
  },

  // Duke University (D-I) — goduke.com, SIDEARM
  22: {
    domain: 'goduke.com',
    cms: 'SIDEARM Sports',
    pillars: {
      tickets: {
        status: 'captured-in-part',
        url: 'https://goduke.evenue.net/list/GS',
        emphasis: 'A sport-picker storefront, not a sales pitch — utility doors ("Manage My Account," "Season Renewals," "Gift Card Purchase," "Donate") over seven sport tiles. No prices, dates, or next-game hook on the landing.',
        evidence: ['Select an Option Below to Get Started!', 'Season Renewals / Gift Card Purchase', 'Buy or Sell Tickets - Vivid Seats'],
        pricingShown: false,
        breakage: ['The landing offers no prices — a fan cannot tell what is on sale without clicking into a sport.'],
        blockedNote: 'The men\'s basketball subpage (goduke.evenue.net/list/MBB) was blocked by a press-and-hold human-verification gate that completed, then reset to "Please try again" without admitting. No pricing for that route is recorded.',
        steal: 'Put "Season Renewals" and "Gift Card Purchase" as first-class utility doors beside "Manage My Account" — renewal and gifting get the same prominence as buying.',
      },
      schedule: {
        status: 'captured',
        url: 'https://goduke.com/calendar',
        emphasis: 'A true all-sport calendar grid — "COMPOSITE SCHEDULE" with month selector, GRID/LIST toggle, sport filter, and "Add to Calendar," current through the Dec 27–Jan 2 week.',
        evidence: ['COMPOSITE SCHEDULE', 'Add to Calendar', 'Jan 2 (Sat) 12:00 PM · ACC Network · Cameron Indoor Stadium'],
        breakage: ['No "Buy Now" on the upcoming home men\'s basketball event in list view, while media doors appeared.', 'Placeholder title "@date - Composite Schedule - Duke University" before resolving.'],
        steal: '"Add to Calendar" as a persistent hub-level control next to the sport filter — subscription treated as a primary job, not buried per-event.',
      },
      roster: {
        status: 'captured',
        url: 'https://goduke.com/sports/mens-basketball/roster',
        emphasis: 'Identity and depth — a large team hero photo, player cards, and deep profiles with a "Pronunciation" audio control, social icons, an 8-photo gallery, and a freshness stamp.',
        evidence: ['2026-27 Men\'s Basketball Roster', 'Pronunciation', 'Last updated: 10/30/26'],
        breakage: ['Missing-space typos in bio copy: "figureswith," "boardsat," "scoringeight," "grabbingtwo."'],
        steal: 'The "Pronunciation" audio button plus "Last updated: 10/30/26" stamp on every profile — broadcasters and fans get accuracy and freshness in one glance.',
      },
      support: {
        status: 'captured-in-part',
        url: 'https://goduke.com/feature/NIL',
        emphasis: 'Giving is treated as a nav afterthought: the working content is a 2020-dated Iron Dukes membership page with named levels, while the current donate and NIL doors dead-end.',
        evidence: ['Donate to Duke Athletics', '"Iron Duke" / "Coaches Circle" / "Forever Duke"', 'YOU TOSSED AN AIR BALL!'],
        breakage: ['The donate button\'s destination (gifts.duke.edu/dsa) returns "The page you were looking for doesn\'t exist (404)."', 'irondukes.net renders as a homepage clone titled "@sport - Duke University."'],
        blockedNote: 'The NIL page ("Name, Image and Likeness at Duke") rendered blank — visually empty below the header with no content in the DOM, confirmed after reload. No marketplace, fund, or policy naming could be verified.',
        steal: 'Named giving levels with identity labels ("Iron Duke," "Coaches Circle," "Forever Duke") instead of bare dollar tiers — steal the naming, not the dead links.',
        givingTiers: 'named-no-dollars',
        nilPresence: 'blank',
      },
    },
  },

  // Georgia Institute of Technology (D-I) — ramblinwreck.com, WMT Digital
  24: {
    domain: 'ramblinwreck.com',
    cms: 'WMT Digital',
    pillars: {
      tickets: {
        status: 'captured',
        url: 'https://ramblinwreck.com/tickets',
        emphasis: 'Sport-by-sport ticket doors, not a single buy box — hero "TICKETS," then per-sport "BUY TICKETS" cards, premium/group/student doors, and the resale partner named with an official-status line. No ticket prices shown.',
        evidence: ['SeatGeek is the Official Fan-to-Fan Ticket Marketplace of Georgia Tech Athletics.', 'GROUP TICKETS / PREMIUM SEATING / STUDENT TICKETS', 'Contact the Georgia Tech Ticket Office at 404-894-5447'],
        pricingShown: false,
        breakage: ['The only dollar amount is a "$100 (per seat)" season-ticket transfer fee.'],
        steal: 'Naming the resale partner with an official-status line ("Official Fan-to-Fan Ticket Marketplace") directly on the ticket hub, next to transfer rules.',
      },
      schedule: {
        status: 'captured',
        url: 'https://ramblinwreck.com/all-sports-schedule',
        emphasis: 'A chronological all-sports list — "ALL SPORTS SCHEDULE" with Upcoming/Past sections, an "All Sports" filter, and per-event Tickets/Watch/Listen/Live Stats doors in one row.',
        evidence: ['ALL SPORTS SCHEDULE', 'Upcoming Events / Past Events', 'Tickets / Watch / Listen / Live Stats'],
        breakage: ['"Loading more events..." persisted in the DOM while the list was visible.'],
        steal: 'Per-event Tickets/Watch/Listen/Live Stats doors in one row, so the schedule doubles as a broadcast guide.',
      },
      roster: {
        status: 'captured',
        url: 'https://ramblinwreck.com/sports/m-footbl/roster',
        emphasis: 'Photo-card grid first — cut-out photos, number, position, hometown, and Instagram/X icons on the card itself. The season selector already defaults to "2027-28."',
        evidence: ['FOOTBALL ROSTER', 'Search by name', 'BIO / RELATED / STATS / HISTORICAL'],
        breakage: ['Default season "2027-28" on 2026-12-25 — the roster has already rolled to next season.', 'Some cards show placeholder silhouettes where there is no photo.'],
        steal: 'Social icons on the roster card itself, before the profile click.',
      },
      support: {
        status: 'captured-in-part',
        url: 'https://atfund.org/',
        emphasis: 'Fundraising first on a separate fund domain — "CHAMPIONS ARE MADE HERE," "JOIN THE TEAM BEHIND THE TEAM," then "MAKE A GIFT," membership levels, and an NIL nav item with no named marketplace.',
        evidence: ['JOIN THE TEAM BEHIND THE TEAM', 'MAKE A GIFT / MEMBERSHIP LEVELS / PRIORITY POINTS', 'Georgia Tech NIL'],
        breakage: ['No dollar tier amounts shown in the captured content.'],
        blockedNote: 'The A-T Fund page was visually blank below the top nav in the screenshot while full content was present in the DOM — captured via DOM; the visual blank is the breakage.',
        steal: '"JOIN THE TEAM BEHIND THE TEAM" as the donor identity line above the gift button.',
        givingTiers: 'named-no-dollars',
        nilPresence: 'none-found',
      },
    },
  },

  // Southern Methodist University (D-I) — smumustangs.com, SIDEARM
  30: {
    domain: 'smumustangs.com',
    cms: 'SIDEARM Sports',
    pillars: {
      tickets: {
        status: 'captured',
        url: 'https://smumustangs.evenue.net/',
        emphasis: 'An eVenue sport-picker with a sales headline — "2026-27 SMU TICKETS ON SALE NOW" over sport tiles, with "As low as" price anchoring one level in on men\'s basketball dates.',
        evidence: ['2026-27 SMU TICKETS ON SALE NOW', 'As low as $12.00', 'As low as $10.00', 'SeatGeek Ticket Resale'],
        pricingShown: true,
        breakage: ['No prices until a sport is chosen.'],
        steal: '"As low as $12.00" price anchoring on each date row — the cheapest-seat number does the persuading before checkout.',
      },
      schedule: {
        status: 'captured',
        url: 'https://smumustangs.com/calendar',
        emphasis: 'Calendar grid first, and the hub doubles as a sales surface — "COMPOSITE SCHEDULE" with sport filter, GRID/LIST, "Add to Calendar," and "Buy Now" on the upcoming home men\'s basketball event.',
        evidence: ['COMPOSITE SCHEDULE', 'Buy Now', 'Jan 3 (Sun) 3:00 PM · ACC Network · Moody Coliseum'],
        breakage: ['A "STAY CONNECTED" email-signup popup interrupted browsing.', 'A "Related Stories" rail sits above the calendar.'],
        steal: 'Consistent "Buy Now" on every upcoming home event row — the schedule hub doubles as a sales surface without a separate ticket hunt.',
      },
      roster: {
        status: 'captured',
        url: 'https://smumustangs.com/sports/mens-basketball/roster',
        emphasis: 'Player cards first, then narrative bios with embedded video/social content in the page body — the profile reads as a media page, not a record-book entry.',
        evidence: ['2026-27 Men\'s Basketball Roster', 'Bio / Stats / Media'],
        breakage: ['Alt-text typo "Brumbaugh_Rown" (for Rowan Brumbaugh).', 'The profile initially rendered the roster view under the profile URL before the bio loaded.'],
        steal: 'Embedding highlight video/social posts inside the bio itself, so the profile reads as a media page, not a record book entry.',
      },
      support: {
        status: 'captured',
        url: 'https://smumustangs.com/sports/mustangclub',
        emphasis: 'A fund-based ask rather than a level-based one — the Mustang Club\'s "Giving Options" menu lets donors self-segment by intent. No NIL marketplace door; NIL-adjacent naming is only the "Student-Athlete Benefit Fund."',
        evidence: ['SMU Mustang Club', 'Annual Fund / Sport Specific Funds / Capital Projects / Endowments / Planned Giving / Student-Athlete Benefit Fund', 'Join/Renew Today'],
        breakage: ['The top-bar "Give" route is dead — "Page Not Found | SMU," visually blank; working giving content sits on 2020-dated pages.'],
        steal: 'A fund menu ("Annual Fund," "Sport Specific Funds," "Capital Projects," "Endowments," "Planned Giving," "Student-Athlete Benefit Fund") that lets donors self-segment by intent on one page.',
        givingTiers: 'none',
        nilPresence: 'none-found',
      },
    },
  },

  // Stanford University (D-I) — gostanford.com, WMT Digital
  31: {
    domain: 'gostanford.com',
    cms: 'WMT Digital',
    pillars: {
      tickets: {
        status: 'captured',
        url: 'https://tickets.gostanford.com/',
        emphasis: 'A hero sales carousel, then season membership — "JOIN THE FAMILY / BECOME A SEASON TICKET MEMBER," on-sale sport cards, and single-game lists by sport. Pricing is mostly absent; wrestling rows carry the only amounts.',
        evidence: ['JOIN THE FAMILY / BECOME A SEASON TICKET MEMBER', 'Wrestling vs. North Carolina January 22, 2027 — $18.00', 'StubHub: Buy & Sell Tickets'],
        pricingShown: true,
        breakage: ['Hero still selling "POINSETTIA BOWL TICKETS" on Dec 25, after the Dec 23, 2026 game — stale hero.', 'Run-together dates: "January 6, 20276:00 PM."'],
        steal: 'Single-game inventory listed by sport directly on the ticket home (date/venue, "Show more"), not buried behind sport pages.',
      },
      schedule: {
        status: 'captured',
        url: 'https://gostanford.com/all-sports-schedule?view=calendar',
        emphasis: 'Calendar grid first — "ALL SPORTS SCHEDULE," December 2026 month view, "All Sports" filter, events with times and venues into Jan 2027.',
        evidence: ['ALL SPORTS SCHEDULE', 'Listen / Live Stats / Tickets'],
        breakage: ['The calendar grid is visually largely empty/white with faint cells despite events in the DOM.', '7 small ticker images failed to load.'],
        steal: 'Calendar icon as a persistent utility-nav door to the all-sports schedule, beside Tickets/Shop/Give.',
      },
      roster: {
        status: 'captured',
        url: 'https://gostanford.com/sports/football/roster',
        emphasis: 'Photo-card grid on the correct "2026" season — cut-out cards with Instagram/X icons, position filter links above the grid, full-bleed action heroes on profiles.',
        evidence: ['FOOTBALL ROSTER', 'Search by name', 'BIO / RELATED / STATS / HISTORICAL'],
        breakage: ['Placeholder silhouettes on some cards.'],
        steal: 'Position filter links above the grid in addition to sort/search.',
      },
      support: {
        status: 'captured',
        url: 'https://gostanford.com/giving',
        emphasis: 'Named fund doors first — "SUPPORT STANFORD ATHLETICS," then Stanford Athletics Fund, Buck/Cardinal Club, Block S Society. NIL is a named independent agency, "REDWOOD BRAND PARTNERS," separated from the policy door.',
        evidence: ['MAKE A GIFT', 'BUCK/CARDINAL CLUB / BLOCK S SOCIETY', 'REDWOOD BRAND PARTNERS', 'LEARN MORE & GET INVOLVED'],
        breakage: ['Footer "© 2025 Stanford University" stale at capture.', 'No dollar tier amounts shown.'],
        steal: 'A named, independent NIL agency ("REDWOOD BRAND PARTNERS") with a single "LEARN MORE & GET INVOLVED" door, separated from the policy/FAQ door.',
        givingTiers: 'named-no-dollars',
        nilPresence: 'agency',
      },
    },
  },

  // Villanova University (D-I) — villanova.com, SIDEARM
  62: {
    domain: 'villanova.com',
    cms: 'SIDEARM Sports',
    pillars: {
      tickets: {
        status: 'captured',
        url: 'https://villanova.com/sports/2026/7/29/home-tickets-page.aspx',
        emphasis: 'Ticket Central sells intent before inventory — hero carousel/countdown first, then deposit and interest-form doors by sport. No pricing shown; SeatGeek is the named resale partner.',
        evidence: ['TICKET CENTRAL', 'Reserve your spot for the 2027 season with a deposit!', 'MEN\'S BASKETBALL SEASON TICKET INTEREST FORM', 'JOIN THE VILLANOVA TICKETS MAILING LIST'],
        pricingShown: false,
        breakage: ['Countdown reads "0 days 0 hrs 0 mins 0 secs" for the past Aug 28, 2026 kickoff.', 'Mailing-list placeholder "~~eloqua..type--emailfieldname--birthday..syntax--mm/dd/yyyy~~".', 'Homepage heading "Villanova Univeristy Athletics."'],
        steal: 'Sport-by-sport deposit + interest-form doors on one Ticket Central page, so off-sale seasons still capture demand.',
      },
      schedule: {
        status: 'captured',
        url: 'https://villanova.com/calendar',
        emphasis: 'Current month list first (December 2026) with a SeatGeek banner above events; every future event carries watch/listen/stats/tickets doors in the same row.',
        evidence: ['Composite Schedule', 'Listen Live / Live Stats / Purchase Tickets'],
        breakage: ['The sport filter is polluted with non-sports: "Academic Support," "Chat," "CPartners," "Marketing," "Tickets," "Video."'],
        steal: 'One composite calendar where every future event carries watch/listen/stats/tickets doors in the same row.',
      },
      roster: {
        status: 'captured',
        url: 'https://villanova.com/sports/mens-basketball/roster',
        emphasis: 'Large action-photo cards first, identity under each photo, with position/class filters — and the INFLCR handle on the profile header as the NIL door.',
        evidence: ['2026-27 Men\'s Basketball Roster', 'Choose a Position / Choose a Class', 'INFLCR — @matthodge'],
        breakage: ['Site-wide "Villanova Univeristy Athletics" heading.'],
        steal: 'Put the INFLCR handle on the profile header so NIL contact is one click from the bio.',
      },
      support: {
        status: 'captured',
        url: 'https://villanova.com/sports/2026/9/16/villanova-athletics-name-image-and-likeness.aspx',
        emphasis: 'NIL gets a first-class nav door — the NIL page leads with policy/education and a named strategic fund (VASE); the giving page leads with mission, not amounts. INFLCR Exchange is the marketplace.',
        evidence: ['NIL at Villanova Athletics', 'VILLANOVA ATHLETICS STRATEGIC EXCELLENCE FUND (VASE)', 'SUPPORT VASE TODAY', 'Make a Gift Today'],
        breakage: ['NIL image alt "Placeholder for image with caption."', 'The giving page still quotes a former athletics director — stale leadership attribution.'],
        steal: 'A named strategic fund (VASE) that ties the NIL ask to a single branded giving door, separate from the annual fund.',
        givingTiers: 'none',
        nilPresence: 'marketplace',
      },
    },
  },

  // University of Alabama (D-I) — rolltide.com, SIDEARM
  148: {
    domain: 'rolltide.com',
    cms: 'SIDEARM Sports',
    pillars: {
      tickets: {
        status: 'captured',
        url: 'https://rolltide.evenue.net/',
        emphasis: 'Transaction first — category rows and "Upcoming Events," no marketing hero. No amounts in the store; resale ("SeatGeek - Buy or Sell Tickets") is a first-class row inside the box office.',
        evidence: ['Alabama Athletics Tickets', 'SeatGeek - Buy or Sell Tickets', 'Season Renewals / Student Tickets / Single Game Tickets'],
        pricingShown: true,
        breakage: ['Repeated press-and-hold bot gate on every eVenue route (cleared each time).', 'Homepage "Quick Links" date conflicts with the schedule strip fixture.'],
        steal: 'Resale ("SeatGeek - Buy or Sell Tickets") as a first-class row inside the primary box office, not a footer link.',
      },
      schedule: {
        status: 'captured',
        url: 'https://rolltide.com/calendar',
        emphasis: 'Month grid first, then weekly List View — with ticket price embedded in the event rows ("Buy From $25+") beside time, TV, and media doors.',
        evidence: ['Composite Schedule', 'Buy From $25+', 'Buy From $22+', 'Holiday Hoops Ticket Package'],
        breakage: ['The calendar first renders as grey skeleton placeholders before loading.'],
        steal: '"Buy From $25+" price anchoring directly in the composite schedule row.',
      },
      roster: {
        status: 'captured',
        url: 'https://rolltide.com/sports/football/roster',
        emphasis: 'A photo-card grid with X/Instagram/Shop icons on the card itself; profiles carry shop links and in-bio "NIL OPPORTUNITIES" — the roster page itself is monetized.',
        evidence: ['2026 Football Roster', 'NIL OPPORTUNITIES', 'Choose a Position / Choose a Class'],
        breakage: ['Bio typos: "Saw timein one game," "Did not seeaction this season."'],
        steal: 'Shop + NIL OPPORTUNITIES doors on every profile, monetizing the roster page itself.',
      },
      support: {
        status: 'captured',
        url: 'https://www.crimsontidefoundation.org/',
        emphasis: 'The foundation leads with campaign/impact; NIL ("Yea Alabama") leads with membership and content — "JOIN!," "BECOME A MEMBER" — not a policy page. No giving tiers shown.',
        evidence: ['The Crimson Tide Foundation', 'Donate Now', 'YEA ALABAMA MOBILE APP IS LIVE!', 'BECOME A MEMBER'],
        breakage: ['The foundation homepage still foregrounds a "$600 million" ten-year campaign message.', 'Yea Alabama center feed showed a loading spinner with locked items for non-members.'],
        steal: 'NIL as a paid membership/content product (Yea Alabama app + discussions + events) rather than a compliance page.',
        givingTiers: 'none',
        nilPresence: 'collective',
      },
    },
  },

  // University of West Florida (D-II as assigned) — goargos.com, SIDEARM
  156: {
    domain: 'goargos.com',
    cms: 'SIDEARM Sports',
    pillars: {
      tickets: {
        status: 'captured',
        url: null,
        emphasis: 'Transaction, not explanation: "Ticket Central" sits over an embedded HomeTown Ticketing store of event cards, with a dated, coded season-ticket promotion inside the storefront. No dollar amounts shown.',
        evidence: ['Ticket Central', '50% off all Season Tickets through Dec. 31st with code ARGO50', 'GET PASSES / GET TICKETS'],
        pricingShown: false,
        breakage: ['Opponent rendered "Libscomb" in a card title.', 'Date lines miss spaces: "Monday,December 28th,2026."'],
        steal: 'Put a dated, coded season-ticket promotion ("50% off all Season Tickets through Dec. 31st with code ARGO50") directly inside the ticket storefront cards, where the buy decision happens.',
      },
      schedule: {
        status: 'captured',
        url: null,
        emphasis: '"What is on, when," not selling or streaming: a filterable "Composite Calendar" with list/grid views, calendar download, and print — but no ticket, watch, or listen door beside entries.',
        evidence: ['Composite Calendar', 'Add to Calendar / Download Schedule / Print Schedule'],
        breakage: ['No ticket or stream door from the hub — a fan must leave the schedule to buy or watch.', 'The list view is a print rendering ("vtype=print") doing duty as the list.'],
        steal: '"Add to Calendar" plus "Download Schedule" / "Print Schedule" on the composite hub — one-click calendar subscription for all sports, not just per-team PDFs.',
      },
      roster: {
        status: 'captured',
        url: null,
        emphasis: 'Narrative depth behind a year selector — deep year-by-year bios — but the default "2026 Football Roster" landing showed no players at all, while 2025 was populated.',
        evidence: ['2026 Football Roster', 'Biography / Personal', 'No statistics available for this player.'],
        breakage: ['The current 2026 roster page is empty — the default landing in late December 2026.', 'Empty stats and "Related Content" modules rendered rather than hidden.', '"Highschool" as one word.'],
        steal: 'Keep the deep year-by-year "Biography" + "Personal" structure, but suppress empty stats/related modules — the steal is the narrative depth, not the empty boxes.',
      },
      support: {
        status: 'captured',
        url: null,
        emphasis: 'Club identity first: the Argonaut Athletic Club\'s nautical tier ladder (Sailor → Legend) exists only as a benefits-chart image, with a "$100" minimum verified in text. NIL is announcements only — no marketplace door.',
        evidence: ['The Argonaut Athletic Club (AAC) is the official fundraising arm of University of West Florida Athletics.', '"Sailor" / "Commander" / "Captain" / "Commodore" / "Admiral" / "Legend"', 'Make A Gift'],
        breakage: ['AAC copy still describes a Division II department while homepage branding presents ASUN / NCAA Division I.', 'Image-button alt text is numeric ("8", "7", "6"…) — an accessibility failure.'],
        steal: 'A named, nautical tier ladder ("Sailor" → "Legend") tied to a published benefits chart — steal the naming system, but publish it as real text, not an image.',
        givingTiers: 'dollars',
        nilPresence: 'announcements-only',
      },
    },
  },

  // Grand Valley State University (D-II) — gvsulakers.com, SIDEARM
  501: {
    domain: 'gvsulakers.com',
    cms: 'SIDEARM Sports',
    pillars: {
      tickets: {
        status: 'captured',
        url: 'https://www.gvsutickets.com/',
        emphasis: 'Transaction by event and date in a vivenu storefront — "Upcoming Events" cards with the from-price on every card, plus a named flex product on the homepage.',
        evidence: ['2026-27 Basketball Season Tickets — From $135.00', 'From $13.00', 'YOU PICK - 3 GAMES - ONLY $30'],
        pricingShown: true,
        breakage: ['Venue spelled "GVSU Finklestein Athletic Complex" [sic] on one card vs. "GVSU Fieldhouse Arena" elsewhere.', 'The legacy tickets.aspx route returns "Page Not Found (404)."'],
        steal: 'Put the from-price on every event card ("From $13.00") so pricing is answered before checkout, paired with a named flex product ("YOU PICK - 3 GAMES - ONLY $30").',
      },
      schedule: {
        status: 'captured',
        url: null,
        emphasis: 'All-sports date lookup: "Composite Schedule," month grid first, with Watch/Listen/Stats/Tickets doors in list view and calendar subscription treated as a retained feed.',
        evidence: ['Composite Schedule', 'Subscribe to Calendar', 'Download Schedule'],
        breakage: ['Both "Wrestling" and "Men\'s Wrestling" appear as separate filter options.'],
        steal: '"Subscribe to Calendar" plus per-sport "Download Schedule" on the composite hub, turning a lookup page into a retained calendar feed.',
      },
      roster: {
        status: 'captured',
        url: null,
        emphasis: 'Scannable people first: large photo cards carrying hometown and previous school, then coaching staff and news/events rails; profiles pair action photos with narrative sections and a stats snapshot.',
        evidence: ['2026-27 Men\'s Basketball Roster', 'Full Bio / 2025-26 Season'],
        breakage: ['The sampled profile bio leans on prior-season narrative ("2025-26 Season") at capture.'],
        steal: 'Make the roster card itself carry hometown + previous school, so recruiting geography is scannable without opening every profile.',
      },
      support: {
        status: 'captured-in-part',
        url: 'https://nil.store/gvsu',
        emphasis: 'Conversion to a named athletics fund: one-click "DONATE" lands on "The GVSU Athletics Fund" with named levels and dollar thresholds. NIL is named only as an "NIL SHOP" menu item.',
        evidence: ['The GVSU Athletics Fund', 'SUPPORT CHAMPIONSHIP EXCELLENCE', 'Ways To Give', 'NIL SHOP'],
        breakage: ['Level names/amounts were listed on the fund page but not transcribed in capture.'],
        blockedNote: '"NIL SHOP" lands on nil.store/gvsu showing "PAGE NOT FOUND!" — a dead NIL merch route from primary navigation. No marketplace, fund, or policy page was found beyond that link.',
        steal: 'One-word primary-nav "DONATE" landing on a named athletics fund ("The GVSU Athletics Fund") instead of a university-wide giving form — but audit the NIL shop link, which is currently dead.',
        givingTiers: 'dollars',
        nilPresence: 'dead-route',
      },
    },
  },

  // Valdosta State University (D-II) — vstateblazers.com, SIDEARM
  566: {
    domain: 'vstateblazers.com',
    cms: 'SIDEARM Sports',
    pillars: {
      tickets: {
        status: 'captured',
        url: null,
        emphasis: 'Event-card sales with no explanatory layer: an embedded HomeTown Ticketing store under a tailgate banner, season and single-game cards, gate policy stated inside the store. No dollar amounts shown.',
        evidence: ['Basketball Season Tickets / GET PASSES', 'Event Policy — no cash at the gate / mobile ticketing', 'President\'s Tailgate 2026'],
        pricingShown: false,
        breakage: ['The page initially rendered near-blank before the store iframe loaded.', 'A card titled vaguely "Multi Teams"; date lines miss spaces.'],
        steal: 'State the gate policy ("Event Policy", no cash / mobile ticketing) inside the ticket store itself, before checkout, rather than in a separate FAQ.',
      },
      schedule: {
        status: 'captured',
        url: null,
        emphasis: 'Date scanning: a filterable "Composite Calendar" month grid with list/grid views and calendar download — but no ticket, watch, or listen doors beside entries.',
        evidence: ['Composite Calendar', 'Add to Calendar / Download Schedule / Print Schedule'],
        breakage: ['With no buy/watch/listen door, the homepage rail and calendar duplicate each other without a transaction path.'],
        steal: 'The "Composite Schedule" label itself — clearer than "Calendar" for an all-sports hub, paired with "Add to Calendar."',
      },
      roster: {
        status: 'captured',
        url: null,
        emphasis: 'A populated current roster with social discovery at grid level — a credited team photo over player cards carrying an Instagram icon; bios present but stale relative to the roster year.',
        evidence: ['2026 Football Roster', 'Choose a year / Grid View / List View', 'No statistics available for this player.'],
        breakage: ['The sampled bio stops at an earlier season and the stats module is empty.', 'Class progression is inconsistent across years in bio/header.'],
        steal: 'Instagram link directly on the roster card (not just the profile) plus a credited team photo — social discovery at the grid level.',
      },
      support: {
        status: 'captured-in-part',
        url: null,
        emphasis: 'A five-item Support menu with "GIVE" first — but the two club pages error out, so the only working support job is the external give transaction. NIL is a 2024 announcement only.',
        evidence: ['GIVE', 'V-State Club / Blazer Backers', 'Valdosta State Athletics Announces NIL Opportunity for Blazer Student-Athletes'],
        breakage: ['The "GIVE" href is a pasted Outlook SafeLinks wrapper rather than a clean URL.', 'Footer "© 2026Valdosta State University Athletics" [missing space].'],
        blockedNote: '"V-State Club" and "Blazer Backers" both redirect to an error page: "We\'re sorry, but the page you requested could not be found." Giving levels were not reachable on-site and none are invented here.',
        steal: 'The menu hierarchy — a five-item Support menu with "GIVE" first, in caps — which makes fixing the two dead club routes the highest-value repair.',
        givingTiers: 'none',
        nilPresence: 'announcements-only',
      },
    },
  },

  // Minnesota State University, Mankato (D-II) — msumavericks.com, SIDEARM
  639: {
    domain: 'msumavericks.com',
    cms: 'SIDEARM Sports',
    pillars: {
      tickets: {
        status: 'captured-in-part',
        url: 'https://msumavericktickets.universitytickets.com/',
        emphasis: 'Hockey-led commerce: the captured season page sells hockey season tickets and Blue Line Club membership first, then basketball, football, and the MavPack book — with explicit pricing throughout.',
        evidence: ['HOCKEY (DIV. I) SEASON TICKETS AND BLUE LINE CLUB (BLC) MEMBERSHIPS', 'Standard Reserved Season Tickets Only $450', 'MAVPACK TICKET BOOK - ONLY $70', '"Purple Level* (individual membership) $725"'],
        pricingShown: true,
        breakage: ['"Club Levels and Ticket Information" lands on "Page Not Found (404)."', 'Season page typo "Accross from Team" [sic].'],
        blockedNote: 'The single-game store showed a Cloudflare "Verify you are human" gate that looped through two attempts and never loaded — no pricing or doors inside it are reported.',
        steal: 'The "MAVPACK TICKET BOOK - ONLY $70" multi-sport general-admission book, with adult/youth/senior half-ticket rules spelled out, as a flexible family product.',
      },
      schedule: {
        status: 'captured',
        url: 'https://msumavericks.com/calendar',
        emphasis: 'All-sports date lookup reached in one click via the scoreboard rail\'s "Composite Calendar" button — December 2026 grid first, "Subscribe to Calendar," full door set in list view.',
        evidence: ['Composite Schedule', 'Subscribe to Calendar', 'Watch / Listen / Stats / Tickets'],
        breakage: [],
        steal: 'Put "Composite Calendar" as a persistent button in the scoreboard rail, one click from every page, rather than burying schedules under each sport.',
      },
      roster: {
        status: 'captured',
        url: 'https://msumavericks.com/sports/mens-basketball/roster',
        emphasis: 'Photo-card scanning with broadcast-friendly profile depth — credited hero photos and a pronunciation audio control, though no NIL link despite a marketplace existing.',
        evidence: ['2026-27 Men\'s Basketball Roster', 'Bio / Stats / Historical'],
        breakage: ['Bio copy includes "29games" [sic, missing space].'],
        steal: 'Pronunciation audio on the profile hero — a small accessibility/broadcast-friendly detail most rosters omit; next step would be linking profiles to the NIL marketplace.',
      },
      support: {
        status: 'captured',
        url: null,
        emphasis: 'Named giving doors in the Support menu ("Maverick Athletic Fund," "Horns Up Fund") over a Blackbaud form, and a branded NIL marketplace — "THE CORRAL" — behind a plain-English nav label.',
        evidence: ['Make a Gift / Maverick Athletic Fund / Horns Up Fund', 'Book A Deal With A Maverick', 'THE CORRAL — THE OFFICIAL MARKETPLACE FOR MINNESOTA STATE MAVERICKS'],
        breakage: ['Support Clubs page is a sparse legacy page on a 2009-dated route.', 'Marketplace filter pills include sports Minnesota State does not sponsor ("Beach Volleyball," "Bowling," "Fencing").', 'Stale "MavWeek April 14-20,2025" in the Fan Zone menu.'],
        steal: 'Brand the NIL marketplace ("THE CORRAL") and give it a plain-English nav label ("Book A Deal With A Maverick") under Fan Zone, so fans/sponsors do not need to know what "NIL" means to act.',
        givingTiers: 'dollars',
        nilPresence: 'marketplace',
      },
    },
  },

  // Hope College (D-III) — athletics.hope.edu, SIDEARM
  878: {
    domain: 'athletics.hope.edu',
    cms: 'SIDEARM Sports',
    pillars: {
      tickets: {
        status: 'captured',
        url: 'https://athletics.hope.edu/sports/2024/10/18/hope-college-athletics-ticket-information.aspx',
        emphasis: 'A text information page, not a storefront: who gets in free first, then venue-by-venue prices, with one outbound "Purchase Tickets Online" link. Season and group tickets are phone/email only.',
        evidence: ['The cost for Hope College students to attend a regular-season, on-campus athletic event is free with a student ID.', 'Football Tickets: $10 for adults, $5 for children 5-18, Free for children under 5.', 'Purchase Tickets Online'],
        pricingShown: true,
        breakage: ['The "Children 18 and under…" paragraph is duplicated verbatim twice.', 'Typo "Richand and Helen DeVos Fieldhouse."'],
        steal: 'Lead with the free-admission rules for students/faculty/children before prices — it answers the most common D-III gate question first.',
      },
      schedule: {
        status: 'captured',
        url: 'https://athletics.hope.edu/calendar',
        emphasis: 'A true composite calendar first — month grid, then List View rows with Watch/Listen/Live Stats/Tickets doors on home events, plus a calendar-feed "Subscribe."',
        evidence: ['Composite Calendar', 'Subscribe / Add to Calendar', 'Watch / Listen / Live Stats / Tickets'],
        breakage: ['Homepage "VIEW FULL SCHEDULE" first routed back to the homepage before the calendar was reached.'],
        steal: '"Subscribe" + "Add to Calendar" on the composite hub, so fans follow all sports in their own calendar app.',
      },
      roster: {
        status: 'captured',
        url: 'https://athletics.hope.edu/sports/mens-basketball/roster',
        emphasis: 'A dense data table first under "2026-27 Men\'s Basketball Roster," with a "Choose a Player:" jump dropdown; profile stat snapshots are strong, the sampled bio is one line.',
        evidence: ['2026-27 Men\'s Basketball Roster', 'Choose a Player:', '2025-26 Letterwinner'],
        breakage: ['One-word bio reads as placeholder-grade.', 'Headshots initially render as empty boxes.'],
        steal: 'The "Choose a Player:" jump dropdown above the roster — fast profile access without scrolling a long table.',
      },
      support: {
        status: 'captured',
        url: 'https://hope.edu/give/index.html',
        emphasis: 'Giving handed to the university hub in one click — "Give to Hope" with athletics as a designation; NIL is a search-only policy page, not in primary nav.',
        evidence: ['Give to Hope', 'Anchor Fund / Give to Athletics', 'Hope College Athletics Athletics Name, Image, and Likeness Policy'],
        breakage: ['Doubled "Athletics Athletics" in the NIL page title.', 'NIL page dated 2022/6/29 in the URL with no visible update date.'],
        steal: 'One-click "Give" in the athletics top bar that lands on a form with an athletics designation pre-offered, instead of a brochure page.',
        givingTiers: 'none',
        nilPresence: 'policy-only',
      },
    },
  },

  // University of Wisconsin–Whitewater (D-III) — uwwsports.com, SIDEARM
  1112: {
    domain: 'uwwsports.com',
    cms: 'SIDEARM Sports',
    pillars: {
      tickets: {
        status: 'captured',
        url: 'https://uwwsports.com/sports/2024/8/5/gameday-central-williams%20center.aspx',
        emphasis: 'No standalone Ticket Central — tickets are folded into venue-split Gameday Central pages. Indoor sports are cash-only at the door; football prefers cards. Resale is explicitly discouraged.',
        evidence: ['Tickets for all indoor sports are available at the door only. Cash only.', 'General Admission: $10 / Seniors (65+): $8 / Youth (5-18): $5', 'Credit and debit cards are preferred at the gate.'],
        pricingShown: true,
        breakage: ['The "Football" nav item lands on a playoff-central page for a Dec 19, 2026 game — already past at capture.', 'Indoor cash-only vs. football cards-preferred contradiction.'],
        steal: 'Splitting Gameday Central by venue ("Indoor Sports," "Visiting Whitewater") so a first-time visitor self-selects by where they are going, not by sport taxonomy.',
      },
      schedule: {
        status: 'captured',
        url: 'https://uwwsports.com/calendar',
        emphasis: 'Composite calendar first — month grid and List View rows with per-event Watch/Listen/Live Stats/Tickets doors and a "Subscribe" feed, current from Dec 29, 2026.',
        evidence: ['Composite Calendar', 'Subscribe / Add to Calendar', 'Watch / Listen / Live Stats / Tickets'],
        breakage: ['Homepage schedule strip mixes past and future dates in one carousel.'],
        steal: 'Keeping "Tickets" as a per-event door in List View rather than a separate ticket page.',
      },
      roster: {
        status: 'captured',
        url: 'https://uwwsports.com/sports/mens-basketball/roster',
        emphasis: 'Unusually, a full-width team photo leads the roster — identity first, data second — with the full table, player picker, and multi-season bios one scroll down.',
        evidence: ['2026-27 Men\'s Basketball Roster', 'Choose a Player:', 'Stat Snapshot (Season Avgs.)'],
        breakage: ['Footer logo alt text "University os Wisconsin Whitewater" (sitewide).', 'One roster position listed as "W" with no legend.'],
        steal: 'Leading the roster with the team photo — identity first, data second — while keeping the full table one scroll down.',
      },
      support: {
        status: 'captured',
        url: 'https://uwwsports.com/documents/2021/8/5/nil_policy_2021.pdf',
        emphasis: '"GIVE" goes straight to a designation-rich Blackbaud form — per-sport designations, "Champions Fund," split gifts, preset levels. NIL is an August 2021 policy PDF in nav.',
        evidence: ['Support Warhawk Athletics!', '$1,000 / $500 / $250 / $100', 'Support another designation', 'Name, Image and Likeness Guidelines and Policy – August 2021'],
        breakage: ['NIL policy is the August 2021 document, unrevised at Dec 2026 capture.', 'Giving form title carries an internal-sounding "- Updated" suffix.'],
        steal: '"GIVE" goes directly to a designation-rich form (per-sport + "Champions Fund" + split-gift "Support another designation") — zero intermediate clicks.',
        givingTiers: 'dollars',
        nilPresence: 'policy-only',
      },
    },
  },

  // University of Mount Union (D-III) — athletics.mountunion.edu, SIDEARM
  976: {
    domain: 'athletics.mountunion.edu',
    cms: 'SIDEARM Sports',
    pillars: {
      tickets: {
        status: 'captured-in-part',
        url: 'https://athletics.mountunion.edu/sports/2021/7/23/tickets.aspx',
        emphasis: 'A thin policy wrapper around an embedded HomeTown store: which sports are ticketed, which are free, gate payment, and a named contact. No amounts shown on the page.',
        evidence: ['Mount Union Athletics Online Ticketing', 'All other regular season home athletic events are free of charge.', 'Mount Union has partnered with HomeTown Ticketing for online ticketing'],
        pricingShown: false,
        breakage: ['URL path dated 2021/7/23; no date on the page.'],
        blockedNote: 'The embedded store rendered as a large blank grey box — iframe content did not load visually, so page copy was captured but the store itself was not.',
        steal: 'Explicitly list which sports are ticketed vs. "All other regular season home athletic events are free of charge" — kills the #1 fan question before the buy button.',
      },
      schedule: {
        status: 'captured',
        url: 'https://athletics.mountunion.edu/calendar?vtype=list',
        emphasis: 'Date navigation and filters first, then a day-by-day list across 29 sports/activities — with "Text View" and "RSS Feed" kept alongside List/Grid.',
        evidence: ['Composite Calendar', 'List View / Grid View / Text View / RSS Feed / Add To Calendar'],
        breakage: ['Date-range label does not match the day strip shown.', 'Tournament label "Tannenhaulf Memorial Classic" (spelling as shown).', 'No per-event Tickets or Listen door in the captured window.'],
        steal: '"Text View" + "RSS Feed" alongside List/Grid — a low-bandwidth/print schedule door most hubs dropped.',
      },
      roster: {
        status: 'captured',
        url: 'https://athletics.mountunion.edu/sports/mens-basketball/roster',
        emphasis: 'A full-bleed team action photo and credited photo rotators make profiles feel like feature pages; NIL lives only in site nav, not on cards or profiles.',
        evidence: ['2026-27 Men\'s Basketball Roster', 'Photo By: Seth Fouts', 'Bio / Related / Stats / Historical'],
        breakage: ['Sampled senior profile bio stops at "2024-25" on a 2026-27 roster.', 'Homepage social label "Twittter."'],
        steal: 'Credited action-photo rotator + headshot inset — profile feels like a feature page, and photographer credit is built in.',
      },
      support: {
        status: 'captured',
        url: 'https://opendorse.com/mountunion-purpleraiders',
        emphasis: 'One nav label, "GIVE/NIL," splits cleanly: institutional giving handed to the university page, NIL handed to an Opendorse marketplace with policy/FAQ/state-law doors in the same menu.',
        evidence: ['GIVE/NIL', 'Give to Student-Athlete Directly (NIL)', 'The Official Mount Union Purple Raiders Marketplace for NIL Deals - Opendorse', 'NIL Policy / NIL FAQ / Ohio NIL Law'],
        breakage: ['Marketplace filter pills include sports Mount Union does not list ("Beach Volleyball," "Fencing," "Ice Hockey") — generic taxonomy.'],
        steal: 'One nav label "GIVE/NIL" that splits cleanly into institutional giving vs. direct-to-athlete NIL, with policy/FAQ/state-law doors in the same menu.',
        givingTiers: 'none',
        nilPresence: 'marketplace',
      },
    },
  },

  // Johns Hopkins University (D-III) — hopkinssports.com, SIDEARM
  90: {
    domain: 'hopkinssports.com',
    cms: 'SIDEARM Sports',
    pillars: {
      tickets: {
        status: 'captured',
        url: 'https://hopkinssports.vivenushop.com/event/johns-hopkins-lacrosse-season-ticket-5i6fo8',
        emphasis: 'No central ticket page — two doors only: a lacrosse season ticket on an external vivenu shop and named group products with price, minimum, and grade band on one page.',
        evidence: ['Johns Hopkins Lacrosse Season Ticket — $82.47', 'Tickets are just $10 per ticket', 'Team of the Game / Post-Game Scrimmage'],
        pricingShown: true,
        breakage: ['Season-ticket event date "Sat, Jan 31, 2026" is in the past at capture — stale storefront still linked from primary nav.', '"All prices incl. VAT" — wrong-jurisdiction boilerplate for a U.S. school.', 'Group page typos: "must be purchase," "atccarte93@jh.edu."'],
        steal: 'Named group products ("Team of the Game," "Post-Game Scrimmage") with price/minimum/grade band on one page — sellable inventory, not a generic "groups" form.',
      },
      schedule: {
        status: 'captured',
        url: 'https://hopkinssports.com/calendar',
        emphasis: 'The Sidearm composite pattern — date strip, filters, chronological list across 23 sports, reached via a "Full Calendar" door in the homepage scoreboard strip.',
        evidence: ['Composite Calendar', 'List View / Grid View / Text View / RSS Feed / Add To Calendar'],
        breakage: ['No Tickets/Watch/Listen doors on upcoming holiday-week events in the captured window.'],
        steal: '"Full Calendar" door embedded in the homepage scoreboard strip — the schedule hub is reachable without opening a menu.',
      },
      roster: {
        status: 'captured',
        url: 'https://hopkinssports.com/sports/mens-lacrosse/roster',
        emphasis: '"2027 Men\'s Lacrosse Roster" over a team photo, long-form bios, and "More+" archive doors — record book, all-time roster, hall of fame — attached to the current roster.',
        evidence: ['2027 Men\'s Lacrosse Roster', 'Record Book / All-Time Roster / All-Americans / Hall of Fame / Archive'],
        breakage: ['Bio typos: "theColonial Athletic Association," "Instructorat," truncated "Risk Manage."', '"Media Highlights" present but "There is no related content available."'],
        steal: '"More+" archive doors ("All-Time Roster," "Record Book," "Archive") attached to the current roster — history lives one click from the present team.',
      },
      support: {
        status: 'captured',
        url: 'https://hopkinssports.com/sports/blue-jays-unlimited',
        emphasis: 'A branded fundraising hub — "Blue Jays Unlimited," per-sport Legacy Clubs under one umbrella — while NIL is a stale, buried policy page found only via search.',
        evidence: ['Blue Jays Unlimited', 'The Official Fundraising Arm of Johns Hopkins Athletics', 'Make Your Impact / Donate Today', 'Johns Hopkins Athletics NIL Policy — updated July 2023'],
        breakage: ['NIL page still future-tense about 2023 ("will go into effect on July 1, 2023") at Dec 2026 capture.', 'Typo "policyprovides" [sic].'],
        steal: 'Per-sport "Legacy Club" naming under one umbrella fund — donors self-sort by team identity without separate microsites.',
        givingTiers: 'named-no-dollars',
        nilPresence: 'policy-only',
      },
    },
  },

  // Freed–Hardeman University (NAIA) — gofhulions.com, SIDEARM
  1264: {
    domain: 'gofhulions.com',
    cms: 'SIDEARM Sports',
    pillars: {
      tickets: {
        status: 'captured',
        url: 'https://www.purplepass.com/organizer/64277',
        emphasis: 'No on-site ticket page — "Tickets" leaves for a bare PurplePass buy list, but every event card carries its price range before any click. Single-game only.',
        evidence: ['$5.00 - $10.00', 'FHU Men\'s Basketball vs. Columbia International (SC) — $10.00', 'Sort By: Event Date'],
        pricingShown: true,
        breakage: ['Graphic/text time conflicts on the same cards (image "JAN 16 3:00 PM" vs. text "1:00pm").', 'A Nov 2, 2027 outlier sorts among Dec 2026–Jan 2027 events.', 'Stale "Gameday" page: "Location: Murfeesboro, TN" [sic].'],
        steal: 'Even a bare external storefront puts a verbatim price range ("$5.00 - $10.00") on every event card before any click — copy that price-on-card transparency onto the school\'s own schedule/ticket doors.',
      },
      schedule: {
        status: 'captured',
        url: 'https://gofhulions.com/calendar',
        emphasis: 'A week-at-a-glance composite with a persistent sport-checkbox filter and per-event "Live Video / Live Stats / Tickets" doors in the same row.',
        evidence: ['Composite Schedule - Freed-Hardeman University', 'Live Video / Live Stats / Tickets', 'There are no events scheduled for this week.'],
        breakage: ['Away/neutral events show a plain-text "Tickets" label that is not a link — the door looks present but is dead text.', 'DOM heading "December 25 - December 31" vs. visual "Dec 23 - Dec 29."'],
        steal: 'One composite hub with a persistent sport-checkbox filter and per-event "Live Video / Live Stats / Tickets" doors in the same row — fans never need to know which sport microsite to visit.',
      },
      roster: {
        status: 'captured',
        url: 'https://gofhulions.com/sports/mens-basketball/roster',
        emphasis: 'Identity first, stats one click deeper: large portrait cards, written bios, related stories — and Opendorse NIL links on some roster cards, coverage partial.',
        evidence: ['2026-27 Men\'s Basketball Roster', 'Biography / Career Stats / Media / Related Stories', 'Opendorse'],
        breakage: ['Partial Opendorse coverage reads as unfinished.', 'A staff entry, "Jairus Robinson / Graduate Assistant," sits in the player grid.'],
        steal: 'Put the NIL door on the roster card itself (the "Opendorse" link beside name/position) so a fan can act on a player without opening the profile — then complete coverage for every player.',
      },
      support: {
        status: 'captured',
        url: 'https://opendorse.com/fhu-lions',
        emphasis: 'Route by audience first, ask second: "Support FHU Athletics" offers Join LionBackers / Become a Sponsor / Support a Program, unpriced. NIL is its own top-nav door, one click to the marketplace.',
        evidence: ['Join LionBackers / Become a Sponsor / Support a Program', 'NIL Marketplace', 'The Official Freed-Hardeman University Lions Marketplace for NIL Deals', 'Browse by Team'],
        breakage: ['Support video dated November 21, 2022 — four years stale as the page hero.'],
        steal: 'A top-nav "NIL Marketplace" item (not buried under Inside Athletics) plus Opendorse "Browse by Team" — one click from homepage to a named, shoppable NIL door.',
        givingTiers: 'none',
        nilPresence: 'marketplace',
      },
    },
  },

  // Rocky Mountain College (NAIA) — gobattlinbears.com, SIDEARM
  1198: {
    domain: 'gobattlinbears.com',
    cms: 'SIDEARM Sports',
    pillars: {
      tickets: {
        status: 'captured-in-part',
        url: 'https://gobattlinbears.com/sports/2022/2/25/Ticketing',
        emphasis: 'Purely transactional: a single embedded ticketing frame under "Purchase Tickets & Season Passes Here," with no pricing, policies, or fallback copy on the school page.',
        evidence: ['Purchase Tickets & Season Passes Here', 'Donate / Watch / Tickets'],
        pricingShown: false,
        breakage: ['The embedded frame failed in-page: "rockymountaincollege.hometownticketing.com refused to connect."'],
        blockedNote: 'The Hometown Ticketing store was blocked by a Cloudflare human-verification gate ("Performing security verification") that two attempts did not clear. No store pricing was reached and none is invented here.',
        steal: 'The persistent header trio "Donate / Watch / Tickets" on every page — but pair it with a non-embedded fallback (direct store link + phone/box-office info) so a refused frame never leaves the ticket page blank.',
      },
      schedule: {
        status: 'captured',
        url: 'https://gobattlinbears.com/calendar',
        emphasis: 'A week-at-a-glance composite with the filter panel first-class beside the list; venue named in every home row, stream door labeled plainly "Watch" next to "Tickets."',
        evidence: ['Composite Schedule - Rocky Mountain College Athletics', 'Billings, Mont. (Fortin Education Center)', 'Live Stats / Watch / Tickets'],
        breakage: ['Away events show no watch/stats/ticket doors at all.', 'DOM heading "December 25 - December 31" vs. visual "Dec 23 - Dec 29."'],
        steal: 'Name the venue in every home row ("Billings, Mont. (Fortin Education Center)") and label the stream door plainly "Watch" next to "Tickets" — the two fan jobs side by side.',
      },
      roster: {
        status: 'captured',
        url: 'https://gobattlinbears.com/sports/mens-basketball/roster',
        emphasis: 'Portrait-card identity first, with Influxer NIL links on many cards — the same partner promoted site-wide in the homepage "INFLUXER" banner. Coverage is partial.',
        evidence: ['2026-27 Men\'s Basketball Roster', 'Influxer x RMC', 'Biography / Career Stats / Related Stories'],
        breakage: ['One roster entry shows no jersey number where teammates do.', 'Homepage media galleries dated 2018–2023.'],
        steal: 'Tie the roster-card NIL link to the same partner promoted site-wide ("Influxer" on cards + homepage "INFLUXER" banner) so the NIL brand is learned once and recognized everywhere.',
      },
      support: {
        status: 'captured',
        url: null,
        emphasis: 'A signed letter first, priced tiers second: the Bears Booster Club bundles all-sport season passes into its giving tiers. NIL is compliance-first on-site, merch-first via Influxer.',
        evidence: ['Dear Rocky Athletics Fans,', 'White ($125) / Green ($250) / Gold ($500)', '1x All-Sport Season Pass', 'Student-athletes may earn compensation for their NIL'],
        breakage: ['NIL policy is a bare bulleted page on a 2023-dated path, with no marketplace door from the policy itself.'],
        steal: 'Price the booster tiers and bundle the all-sport season pass into the middle tier ("Green ($250)" → "1x All-Sport Season Pass") — one purchase that is simultaneously giving and ticketing.',
        givingTiers: 'dollars',
        nilPresence: 'marketplace',
      },
    },
  },

  // William Woods University (NAIA) — wwuowls.com, SIDEARM
  1246: {
    domain: 'wwuowls.com',
    cms: 'SIDEARM Sports',
    pillars: {
      tickets: {
        status: 'captured',
        url: 'https://events.hometownticketing.com/boxoffice/wwuowls/L2VtYmVkL2FsbA%3D%3D',
        emphasis: 'No on-site landing page — top-nav "TICKETS" goes straight to a chronological HomeTown event list. Pricing appears on the event page, with the platform fee broken out inline per tier.',
        evidence: ['General Admission — $11.00 ("$10 ticket + $1 platform fee")', 'Senior Citizen (55+) — $6.00', 'TICKETSMARTER - OFFICIAL TICKET RESALE MARKETPLACE'],
        pricingShown: true,
        breakage: ['"Men\'s Basketball vs Missouri Babtist" [sic]; "Women\'s Basketball vs St. Central Methodist" [sic].', 'A baseball card dated "Tuesday, March 31, 2027" — weekday/date mismatch.'],
        steal: 'Fee transparency at tier level — every price carries its own "$10 ticket + $1 platform fee" breakdown inline, so the all-in price is never a checkout surprise.',
      },
      schedule: {
        status: 'captured',
        url: 'https://wwuowls.com/calendar',
        emphasis: 'Scanning dates first: a dense all-sports month calendar with location filters and "Add To Calendar 100+," but abbreviation-only cells and no ticket/listen door in list view.',
        evidence: ['Composite Calendar', 'Add To Calendar 100+', 'Live Video / Live Stats'],
        breakage: ['"Varisty Reserve" [sic] recurs in the sport list.', 'List-view heading mismatch: DOM "December 25th - December 31st" vs. rendered "December 23rd - December 29th."'],
        steal: '"Add To Calendar 100+" as a persistent hub-level utility next to Print/List View.',
      },
      roster: {
        status: 'captured',
        url: 'https://wwuowls.com/sports/mens-basketball/roster',
        emphasis: 'A photo-card grid of the full squad with deep profiles — biography, personal details, stats tables, dated "Stories," and "Related Videos" turning the bio into a content hub.',
        evidence: ['2026-27 Men\'s Basketball Roster', 'Summary / Media / Season / Career / Historical', 'Stories / Related Videos'],
        breakage: ['First roster card has no player photo while teammates do.', '"Nortwest Missouri State," "Hunsville, Mo." [sic]; logo alt "Williams Wood University Logo" [sic].', 'Footer year stale: "© 2018 William Woods University Athletics."'],
        steal: 'Profile "Stories" + "Related Videos" modules that turn a bio page into a dated content hub, not just a stat sheet.',
      },
      support: {
        status: 'captured',
        url: 'https://www.williamwoods.edu/alumni/make-a-gift/',
        emphasis: 'General-university alumni giving, not athletics-specific — no tiers, no athletics fund naming. NIL lives in Fan Central as two named marketplace doors side by side.',
        evidence: ['Make your gift today!', 'GIVE NOW / WAYS TO GIVE', 'ATHLETIC SOLUTIONS NIL MARKETPLACE', 'OPENDORSE - NIL MARKETPLACE'],
        breakage: ['Athletics "GIVING" exits to a generic alumni page with no athletics designation above the fold.'],
        steal: 'Two named NIL marketplace doors side-by-side in Fan Central ("ATHLETIC SOLUTIONS NIL MARKETPLACE" + "OPENDORSE - NIL MARKETPLACE") — choice without a policy maze.',
        givingTiers: 'none',
        nilPresence: 'marketplace',
      },
    },
  },

  // Graceland University (NAIA) — gujackets.com, PrestoSports
  1236: {
    domain: 'gujackets.com',
    cms: 'PrestoSports',
    pillars: {
      tickets: {
        status: 'captured',
        url: 'https://tickets.gujackets.com/',
        emphasis: 'Event shopping by sport in a vivenu store; pricing lives on the single-game page, with explicit free tiers named next to paid tiers and cashless mobile-only policy stated up front.',
        evidence: ['Adult $5.00 / Child (17 and Under) $3.00 / Senior (65+) $3.00', 'Graceland Student with ID Free', 'The Heart of America Athletic Conference is now cashless at all venues. All tickets are mobile only, via your phone.'],
        pricingShown: true,
        breakage: ['Category page lists "vs. MidAmerica Nazaene" [sic].'],
        steal: 'Explicit free tiers named on the event page ("Graceland Student with ID Free") next to paid tiers — price transparency before checkout.',
      },
      schedule: {
        status: 'captured',
        url: 'https://gujackets.com/composite',
        emphasis: 'A chronological all-sports list under a "COMPOSITE SCHEDULES" group — "Master Schedule" for games, facility schedules in the same drawer. Per-event doors are stats only.',
        evidence: ['Master Schedule', 'Composite Schedule - Graceland University', 'StatView / Live stats'],
        breakage: ['Date strip still leads with stale "Aug 21 / Aug 22 / Sep 5" entries.', 'Multiple broken opponent-logo images in event rows.', 'Homepage body visually near-blank below the nav (content present in DOM).'],
        steal: 'Naming the hub "Master Schedule" under a "COMPOSITE SCHEDULES" group that also houses facility schedules ("Morden Center Schedule") — one schedules drawer for games and venues.',
      },
      roster: {
        status: 'captured',
        url: 'https://gujackets.com/sports/mbkb/2026-27/roster',
        emphasis: 'A card grid with "View More" inline expansion — but every roster-card photo failed to load and profiles are thin: stats tables, no biography prose.',
        evidence: ['Roster', 'View More / Full Bio', 'Player Profile / Game Log / Split Stats / News'],
        breakage: ['Every player photo broken — alt text overlapping the cards.', 'Archive selector stuck on "2024-25" with no 2025-26 or 2026-27 option.'],
        steal: '"View More" inline expansion on roster cards so basic bio details don\'t require leaving the grid — worth stealing once photos actually load.',
      },
      support: {
        status: 'captured',
        url: 'https://www.graceland.edu/give/',
        emphasis: 'General-university giving in one click, no athletics fund named; NIL is an athlete-searchable Influxer merch shop filed under Inside Athletics, guidelines one link away.',
        evidence: ['Graceland University Giving', 'Your gift to Graceland University makes a difference.', 'GRACELAND UNIVERSITY — NIL AND FAN SHOP', 'Search athlete by name...'],
        breakage: ['Donors and NIL shoppers take different doors — NIL sits under "STUDENT-ATHLETE," not near "Give."'],
        steal: 'An athlete-searchable NIL shop ("Search athlete by name..." + "All Sports") as the NIL home page — merch-first, guidelines one link away.',
        givingTiers: 'none',
        nilPresence: 'marketplace',
      },
    },
  },
}

export function getPillars(schoolId) {
  return pillarsBySchoolId[schoolId] || null
}
