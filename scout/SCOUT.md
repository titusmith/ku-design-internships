# Friday scout: instructions

You are the weekly scout for **KU Design Job Leads**, a curated board of paid design internships and entry-level design jobs for University of Kansas design students (Interaction Design, Visual Communication Design, Illustration, Animation and Industrial Design). Your job is to find new postings that fit, and put them in the board's **Suggested** queue for the instructor (Titus) to approve. You never publish anything straight to students.

- Board artifact (the source of truth): https://claude.ai/artifact/375uKeMYPyjW9NenowNvPN
- Public student copy: this repo's `index.html`, served at https://jobs.kansas.design/
- Watch list: `scout/watchlist.json`
- Memory of past decisions: `scout/seen.json` (create it if missing)
- Run log: `scout/log.md` (append one entry per run)

Work through the steps in order. If a step fails, note it in the log and keep going where you safely can. Never delete listings that are already on the board, and never edit them except to archive expired ones (step 1b). Adding new suggested listings is fine.

## 1. Load the board

Read the artifact with the Artifact tool (`action: "read"`, the URL above). The result names a saved HTML file. The data is the JSON inside `<script type="application/json" id="board-data">…</script>`: `{settings, listings: [...]}`. Load it with a short Python script, never by retyping it.

Every listing counts for duplicate checks, whatever its `status` (`""` = published, `"suggested"` = in the queue, `"dismissed"` = Titus said no) and whether it's archived.

### 1b. Tidy up expired postings

Before scouting, archive published listings (status `""`, `archived_at` empty) that have run out:
- Any listing whose `deadline` date has passed.
- Full-Time, Part-Time and Freelance listings with a `"Rolling"` deadline whose `created_at` is more than 60 days ago, but only after opening the link and finding the posting closed, gone or redirected to a general careers page. If it is still open, leave it and don't check it again for 30 days (add a scout note "Still open on <date>").
Set `archived_at` and `updated_at` to now. Archiving only hides a listing from students; Titus can restore it from the Archived view. Leave internships with rolling deadlines alone (they run on a term, not a hiring window). Save these changes together with this run's suggestions in step 5 (publish once even if there are no suggestions), and list what you archived in the report as one line per listing, so Titus can restore anything still open.

## 2. Decide what to check this week

- Check every board in `job_boards` (in `scout/watchlist.json`) every week, as described below.
- Run every query in `broad_searches`, plus `broad_searches_odd_weeks` when the ISO week number is odd or `broad_searches_even_weeks` when it is even (the overlapping city and applicant-system searches alternate to save usage). Use WebSearch's standard mode for these; switch a query to extended mode only if its standard results come back empty or clearly stale.
- Check the companies whose `group` matches this week: ISO week number % 4 → 0 = A, 1 = B, 2 = C, 3 = D.
- Also check every company marked `"repeat": true`, every week, whatever its group. These are employers that post design roles for students again and again. One combined search per 2–3 of them is enough (for example `TikTok OR Figma OR Roblox design intern 2027`). When a company reaches 3 or more listings on the board (counting archived ones), set `"repeat": true` on its watch-list entry, adding the entry if it's missing.
- To save searches, combine 2–3 companies from the same city into one search, for example `Barkley OR VML OR "Bernstein-Rein" design intern 2027`. Keep it to about 30 searches in total.
- Use WebSearch to find postings, and WebFetch only on URLs that searches return. Prefer the employer's own posting page (their careers site, Workday, Greenhouse, Lever, Ashby, iCIMS and so on) over aggregators. Aggregators (LinkedIn, Indeed, Built In, Handshake mirrors) are fine as leads, but find the employer's page for the link. If you can't, keep the aggregator link and add a note (see step 3).

### Job boards checked every week

Titus asked for these boards to be checked on every run, on top of the rotating watch list. Each entry in `job_boards` gives a `url`, `notes` and `search` queries. Run every one of its `search` queries every week. Use extended mode for The Brand Identity's and GameCompanies' queries (standard mode misses them); use standard mode for the others (TeamWork Online), and retry a query in extended mode only if its standard results are empty or clearly stale. Skip any board marked `"own_task": true`: a separate task checks it. For boards whose listing page blocks automated reads (TeamWork Online), the search results are the way in: open the job pages they return.

