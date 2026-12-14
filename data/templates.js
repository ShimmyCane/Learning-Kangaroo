// Templates: the rules each sheet family follows, as data. The generators in js/drills.js use the same
// rules; tools/check_templates.js fails if this file and the code disagree.
// A hidden rule is a test on the answer: every answer on the sheet (front and back) satisfies it.
window.LK_TEMPLATES = {
  version: 1,
  // Extra questions on a sheet. Bonus and challenge together are at least a quarter of the questions.
  // Challenge is 5% of the total. Bonus is the rest of the quarter: broad synthesis of ideas already learned.
  // Challenge is an introductory idea the child will meet later, beyond synthesis.
  extras: {
    together_share: 0.25,
    challenge_share: 0.05,
    bonus: "broad synthesis of ideas already learned",
    challenge: "an introductory idea the child will meet later, beyond synthesis"
  },
  rules: [
    { id: "even",             label: "every answer is even",          test: "v % 2 === 0" },
    { id: "ends-in-5",        label: "every answer ends in 5",        test: "v % 10 === 5" },
    { id: "under-50",         label: "every answer is under 50",      test: "v < 50" },
    { id: "multiple-of-10",   label: "every answer is a multiple of 10", test: "v % 10 === 0" },
    { id: "ends-in-7",        label: "every answer ends in 7",        test: "v % 10 === 7" },
    { id: "over-50",          label: "every answer is over 50",       test: "v > 50" },
    { id: "odd",              label: "every answer is odd",           test: "v % 2 === 1" },
    { id: "ends-in-9",        label: "every answer ends in 9",        test: "v % 10 === 9" },
    { id: "20-to-40",         label: "every answer is from 20 to 40", test: "v >= 20 && v <= 40" },
    { id: "ends-in-3",        label: "every answer ends in 3",        test: "v % 10 === 3" },
    { id: "ends-in-1",        label: "every answer ends in 1",        test: "v % 10 === 1" }
  ],
  // Choices that cannot be built. Subtraction sheet 4 cannot be a multiple of 10: borrowing never leaves a multiple of 10.
  cannot: [
    { template: "subtraction", sheet: 4, rule: "multiple-of-10", why: "Borrowing never leaves a multiple of 10, so the sheet cannot be built." }
  ],
  templates: [
    {
      id: "addition", reviewed: false, name: "Addition", sheets: 10, hidden_rules: null,
      numbers: "Two-digit, with and without carrying (front); three- and four-digit (back).",
      note: "No hidden rule. The child works the sums and shows the working."
    },
    {
      id: "subtraction", reviewed: false, name: "Subtraction", sheets: 10,
      // one rule per sheet, in order: sheet 1 is the first id
      hidden_rules: ["even", "ends-in-5", "under-50", "ends-in-1", "ends-in-7", "over-50", "odd", "ends-in-9", "20-to-40", "ends-in-3"],
      numbers: "Two-digit (front): sheets 1–3 never borrow; sheets 4–10 borrow on 12 of 24. Three-digit (back).",
      note: "Sheet 4 asks for answers that end in 1: 'multiple of 10' cannot be met with borrowing."
    },
    {
      id: "multi-step", reviewed: false, name: "Multi-step + and −", sheets: 10,
      hidden_rules: ["even", "ends-in-5", "under-50", "multiple-of-10", "ends-in-7", "over-50", "odd", "ends-in-9", "20-to-40", "ends-in-3"],
      numbers: "About one number in four is two-digit; the rest are one-digit. Answers run from 0 to 99. One problem in four has brackets (6 of the 24 on each sheet).",
      note: "The rule is never printed. The child finds it."
    },
    {
      id: "make-tens", reviewed: false, name: "Make tens (cards)", sheets: 10, hidden_rules: null,
      numbers: "Cards from 1 to 9; two to ten cards a problem; every problem makes at least one ten. Two problems on the front, one on the back.",
      note: "No hidden rule. The child groups the cards into tens, writes how many tens and what is left, then the total."
    },
    {
      id: "review", reviewed: false, name: "Review (spaced)", sheets: null, hidden_rules: null,
      numbers: "Questions due from the review plan, placed in the week they fall due.",
      note: "Intervals 3, 7, 14, 30 and 60 days; a shaky or missed mark adds a review two days later."
    }
  ]
};
