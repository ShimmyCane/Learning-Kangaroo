# Research: how the Planner and lesson planning work

This folder holds the surveys behind the worksheets. This page is for a grown-up reading the repo. It covers three things: how the Planner decides what each child reviews and when, how a new lesson or sheet is planned, and where each file in this folder sits on the website. Everything here comes from files in the repo.

The two tracks are **Joey** (younger track) and **Roo** (older track). The children's names are kept in the database, not in the repo.

## 1. How the Planner works

**Where it is.** Each child has their own page: `child.html?track=younger` for Joey and `child.html?track=older` for Roo. The page has three parts. *Past* lists what has been done, with a slider to go back in time. *Present* shows this week's focus, the review sheet to print, and links to work on screen and to log marks. *Future* shows the Saturday sessions and the weeks ahead, each with a scratchpad. The older `past/index.html` now points to these pages.

**Each child has their own plan.** A plan is the list of topics for one track. A topic with no track set is on both plans. A topic tagged `track: 'older'` is on Roo's plan only. At the moment one topic is tagged that way: four-step addition and subtraction. The topics are listed in `schedule/topics.js`.

**Each topic is learned in a plan week.** The plan starts on Monday 7 December 2026 and runs nine weeks. Each topic has a `week`, the week it is first taught. When the real date is known, a `learned` date (YYYY-MM-DD) replaces the week, and the topic's reviews move with it.

**Reviews come back on a fixed spacing.** After a topic is first learned, it comes back 3, 7, 14, 30 and 60 days later. The sooner reviews have more questions, because a new skill is fragile:

| Days after first learned | Questions on the review |
|---|---|
| 3 | 4 |
| 7 | 3 |
| 14 | 2 |
| 30 | 2 |
| 60 | 1 |

Each review goes on the review sheet for the plan week that contains its due date. A review due before week 2 is moved into week 2. Setting `mastered: true` on a topic stops its reviews. The entry stays in the file; it is never deleted.

**Marks adjust the plan.** Each mark goes into `schedule/progress.js` as one line: the date, the topic (by skill, never by name), and the result. The result is `got it`, `shaky` or `missed`. A `got it` changes nothing. A `shaky` or `missed` adds three extra questions on that topic, two days after the mark. The planner reads this log the next time it runs.

**The review sheets are built by script.** `node tools/make_review.js` does three things:

- rewrites `schedule/plan.md`, the plan week by week with each topic's status;
- rewrites `data/plan-weeks.js`, which the Planner pages read;
- bakes one two-sided review sheet per week for each track, as `archive/printed-2026-12-14/review-week-NN-younger.pdf` (Joey) or `archive/printed-2026-12-14/review-week-NN-older.pdf` (Roo).

With no options, the baking covers the next four weeks from today, for both tracks. `--from N --count M` bakes a chosen run of weeks instead, for example after an edit.

Nothing in the repo runs the script on its own. The process in `process.md` says to run it when asked to "bake and prep", and to run it again after an edit to `topics.js`.

Each review sheet has room for 24 vertical sums (addition and subtraction) on the front and 12 multi-step problems on the back. If a week has more items than that, the extra items are listed as "deferred" in `plan.md`, and the counts in `topics.js` are tuned.

**Saturday sessions come from the set schedule.** The `sessions` list in `schedule/topics.js` gives each track its Saturday sessions. Each one names a plan week, a printed subtraction set (A, B or C) and the topics it covers. The session falls on the Saturday, the sixth day of that plan week. It prints the set and that week's review sheet for the same track. Right now only Roo has sessions: Set B on Saturday 19 December 2026 (week 2) and Set C on Saturday 26 December 2026 (week 3). Joey has none yet.

**Where the files are.**

| File | What it holds | How it changes |
|---|---|---|
| `schedule/topics.js` | Topics, plan start, weeks, review intervals, Saturday sessions | By hand |
| `schedule/progress.js` | The mark log | By hand, one line per mark |
| `schedule/plan.js` | The scheduler: works out each week from the two files above | Only if the rules change |
| `schedule/plan.md` | The plan written out, with each topic's status | Generated |
| `data/plan-weeks.js` | The plan as data for the Planner pages | Generated |
| `drills/review-week-NN-<track>.pdf` | The review sheets | Generated |
| `tools/make_review.js` | Runs all of the above | Run by hand |

The root `README.md` has the steps for adding a topic, moving one, or finishing one.

