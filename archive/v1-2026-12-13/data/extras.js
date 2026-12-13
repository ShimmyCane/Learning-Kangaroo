/* Learning Kangaroo: the extras on each sheet. Two kinds, both on purpose:
   BONUS (◆): synthesis. Put two things learned at different times or in different subjects together, in a way
     that was not taught directly. Asks the child to think, not to recall.
   CHALLENGE (★): a reach. Introduces an idea from the wider world (where it came from, who used it), so the child
     can later say "I met that idea once". Each challenge has a research note and a source. Being wrong about a
     fact is worse than leaving it out, so the notes are kept short and sourced.
   Each item has `answer` so a script can check it. The tutor can add more; ids are never reused.
   Works in the browser (window.LKExtras) and in Node (module.exports). */
(function (root) {
  'use strict';

  var BONUS = [
    { id: 'B01', text: 'Pencils cost 3 for 25 cents. How much do 12 pencils cost? Then: if you have 1 dollar, how many pencils can you buy?', answer: '100 cents; 12 pencils (4 × 25 = 100 cents)', note: 'Combines multiplication, money and division.' },
    { id: 'B02', text: 'Start at 4 and add 3 each time: 4, 7, 10 … Which step gives 31?', answer: 'step 10 (4 + 3 × 9 = 31)', note: 'Combines patterns with addition and counting steps.' },
    { id: 'B03', text: 'A rectangle is 6 by 4. Cut a 2 by 2 square from one corner. What is the area now? What is the perimeter now?', answer: 'area 20; perimeter 20 (cutting a corner keeps the perimeter)', note: 'Combines area, perimeter and subtraction. The perimeter answer surprises most people.' },
    { id: 'B04', text: 'Two numbers differ by 9 and add to 45. What are they?', answer: '27 and 18', note: 'Combines subtraction and addition in reverse.' },
    { id: 'B05', text: 'Share 10 apples equally among 4 children. How many does each get? How many are left over, and what could you do with them?', answer: '2 each with 2 left (or 2½ each)', note: 'Division with a remainder. Two correct ways to finish.' },
    { id: 'B06', text: 'I think of a number, double it, add 6, and get 20. What was my number?', answer: '7 (double 7 is 14, plus 6 is 20)', note: 'Works backwards. A first step toward equations with a letter.' },
    { id: 'B07', text: 'You pay with 1 dollar for a 65 cent item. What change do you get? Show it two ways: counting up from 65, and subtracting.', answer: '35 cents', note: 'Two methods for the same answer.' },
    { id: 'B08', text: 'A lesson starts at 3:40 and lasts 55 minutes. When does it end?', answer: '4:35', note: 'Combines time, minutes and carrying across an hour.' },
    { id: 'B09', text: 'How many two-digit numbers have digits that add up to 5? List them.', answer: '5 numbers: 14, 23, 32, 41, 50', note: 'Counting by a rule, not by memory.' },
    { id: 'B10', text: 'Estimate 49 × 21 by rounding each number to the nearest ten. Then work out the exact answer. How close was your estimate?', answer: 'estimate 50 × 20 = 1000; exact 1029', note: 'Estimating and checking. The skill a calculator cannot do for you.' },
    { id: 'B11', text: 'Write 12 in Chinese characters, then say it in pinyin. What is 3 × 4 in Chinese?', answer: '十二 (shí èr); 三乘四等于十二 (sān chéng sì děng yú shí èr)', note: 'Maths and Chinese together, the same idea in two languages.' },
    { id: 'B12', text: 'A bag has 3 red and 5 blue counters. You take out two at random. How many different colour pairs are possible?', answer: '3 (red-red, blue-blue, red-blue)', note: 'Counting outcomes. An early idea of probability.' }
  ];

  var CHALLENGE = [
    { id: 'C01', text: 'Add every whole number from 1 to 100. Hint: pair the first with the last, the second with the second-last. What do you notice about each pair?', answer: '5050 (50 pairs, each adding to 101)', intro: 'Pairing to add a long list.', note: 'A story is often told about the young Carl Friedrich Gauss doing this in school. Treat the story as a legend; the pairing idea is real and older than him.', source: 'https://en.wikipedia.org/wiki/Carl_Friedrich_Gauss' },
    { id: 'C02', text: 'Multiply 13 × 7 using only doubling and adding. Make a table: 1 × 7, 2 × 7, 4 × 7, 8 × 7. Which rows add up to 13?', answer: '91 (7 + 28 + 56)', intro: 'Multiplying by doubling.', note: 'Ancient Egyptian scribes multiplied by doubling. The Rhind Mathematical Papyrus (about 1650 BCE) shows the method.', source: 'https://en.wikipedia.org/wiki/Rhind_Mathematical_Papyrus' },
    { id: 'C03', text: 'Write 13 using only 1s and 0s, using place values 8, 4, 2, 1. Which places did you use?', answer: '1101 (8 + 4 + 1)', intro: 'Binary: numbers with only two digits.', note: 'Leibniz described binary numbers in 1703. Computers store and process numbers this way.', source: 'https://en.wikipedia.org/wiki/Binary_number' },
    { id: 'C04', text: 'Stack balls in triangles: 1, then 3 (a triangle of 2 rows), then 6, then 10. What is the next number in the pattern? What is the 5th?', answer: '15 (the next after 10 is 15)', intro: 'Triangular numbers.', note: 'Triangular numbers have been studied since the Pythagoreans. Each is a sum of counting numbers: 1, 1+2, 1+2+3, and so on.', source: 'https://en.wikipedia.org/wiki/Triangular_number' },
    { id: 'C05', text: 'The sequence 1, 1, 2, 3, 5 … continues by adding the two numbers before it. What comes next? And after that?', answer: '8, then 13', intro: 'A sequence that appears in nature.', note: 'Fibonacci introduced this sequence to Europe in his book Liber Abaci (1202). It shows up in some plant patterns, though not every plant follows it.', source: 'https://en.wikipedia.org/wiki/Fibonacci_number' },
    { id: 'C06', text: 'A ladder 5 metres long leans on a wall, with its foot 3 metres from the wall. How high up the wall does it reach?', answer: '4 metres (3, 4, 5 triangle)', intro: 'The right-angled triangle, the start of trigonometry.', note: 'The clay tablet Plimpton 322 (about 1800 BCE) lists sets of whole numbers like this. The rule is now called Pythagoras.', source: 'https://en.wikipedia.org/wiki/Plimpton_322' },
    { id: 'C07', text: 'Add the odd numbers 1 + 3 + 5 + 7. Draw them as stacked L-shapes of squares. What kind of number is the answer?', answer: '16, a square number (4 × 4)', intro: 'Square numbers from odd numbers.', note: 'Each new odd number adds one more L-shaped layer around a square.', source: 'https://en.wikipedia.org/wiki/Square_number' },
    { id: 'C08', text: 'It is 7 o’clock. What time is it 9 hours later on a 12-hour clock? Why does the clock “wrap around”?', answer: '4 o’clock (7 + 9 = 16, minus 12)', intro: 'Arithmetic that wraps around (modular arithmetic).', note: 'The same wrap-around arithmetic is used in computer security and in calendars. It has a name: modular arithmetic.', source: 'https://en.wikipedia.org/wiki/Modular_arithmetic' },
    { id: 'C09', text: 'Write 1 ÷ 3 as a decimal. Multiply your answer by 3. What do you get, and is it exactly 1?', answer: '0.333… × 3 = 0.999…, which equals 1', intro: 'Repeating decimals.', note: 'Repeating decimals are a long-standing puzzle that students often find surprising. Some mathematicians discuss why 0.999… equals 1 in standard maths.', source: 'https://en.wikipedia.org/wiki/Repeating_decimal' },
    { id: 'C10', text: 'A circle is 10 cm across. Roughly how long is its edge? Measure one with string if you can.', answer: 'about 31 cm (pi × 10 ≈ 31.4)', intro: 'Pi: the circle’s edge is always about three times its width.', note: 'Archimedes used polygons inside and outside a circle to trap the value of pi, about 2,200 years ago.', source: 'https://en.wikipedia.org/wiki/Pi' },
    { id: 'C11', text: 'Five people each shake hands once with each other person. How many handshakes are there? Can you find a rule for any number of people?', answer: '10 handshakes; for n people, n × (n − 1) ÷ 2', intro: 'Counting connections.', note: 'The handshake problem is a first example of graph theory, which started with Leonhard Euler in 1736.', source: 'https://en.wikipedia.org/wiki/Handshaking_lemma' },
    { id: 'C12', text: 'Take 13, reverse its digits to get 31, and add: 13 + 31 = ? Try a different two-digit number and see what happens.', answer: '44 (13 + 31)', intro: 'Palindromes made by adding a number to its reverse.', note: 'Many numbers become palindromes after a few steps like this. Some numbers never do, and that is still an open question for some numbers.', source: 'https://en.wikipedia.org/wiki/Palindromic_number' }
  ];

  // The extra for one sheet: deterministic from the sheet number, so the same sheet always gets the same extra.
  function pick(list, n) { return list[(n - 1) % list.length]; }
  var api = {
    BONUS: BONUS, CHALLENGE: CHALLENGE,
    bonusFor: function (n) { return pick(BONUS, n); },
    challengeFor: function (n) { return pick(CHALLENGE, n); }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.LKExtras = api;
})(typeof self !== 'undefined' ? self : this);