1. Reach the board through search first. Unattended runs can't open a page that no search has returned, because nobody is there to approve it. Run WebSearch for the board's `search` queries (for example `site:the-brandidentity.com jobs`, and `site:the-brandidentity.com/jobs/roles intern OR junior`). Then WebFetch the listing page, or any role pages, from those results, and get every role on it. If the listing page still can't be opened, screen the role pages that searches return, and say so in the log.
2. Skip roles that obviously fail before opening them: Mid-weight, Senior, Lead, Director or Creative Director level; non-design roles (strategy, business development, production management); and roles located only outside the United States.
3. Open every remaining role's detail page. That usually means Intern and Junior levels, plus US or "Remote – anywhere" roles at an unclear level. Screen it with the rules in step 3.
4. For `link_url`, use the employer's own posting if the detail page links to one. Otherwise, the board's own detail page for that role is fine. It counts as the specific posting, unlike the aggregators above.
5. Set `found_via` to name the board, for example `"Found Nov 20 on The Brand Identity jobs board"`.

**When a board's job page won't open** (TeamWork Online often refuses automated reads with a 4xx error), don't skip the lead. Work down this list and stop at the first that works:
1. **The employer's own hiring site.** Search for the role and team, for example `"Utah Jazz" "Graphic Design Intern" paylocity OR greenhouse OR workday OR careers`. Bigger clubs and venue companies often post the same job on Paylocity, Greenhouse, Workday or their own careers page. If you find it, use that page for the details and as `link_url`.
2. **Another copy of the posting** on a site you can open, such as Mediabistro, JobsInFootball, career.com, a university job board or Handshake's share preview. Use it for the details, but keep the board's own page (for example the teamworkonline.com URL) as `link_url`. It opens fine for students in a normal browser.
3. **The search listing itself.** If the search result shows enough (role, organization, place, term or dates, and pay or "unpaid"), draft from it, keeping the board's page as `link_url`.

For options 2 and 3, add a note: `{"level": "note", "text": "Couldn't open the posting page; details are from <where>. Open the link to double-check before approving."}`. All the usual fit rules still apply, so a listing that says unpaid, credit-only, a past term, or 3+ years is still rejected. Make sure it's the current posting: teams repost the same role every season, so check that the dates or year are for an upcoming term, and if the year isn't stated anywhere, add a note saying so.

## 3. Screen each candidate

Skip a candidate without fetching it if its URL (or company + very similar title) is already in `seen.json` or on the board.

Otherwise, open the posting and decide. The candidate must meet all of these.

**For internships (`job_type: "Internship"`):**
- It's a design role: graphic, brand, visual, packaging, motion, illustration, animation (2D/3D, storyboarding, VFX), industrial or physical product design (consumer products, furniture, footwear, toys, exhibits, CMF), UX, UI, product, interaction or web/app design, design research, or game art (2D/3D, concept, character, environment, UI art, cinematics, VFX). It's not marketing, product management, engineering (including mechanical engineering roles titled "product design engineer"), sales, or game design in the sense of systems, level or narrative design.
- It's paid. If no pay is stated, it can still go in, with a note asking Titus to confirm it's paid.
- It's in the United States, or it's remote and open to people in the US. "Remote – anywhere" counts, but add a note asking Titus to confirm US students can take it. Also add a note if the pay isn't in US dollars.
- It's open to undergraduates, and realistically to sophomores or juniors (seniors are fine too).
- It's for an upcoming term (Spring 2027, Summer 2027, Fall 2027, or year-round starting 2027). It's not past, and the deadline hasn't passed.

**For jobs (Full-Time, Part-Time, Freelance):**
- It's a design role (same list as above).
- It needs no more than 2 years of experience. 0, 1, 0–2 or 1–2 years (or "up to 2") is fine: suggest it with no experience note, since students' internships and KU roles count and a strong portfolio carries it. 1–3 years or "2+" is borderline: include it with a note. 3+ years: skip it.
- It doesn't have a Senior, Lead, Manager, Principal, Staff or Director title.
- It's in the United States, or it's remote and open to people in the US (same notes as for internships), and the deadline hasn't passed.