**Tracking, in short** (from `process.md`):

1. Set one review goal per skill: what the child should be able to do, and what counts as "got it".
2. Log every mark. Log a changed rule, a new picture or a new skill the same way.
3. Space the reviews at 3, 7, 14, 30 and 60 days.
4. Build the next questions from the generator, using the rules the log has shown to work.
5. Each month, read the log against the goals. Change the goal, the rule or the interval, and write the change in `lessons-learned.md`.

## 2. How lesson planning works

The written process is in `process.md`, at the repo root. There are two parts: the order for any new lesson, worksheet or tracker, and the steps for building a sheet.

**The order for a new lesson, worksheet or tracker** (from December 2026: prototype first, then script):

1. **Prototype first.** Draw it as a page under `archive/prototype-2026-12-14/`. The page shows the objectives, the lesson steps, a preview of the worksheet and the tracker. Nothing is generated yet.
2. **Review the picture.** The person who will use it marks what is right and what is not, on the page. Change the prototype until it is right.
3. **Rebuild by script.** Only once the picture is approved, write the generator and the baker, so the sheets can be made again quickly from a number.
4. **Research first, in a survey.** For any subject, collect the curricula from across the web into a survey file in `research/`, with the sources linked. Mark the gaps and any disagreement between sources. The survey guides the lesson. It does not replace checking the language with a native speaker.
5. **Worksheets reinforce a lesson.** A sheet is only made once the lesson it reinforces is in a prototype.

**Building a worksheet** (prototype, explore, rules, script, check and retire):

1. **Prototype.** Draw the sheet with a sample of its questions, so the layout and purpose can be seen before any rules exist.
2. **Explore.** Try a few questions by hand. Find what makes a question easy, hard or ambiguous. Write those findings next to the prototype, not in your head.
3. **Set the rules.** Turn the findings into rules the generator can follow: the number range, the mix, the hidden rule (if any), what a picture may show, and what the answer must be. Each rule is one line in the sheet's seed, with its purpose.
4. **Script it.** Only then write the generator in `js/drills.js`, and a `tools/make_*.js` baker that writes the sheets out. The script makes every sheet from a number. The model does not write problems by hand.
5. **Check and retire.** Run the checker. A sheet that is replaced is retired (`retired: true`), never deleted, and its id is never reused.

**After a question sheet exists**, the loop is write, check, print, mark, evaluate, and write more. Questions go in `data/questions*.js` with their answer letter and worked answer. `node tools/check_sheets.js` must pass. Sheets are printed from `pack.html`, marked in `past/answers.html`, and then reviewed for what was wrong or skipped.

## 3. This folder and the website

The website's top menu has five sections: 1 Create, 2 Templates, 3 Planner, Library and Research. The index page of this folder (`research/index.html`) groups its links under the same headings, so each reference sits under the section it supports.

| Website section | What it is for | Files in this folder |
|---|---|---|
| **1 Create** | Making worksheets, and the research behind them | `chinese-curriculum-survey.md`: which Chinese characters to teach first, with sources. `heritage-chinese-usage.md`: why children lose active use of Chinese, what weekend schools tend to get wrong, and what helps; background for the Chinese lessons. `math-kangaroo-levels.md`: what the contest papers show about approach, and how the levels were set. The approach is studied, not the questions. `grades-3-5-review.md`: question sets for grades 3 to 5, calibrated against the official Math Kangaroo USA sample papers. |
| **2 Templates** | The rules, and the worksheet requirements: room to work, look, fonts and themes | `worksheet-design.md`: what the evidence supports about room to work on a page, and which parts are only practice. `typography-and-graphics.md`: why the sheets look the way they do, with the decisions and risks. `chinese-fonts.md`: the kinds of Chinese type, and the one chosen for the sheets. `japanese.md`: the Japanese font, and the manga theme. Only the world of the theme is used (pirates, treasure, ships), never the characters, art or quoted lines. |
| **3 Planner** | Planning and review | `pages/approach.html` ("How we learn maths"): the three moves for each skill, and why reviews are spaced out. The planning rules themselves are in section 1 of this page. |
| **Library** | The sheets, and what each is for | Nothing in this folder. The Library page lists the sheets and links to the approach page under Tools. |
| **Research** | This folder, and why the project exists | This page. `../philosophy.md` ("Why we do it", at the repo root): the argument, its counterpoints and open questions. |

The Planner's own design notes are in `schedule/schematic.md`, outside this folder.
