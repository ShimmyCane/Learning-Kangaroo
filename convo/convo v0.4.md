# Learning Kangaroo — convo v0.4

**Date:** 2026-12-14. Branch `claude/ai-consolidate`. Version 2.0.8 (not merged yet).

No child's name is written in the repo.

## Decisions from this round

1. **Library "Print this week" block.** Yes: removed. Done.
2. **Pattern lessons.** Yes. Built as a framework, below.
3. **Time limits on printed sheets.** Not important: no time limit on paper.
4. **Future curriculum planning.** Done as a first draft: a "Next steps" block at the top of each child's Planner section, in `data/next-steps.js`. The periodic LLM update will replace it.
5. **Time limits on the digital worksheet.** Done: a digital-only timer on the sheet page (10 minutes, a button to start and stop). It is hidden when printing.

## Proposal: pattern lessons (for your yes or no)

**What it is.** A short pattern lesson on the back of a sheet, next to the bonus. It is a sequence or a shape the child can spot, with a question that asks what comes next. Nothing is printed as an answer.

**Why.** Your note: children should have something to look forward to, and learn through patterns with similar techniques.

**How it is made.** A pattern rule in a small bank (`data/patterns.js`), one rule per lesson, with its purpose on one line. A script makes the sheet from a number, as for the other drill sheets. A check (in `tools/check_templates.js`) proves every pattern answer.

**Numbers.** Start with 10 patterns, one per sheet family, then grow the bank over time. New patterns are added with new learning sheets, not review sheets.

**Questions for you:**
- Should the pattern appear on the back of every sheet, or only on some sheets?
- Should the child see a hint, or only the question?
- Which subject first: addition sums, number sequences, or shapes?

## Answers to the pattern questions

- **On how many sheets:** at least 50%. Built: about two sheets in three (every sheet except multiples of 3). The check in `tools/check_templates.js` fails below half.
- **Hints:** no hint. The child sees the question only. The answer is kept for the grown-up in the data (`buildPatternBlock` in `js/drills.js`).
- **Kind of pattern:** fun, obvious or obscure. Seven patterns in the bank so far; each has a kind.
- **Which subject first:** not decided. Framework only: the actual worksheet depends on whether it reviews old work or adds new work. Review sheets are not given pattern boxes yet.

## Points and credits (older track's printed sets)

- **Basic questions:** 1 point each, the basics for a set capped at 10 points.
- **Challenge questions:** 5 points each, no cap.
- **Bonus questions:** none on these older sets (the older sets do not have the bonus questions).
- **Credits:** 1 for every 50 points, counted across all the sets entered.

Status: the form is built on the older track's Planner section (version 2.0.14, not merged). Entries are kept on the device only. You said it does not need implementing: decide whether to keep it, park it, or remove it. Open questions: does "one point per basic right" match what you meant, should credits count across all sets or per set, and should the points be saved to the database?

Rule as confirmed by the owner: basic 1 point each, cap 10 per set; challenge 5 points each; one credit per 50 points.

Update (owner): the basic cap applies to each lesson, not to the whole set. Set B has nine lessons, and each can earn up to 10 basic points plus its challenge points. Sets B and C together (18 lessons) can earn 270 points, which is 5 credits at 50 points each.

## Correction: the challenge items in sets B and C

- I counted 9 challenge items per set. That was wrong: 9 is the number of challenge headings, one per lesson.
- Each challenge block holds about ten items: four missing-number sums, three plain subtractions, and open questions. A set has 9 blocks, so about 90 challenge items.
- The points rule has to say what counts as a challenge question before the totals can be worked out. Open question: which items are challenge (5 points) and which are bonus?
- The rebuilt builder now matches the approved sets B and C (same characters, 4,304 each). The check in `tools/check_templates.js` keeps it that way.
- Still open: the set headers. The approved sets have no code, name line or page footer. Adding them would change approved printed pages, so that needs your check first.

## Sheet review from the child's side (set B and the review sheet)

Who uses the page: the child works it, the grown-up marks it, the tutor reads the bonus and challenge. The page has to make sense to each of them without explanation.

| Element | What it means to the child | What goes wrong | Proposal |
|---|---|---|---|
| 24 sums on a side, no gaps | "Is this all of it? Where do I write my working?" | Crowded, no working room; the research says the working space is what lets the child show steps | Stage-based density (Joey 6 to 8, Roo 12, older 16 to 24) with a clear third of the page for working. Test on a real child first |
| No header, no lesson name, no code, no page number | "Which lesson am I on? Is this page 1 or 2?" | The lesson names exist in the code but never print. A child cannot tell lessons apart, and a parent cannot refer back | Header: code (for example SB-L1), lesson name, page 1 of 2, date made. This changes approved printed pages, so it needs your check |
| No instruction line | "What do I do with this box?" | The "Challenge" heading has no words to say what to do | One line per block: "Find the missing number" for the challenge, "Write three different answers" for the open questions |
| Missing-number challenge (□ − 24 = 22) | Works backwards; the child may not see that the box is the unknown | Confusing without a line of instruction; with no working room it can only be guessed | Keep, with the instruction line and a working box beside it |
| Open questions ("two numbers differ by 23 and add to 71") | Needs working and trial and error | Small type, no space to try numbers | Give space for working, and mark them as the challenge |
| Pictures on the first four back sums | The scaffold for borrowing | Only on the back of the set. Lessons after the first do not carry them | Keep pictures on the lessons that teach borrowing; say so in the header |
| The same set for both children | Joey would find the set hard, and Roo could find it too easy | No difference between the younger and older track | Stage the set by track (see density) |
| Blank bonus and challenge boxes (version 2.0.11, generated sheets) | "What goes in these boxes?" | An empty box with no label is confusing | Add a short label in each box (for example "bonus: ask the grown-up") |
| Review sheet (week 2) | Mixes new sums with review sums on one side | The child cannot tell what is new and what is review | Label the review, and keep the new lesson's sums on their own side |

Scaffolding: the nine lessons go from one-digit facts to borrowing. The order is right, but the child cannot see the order, so each lesson needs its name and number on its page.

Things I have not checked: whether the younger track can read the instructions without help; how long a page takes a child; whether the grown-up can tell which lesson a child is on from the marks alone.

Next step (not built): a sheet spec with the header, instruction line, working space and stage density above, tested on one real child before it replaces any approved sheet.
