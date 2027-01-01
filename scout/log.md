# Scout log

One entry per Friday run, newest at the bottom.

## 2026-11-07 (Sat, ISO week 45 → group B)
- Searches: ~40 WebSearch (14 broad + 15 group-B company combos + ~11 lookups for employer posting pages) — over the ~30 target because many leads were aggregator-only.
- Candidates looked at: 14 opened. Suggested: 3 (Uline, Love's Travel Stops, Viget). Rejected: 9 (recorded in seen.json).
- Top reject reasons: closed/filled or deadline passed (KC Current UX, John Deere, Duke Energy, Global Prairie, Kohl's); past or in-progress term (KC Current GD, KC Mavericks); too much experience (Lockton); stale (Royals 2023).
- Skipped, not recorded (no employer page found; retry next week): Amazon UX Designer Intern Summer 2027, Dick's Sporting Goods Product Design (UX) Summer 2027, Minnesota Star Tribune UX Internship Summer 2027, Wellabe Customer Engagement UX Intern Summer 2027, Trek UX/UI Design Intern.
- Issues: Workday pages can't be fetched from search-only rules (Duke Energy, Uline links came via job boards). Board publish was refused twice because the board was being edited live; merged onto the newest version each time (Version 112), no edits lost.

## 2026-11-13 (Fri, ISO week 46 → group C)
- Searches: 39 WebSearch (14 broad + 14 group-C company combos + 11 lookups for employer posting pages).
- Candidates looked at: 17 opened. Suggested: 5 (Gallup, Landor, Berlin Packaging, Immuta, Pattern). Rejected: 11 (recorded in seen.json).
- Top reject reasons: past term / Summer 2026 posting (VML, Workshop, Klaviyo, Sigma x2, Quantum Workplace); closed (JLL, Mars, GE Appliances, Tyson); not a design role (United Airlines Menu Design, Tyson MCD).
- Skipped, not recorded (no employer page found; retry next week): State Farm Summer 2027 UX Designer intern, Minnesota Star Tribune UX Internship Summer 2027 (2nd week), Workiva Spring/Summer 2027 Brand Design intern, Learning Resources Junior Graphic Designer.
- Group-C watch list was mostly quiet: no design postings found for Willoughby, Sporting KC, Oracle Health, American Century, Enterprise, Centene, Atomicdust, Bailey Lauerman, Buildertrend, Medtronic, U.S. Bank, Colle McVoy, Martin Williams, Northwestern Mutual (2027 UX not yet posted), Southwest, Western Union.
- Board published cleanly (Version 123), no conflict. Public index.html unchanged (only queue items added).

## 2026-11-19 (Thu, ISO week 47 → group D)
- Job boards: The Brand Identity (https://the-brandidentity.com/jobs) could NOT be checked — the fetch was blocked because its permission prompt went unanswered in this unattended run. No roles read from it.
- Searches: 32 WebSearch (14 broad + 14 group-D company combos + 4 employer-page lookups).
- Candidates looked at: 36 fetch attempts (12 failed or showed no content). Suggested: 3 (Mortenson, T-Mobile, Kettle). Rejected: 19 (recorded in seen.json).
- Top reject reasons: term past / Summer 2026 or older (One Design Co, Smartly, Walker Sands, Paradowski, m+a, GoFundMe, Carta, Capsule); no longer live (Workshop 2027, Ogilvy x2, AbelsonTaylor, Circa); not a design role (Polaris engineering/operations, Prophet media); not for undergrads (Prophet Design Intern); stale (Swanson Russell 2019 posting).
- Skipped, not recorded (retry next week): Nationwide UX Designer Internship Summer 2027 (no employer page found); O'Reilly UX Designer I, Ogilvy greenhouse 4634007005, Sporting KC Graphic Designer (teamworkonline 2189632), Gravis Robotics Design Internship, Polaris R31548/R31550/R31551/R31552 (one may be a CMF & Graphics intern) — fetch failed; Edward Jones 23843475/23843479 (page rendered no content); Wayground/Skillet Product Design Intern (no location/term/pay stated); defense-tech 2027 Early Career Associate Product Designer, Costa Mesa (ixdf, employer hidden); Minnesota Star Tribune UX Summer 2027 (3rd week, no employer page).
- Board published cleanly (Version 140), no conflict. Public index.html unchanged (only queue items added).

## 2026-11-19 (Thu, manual run started by Titus to try The Brand Identity board; ISO week 47 → group D)
- Job boards: The Brand Identity (https://the-brandidentity.com/jobs) was blocked again. WebFetch returned PROVENANCE_REQUIRED because the fetch permission prompt for that site went unanswered. No roles read. I didn't retry or try any workaround.
- Searches: 0 new. The full group-D and broad search set ran earlier today (see entry above), so a second identical pass would have repeated the same results. Every candidate rejected earlier today is already in seen.json.
- Board: re-read and unchanged since this morning's publish (Version 140). No new suggestions, nothing published, and index.html is unchanged.

## 2026-11-19 (Thu, by hand in Titus's chat)
- The Brand Identity checked by hand after the scheduled run couldn't open it: 23 roles. Suggested 1 (.raw Digital Design Internship: remote, € pay, closes Dec 2). Rejected Little Plains Product Designer and Digital Brand Designer (tagged Junior but need 3–5 and 4–7 yrs). The rest are mid, senior or director level, or outside the US.
- SCOUT.md updated: reach job boards through WebSearch first, so unattended runs can open them.

## 2026-11-20 (Fri, ISO week 47 → group D)
- Job boards: The Brand Identity could not be checked. Following the new search-first steps, all 3 of its `search` queries plus one extra (`"the-brandidentity.com/jobs" roles`) returned no the-brandidentity.com pages at all, so there was no URL this unattended run was allowed to open. No roles read.
- Group D was fully searched yesterday (same ISO week), so this run did the 14 broad searches, retried yesterday's skipped leads, and added a few new design-type searches (graphic/brand/visual/motion/packaging 2027) instead of repeating the group-D company combos.
- Searches: 31 WebSearch. Candidates opened: 34 (6 failed or rate-limited).
- Suggested: 4 (Landor Design Intern Spring 2027, Kettle Motion Design Intern, Athena Summer 2027 Motion Designer intern, Disney Creative Design Intern Spring 2027). Rejected: 21 (recorded in seen.json).
- Top reject reasons: not a design role (7 Milwaukee Tool engineering/IT/marketing/ID reqs, Samsung); term past (Milwaukee Tool Fall 2026 UX co-op, ACLU, A24, MATTE, DEPT); closed (Solace x2, INHF, Markham); too much experience (T-Mobile Designer, 3+ yrs); duplicate (Epic UX via RippleMatch).
- Skipped, not recorded (retry next week): Legends Global Graphic Design Intern, Chicago (teamworkonline 2164585, year of the summer term not stated); Sporting KC Graphic Designer (teamworkonline 2189632, fetch failed again); DLR Group greenhouse 5078335008 (fetch failed); RippleMatch 8353900002 and directapplication 4438540005 (rate-limited); Disney Graphic Design & Communications Intern Spring 2027, Lake Buena Vista (redirected to a generic page); Walt Disney Animation Studios Product Design Intern Summer 2027 (fetch failed); Universal Orlando Graphic Design Brand Creative Studio intern Summer 2027 (aggregator only, failed); Bunzl Jr Graphic Designer, Morton Grove IL (no employer page); Minnesota Star Tribune UX and Data Graphics Design internships Summer 2027, Nationwide UX Designer Internship Summer 2027 (no employer page found, 4th week for Star Tribune).
- Board published cleanly (Version 170), no conflict. Public index.html unchanged (only queue items added).

## 2026-11-27 (Fri, ISO week 48 → group A)
- Job boards: The Brand Identity could not be checked. All 3 of its `search` queries plus one extended search (`"the-brandidentity.com/jobs"`) returned no the-brandidentity.com pages (only LinkedIn, aggregators and other boards), so there was no URL this unattended run could open. No roles read. Third scheduled run in a row this has happened.
- Searches: 31 WebSearch (4 for The Brand Identity, 11 group-A company combos, 14 broad, 2 employer-page lookups).
- Candidates opened: 21 (4 failed: Oshkosh Design Intern Summer 2027 on Wellfound, Sporting KC Graphic Designer 2189632 (3rd failure), Gravis Robotics Design Internship (Lever apply page), plus Harley-Davidson's page showed no description).
- Suggested: 5 (Veterans United Intern, Graphic Designer; BDS Connected Solutions Junior Graphic Designer; Glantz Junior Graphic Designer; St. Jude Visual Arts Graphic Design Internship; Sokal Junior Graphic Designer). Rejected: 10 (recorded in seen.json).
- Top reject reasons: not a design role (Hudl x3 engineering/PM/QA, Veterans United generalist summer program); closed (Harley-Davidson, KU student hourly, MJH via Built In); term under way (BJC UI/UX); recruiter posting with no employer named (LandaJob).
- Skipped, not recorded (retry next week): Ibotta Product Design Intern, Denver, Summer 2027, $33.85/hr (good fit for juniors, but only on Built In; no employer page found); Terraboost Media Graphic Designer, Naperville (Built In only); Kansas City Chiefs Graphic Design Seasonal Assistant (Teamwork Online, no term or date); Legends Global Graphic Design Intern, Chicago (year still not stated); Minnesota Star Tribune UX Summer 2027 (5th week, no employer page); Oshkosh, Sporting KC, Gravis (fetch failed).
- Group A was otherwise quiet: no current design postings found for Hallmark, VML (2027 not yet posted), Callahan, Burns & McDonnell, Evergy, Jack Henry (only Summer 2026), Anheuser-Busch, Build-A-Bear, HLK, Union Pacific, Principal, Strategic America, General Mills, Optum, Carmichael Lynch, Capsule, American Family, Energy BBDO, Havas, Kraft Heinz, Sprout Social, Cummins, LPK, Ologie, Brown-Forman, VI Marketing, Frito-Lay, Cactus.
- Board published cleanly (Version 177), no conflict. Public index.html unchanged (only queue items added).

## 2026-11-30 (Mon, scheduled weekly check of The Brand Identity board)
- Job boards: The Brand Identity read successfully for the first time on an unattended run. The 3 standard `search` queries returned no site pages, but one extended search (`"the-brandidentity.com/jobs/roles"`) returned the listing and role pages, after which WebFetch worked. 19 roles listed.
- Searches: 4 WebSearch. Role pages opened: 4 (Swap, Five Hours, LAND TO LAND, Bellweather).
- Suggested: 1 (Swap: Freelance Brand Designer (Marketing), Remote US, $55–80/hr, closes Dec 24; noted 2–4 yrs asked but "open to strong junior candidates").
- Rejected: 17 (recorded in seen.json). Mostly mid-weight/senior/lead/director, plus outside-US only (UK, Spain, AU, NZ, NL, Milan-only) and 2 non-design roles. .raw Digital Design Internship already on the board.
- Board published cleanly (Version 193), no conflict.

## 2026-11-30 (Mon, test run started by hand to see whether this task can open the board)
- WebFetch of the listing page (https://the-brandidentity.com/jobs): **worked**. HTTP 200 on the first try, with no search needed first. Caveat: this ran in the same session as this morning's run, where an extended search had already returned that URL, so a brand-new unattended session may still be blocked until a search surfaces it.
- 19 roles listed, the same as this morning; all 19 already in seen.json or on the board. Nothing new screened, no suggestions, board not republished.

## 2026-12-03 (Thu, combined scheduled run; ISO week 49 → group B)
- Job boards: The Brand Identity read on this unattended run. The extended search for `"the-brandidentity.com/jobs/roles"` returned the listing and role pages again, and WebFetch then worked. 19 roles listed, no Intern level. Opened Little Plains Generative Artist (closed Nov 26), Swap (already suggested Nov 30) and PHONO SOUNDS (midweight, ideally 3 yrs). Nothing new passed.
- TeamWork Online: first scheduled run with its 5 search queries. They returned ~30 job pages. Of the ones opened, most of the job pages returned a client error (4xx) to WebFetch, and every page that loaded was either closed, unpaid/credit-only, already mid-season (2026–27), or 5+ yrs.
- Searches: 31 WebSearch (2 The Brand Identity, 5 TeamWork Online, 14 broad, 10 group-B company combos). Candidates opened: 30 (17 failed with client errors).
- Suggested: 2 (Legends Global Graphic Design Intern, Chicago, $15–20/hr, summer with no year stated; Sporting Kansas City Creative Designer, KC, 2+ yrs borderline). Rejected: 26 (recorded in seen.json).
- Top reject reasons: closed or filled (Lehigh Valley Phantoms, Legends Global GD, Nashville Sounds, OKC Comets, Denver Summit, 2 John Deere UX Designer roles); 2026–27 season already under way (Charlotte Checkers x2, Tahoe, Atlanta Gladiators, Columbus Blue Jackets); unpaid/credit only (Pittsburgh Riverhounds Spring 2027); too senior (Dallas Stars, Brand Identity senior/lead/director roles); term past (Crocs, dentsu Summer 2026); outside US (ORO LABS, Commercefy).
- Skipped, not recorded (retry next week): TeamWork pages that returned client errors: Official League remote GD internship Winter/Spring 2027 (2198182), Duluth Huskies (2196247), El Paso Chihuahuas (2198055), Utah Jazz (2179145), Chiefs GD Seasonal Assistant (2105848), Sporting KC Graphic Designer (2013509, 2189632), St. Louis City SC Art Director/Designer (2175925), Phoenix Rising Junior GD (2148459), FC Cincinnati GD (2200591), Dallas Stars GD (2114272), Legends (2137677, 2185613), Lake Country DockHounds, Cleveland Browns, St. Louis Blues temp, Bethesda Big Train fellowship. Also aggregator-only leads with no employer page: Paycom Product Design Intern (CareerArc), Trek UX/UI Design Intern (Outscal, no year), Minnesota Star Tribune UX Summer 2027 (6th week). Wayground/Skillet Product Design Intern (Lever) states no term, pay or location.
- Group B otherwise quiet: nothing new for H&R Block, Bernstein-Rein, Hill's, KC Current, Starlight, SHS, Walmart, Purina, WWT, TOKY, Archrival, Mutual of Omaha (only non-design 2027 interns), Wellmark, Casey's, 3M, Thomson Reuters, Fallon, Space150, Kohl's, Leo Burnett, VSA, Allstate, Grubhub, Salesforce, Kroger, Rogue, Toyota, Mary Kay, Sukle, Discord, Honda, Vertiv, Kyndryl, Labcorp. Garmin, Target, Amazon, Nintendo, Patreon, Morningstar and Bath & Body Works 2027 roles are already on the board.
- Board published cleanly (Version 248), no conflict. Public index.html synced: 10 newly published posts since the last sync.

## 2026-12-03 (Thu 11:15am, manual rerun started by Titus; part A only)
- Part B skipped: the competitions scout already ran earlier today in this session.
- The Brand Identity: extended search again surfaced the site; listing re-read (19 roles, same as this morning, Intern 0). Only US/remote Junior roles are Swap (already suggested Nov 30) and PHONO SOUNDS (rejected this morning). All other roles were already in seen.json except Feels Like Digital Strategist, now recorded as rejected (not design), so every role on the board is accounted for.
- TeamWork Online: re-ran all 5 search queries (same results as this morning, plus KC Current Graphic Designer 1978770). Retried the 16 pages that failed this morning plus KC Current: all 17 returned a client error again. Not recorded in seen.json, since none could be screened; they are listed in this morning's entry. TeamWork job pages mostly can't be read by WebFetch from here, so this board may need a different approach (Titus pasting listings, or a browser-enabled run).
- Searches: 7 WebSearch. Suggested: 0. Board unchanged (2 still waiting: Sporting KC Creative Designer, Legends Global GD Intern); not republished; index.html unchanged.

## 2026-12-03 (Thu afternoon, third run today: combined scheduled run; ISO week 49 → group B)
- Focus: applied the new "When a board's job page won't open" fallback to the TeamWork leads that failed this morning, since group B and The Brand Identity were already covered twice today.
- The Brand Identity: extended search surfaced the site again; listing read (19 roles, Intern 0), identical to this morning. Every role already in seen.json or on the board.
- TeamWork Online fallback results: Utah Jazz GD Intern → employer's Paylocity posting found but no longer active (rejected); SLC Stars Junior GD → inactive; Chiefs GD Seasonal Assistant → employer's Dayforce posting inactive, 2025–26 season (rejected); Sporting KC Graphic Designer 2189632 → copy on JobsInFootball (2+ yrs; likely the same role as the Creative Designer already waiting, not added); St. Louis CITY SC Art Director/Designer → JobsInFootball copy asks 4–5 yrs (rejected); FC Cincinnati GD → employer's Greenhouse is Graphic Designer/Senior GD, 2+ yrs paid-media lead (rejected), and its Greenhouse board turned up a Motion Graphics Intern (suggested). Official League Winter/Spring 2027 remote GD internship (2198182), Duluth Huskies (2196247) and El Paso Chihuahuas (2198055): no employer page or readable copy found, and the search listings show no pay or dates, so still not screened.
- Other TeamWork / sports leads screened: Pittsburgh Penguins Spring 2027 GD intern (deadline Sep 28 passed), Texas Rangers GD intern (Summer 2026), Rocket City Trash Pandas (2026–27 offseason under way), Milwaukee Brewers GD interns x2 (2026 postings) — all rejected.
- Searches: 26 WebSearch (1 The Brand Identity, 2 TeamWork, 10 fallback lookups, 13 broad). Candidates opened: 20 (5 failed: Olsson and Ogilvy 4634007005 no longer live, DLR Group rate-limited, El Paso Live and dejobs pages not job postings).
- Suggested: 1 (FC Cincinnati Motion Graphics Intern, Cincinnati; paid hourly and/or credit, no rate or term stated). Rejected: 15 (recorded in seen.json).
- Board published cleanly (Version 249), no conflict. Public index.html unchanged (only a queue item added); sync_site.py added a duplicate page skeleton from the artifact's saved file, so that change was discarded.

## 2026-12-04 (Fri, combined scheduled run; ISO week 49 → group B)
- Board loaded: 227 listings (225 published, 2 dismissed), nothing waiting. Titus had already cleared yesterday's 3 suggestions. Group B was covered three times on Dec 3, so this run re-ran the job boards and broad searches only, without the group-B company combos.
- The Brand Identity: the extended search for `"the-brandidentity.com/jobs/roles"` surfaced the site again, and the listing page was read (19 roles). One new role, Atelier Brückner Senior Graphic & Media Designer (Stuttgart, senior), was rejected. Every other role was already recorded.
- TeamWork Online: ran all 5 queries. New pages (Columbus Crew GD 2144217, Carolina Ascent GD 2139394, Dallas Wings GD 2081921, Jacksonville Icemen Motion Design 2026–27 2183867, Hurricane Junior Golf Tour digital marketing 2201153) all returned client errors, so none could be screened. Not recorded.
- Searches: 21 WebSearch (1 Brand Identity, 5 TeamWork, 14 broad, 1 fallback lookup). Pages opened: 11 (5 failed with client errors).
- Suggested: 0. Rejected: 4 (Atelier Brückner senior/outside US; Global Prairie Associate Creative, posting removed Mar 2026; Paylocity 3902071, inactive; Figma Product Design Intern 2026, term past).
- Skipped, not recorded (retry later): Terraboost Media Graphic Designer, Naperville ($21–22/hr, 1+ yr; still only on Built In, no employer page); an "Associate Product Designer (College Grad 2027)" role in Redwood City on IxDF, with the employer name hidden and no employer page.
- Board not republished (no changes).
- Public index.html: `tools/sync_site.py` still truncates the page (test output was 75 KB smaller and missing a script block; its wrapper-stripping cuts at the first `</html>` after the app script). Instead, only the board-data block in the existing index.html was replaced with the published listings, using the script's own filter. The page rendered in a browser with no errors. That adds 3 newly published posts (Legends Global GD Intern, Sporting KC Creative Designer, FC Cincinnati Motion Graphics Intern). sync_site.py needs a fix before it's used again.

## 2026-12-11 (Fri, combined scheduled run; ISO week 50 → group C, even-week searches)
- Board loaded (Version before 293): 253 listings, nothing waiting. Archived 9 expired: Duolingo and Dog is Human (deadline passed); MJH, Dimensional Innovations, Applied Food Sciences, Designworks, Bass Pro, In-N-Out, PredictIt (rolling, older than 60 days).
- Searches: about 48 WebSearch (1 The Brand Identity, 5 TeamWork, 3 GameCompanies, 12 broad, 21 company/follow-up). Pages screened through web-fetch: about 55.
- The Brand Identity: listing read (20 roles, Intern 0); no new eligible role (Swap already suggested before). TeamWork: Indianapolis 500 Festival GD internship is the only new pass.
- GameCompanies (first run): extended searches found few open job pages and the pages that were tried returned client errors; leads came from studio sites (Riot, Disney) instead.
- Suggested: 11. Rejected: recorded in seen.json (closed/filled, past term, unpaid, stale, dead link, not design).
- Skipped, not recorded (retry): Disney FX Design & VFX Spring 2027 (client error), Shure Industrial Design Intern (page text empty), Olsson 5408543008 (rate limited), Atlassian 26266 (timed out), Disney WDI Special Effects and Graphic Fabrication spring interns (not opened).
- Public index.html synced with tools/sync_site.py (251 published); board version 1796993959-66d5.
- 2026-12-11 — LinkedIn pass (manual, first run): feed ~48 posts + 5 connection-post searches + 1 job search (design intern summer 2027). Leads ~25; 15 already on board; suggested 9 (Bernstein-Rein from feed; Pure Fishing, Activision UI/UX Tech Design, Des Moines Menace, Mercury Marine ID, Wilson Product Artwork, Formlabs ID, Whitney GD, DICK'S Product Design from job search). LinkedIn's Apply links aren't readable, so most links are LinkedIn job pages with a note.

## 2026-12-18 (Fri, combined scheduled run; ISO week 51 → group D, odd-week searches)
- Part B (competitions board) skipped: ISO week 51 is odd (Sept–Mar runs on even weeks).
- Board loaded (version 1797517703-29cd): 302 listings, nothing waiting. Archived 2 expired: American Express Associate - Product Design (Dec 13), L.L.Bean Merchandising Graphic Design Intern (Dec 12). MJH Jr. Graphic Designer, Rogue Fitness Junior GD and Infinity Consumer Products GD (rolling, older than 60 days) couldn't be checked (fetch blocked); left published. Infinity's link is a general contact page.
- Searches: about 34 WebSearch (2 Brand Identity, 5 TeamWork, 3 GameCompanies, 12 broad, 7 group-D/repeat company combos). Pages screened via web-fetch: about 30.
- The Brand Identity: listing read (19 roles, Intern 0); nothing new eligible (Swap already suggested earlier; PHONO, Commercefy, ORO rejected).
- Suggested 3: Riot Animation Art Intern, Minnesota Star Tribune UX Internship, Barkley Designer. Rejected ~11 (stale, closed, credit-only, UK/Europe). Most other hits were already on the board.
- Unread (client errors, not recorded): Databricks employbl, Gameloft cinematic intern, GC Epic concept intern, Disney FX VFX, ASM Global 2185613, ripplematch 8353900002.
- Board published as Version 317 (1797598692-d59c).

## 2026-12-25 (Fri, combined scheduled run; ISO week 52 → group A, even-week searches)
- Board loaded (version 1797618892-6713): 308 listings, nothing waiting. Archived 1 expired: Timberland Associate Designer - Footwear (deadline Dec 18). MJH Jr. Graphic Designer, Rogue Fitness Junior GD and Infinity Consumer Products GD (rolling, older than 60 days) were not re-checked (Workday pages blocked earlier; Infinity link is a contact page); left published.
- Searches: about 38 WebSearch (2 Brand Identity/TeamWork-related extended, 5 TeamWork, 3 GameCompanies, 12 broad, 12 group A/repeat company combos, 2 employer-page lookups). Pages screened via web-fetch: about 35.
- The Brand Identity: listing read (24 roles, 1 Intern, a non-design business development role); no new eligible role (Swap already on board; PHONO, ORO rejected earlier). TeamWork: nothing new passes (Orlando Pirates unpaid, Orlando Valkyries credit only; others closed). GameCompanies: Gameloft and Epic pages returned client errors, unread.
- Suggested 5: St. Louis CITY SC UX Design Intern, Disney UX Design Intern (Glendale), Milwaukee Bucks Graphic Design Intern, Ibotta Product Design Intern, Adobe 2027 Intern - Product Designer. Rejected ~6 (unpaid, credit only, stale, admin-heavy, duplicate).
- Not opened (client errors, retry): Disney FX Design & VFX Spring 2027, Gameloft cinematic intern, Epic concept artist intern.
- Board published as version 1798203270-bbe2; public index.html synced with sync_site.py (output size normal).

## 2027-01-01 (Fri, combined scheduled run; ISO week 53 → group B, odd-week searches)
- Part B (competitions board) skipped: ISO week 53 is odd (Sept–Mar runs on even weeks).
- Board loaded (version 1798559896-69c6): 317 listings, nothing waiting. Archived 5 expired: Dimensional Innovations UI/UX Design Intern and Design Intern, St. Jude Visual Arts Graphic Design Internship, B&H Publishing Summer Internship (all deadline Dec 31), Morningstar Design Internship (Dec 25). Rolling jobs older than 60 days (MJH, Rogue, Infinity, Under Armour, Databricks, TikTok AI) not re-checked: fetches blocked; left published.
- Searches: about 24 WebSearch (Brand Identity 2, TeamWork 4, GameCompanies 2, broad 7, odd-week 5, company combos 4). Pages screened via web-fetch: 13.
- The Brand Identity: 19 roles read; nothing eligible (Swap already on board, EVU roles not design, BD85BD85 mid/senior).
- Suggested 1: Zoox Industrial Design Intern [Summer 2027]. Rejected ~5 (deadline passed, employer unknown, not design, mid/senior). Most hits were already on the board or seen.
- Unread (client errors): Disney FX Spring 2027, Epic concept artist intern, Gameloft cinematic intern, Garmin ID intern (redirect).
- Board published as 1798808226-ee9f; index.html synced.
