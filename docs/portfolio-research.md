# How ianhudson.dev compares, and what recruiters want to read

Research for PR #12, 9 December 2026. Asked by Ian: "have you compared against some other portfolio websites to know how ours compares?" and, on the "What I bring" lines, "is this what they would like to hear?"

Raw notes (every site, every quote, every ad) are in `~/dev-caches/site-research-2026-12-09/` (`portfolios-raw.md`, `hiring-quotes-raw.md`), with all screenshots in `shots/` and load timings in `timings.json`.

## Verdict in plain words

**Ours is already in the top third of the 13 sites, and ahead of every support or QA portfolio we found on proof.** No other junior site shows a real product, a film, real bugs with their cause, and numbers that say where they were counted. The famous developer sites (Brittany Chiang, Lee Robinson, Josh Comeau) are better on calm and polish, but they sell years of experience, not proof, so they are a bar for the look, not for the content.

**Where we were behind:**

1. **Relevance.** The site named "support, operations or QA" but not AI data or evaluation work, which is a third of Ian's target list, and it did not say "full time". Ads for those roles ask for "hands-on experience using LLMs and critically assessing their outputs" (Anyone AI). Ian has exactly that proof (the taco-br-mcp scoring), but it sat in a project blurb.
2. **"What I bring" was claims without proof.** Every hiring source says the same thing: show it, don't say it. The four lines described good habits but none had a number or a link. The fourth line ("I explain what changed in plain words") is the kind of line recruiters skip, because the site itself is the proof of writing.
3. **The first screen had no number.** The best junior sites put one concrete number on the first screen (Alix Barreaux: "0% to ~80% regression coverage").
4. **Contact from the first screen took a scroll.** Most good sites have email or a résumé one click from the top. Ours had "Hire me", which jumps to the bottom.
5. **No CV download.** 6 of the 10 junior sites offer a PDF. Ian's CVs exist but carry his phone number, so this is his decision (see "For Ian").

All five are fixed in this PR except the CV.

**What not to copy:** skill-chip clouds (Brianna, Bruno), stat counters that show 0 (Brianna), headshots and 3D avatars, gradient headlines, and long "Professional Summary" paragraphs (Nicholas Allen). Recruiters call tool lists without decisions a reflex (Pawar, below).

## The sites

All were live (HTTP 200) on 9 Dec 2026. "Hire confirmed" means a source other than the site says so; for most of these sites the role comes from the site itself. No Reddit or dev.to thread of "my portfolio that got me hired" for support or QA could be found, which is itself a finding: these portfolios are rare, so having one stands out.

