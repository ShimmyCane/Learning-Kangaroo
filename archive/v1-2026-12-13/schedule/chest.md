# The skill chest: plan

**Goal.** Each skill the child learns gets a picture in a visual tool chest. The picture shows how
the skill works, in the child's own sheets' terms: borrowing from ten is drawn as one ten broken into
ten ones, carrying as ten ones bundled into a ten, equal groups as rows of dots. The page also shows
the work already logged for that skill, so the tool and the effort stay connected.

**Why.** Algebra and symbols come early, so the child can work with AI tools later as a collaborator,
not a passenger. The chest is the picture that stays with the skill: when someone says "borrow from
ten", the picture comes back with the hours of practice behind it.

**Contents (first version).**
- Borrowing from ten (subtraction): a worked picture, 52 − 27.
- Carrying a ten (addition): a worked picture, 38 + 27.
- Equal groups (multiplication): a 4 by 3 array.
- Sharing equally (division): 12 shared into 3 groups.
- A box is a number (symbols): □ + 4 = 9, then apples as unknowns.
- Growing patterns: 1, 3, 5 squares, what comes next and why.

**Effort.** Each skill shows the marks logged in `schedule/progress.js` and, if entered, the minutes.
Enter `minutes` on a log entry when you record a session. Nothing is shown by name.

**How it is built.** `js/chest.js` draws every picture from numbers (no hand-drawn art), so a
new skill is a new entry in the list plus its drawing. `chest.html` shows the chest. Both the
pictures and the effort come from the same data as the rest of the planner.

**To add a skill:** add an entry to `js/chest.js` with an id (match the planner's topic id when
there is one), a title, a sentence in plain words, and a drawing. Then reload the chest.
