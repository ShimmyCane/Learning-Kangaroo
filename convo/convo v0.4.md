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