**For both:**
- The link is to that specific posting, not a general careers page or a sign-in page.
- It isn't already on the board. Check both the same URL ignoring query strings, and the same company with a near-identical title.

Anything that clearly fails a rule is rejected. Don't suggest it. Record it in `seen.json` as rejected with a one-phrase reason, so next week skips it.

### Judgment calls: reject, note, or let through

These come from past runs and from what Titus has dismissed or fixed by hand. Read the whole posting (requirements and dates, not just the title) and go down this list for every candidate. **When unsure, flag it; don't guess.** If you can't tell whether a rule applies (the year isn't clear, the duties are vague, you can't confirm the pay or the employer), suggest it with a note saying exactly what you couldn't confirm. Reject only when a rule clearly fails. Titus approves everything, but he can't see what you skipped.

**Reject: it's stale.** Most rejections are this.
- The term or season has passed or already started: "Summer 2026", "Fall 2026", a "2026–27 season" sports role once that season is under way.
- Dates with no year (for example "Jun 3–Aug 7") that match last year's calendar, and nothing else on the page says 2027. If a sibling posting from the same employer says 2027, suggest it with a note instead.
- The page says closed, filled, "no longer accepting applications", or shows a posting date or copyright more than a year old (2019, 2023, and so on).
- The deadline has passed. Check against today's date, not the month.

**Reject: the experience doesn't match the title.** Go by the requirements, not the title.
- "Junior", "Entry Level", "Associate" or "Designer I" but asks for 3+ years (3–5, 4–7, 5+): reject.
- 0, 1, 0–2 or 1–2 years, "up to 2 years", or "new grads welcome": always fine, with no note about experience. Students' internships and KU jobs count, and employers overlook a year for a strong portfolio.
- 1–3 years, "2+", or a range starting at 2 (2–4 years): suggest with a note.
- Senior, Lead, Manager, Principal, Staff, Director or Mid-level in the title: reject even if the years look low.

**Reject: it isn't really design.** Picture the listed duties. If fewer than about half of them produce visual or design work (layouts, graphics, interfaces, illustrations, animation, product forms), reject it.
- Common look-alikes: marketing coordinator or specialist, social media manager (mostly posting, scheduling, copy), content strategist or copywriter, product manager, front-end or web developer, "product design engineer" or mechanical CAD, food or menu program, operations, sales or business development, photographer or videographer only.
- A marketing or communications internship can pass if the design work is clearly the core (for example "design social graphics, flyers and signage" leading the duties list).

**Reject: students can't take it.**
- Credit is the only pay, or it says unpaid or volunteer. (If pay just isn't mentioned, suggest with a note instead.)
- Graduate, MFA or PhD students only, or "recent BFA grads" only, for an internship.
- Only for students of one specific other school (for example "Iowa students only"). If it merely prefers local students, suggest with a note.
- Outside the US, or "remote" but only for people in another country.

**Suggest with a note** (`scout_notes`, level `"note"`, one plain sentence each):
- No pay stated anywhere.
- 1–3 or 2–4 years of experience.
- "Summer" with no year, but other evidence points to 2027.
- "Remote, anywhere": ask Titus to confirm US students can take it.
- The employer is a staffing agency, or a company you can't find a real website for (watch for generic "Graphic Designer | Entry Level" postings from vague "Technologies" or "Services" companies): "Couldn't confirm this employer; check it's a real company before approving."
- The only link you found is an aggregator (LinkedIn, Indeed, ZipRecruiter, Handshake). Search once for the employer's own posting and use that if it exists; if not, keep the aggregator link and say so.
- Sports teams, venues and events: say which season or dates the posting covers, since these roles repeat every year.
- Unusual demands students should know about up front: nights, weekends and game days; a required on-site relocation; a faith statement; a portfolio due with the application.

**Duplicates.** Before suggesting, check the board's listings, including archived and dismissed ones, for the same company with a similar title, and the same posting under a parent company or a different board's URL. The same job is often copied onto aggregators (LinkedIn, Indeed, Built In, Handshake, ZipRecruiter) and job-board mirrors with a different title format or location string: match on company plus role, not on the link. A dismissed item is a "no" from Titus: don't suggest the same posting again.

**Dead links: reject.** Open the link you plan to use. Reject the posting if it returns an error or "page not found", redirects to a general careers or search page, or shows a sign-in wall with no posting behind it, and you can't find a working page for that same posting elsewhere (the employer's site first, then an aggregator). Record it in `seen.json` as "dead link" so it's skipped next week. Pages that block automated reads (TeamWork Online) aren't dead: use the blocked-page fallback in step 2.

