# Learning Kangaroo — convo v0.3

**Date:** 2026-12-14. Branch `claude/ai-consolidate`. Merged to `main` through #33 to #36. Version 2.0.5 is committed on the branch and not yet merged.

No child's name is written in the repo. Tracks are Joey (younger) and Roo (older). Names live in the database table `lkg_children`.

This file tracks the open decisions (answers recorded below each question) from the family notes, so each one can be answered in place. Write the answer under "Answer", then tell the session which numbers you have answered.

## Quick wins (ready once you say yes)

Q1. **Settings notes filter.** Should the notes list open on "open" instead of "all"? (Note 6.)
- Answer: Yes. Done: the notes list opens on "open".

Q2. **Home page.** Move the "This week's print" block below the four doors, and put Joey and Roo at the top. (Note 1.)
- Answer: Yes. Done: Joey and Roo at the top of home.

Q3. **Door rename.** Rename the "Past" door to "Planner", and change the menus to match. (Note 2.)
- Answer: Yes. Done: the door and the menus say "Planner". Folder names are unchanged, so no link breaks.

## Decisions needed

Q4. **Joey and Roo buttons on home (note 1).** Where should they go: the Planner, the trackers, or each child's page?
- Answer: Each child's page is their own planner. No crisscross. Planner also gets future curriculum planning with recommendations based on current status, updated periodically by the LLM. Workflow: at each merge, any feedback for a child updates that child's lesson plans. Not yet built: the planning layer and the merge step (the merge step is added to the ship-change skill).

Q5. **Weekly print block on home (note 1).** Stay on home, or move to Review only?
- Answer: Remove. Done: the weekly print block is off home.

Q6. **"Session" wording (note 3).** Which word was meant? "Log a session" on the notebook page is the likely target. "Passed" is not in the repo.
- Answer: Read as: "passed" should read "past", and the note meant the Past door becomes Planning. Same as Q3, which is done. No separate wording change.

Q7. **Four "More detail" links on the Past page (note 2).** Stay on that page, or move elsewhere?
- Answer: Stay. The four "More detail" links stay on the Planner page.

Q8. **Review sheets follow the template rules (note 4).** Yes or no? Yes would change the printed sheets for weeks 2 to 9, which a child may have started.
- Answer: Not yet. Review sheets keep their current rules for now.

Q9. **Archive moves to Settings (note 5).** OK to move the library's archive view and the old site snapshot into a version section in Settings? Retired worksheets stay reachable.
- Answer: Yes. Not yet built: the archive moves to a version section in Settings.

Q10. **Review maker tab (note 7).** Which tab was meant: "How to use", "Why we do it", or the planning text? Should "Why we do it" stay? Cut text would move to `archive/`, not be deleted.
- Answer: All of it. Collapse into the planning page, per child. Not yet built.

Q11. **Create lists move to Library (note 8).** OK to move the 61 ready-made print links to the Library? Four review PDFs (weeks 6 to 9, without a track suffix) are in no list. Are they old?
- Answer: Yes. Not yet built: the ready-made print lists move to the Library.

Q12. **Sheet generator (note 9).** Will the back end write the arithmetic sheets? If yes, the builders can be retired later, once the back end makes the same PDFs. Until then the homework and review PDFs depend on them. Should the seed panel stay? It ignores the Templates page.
- Answer: Only for prototypes. Scripts generate the problems otherwise, and complex problems get their own space. Not yet built: the seed panel leaves Create.

Q13. **Bonus and challenge (note 10).** Does the bonus answer stay tutor-only? Should the front lose space to scratch paper? Is the time limit printed or a tutor note? Which sheet types get a research note?
- Answer: Already decided (lessons-learned, and the early design notes): bonus answers stay hidden for the tutor; challenges print with their research note and source; the back has scratch margins; the front stays as it is. Still open: the time limit (printed, or a tutor note only).

Q14. **Pattern lessons (note 11).** What is a pattern lesson: a teaser on the back, a hidden rule the child finds, or a short lesson? How many per family, and in what order? Does it replace or add to the bonus bank? This needs a design step first.
- Answer: Earlier decision (note 11, and the skill strands): patterns are a strand of the curriculum, and the pattern lessons go into new learning sheets, not review sheets. Still open: the design step (what a pattern lesson is, how many, the order).

Q15. **Header and footer on drill sheets (note 12).** What code scheme for drill sheets, so it does not clash with the existing codes (J, R, W, F, B, EJ, CJ, JJ, RN)? Is the date the print date or the make date? Does the name line go on the back too?
- Answer: Up to me, chosen as a proposal for you to confirm: drill-sheet codes LK-DA1 (addition), LK-DM1 (multi-step), LK-DS1 (subtraction), LK-DT1 (make tens), LK-DR1 (review). The footer shows the make date. The name line goes on the front and the back.

## Done this round

- Planner per child (weeks 2 to 9); the older track has a four-step topic.
- Past page: Joey and Roo links, a plan with a print button for each week.
- Create holds the sheet maker on the home styles; the old sheet-maker page is removed.
- Prototypes and older notes moved to `archive/`.
- Sign-in: clearer messages, Forgot password button, database settings load before sync.
- `tools/check_version.js` blocks a merge without a higher version. Version 2.0.5 added.