| # | Site | Who | What makes it work | What ours lacks / does better |
|---|---|---|---|---|
| 1 | [nickallen.vercel.app](https://nickallen.vercel.app/) | Technical support specialist (Mad Mobile, from the site) | Role in one line, "Download Resume (PDF)" and "Real Support Incidents" buttons on the first screen; incidents written up as cases | Has a CV button and incident write-ups on screen one. Ours has a real product and film; his first screen is a wall of text and shows his phone number to everyone |
| 2 | [briannab1997.github.io/BBPortfolio](https://briannab1997.github.io/BBPortfolio/) | Customer success manager, career changer | Two résumés for two role types, a booking link, a QA lab with test cases and bug reports | Two role-specific CVs is a good idea. Ours avoids her chip cloud and stat counters that read 0 |
| 3 | [ahmed-m-portfolio.vercel.app](https://ahmed-m-portfolio.vercel.app/) | Software engineer with QA testing, Lahore | Each project: live demo, source, test report; honest ("4 of 17 manual cases executed") | Same honesty as ours. Ours has more real-world proof (a shipping app, real bugs) |
| 4 | [alixbarreaux.github.io](https://alixbarreaux.github.io/) | QA engineer (Wirk, from the site) | One number on the first screen ("0% to ~80% regression coverage"), sample bug report, two clear buttons | Number on screen one: **we lacked this**, now added. Ours has stronger proof below the fold |
| 5 | [thewaspcat.github.io/qa-portfolio](https://thewaspcat.github.io/qa-portfolio/) | QA learner (Marta Czarnecka) | Organised by QA stage, each with deliverables: test cases, defect reports, CI | Best example of test artifacts. No contact button. Ours is a real product, not a demo shop |
| 6 | [icaro0310.github.io](https://icaro0310.github.io/) | Senior QA engineer | Positioned around AI coding agents, open-source tools with demo GIFs | Closest in theme to Ian (QA for AI agents). No email at all. Ours has a direct contact path |
| 7 | [damiandemasi.com](https://www.damiandemasi.com/) | Frontend engineer, **hire confirmed** in [his own dev.to post](https://dev.to/colocodes/how-ive-got-a-web-development-job-one-week-after-publishing-my-portfolio-3o6g) after publishing the site | Headline "Frontend engineer. AI systems builder.", contact links on the first screen, three numbers, testimonials | Contact on screen one: **we lacked this**, now added. Heavy page (16 MB on desktop); ours is about 0.3 MB |
| 8 | [bmhveiga.dedyn.io](https://bmhveiga.dedyn.io/) | IT support technician (Bruno Veiga) | "Labs" written as support scenarios, a recommendation letter | Scrolls sideways on a phone. Ours passes on phone |
| 9 | [ibrahimendire.github.io/Portfolio](https://ibrahimendire.github.io/Portfolio/) | Cloud support engineer | Plain and fast | No numbers, no email, no CV: a list of what to avoid |
| 10 | [amandefasano.github.io/portfolio-en](https://amandefasano.github.io/portfolio-en) | QA career changer | Résumé PDF, honest note on a failed certification, separate English page | Has a language version and CV. Thin projects |
| 11 | [brittanychiang.com](https://brittanychiang.com/) (bar) | Senior frontend engineer, often named the best developer portfolio | Name, role, one line; anchor nav; experience as dated rows; résumé link | Calmer and tighter than ours. But her proof is employers; Ian's must be work, which ours shows |
| 12 | [leerob.com](https://leerob.com/) (bar) | Engineer and writer | Almost text only; credibility from writing | Shows that plain words beat decoration. Ours is close to this spirit |
| 13 | [joshwcomeau.com](https://www.joshwcomeau.com/) (bar) | Educator | Content-led, very polished interaction | A content site, not a job site; a bar for craft, not structure |

**Patterns that repeat in the good ones:** the first screen is a name, one plain role line and one concrete number; proof is artifacts (bug reports, test reports, live demos), not adjectives; honest labels build trust; contact or a CV is one click away; AI work is shown as real projects with write-ups, not as buzzwords.

## What hiring managers and the ads ask for

Quotes are exact unless marked. Job ads are the ones in `~/dev-caches/job-pipeline-2026-12-09/roles.md`.

**1. Clear writing is the first filter.** It is the most repeated ask across the ads.
- Whippy (Associate Solutions Engineer, roles.md #1): "Communication above all. This is the number one predictor of success in this role." ([ad](https://jobs.ashbyhq.com/whippy/45a5f2e9-2b18-49e5-b3b0-9b32a5de8052))
- Justin Seymour, Head of Support at Help Scout: "If you have typos, poor grammar, etc., I will move on without hesitation." ([Help Scout](https://www.helpscout.com/helpu/customer-service-resume/))
- Zapier: "If someone struggles to write clearly and concisely, they'll struggle in a remote team." ([Zapier](https://zapier.com/learn/remote-work/how-to-hire-remote-team/))
- So: the site's own copy is the writing sample. A line that says "I explain things in plain words" adds nothing; the page has to do it.

**2. Proof over adjectives.**
- Anand Pawar, Senior SDET and QA coach: "What did this person decide, and why?" and "The number is meaningless unless a real feature shipped because of it." ([dev.to](https://dev.to/qawalah/3-portfolio-mistakes-hiring-managers-spot-instantly-32ma))
- Mathew Patterson, Help Scout: "Avoid the temptation to exaggerate your titles or accomplishments." ([Help Scout](https://www.helpscout.com/helpu/customer-service-resume/))
- Craig Stoss, Support Lead at Shopify, is wary of candidates who know the theory "but can't (or doesn't) tell me how they use those theories in practice." ([Nicereply](https://www.nicereply.com/blog/hiring-aspiring-support-agents))
- Whippy: "Side projects where you built something with software, automations, or AI tools are a plus."

**3. Finding problems and writing them up.**
- Dani Grant, Jam.dev, on hiring a first QA person: a paid trial where "they should create bug reports for any bugs they run into during this time." ([Jam](https://jam.dev/blog/how-to-hire-your-first-qa-person-at-your-startup/))
- Deel (Customer Support Specialist, LATAM): "the quick ability to research and investigate" ([ad](https://br.linkedin.com/jobs/view/customer-support-specialist-latam-at-deel-4493829926))
- Propeller (Tech Support Specialist): "Help maintain the knowledge base by documenting solutions" ([ad](https://jobs.workable.com/view/3QP9pTSTmzb2gTcwn7u5fJ/remote-tech-support-specialist-in-brazil-at-propeller))

**4. Applying rules the same way every time** (QA and AI data roles).
- Alignerr (AI Data Quality Analyst): "Identify errors, hallucinations, and areas where AI responses fall short" and "Able to follow structured guidelines and apply them consistently" ([ad](https://himalayas.app/companies/alignerr/jobs/ai-data-quality-analyst))
- Jobgether QA role: "Ability to apply established criteria consistently and make objective decisions." ([ad](https://jobs.lever.co/jobgether/dc1361a5-6588-448d-8b52-7dfc95368ae5))
- TSMG (QC specialist, Portuguese): "Ability to identify inconsistencies and errors in formatted text." ([ad](https://jobs.lever.co/tsmg/36d39099-b627-438c-9008-652a4681e80f))

**5. Using AI, and checking it.**
- Anyone AI (Quality Evaluator, Brazil): "Extensive hands-on experience using LLMs and critically assessing their outputs." ([ad](https://jobs.ashbyhq.com/anyone-ai/db5f39fe-8b84-4e54-b5a3-169b36a72679))
- Whippy: "We use AI to move fast, but we own our work, verify every fact, and don't ship slop."

**6. Self-managed remote work and learning fast.**
- Allan Christensen, COO at Doist: "it's vital to hire proactive, curious people who won't wait for a set of instructions." ([Doist](https://www.todoist.com/inspiration/how-doist-works-remote))
- TownSq (Junior Support Analyst): "You don't need to know everything from day one" ([ad](https://himalayas.app/companies/townsq/jobs/junior-support-analyst-customer-service))

**7. No degree wall, English as a skill, tools as a bonus.** Alignerr: "No AI, data, or technical background required". Whippy accepts a degree "or something that shows you're entrepreneurial (you started, built, or ran something)". Four ads ask for fluent English; none ask for a certificate. Zendesk is "preferred" (Deel) or a bonus (Propeller); Jira appears in none of the nine ads, so Ian should not list tools he hasn't used.

**Red flags named by hiring people:** typos, inflated titles, buzzwords with no proof, tool lists with no decisions, theory with no practice.

Gaps: Ministry of Testing returned 403; no named AI-evaluation hiring manager was found, so that theme rests on the ads. Himalayas, Workable and LinkedIn quotes were read through a page reader and may differ slightly in punctuation.

## Scorecard

1 = weak, 5 = strong. Screenshots: `~/dev-caches/site-research-2026-12-09/shots/` (desktop 1440 px, phone iPhone 13). "Ours before" is this PR at 18383bf, built locally (the Vercel preview asks for a Vercel login, so it cannot be screenshotted logged out). Speed is the largest-paint time and page weight from the same machine; ours was served locally, so its time is not comparable, but its weight is.

| Site | First 5 s | Proof over claims | Fits Ian's roles | Contact path | Phone | Speed / weight |
|---|---|---|---|---|---|---|
| **Ours before** | 4: name, one line, film | 5: product, film, bugs, sourced numbers | 3: no AI data roles, no "full time" | 3: scroll to the end | 5 | 5: 0.3 MB |
| **Ours after** | 5: adds a number | 5: and every What I bring line has proof | 5 | 4: email from the first screen; no CV yet | 5 | 5 |
| Nick Allen (support) | 4 | 3 | 5 | 5 | 4 | 5: 0.1 MB |
| Brianna B. (CS) | 3 | 3 | 4 | 5 | 4 | 3: 2.9 MB |
| Ahmed M. | 4 | 4 | 3 | 3 | 4 | 3: 2.4 MB |
| Alix Barreaux (QA) | 5 | 3 | 4 | 4 | 4 | 4 |
| Marta C. (QA) | 2 | 5 | 4 | 1 | 4 | 5 |
| Ícaro G. (QA) | 4 | 4 | 3 | 1 | 4 | 4 |
| Damian Demasi | 5 | 4 | 2 | 5 | 4 | 1: 16.7 MB |
| Bruno Veiga (IT support) | 3 | 3 | 4 | 3 | 2: sideways scroll | 3 |
| Brittany Chiang (bar) | 5 | 3 | 1 | 4 | 5 | 4 |
| Lee Robinson (bar) | 4 | 3 | 1 | 3 | 5 | 5 |

## "What I bring", rewritten

The test for each line: does an ad or a hiring manager ask for it, is there a number or link from Kilo behind it, and can Ian explain it in an interview with one story.

| Old line | Verdict | New line | Asked for by | Evidence (counted 9 Dec 2026) |
|---|---|---|---|---|
| "I turn a vague problem into a ticket with clear acceptance criteria." | Keep, add the number | Before work starts, I set what “done” means. 199 of Kilo’s 380 tickets have a written pass test. | Whippy "Scope technical requirements… test and verify every piece"; Alignerr "structured guidelines" | Kilo issues 15 Oct–7 Dec: 380 total, 199 with a "Done when", "Acceptance criteria" or "What fixing it means" section. Walk-through on `/kilo` (the Ticket step of PR #677 / issue #655). Story: the reminders crash ticket said sign-up must never crash and must offer Try again |
| "I test on a real phone and write bug reports with the steps and the screen." | Keep, add the number | I test on my own iPhone. One evening of screen recordings became 10 bug reports, each with the moment it happens, a screenshot and a pass test. | Jam.dev bug-report trial; Deel "research and investigate"; Propeller "documenting solutions" | Kilo issues #814–#823, filed 19 Nov from Ian's iPhone recordings of 18 Nov; each has "What happens / What should happen / Done when" and a timestamp. Plus the build 13 crash he caught himself (`/kilo`) |
| "I keep checks that fail loudly, so the same mistake cannot ship twice." | Keep, make it concrete | When a bug is fixed, I make sure it stays fixed: the sign-up crash got a test that fails the build if it comes back, and 5 automatic checks run on every change. | Pawar "evidence that they anticipated failure"; Whippy "verify every fact" | PR #677 guard test; the 5 CI jobs (`/kilo#checks`) |
| "I explain what changed in plain words, in Portuguese or English." | **Replace.** Recruiters judge writing from the page itself, so this line proves nothing | I check AI answers against the source. I scored 270 runs on three Claude models: 45 of 45 right with my tool, 31 to 39 without. | Anyone AI "critically assessing their outputs"; Alignerr "Identify errors, hallucinations" | taco-br-mcp README, "Mini-evaluation" section, 30 Oct 2026 (public: questions, answer key and raw answers in `eval/`) |
| (new) | Add: language is a hard requirement in 4 of 9 ads, and it is real QA work | I work in Portuguese and English. Kilo ships in both, and every screen change comes with screenshots in both, which I check. | Whippy, Jobgether, Deel, Anyone AI: fluent English; TSMG: written Portuguese | Kilo review rule (`/kilo#checks`); bugs like #821 (an English "Done" on a Portuguese keypad) and #890 (an English weekday breaking mid-word); US exchange year 2024–25 |

Kilo's repository is private, so the Kilo lines link to the case study on the site; the issue numbers above are for Ian's interview prep.

## What changed on the site because of this

See the PR description for the list. In short: the AI data roles and "full time" are named; the first screen has a number and an email link; each What I bring line has a proof link; and there is a Brazilian Portuguese version at `/pt/`.

## For Ian

1. **CV download.** Most good sites have one. Your two PDFs show your phone number. Say yes and I'll add a version without the phone number.
2. **Working hours.** Four of the ads ask for US Eastern hours. If you can work them, the site should say so.