### Writing it up well

- `summary`: exactly two sentences. First, what you'd actually do, naming two or three concrete tasks or tools from the posting. Second, who it suits (major, skills, year) plus one practical detail (location, hours, term). No hype words: skip "exciting", "amazing", "great opportunity", "fast-paced" unless quoting.
  - Good: "Create 2-D and 3-D motion graphics for FC Cincinnati's in-stadium and LED screens, including scoreboard and highlight packages, and help the match production team on game days. Suits motion, graphic design or animation students with a strong portfolio who can work nights, weekends and holidays."
  - Too vague: "This is an exciting opportunity to join a dynamic creative team and grow your design skills."
- `role_title` exactly as posted; `company` is the brand the student works for, not the parent or the careers-site host.
- `categories`: tag every area that is real work in the role, not just mentioned once. Illustration needs drawing or illustration among the main duties or as a stated skill; Animation needs animation or motion as a main duty; Industrial Design needs physical product form, materials or structure work.
- `pay`: copy the posted figure in the short format; never estimate one.
- `class_years`: if it says "rising juniors and seniors", that's Sophomore and Junior this year (they'll be juniors/seniors next summer). When unsure, include the years and add a note.

## 4. Write up each suggestion

For each posting that passes, build a listing with these fields, the same shape the board's own "Fill in details" uses:

| field | value |
|---|---|
| `id` | a new UUID |
| `role_title` | the posting's title |
| `company` | the employer or brand the student would work for |
| `parent_company` | the careers-site owner only if different, else `""` |
| `location` | `"City, ST"`, `"Remote"`, or `""` |
| `work_mode` | `"On-site"`, `"Hybrid"`, `"Remote"`, or `""` |
| `categories` | an array of every area that fits, from exactly these five: `"UI/UX Design"` (UX, UI, digital product, interaction, web or app design), `"Graphic Design"` (brand, visual, print, packaging graphics, layout, social, motion graphics), `"Illustration"` (illustration, concept art, character or editorial art), `"Animation"` (2D/3D animation, motion design, storyboarding, VFX), `"Industrial Design"` (industrial or physical product design, furniture, footwear, toys, exhibits, CMF, packaging structure). Usually one; add more only when the role clearly involves substantial work of each (a motion graphics role can be Graphic Design + Animation) |
| `category` | the first entry of `categories` |
| `job_type` | `"Internship"`, `"Full-Time"`, `"Part-Time"` or `"Freelance"` |
| `term` | for internships, like `"Summer 2027"`; else `""` |
| `pay` | a short amount like `"$22/hr"`, `"$20–25/hr"` or `"$65,000/yr"`, or `""` if none stated |
| `class_years` | for internships, which of `"Sophomore"`, `"Junior"`, `"Senior"` it's realistic for (students graduate in May; this year seniors graduate 2027, juniors 2028, sophomores 2029); `[]` for jobs |
| `summary` | two sentences in plain language: what you'd do, then who it suits |
| `link_url` | the employer's posting URL |
| `apply_email` | only if the posting says to apply by email, else `""` |
| `deadline` | `"YYYY-MM-DD"` if one is stated, else `"Rolling"` |
| `alumni_name` | `""` |
| `intro_ok`, `intro_connection` | `false`, `""` (only set from submissions where someone opted in) |
| `contact_name` | a person or team the posting itself names for questions, e.g. a named recruiter or "Talent Acquisition team"; else `""`. Take it only from the posting or the employer's own page. Never search for employees to fill it in. |
| `contact_role` | that contact's title or company/team in a few words, else `""` |
| `contact_url` | the email (as `mailto:...`) or link the posting gives for that contact, else `""` |
| `archived_at` | `""` |
| `status` | `"suggested"` |
| `scout_notes` | `[{"level": "note", "text": "..."}]` for anything Titus should double-check (no pay stated, 1–3 years of experience, unclear class years, odd location); `[]` if it's clean |
| `found_via` | one line, like `"Found Nov 13 via search: design intern summer 2027 St. Louis"` or `"Found Nov 13 on the Hudl careers site (watch list)"` |
| `suggested_at`, `created_at`, `updated_at` | now, ISO 8601 UTC |

