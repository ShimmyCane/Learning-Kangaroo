# Learning Kangaroo — Quality check

- [ ] `node tools/check_sheets.js` passes (answers match `calc`, five different choices).
- [ ] Our own question, not copied from a real paper.
- [ ] Read aloud, a child knows what to find. Three lines at most.
- [ ] The picture helps but doesn't give the answer away.
- [ ] Wrong choices are believable (the usual slips: counting one twice, off by one, adding instead of taking away).
- [ ] No answers on the printed pages. Hints are for the digital practice page only (`data/hints.js`), and they never give the letter or the number.
- [ ] Every active question has two hints in `data/hints.js` (the checker warns about any that do not).
- [ ] Prints well in black and white, two-sided; nothing heavy that shows through.
- [ ] Points fit: 3 = one step, 4 = two steps or a careful look, 5 = a trick or a pattern.
- [ ] `node tools/check_giveaways.js` has been read: no numeric answer is printed in its own question text. A few warnings are deliberate traps (a different quantity that happens to match the answer); note those as read.
- [ ] `node tools/check_printed.js` passes: the printed PDF matches its approved copy, and every challenge item is still there (9 in each of sets B and C). A rebuilt sheet needs a person's check before `--approve`.
