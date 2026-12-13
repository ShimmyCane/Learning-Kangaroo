# Extending the Chinese lessons: a guide for whoever makes the sheets

This is for anyone adding Chinese worksheets, exercises or tracking. You don't need to be a programmer. Most of the work is writing questions in the right shape, and the checker tells you when something is wrong.

## What already exists

- **Chinese worksheets** (simplified characters, pinyin, English beside them): `data/questions-chinese.js` (Joey CJ and Roo CR, the first tiers) and `data/questions-chinese-2.js` (the higher tiers).
- **Each sheet is four questions**, two on the front and two on the back, with points 3, 4, 5 (one step, two steps, a trick).
- **Hints** for the digital practice page: `data/hints.js`.
- **The format** and a fill-in-the-blanks example: `format.html` (open it in the browser) and `data/question-format.json`.
- **Printing:** `pack.html` prints chosen sheets, two-sided.
- **Answers:** `answers.html` holds the key. The kids' pages never show answers.

## Adding a Chinese sheet

1. **Plan first.** Write one line on the goal: what the child should think about, and what the picture or story is for. Example: "Counting to ten, using a picture of apples."
2. **Write the question.** Each question is one object in the sheet's list. Copy an existing one and change it. The fields:
   - `id`: a new id such as `CJ7-1`. Never reuse an id, even if a question is retired.
   - `points`: 3, 4 or 5.
   - `text`: the question, English and Chinese as in the examples. Keep it to three short lines.
   - `art`: a picture kind (see `js/kangaroo.js` for the list), with its numbers.
   - `choices`: five answers. The right one and four believable wrong ones (a common slip, one off, the wrong character).
   - `answer`: the letter of the right choice (A to E).
   - `calc`: works the right answer out from the picture's numbers. The checker compares it with the letter.
   - `why`: one line for the answer key, for example "3 apples: 三 (sān)."
3. **Add a sheet** around four questions, with a code (CJ7, CR7 and so on), a title and a level (`k` for Joey, `g2` for Roo).
4. **Add two hints** per question in `data/hints.js`, keyed by the id. Hint 1 points at the method. Hint 2 is more specific. Never give the letter or the answer.
5. **Check it.** Run `node tools/check_sheets.js`. It must pass: it checks that every answer matches its `calc`, that the five choices are different, and that every question has hints. Then open `sheet.html?code=CJ7` and look at both pages.
6. **Print** from `pack.html`, two-sided, flipping on the long edge.

## Rules that keep the sheets good

- **Our own questions only.** Never copy from a real paper, a textbook or another worksheet.
- **No names or ages of the children** in any file. The tracks are Joey and Roo.
- **Kangaroo style:** a picture, a short story, five choices. English is the stronger language for Joey, so mostly English with Chinese in the question or answers. Roo often starts in Chinese, with the English beside it.
- **Check the Chinese.** Mark any new language content as "not yet reviewed by a native speaker" in the sheet's notes until someone has checked it.
- **Retire, don't delete.** A replaced question gets `retired: true`. Its id is never reused.

## Making practice and exercises without a question writer

For short, repeated practice (for example reading the numbers one to twenty in characters), the approach that works best is a generator, not hand-written questions:
- Write the goal and the rule first, then a small script that produces the items and checks each answer. The project's drill generator (`js/drills.js`) is the model.
- Use the same plan-first rule as the maths sets: the intelligence goes into the rule, and the script makes the sheets.
- Ask whoever maintains the repo to add a Chinese drill generator. Describe the goal in one or two lines.

## Tracking how the Chinese work goes

- **Planner topics:** add a topic for each new Chinese skill in `schedule/topics.js` (for example `zh_numbers_1_10`), with the week it's first learned. The review plan then brings it back at 3, 7, 14, 30 and 60 days.
- **Teaching notebook:** `notebook.html` records what was done and what was seen for each child, with a later verdict (enough, overdone, not enough, missed).
- **Monthly check-in:** in the same page, a few lines a month on the blind spots (for example, "no speaking practice this month").
- **Family diary:** `scrapbook.html` takes the children's own words in Chinese or English. Photos and drawings stay on the device.
- **Sign in to the family account** (⚙️ settings, Database) to share these with the family database. Otherwise everything stays on the device.

## Where things are

| What | Where |
|---|---|
| Chinese worksheets | `data/questions-chinese.js`, `data/questions-chinese-2.js` |
| Hints | `data/hints.js` |
| Format and example | `format.html`, `data/question-format.json` |
| Checker | `node tools/check_sheets.js` |
| Preview a sheet | `sheet.html?code=CJ7` |
| Print | `pack.html` |
| Answers | `answers.html` |
| Tracking | `notebook.html`, `scrapbook.html`, `schedule/topics.js` |
| Process | `process.md` |

If you're unsure, leave a note in a sheet's `why` field or ask the repo's maintainer. Run the checker before every print.