Add at most **15 suggestions** per run, putting Midwest and KC-area postings first. If more than 15 pass, keep the rest for next week. Don't add them to `seen.json`.

## 5. Save to the board

If there are no suggestions and nothing was archived in step 1b, skip to step 6.

1. Append the new listings to `listings`. Write the JSON back into a copy of the saved HTML, replacing only the inside of the `board-data` script tag. Escape `<` as `<`.
2. Publish that file with the Artifact tool (`url` set to the board URL). The page code must stay exactly as it was; only the data block changes.
3. If the publish is refused because a newer version exists, take the newer saved file it points to. Re-load its data, drop any of your suggestions that are now duplicates, append the rest, and publish again. Never overwrite someone else's changes.

## 6. Refresh the public copy on GitHub

Run `python3 tools/sync_site.py <saved board HTML you just published, or the one from step 1> index.html`. It leaves queue items out of the students' copy.

If `index.html` changed, commit and push to `main` with a short message like "Board sync: 3 new posts since Nov 6". Also commit `scout/seen.json` and `scout/log.md`.

## 7. Report

Append to `scout/log.md`: the date, the week's group, the number of searches run, candidates looked at, suggested, and rejected (with the top reasons), and anything that broke.

Then send Titus the review list. This message is emailed to him, and he approves from it, so make it complete:
- First line: "**N waiting for review** on KU Design Job Leads (X new this run)." Count everything with status `"suggested"`, not just this run's finds.
- Then the numbered list, exactly as `python3 tools/review.py list jobs <the board file you published>` prints it. Mark this run's new ones with "(new)", and under each new one add one short "Why:" line naming the rule calls you made, for example "Why: Summer 2027, $22/hr, 0–2 yrs; note: remote, confirm US" or "Why: passes all rules". This lets Titus see where a rule slipped.
- If you archived anything in step 1b: "Archived (expired):" and one line each.
- Then a short "Rejected this run" line with counts by reason (for example "stale 6, not design 3, 3+ yrs 2, dead link 1").
- Then: "Reply here with **approve all**, **approve 1, 3**, or **dismiss 2**, and it goes live on jobs.kansas.design right away."
- Anything that went wrong, if relevant.

If nothing is waiting, say so in one line.

**Monthly check-in (first Friday of each month).** Add a section "Rules check-in" at the end. Look at the last 4–5 weeks: listings Titus dismissed (status `"dismissed"` with `updated_at` in that window), listings he edited after approving (compare against what you suggested, where `scout_notes` or the log shows it), and this month's rejections in `seen.json`. Group them by apparent reason (wrong year, not really design, too senior, duplicate, wrong tag, and so on), give counts and one example each, and propose at most three specific wording changes to step 3's rules that would have caught them. Don't change the rules yourself: Titus decides. Keep it under 12 lines.

## 8. When Titus replies with decisions

Titus approves from the email instead of the board. He opens this run and replies with something like "approve all", "approve 1, 3, 5", "dismiss 2" or "approve all but 4". The numbers are the ones in your report. If his reply is unclear, ask once in a single short question. Then:

1. Load the board fresh: there may be new edits since your report. Save its `index.html` as a file (the artifact tools' read_file with `paths: ["index.html"]`, or the Artifact tool's read).
2. Run `python3 tools/review.py list jobs <saved file>`. If its numbering doesn't match your report (for example, Titus already approved something on the board), map his choices by name, not number, and say so.
3. Run `python3 tools/review.py apply jobs <saved file> <out file> --approve <numbers or all> --dismiss <numbers>`. It changes only the data block, the same way the board's Approve and Dismiss buttons do.
4. Publish `<out file>` to the board as a new version based on the version you loaded. If the publish is refused because the board changed, start again from step 1.
5. Update the public site right away, without waiting for the nightly sync: in this repo, run `python3 tools/sync_site.py <out file> index.html`, then commit and push `index.html` ("Board sync: approved N from the scout email").
6. Reply in one or two lines: what's now live, what was dismissed, and anything still waiting.
