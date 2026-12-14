# Create tab: plan for the lite creator

**Status:** plan only. Nothing is built, changed or committed. Written 2026-12-14 against version 2.1.1 (commit 605a525). The repo has since moved on to commit e972e85 (Library and Research rebuilt); the links named below still point at `create/` there.
**For:** the owner, to read and answer the questions at the end by number.

---

## 1. What the Create tab is for

The Create tab is where a grown-up makes one worksheet on the screen, for one child. The grown-up picks a kind (Addition, Multi-step, Subtraction or Make tens) and a sheet number from 1 to 10. The page shows the sheet, checks it, prints it, and keeps a short record of it.

- **The lite version comes first.** It is opened from each child's Present section, with its "Make a new worksheet" button, so the sheet is made for that child.
- **The full creator comes later,** at the end of the tabs, as its own tab. The planner will link to it as well. This plan does not build it.
- **Where things stand.** Since version 2.1.1 there is no Create tab. The old address now sends people to the home page, and the Present button still points there. Question 2 decides where the lite version lives.

**What the repo already has that the steps use:**

- **Sheet builders** in `js/drills.js`: one for each kind. A builder is the code that makes a sheet from a kind and a number. Each one returns the front and back of the sheet and a list of problems (empty means the sheet passed). The same number always makes the same sheet.
- **The rules** in `data/templates.js`: the hidden rule for each sheet of Multi-step and Subtraction, which the builders read.
- **`corner/write.html`**: the on-screen sheet with a pen, answer lines and Save and Submit. Its script list is the model for the new page.
- **`js/ink.js`**: the pen layer. It keeps pen strokes as plain points and nothing else.
- **`data/plan-weeks.js`**: each child's weeks, with the topic in focus and the review. It is made by `tools/make_review.js`, so it is not edited by hand.
- **`child.html`**: the child's page, with Past, Present and Future. The creator link goes in Present.
- **`supabase/009_submissions.sql`**: the family database table for submitted work (answers and pen strokes). Only family accounts can read it.

---

## 2. The steps

Each step can be finished and looked at on its own, in order. Steps 1 to 6 do not change any printed sheet or any PDF in `drills/`.

### Step 1. A home for the creator, with working links

- **The owner sees:** "Make a new worksheet" in Joey's or Roo's Present section opens a page titled "Make a worksheet". The page is labelled with that track (Joey or Roo) and lists the four kinds. Each kind has a one-line description taken from `data/templates.js`.
- **It saves:** nothing.
- **How it is checked:** `node tools/check_pages.js` passes (every script and style path exists). Open the page with `?track=younger` and with `?track=older`, and check the label. The links that still point at `create/` (in `child.html`, `library/index.html`, `research/index.html` and `review/maker.html`) are changed to the address chosen in question 2.

### Step 2. Make one sheet on the screen

- **The owner sees:** a choice of kind and a number from 1 to 10. The front and back of that sheet appear, drawn with the same stylesheet as the printed sets (`drills.CSS`). The header shows the sheet code, for example LK-DA4 for addition sheet 4, LK-DM for Multi-step, LK-DS for Subtraction and LK-DT for Make tens.
- **It saves:** nothing.
- **How it is checked:** a script builds all 40 sheets (four kinds, numbers 1 to 10) and confirms each one has a front and a back. `node tools/check_templates.js` still passes. Look at it on a phone and on a computer.

### Step 3. A check line before anything is printed

- **The owner sees:** under the sheet, a line that says "Checked: no problems found", or the problems in plain words. If there is any problem, the Print button is switched off.
- **It saves:** nothing.
- **How it is checked:** every builder already returns its list of problems. A test with a sheet that has a problem confirms the Print button stays off. This carries out the old Create page's step "check every answer before anything is printed".

### Step 4. Answers for the grown-up, off the printed page

- **The owner sees:** an "Answers for the grown-up" panel. It lists the answer to every question on the sheet and, for Multi-step and Subtraction, the sheet's hidden rule (see question 9). The panel is hidden when the sheet is printed.
- **It saves:** nothing.
- **How it is checked:** the builders do not return their answers yet. Add an answer list to what each builder returns. The printed page stays the same, so `node tools/check_printed.js` still passes. A check compares each listed answer with the value the builder worked out, the same kind of check `tools/check_sheets.js` makes for the question bank.

### Step 5. Print two pages, with no answers

- **The owner sees:** a Print button. The print preview is two letter-size pages (front and back), black and white, with no answers and no grown-up panel.
- **It saves:** nothing.
- **How it is checked:** a script prints the page to a PDF, the same way the printed sets are made, and checks that each sheet comes out as exactly two pages and that the answers panel is not in the printout. Look at the print preview by eye too. Printing from the browser is not an approved PDF, so it is not compared with `tools/printed.json` (see question 10).

### Step 6. Keep a short record on this device, with a quick detail line

- **The owner sees:** a "Keep this sheet" button. Kept sheets appear in a list on the creator page, each with a quick detail line (see question 8). Tapping one opens the sheet again. "Remove" deletes the record.
- **It saves:** a small record in this browser, under one key for each child (for example `lk.made.younger`). It holds the kind, the number, the date made and whether it was printed. It does not hold the sheet itself, because the sheet is rebuilt from the kind and number (question 7 asks whether to keep a full copy). This is the same device-only pattern the scratchpads on the child page already use.
- **How it is checked:** keep a sheet and reload the page; the record is still there. Open it and compare its questions with the first version. Compare the questions, not the footer, because the footer prints today's date. Remove it and check it is gone.

