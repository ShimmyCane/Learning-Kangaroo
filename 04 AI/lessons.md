# Learning Kangaroo — lessons

## 2026-11-09 (round 1)

- **Prove the answer, don't trust the letter.** Each question carries `calc`; the checker fails if the letter's choice differs or the answer appears twice.
- **Check the drawing reads as the animal.** The first kangaroo looked like a bird at small sizes. Long ears, a big flat foot and a thick tail fixed it.
- **Footers must fit at print size.** The first footer ran off both edges; keep it under about 90 characters at 17 px.
- **Pictures can give the answer away.** Show one jump on the number line, not all of them.

## 2026-11-09 (round 1b)

- **Attribute the style, too.** The home page says where Math Kangaroo comes from (the art rule is attribution, not "historical only").

## 2026-12-03 (subjects, fonts)

- **A picture made from an SVG cannot use web fonts.** The cards fell back to Comic Sans. Card pictures are now the page drawn inline. Check any new image path the same way.
- **Language sheets: English is the stronger language.** Chinese prompts mix English and Chinese; Joey mostly English with Chinese in the choices, Roo often Chinese first with English beside it.
- **Keep questions age-appropriate.** Arithmetic dressed up in Chinese numerals (六 − 二) is silly; use a picture to count, or a pattern.
- **Wider handwriting fonts need shorter lines.** Question text wraps at 33 characters so it never runs under the points label.
- **Manga themes: borrow the world, never the words.** Japanese sheets use pirates, crews, treasure and sound effects in our own sentences about Kip, Bo and Pip. No quotes, names or art from real manga. Mark language data "not yet reviewed by a speaker" until someone checks it.
- **Set `lang` on CJK text.** Japanese kanji need `lang="ja"` or the browser may pick Chinese shapes.

## Drill sheets (addition, multi-step)

- **The purpose is to learn, not to become a human calculator.** Keep sheets short and process-focused: two-digit numbers for multi-step work, one step at a time, and no long bulk sums just for volume. Flag any request that drifts toward bulk calculation, and say so when handing sheets back.
- **Multi-step gets its own worksheet.** Keep it to two-digit numbers and keep every step between 0 and 99.
- **Plan, then script, never by hand.** For drill sheets, write each sheet's goal and rule in the generator before building. Build every sheet with the script, so the page can make more from a sheet number without model time.

## Spaced review (schedule)

- **Review comes back at growing gaps: 3, 7, 14, 30 and 60 days.** The first reviews carry more questions (4, 3, 2, 2, 1). Each week has one review worksheet built by script from `schedule/topics.js`; nothing is written by hand.
- **Keep the tracker and the child's name outside the repo.** Topics are keyed by skill, not by name. Set real learning dates in `topics.js` once they are known.
