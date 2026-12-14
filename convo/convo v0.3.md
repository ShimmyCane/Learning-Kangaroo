# Learning Kangaroo — convo v0.3

**Date:** 2026-12-14. Branch `claude/ai-consolidate`. Merged to `main` through #33 to #36. Version 2.0.5 is committed on the branch and not yet merged.

No child's name is written in the repo. Tracks are Joey (younger) and Roo (older). Names live in the database table `lkg_children`.

This file tracks the open decisions from the family notes, so each one can be answered in place. Write the answer under "Answer", then tell the session which numbers you have answered.

## Quick wins (ready once you say yes)

Q1. **Settings notes filter.** Should the notes list open on "open" instead of "all"? (Note 6.)
- Answer:

Q2. **Home page.** Move the "This week's print" block below the four doors, and put Joey and Roo at the top. (Note 1.)
- Answer:

Q3. **Door rename.** Rename the "Past" door to "Planner", and change the menus to match. (Note 2.)
- Answer:

## Decisions needed

Q4. **Joey and Roo buttons on home (note 1).** Where should they go: the Planner, the trackers, or each child's page?
- Answer:

Q5. **Weekly print block on home (note 1).** Stay on home, or move to Review only?
- Answer:

Q6. **"Session" wording (note 3).** Which word was meant? "Log a session" on the notebook page is the likely target. "Passed" is not in the repo.
- Answer:

Q7. **Four "More detail" links on the Past page (note 2).** Stay on that page, or move elsewhere?
- Answer:

Q8. **Review sheets follow the template rules (note 4).** Yes or no? Yes would change the printed sheets for weeks 2 to 9, which a child may have started.
- Answer:

Q9. **Archive moves to Settings (note 5).** OK to move the library's archive view and the old site snapshot into a version section in Settings? Retired worksheets stay reachable.
- Answer:

Q10. **Review maker tab (note 7).** Which tab was meant: "How to use", "Why we do it", or the planning text? Should "Why we do it" stay? Cut text would move to `archive/`, not be deleted.
- Answer:

Q11. **Create lists move to Library (note 8).** OK to move the 61 ready-made print links to the Library? Four review PDFs (weeks 6 to 9, without a track suffix) are in no list. Are they old?
- Answer:

Q12. **Sheet generator (note 9).** Will the back end write the arithmetic sheets? If yes, the builders can be retired later, once the back end makes the same PDFs. Until then the homework and review PDFs depend on them. Should the seed panel stay? It ignores the Templates page.
- Answer:

Q13. **Bonus and challenge (note 10).** Does the bonus answer stay tutor-only? Should the front lose space to scratch paper? Is the time limit printed or a tutor note? Which sheet types get a research note?
- Answer:

Q14. **Pattern lessons (note 11).** What is a pattern lesson: a teaser on the back, a hidden rule the child finds, or a short lesson? How many per family, and in what order? Does it replace or add to the bonus bank? This needs a design step first.
- Answer:

Q15. **Header and footer on drill sheets (note 12).** What code scheme for drill sheets, so it does not clash with the existing codes (J, R, W, F, B, EJ, CJ, JJ, RN)? Is the date the print date or the make date? Does the name line go on the back too?
- Answer:

## Done this round

- Planner per child (weeks 2 to 9); the older track has a four-step topic.
- Past page: Joey and Roo links, a plan with a print button for each week.
- Create holds the sheet maker on the home styles; the old sheet-maker page is removed.
- Prototypes and older notes moved to `archive/`.
- Sign-in: clearer messages, Forgot password button, database settings load before sync.
- `tools/check_version.js` blocks a merge without a higher version. Version 2.0.5 added.