### Step 7. Suggest this week's kind from the plan

- **The owner sees:** the kind that matches the child's "Focus this week" is marked "this week's focus". For example, Joey's week 2 focus is "Two-digit addition, with carrying", which points to Addition. The owner can still pick any kind.
- **It saves:** nothing.
- **How it is checked:** a small table maps each plan topic to one kind, or to none. A test reads `data/plan-weeks.js` and lists any topic with no kind, so a new week is not missed. The plan file itself is not edited. The four topic words that matter are "addition", "subtraction", "multi-step" and "four-step" (see question 4).

### Step 8. More sheets for the same kind: a new set of numbers

- **The owner sees:** a "New numbers" button. It gives a different set of numbers for the same kind and sheet number, with the same rule. The record from step 6 remembers which set was used.
- **It saves:** the set number, as a new field in the record.
- **How it is checked:** each builder takes an optional seed, used only when one is given. With no seed, every builder must still make exactly the sheets it makes now. `node tools/check_printed.js` and the saved fingerprints in `tools/fingerprints.json` must still pass. A new seed must give a different sheet that still passes the checks.
- **Needs question 6 answered first.**

### Step 9. Keep made sheets in the family database

- **The owner sees:** the same list as step 6, on any signed-in family device.
- **It saves:** a new table (for example `lkg_made_sheets`) holding the child, the kind, the number, the seed, the date made and who made it. Only family accounts can read it, with the same rule as `lkg_submissions`. The existing table cannot be reused: its columns are for subtraction set lessons (a set code and a lesson from 1 to 9).
- **How it is checked:** the change is a file in `supabase/`, tested first in a rolled-back transaction (the `test_…_rollback.sql` pattern). It is applied only after the owner says yes. A signed-in family member then checks it on the live site, because the sandbox cannot reach the database library (noted in `convo/convo v0.6.md`).
- **Needs question 12 answered first.**

### Step 10. A pen on the made sheet (only if question 11 says yes)

- **The owner sees:** the pen and Clear buttons from the on-screen sheet page, on the made sheet.
- **It saves:** the pen strokes, kept as the pen layer already keeps them (plain points), in the place question 11 chooses.
- **How it is checked:** the pen draws, Clear clears, and the strokes come back after a reload. Check that the saved strokes hold only points and nothing else, as `js/ink.js` does now.

---

## 3. Questions for the owner

Please answer by number. A short answer is enough.

1. **Which kinds come first?** (a) Addition and Multi-step, then Subtraction and Make tens; or (b) all four together. Make tens is in neither child's plan, so it could come last. Suggestion: (a).
2. **Where does the lite creator live?** (a) A sixth tab called Create, beside Templates, Library and Research (this changes the five-tab layout of version 2.1.1); or (b) no tab, opened only from each child's Present section. Suggestion: (b) for now, as your note says it is referenced from the planner.
3. **Does a made sheet go straight into the child's plan** (for example into this week or a later week), or does it stay in its own "Made sheets" list?
4. **Should the creator suggest a kind from the plan (step 7)?** And the "Four-step + and −" topic (older track, weeks 2, 3, 4 and 6) has no kind of its own: should it count as Multi-step?
5. **Do both children get the same rules,** with only the label changed? Or should each child have their own rules? Your earlier answers say each child will get their own templates later.
6. **How many sheets per kind?** The Templates page has ten. After ten, the builders reuse the rules (sheet 11 would use the rule of sheet 1). Keep ten; allow more with the rules repeating; or add "New numbers" (step 8)?
7. **When a sheet is kept (step 6),** should the record keep a full copy of the sheet as it was made, or rebuild it from its kind and number? A rebuild changes if a rule is later changed on the Templates page.
8. **What should the quick detail show for each sheet?** Proposal: kind, sheet number, child, date made, the rule (for the grown-up only), the check result, printed yes or no, kept yes or no. Add or remove anything?
9. **Should the answers panel (step 4) show the hidden rule,** or only the answers? The child is meant to find the rule.
10. **Printing (step 5):** print from the browser (quick, not an approved copy), or make a PDF in `drills/` like the printed sets (checked against an approved copy)?
11. **Drawing scenes (step 10):** does the lite creator need a pen on made sheets? If yes: is a scene one drawing per sheet, or several stages with a short note each (as in the mark-up plan)? How should a scene be named (for example by child, sheet code and date), and where is it kept: on this device, or in the family database like submitted work? Today `js/ink.js` keeps only strokes. It has no scenes or names yet.
12. **Should made sheets go into the family database (step 9) now,** or stay on the device until the full creator is built?
13. **Rule changes:** when you change a rule on the Templates page, should the creator use it at once? Today that page only downloads `data/templates.js`, and the file must be put back in the repo before the builders use it.
14. **Codes:** a sheet made twice has the same code today, because the code comes from the kind and number. Is that right for printed copies, or should each made sheet get its own code?
15. **Who sees the button?** The "Make a new worksheet" button sits in each child's Present section. Should it show only to the grown-up?

---

## 4. Things noticed while reading (not part of the steps)

- The Present button, and the links in Library, Research and Review, send people to the home page now. The review page's link still calls the place "the sheet maker", which no longer exists.
- Some notes still describe a sheet maker on `create/index.html` with a Kind menu: `ai-brief.md`, `README.md` (line 9), and the `add-worksheet-kind` and `family-notes` skills. That page no longer has a maker, so those notes are out of date. The Kind menu is not in the repo.
- `child.html` and `js/names.js` are now in the repo (committed in 605a525). This file does not copy any names from them.
