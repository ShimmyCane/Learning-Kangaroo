# Learning Kangaroo — Schematic

**Track:** A. Family play. The worksheets are the product; the pages pick, check, print and record results.
**Status:** 210 worksheets, 840 questions: 175 current (Math 23, English 46, Chinese 46, Japanese 60) and 35 retired math sheets. Each question has a skill id (`data/skills.json`). The site also has drill, weekly and younger-track sheets, and shape lessons.
**Platform:** plain HTML/CSS/JS, no build, GitHub Pages (its own repo, `learning-kangaroo`). Letter portrait, black and white, two-sided.
**Conversation:** `convo/convo v0.1.md`

## Purpose

Practice in the style of the Math Kangaroo contest: a picture, a little story, five choices, and questions worth 3, 4 or 5 points. Two tracks so each child has their own level. Start small (3 worksheets each), try them, evaluate with right/wrong marks, then write more.

## Tracks

| Track | Code | For | Kinds of questions |
|---|---|---|---|
| Joey | J1–J3 | the younger child | counting, shapes, what comes next, tallest / most, adding and taking away within 10, a jump on a number line |
| Roo | R1–R3 | the older child | position in a line, counting squares and triangles, clocks, repeated steps, missing numbers, balance scales, halves, legs on a farm, growing patterns, taller / shorter logic |

## Subjects (folders on the home page)

The home page groups worksheets into subject folders, closed at first and remembered per device: **Math**, **English**, **Chinese**, **Japanese**. Inside each, Joey and Roo are open; the older math tracks (Level C, Level D, Level E) sit inside Math, collapsed. A search box finds a worksheet by title, code or track. Bulk print and the answer key are grouped by subject too.

| Subject | Joey (younger, level A) | Roo (older, level B) | Data file |
|---|---|---|---|
| Math | J | R | `data/questions.js` |
| English | EJ1–EJ3: sounds, rhymes, word meanings, simple grammar | ER1–ER3: spelling, grammar, short reading | `data/questions-english.js` |
| Chinese | CJ1–CJ3: first characters, numbers, greetings | CR1–CR3: radicals, measure words, short reading | `data/questions-chinese.js` |
| Japanese | JJ, JR, JW, JF, JB, JU (level A to level F): hiragana, katakana, kanji words, particles, verb forms, manga sound words, sayings, short readings; ten sheets each | same | `data/questions-japanese.js` |

**Higher tiers** (English and Chinese): level C, level D, level E, level F, ten worksheets each, easiest question first and a reading or logic question last. Chinese prompts mix English and Chinese; pinyin is given at Level C and Level D and mostly dropped at Level E and Level F, where poems, idioms and joining words appear.

Chinese is **simplified characters with pinyin**. The language sheets use the same format (one picture or passage, five choices A–E, 3 / 4 / 4 / 5 points). A passage or a list of words goes in the `bigtext` picture. Subject and track come from `LKG.TRACKS` and `LKG.trackOf(sheet)` in `js/kangaroo.js`.

## The look

Handwritten feel throughout: **Playpen Sans** words, **LXGW WenKai** Chinese (kai, the shapes of handwriting), and sketchy lines (each outline drawn twice with a small wobble, seeded so a page always prints the same). Card pictures are the page drawn inline so the fonts show. Research and risks: `research/typography-and-graphics.md`, `research/chinese-fonts.md`.

## The worksheet

- One sheet of paper: **front** = questions 1–2, **back** = questions 3–4. Two questions a page, so there is room to think and draw.
- Each page: "Learning Kangaroo #LK-J1 · front/back", Name ____, Kip the kangaroo with the track and title, then two question boxes.
- Each question box: number, points, the question (hand font, up to 3 lines), a picture, five answer boxes A–E. The child circles the letter.
- Footer: code, page 1 or 2 of 2, track, "our own questions in the Math Kangaroo style".

## Pages

| Page | What it does |
|---|---|
| `index.html` | Home: the two tracks with their worksheets (front page as the picture), 🖨️ Print in bulk, ✅ Answers and results |
| `sheet.html?code=J1` | Front and back side by side, ◀ ▶, 🖨️ Print (two-sided), 🚩 Flag with a reason and a note |
| `pack.html` | Pick worksheets and copies, long- or short-edge flip; two-sided always. Flagged worksheets left out |
| `answers.html` | The key with a short why for each answer (prints on its own), and ✅ ❌ ➖ marks per question, totals per worksheet |

## Engine

| File | What it holds |
|---|---|
| `js/kangaroo.js` | Drawing helpers, Kip (our kangaroo), pictures (tree, sequence, number line, clock, dice, balance, farm, growing squares …), the question box and the page |
| `data/questions.js` | The worksheets and their questions: text, picture, choices, answer, calc, why |
| `js/app.js` | ⚙️ drawer, errors, reviews + sync, two-sided printing (shared with Learning to Draw) |
| `tools/check_sheets.js` | The checker |

## Data

Supabase **Family** project, app `learning-kangaroo`, table `lkg_reviews`: flags (per worksheet), results (per question: 1 right, 0 wrong, empty skipped, with "younger"/"older"), prints. Kept on the device first, synced when signed in. **Applied to Family** (checked 2026-11-28: table and RLS live, `anon` has no grant, registry row present, 12 rows: 10 flags, 2 prints). Results are keyed by question id, per child.

## Goal and working order (updated December 2026)

**Goal: fast and accomplished.** Get a working prototype in front of the people who will use it, change it while it is still a picture, then build it by script. Every decision is made against this: does it get a usable thing into a child's hands sooner, and does it help that child reason rather than memorise?

**One lesson, one schematic.** Each lesson, worksheet or tracker gets a schematic page before any script is written. The schematic has five parts, and each one is shown as a picture first:

1. **Objectives**: what the child should be able to do, as ticks.
2. **Flow**: the steps of the lesson, as boxes in order (look, say, match, write, check, review).
3. **Worksheet preview**: the sheet as it will print, with the answers hidden.
4. **Tracker**: what gets recorded, and how it shows over time.
5. **Purpose**: the reason for the skill, in one line, on the page.

Start from `archive/prototype-2026-12-14/lesson-numbers.html` (a maths-free, picture-led lesson) or `archive/prototype-2026-12-14/chinese-letter-project.html` (a project). Copy the file, change the parts, and review it in the browser.

**Then build.** Once the picture is approved: write the generator, bake the sheets, add the tracker entry, and check the output (`node tools/check_sheets.js` for the question bank, the drill checks for generated sheets). Never write the problems by hand.

**Research feeds the flow, not the other way round.** Collect the curricula into a survey under `research/` with sources and gaps marked. A survey guides the flow; a native speaker checks any language content before it reaches a child.

**Done means.** A schematic is done when someone has used the printed sheet with a child and recorded what happened. A sheet that has not been used is still a prototype.
