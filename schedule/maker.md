# Worksheet maker: the finished product (plan)

**Goal.** A website that makes and tracks worksheets on the fly. Printing next week's work, flagging it done, generating homework and reinforcement, and recording what was learned, without going back into an AI session for the routine parts. An AI session is for changing the plan, not for running it.

**Name.** Learning Kangaroo · worksheet maker. The tagline is "worksheet maker". The repo keeps the name TAREA in its notes only.

**Privacy.** The repo names the children only as Joey and Roo (the tracks). Display names come from the family database, and they are never written into the repo.

## 1. Two trackers, one per child

- The home page shows one tracker for each child, Joey and Roo, with their current week and the next printable week.
- Clicking a tracker opens that child's profile.
- Signing in shows the family database's name for the child. Without sign-in, the track label is shown.

## 2. The profile: print, flag, move on

- **Print next week.** One button prints the next week's worksheet for that child (review plus new topic), single page, two-sided.
- **Flag as printed.** After printing, the week is flagged and the profile jumps to the next week.
- **Timeline.** Every week is a chip along a line. Past weeks can be opened, checked, and annotated. Flip back at any time.
- **Annotate.** Each past week can take a note: what was done, the date, and why it worked or did not.
- **Notes for next time.** A box on the profile collects "what I would like to do next" notes. When enough notes accumulate (a set number, for example five), they are sent to the settings improvement panel for review. The panel is where new plans and homework are decided.

## 3. Generate homework on the fly

- A **generate** button makes homework for the week, without an AI session.
- Default: a single page, double-sided.
- It picks from the review queue (items due, or marked shaky or missed) and fills the remaining space with the new topic for the week.
- Each worksheet type has a generator script and a template, so the output is already scripted. A new type means a new script, written once.
- If the feedback is critical (off track, or a new topic is needed), the change is made in an AI session by editing the plan, then the generator uses the new plan.

## 4. The library

- Every worksheet is in one library, grouped by curriculum stage (the five-step path).
- Overlays on the library show: the curriculum the stage follows, the next lesson plan, and possible approaches for that stage.
- A later step connects the library to the curiosities project, and to a maths tutor sub-agent that proposes improvements.

## 5. The home page

- The title is "Learning Kangaroo" with the tagline "worksheet maker".
- The layout follows the approved home prototype (print box, path, tools, library).
- Graphics are poor at the moment and will be improved later, as agreed.

## Build order (once the prototype is approved)

1. Profile page and the two trackers (reads the plan and the notebook).
2. Print next week and flag; the timeline with notes.
3. The notes-to-improvement-panel link (collects notes, shows a count).
4. Homework generator (review queue to a single double-sided page), one script per worksheet type.
5. Library and overlays.
6. The curiosities link and the maths tutor sub-agent.

## What is not in scope now

- Changing scripts from the browser (scripts are edited in an AI session, and they are versioned).
- Graphics polish (later).
