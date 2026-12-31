/* Learning Kangaroo: Japanese through pirate adventures and manga sounds. Same format as data/questions.js.
   JJ = Joey (level A), JR = Roo (level B), JW = level C, JF = level D, JB = level E, JU = level F: ten worksheets each.
   Each sheet has the easiest question first and the hardest (a reading or logic question) last.
   Our own sentences, Kangaroo format: pirate and manga themes only, no lines or art from any real manga. Characters: Kip, Bo and Pip.
   Written by Claude, not yet checked by a Japanese speaker. */
window.LKG_SHEETS = (window.LKG_SHEETS || []).concat([
  { code: "JJ1", level: "k", title: "Voyage 1", questions: [
    { id: "JJ1-1", points: 3, skill: "letters", text: "Which hiragana says “ka”?", art: null, choices: ["せ", "け", "も", "か", "ね"], answer: "D", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"[["a", "i", "u", "e", "o", "ka", "ki", "ku", "ke", "ko", "sa", "shi", "su", "se", "so", "ta", "chi", "tsu", "te", "to", "na", "ni", "nu", "ne", "no", "ha", "hi", "fu", "he", "ho", "ma", "mi", "mu", "me", "mo", "ya", "yu", "yo", "ra", "ri", "ru", "re", "ro", "wa", "wo", "n"].indexOf("ka")], why: "か says ka." },
    { id: "JJ1-2", points: 3, skill: "vocabulary", text: "What does うみ (umi) mean?", art: null, choices: ["moon", "sea", "bird", "star", "cat"], answer: "B", calc: () => "sea", why: "うみ (umi) means sea." },
    { id: "JJ1-3", points: 4, skill: "vocabulary", text: "Which word is “ship” (fune)?", art: null, choices: ["うみ", "ほし", "ねこ", "ふね", "つき"], answer: "D", calc: () => "ふね", why: "ふね (fune) means ship." },
    { id: "JJ1-4", points: 5, skill: "letters", text: "What comes next? あいうえ", art: {"kind": "bigtext", "lines": ["あ い う え ？"], "size": 80}, choices: ["お", "き", "ら", "く", "ゆ"], answer: "A", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".charAt("あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".indexOf("え") + 1), why: "The hiragana go in order: あいうえお." }
  ] },
  { code: "JJ2", level: "k", title: "Voyage 2", questions: [
    { id: "JJ2-1", points: 3, skill: "letters", text: "Which hiragana says “mi”?", art: null, choices: ["し", "り", "ぬ", "み", "け"], answer: "D", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"[["a", "i", "u", "e", "o", "ka", "ki", "ku", "ke", "ko", "sa", "shi", "su", "se", "so", "ta", "chi", "tsu", "te", "to", "na", "ni", "nu", "ne", "no", "ha", "hi", "fu", "he", "ho", "ma", "mi", "mu", "me", "mo", "ya", "yu", "yo", "ra", "ri", "ru", "re", "ro", "wa", "wo", "n"].indexOf("mi")], why: "み says mi." },
    { id: "JJ2-2", points: 3, skill: "vocabulary", text: "What does ふね (fune) mean?", art: null, choices: ["moon", "cat", "sea", "ship", "bird"], answer: "D", calc: () => "ship", why: "ふね (fune) means ship." },
    { id: "JJ2-3", points: 4, skill: "vocabulary", text: "Which word is “treasure” (takara)?", art: null, choices: ["ねこ", "ほし", "たから", "とり", "うみ"], answer: "C", calc: () => "たから", why: "たから (takara) means treasure." },
    { id: "JJ2-4", points: 5, skill: "letters", text: "What comes next? かきくけ", art: {"kind": "bigtext", "lines": ["か き く け ？"], "size": 80}, choices: ["え", "と", "こ", "ぬ", "し"], answer: "C", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".charAt("あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".indexOf("け") + 1), why: "The hiragana go in order: かきくけこ." }
  ] },
  { code: "JJ3", level: "k", title: "Voyage 3", questions: [
    { id: "JJ3-1", points: 3, skill: "letters", text: "Which hiragana says “su”?", art: null, choices: ["え", "ぬ", "て", "せ", "す"], answer: "E", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"[["a", "i", "u", "e", "o", "ka", "ki", "ku", "ke", "ko", "sa", "shi", "su", "se", "so", "ta", "chi", "tsu", "te", "to", "na", "ni", "nu", "ne", "no", "ha", "hi", "fu", "he", "ho", "ma", "mi", "mu", "me", "mo", "ya", "yu", "yo", "ra", "ri", "ru", "re", "ro", "wa", "wo", "n"].indexOf("su")], why: "す says su." },
    { id: "JJ3-2", points: 3, skill: "vocabulary", text: "What does たから (takara) mean?", art: null, choices: ["fish", "star", "treasure", "moon", "cat"], answer: "C", calc: () => "treasure", why: "たから (takara) means treasure." },
    { id: "JJ3-3", points: 4, skill: "vocabulary", text: "Which word is “cat” (neko)?", art: null, choices: ["うみ", "つき", "ねこ", "たから", "とり"], answer: "C", calc: () => "ねこ", why: "ねこ (neko) means cat." },
    { id: "JJ3-4", points: 5, skill: "sounds", text: "Which word starts with the sound “ta”?", art: null, choices: ["ねこ", "たから", "うみ", "ふね", "さかな"], answer: "B", calc: () => "たから", why: "たから (takara) starts with た." }
  ] },
  { code: "JJ4", level: "k", title: "Voyage 4", questions: [
    { id: "JJ4-1", points: 3, skill: "letters", text: "Which hiragana says “ne”?", art: null, choices: ["ね", "ろ", "く", "う", "ち"], answer: "A", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"[["a", "i", "u", "e", "o", "ka", "ki", "ku", "ke", "ko", "sa", "shi", "su", "se", "so", "ta", "chi", "tsu", "te", "to", "na", "ni", "nu", "ne", "no", "ha", "hi", "fu", "he", "ho", "ma", "mi", "mu", "me", "mo", "ya", "yu", "yo", "ra", "ri", "ru", "re", "ro", "wa", "wo", "n"].indexOf("ne")], why: "ね says ne." },
    { id: "JJ4-2", points: 3, skill: "vocabulary", text: "What does さかな (sakana) mean?", art: null, choices: ["sea", "cat", "moon", "star", "fish"], answer: "E", calc: () => "fish", why: "さかな (sakana) means fish." },
    { id: "JJ4-3", points: 4, skill: "vocabulary", text: "What number is 三 (san)?", art: null, choices: [3, 4, 1, 5, 2], answer: "A", calc: () => "三".length * 3, why: "三 has three lines: san, 3." },
    { id: "JJ4-4", points: 5, skill: "sounds", text: "Which word ends with the sound “ne”?", art: null, choices: ["ほし", "うみ", "たから", "つき", "ふね"], answer: "E", calc: () => "ふね", why: "ふね (fu-ne) ends with ね." }
  ] },
  { code: "JJ5", level: "k", title: "Voyage 5", questions: [
    { id: "JJ5-1", points: 3, skill: "letters", text: "Which hiragana says “ho”?", art: null, choices: ["ほ", "ひ", "を", "ね", "ふ"], answer: "A", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"[["a", "i", "u", "e", "o", "ka", "ki", "ku", "ke", "ko", "sa", "shi", "su", "se", "so", "ta", "chi", "tsu", "te", "to", "na", "ni", "nu", "ne", "no", "ha", "hi", "fu", "he", "ho", "ma", "mi", "mu", "me", "mo", "ya", "yu", "yo", "ra", "ri", "ru", "re", "ro", "wa", "wo", "n"].indexOf("ho")], why: "ほ says ho." },
    { id: "JJ5-2", points: 3, skill: "vocabulary", text: "What does ほし (hoshi) mean?", art: null, choices: ["bird", "ship", "star", "sea", "moon"], answer: "C", calc: () => "star", why: "ほし (hoshi) means star." },
    { id: "JJ5-3", points: 4, skill: "vocabulary", text: "What number is 五 (go)?", art: null, choices: [2, 1, 5, 4, 3], answer: "C", calc: () => "一二三四五".indexOf("五") + 1, why: "五 is go: 5." },
    { id: "JJ5-4", points: 5, skill: "vocabulary", text: "かいぞく (kaizoku) means…", art: null, choices: ["cook", "pirate", "doctor", "teacher", "singer"], answer: "B", calc: () => "pirate", why: "かいぞく is a pirate. Kip's crew!" }
  ] },
  { code: "JJ6", level: "k", title: "Voyage 6", questions: [
    { id: "JJ6-1", points: 3, skill: "letters", text: "Which hiragana says “ki”?", art: null, choices: ["き", "ひ", "ふ", "む", "り"], answer: "A", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"[["a", "i", "u", "e", "o", "ka", "ki", "ku", "ke", "ko", "sa", "shi", "su", "se", "so", "ta", "chi", "tsu", "te", "to", "na", "ni", "nu", "ne", "no", "ha", "hi", "fu", "he", "ho", "ma", "mi", "mu", "me", "mo", "ya", "yu", "yo", "ra", "ri", "ru", "re", "ro", "wa", "wo", "n"].indexOf("ki")], why: "き says ki." },
    { id: "JJ6-2", points: 3, skill: "vocabulary", text: "What does ねこ (neko) mean?", art: null, choices: ["ship", "sky", "cat", "fish", "sea"], answer: "C", calc: () => "cat", why: "ねこ (neko) means cat." },
    { id: "JJ6-3", points: 4, skill: "vocabulary", text: "Which word is “bird” (tori)?", art: null, choices: ["ねこ", "うみ", "ほし", "とり", "たから"], answer: "D", calc: () => "とり", why: "とり (tori) means bird." },
    { id: "JJ6-4", points: 5, skill: "letters", text: "What comes next? さしすせ", art: {"kind": "bigtext", "lines": ["さ し す せ ？"], "size": 80}, choices: ["を", "へ", "そ", "あ", "も"], answer: "C", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".charAt("あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".indexOf("せ") + 1), why: "The hiragana go in order: さしすせそ." }
  ] },
  { code: "JJ7", level: "k", title: "Voyage 7", questions: [
    { id: "JJ7-1", points: 3, skill: "letters", text: "Which hiragana says “tsu”?", art: null, choices: ["し", "え", "つ", "を", "く"], answer: "C", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"[["a", "i", "u", "e", "o", "ka", "ki", "ku", "ke", "ko", "sa", "shi", "su", "se", "so", "ta", "chi", "tsu", "te", "to", "na", "ni", "nu", "ne", "no", "ha", "hi", "fu", "he", "ho", "ma", "mi", "mu", "me", "mo", "ya", "yu", "yo", "ra", "ri", "ru", "re", "ro", "wa", "wo", "n"].indexOf("tsu")], why: "つ says tsu." },
    { id: "JJ7-2", points: 3, skill: "vocabulary", text: "What does とり (tori) mean?", art: null, choices: ["treasure", "dog", "bird", "star", "cat"], answer: "C", calc: () => "bird", why: "とり (tori) means bird." },
    { id: "JJ7-3", points: 4, skill: "vocabulary", text: "Which word is “dog” (inu)?", art: null, choices: ["たから", "うみ", "ほし", "いぬ", "ねこ"], answer: "D", calc: () => "いぬ", why: "いぬ (inu) means dog." },
    { id: "JJ7-4", points: 5, skill: "letters", text: "What comes next? たちつて", art: {"kind": "bigtext", "lines": ["た ち つ て ？"], "size": 80}, choices: ["へ", "の", "ん", "と", "わ"], answer: "D", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".charAt("あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".indexOf("て") + 1), why: "The hiragana go in order: たちつてと." }
  ] },
  { code: "JJ8", level: "k", title: "Voyage 8", questions: [
    { id: "JJ8-1", points: 3, skill: "letters", text: "Which hiragana says “ru”?", art: null, choices: ["な", "へ", "ろ", "る", "ま"], answer: "D", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"[["a", "i", "u", "e", "o", "ka", "ki", "ku", "ke", "ko", "sa", "shi", "su", "se", "so", "ta", "chi", "tsu", "te", "to", "na", "ni", "nu", "ne", "no", "ha", "hi", "fu", "he", "ho", "ma", "mi", "mu", "me", "mo", "ya", "yu", "yo", "ra", "ri", "ru", "re", "ro", "wa", "wo", "n"].indexOf("ru")], why: "る says ru." },
    { id: "JJ8-2", points: 3, skill: "vocabulary", text: "What does つき (tsuki) mean?", art: null, choices: ["moon", "star", "sky", "sea", "dog"], answer: "A", calc: () => "moon", why: "つき (tsuki) means moon." },
    { id: "JJ8-3", points: 4, skill: "vocabulary", text: "Which word is “sky” (sora)?", art: null, choices: ["とり", "うみ", "そら", "たから", "つき"], answer: "C", calc: () => "そら", why: "そら (sora) means sky." },
    { id: "JJ8-4", points: 5, skill: "letters", text: "What comes next? なにぬね", art: {"kind": "bigtext", "lines": ["な に ぬ ね ？"], "size": 80}, choices: ["の", "か", "く", "あ", "ら"], answer: "A", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".charAt("あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".indexOf("ね") + 1), why: "The hiragana go in order: なにぬねの." }
  ] },
  { code: "JJ9", level: "k", title: "Voyage 9", questions: [
    { id: "JJ9-1", points: 3, skill: "letters", text: "Which hiragana says “yo”?", art: null, choices: ["よ", "く", "ゆ", "け", "き"], answer: "A", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"[["a", "i", "u", "e", "o", "ka", "ki", "ku", "ke", "ko", "sa", "shi", "su", "se", "so", "ta", "chi", "tsu", "te", "to", "na", "ni", "nu", "ne", "no", "ha", "hi", "fu", "he", "ho", "ma", "mi", "mu", "me", "mo", "ya", "yu", "yo", "ra", "ri", "ru", "re", "ro", "wa", "wo", "n"].indexOf("yo")], why: "よ says yo." },
    { id: "JJ9-2", points: 3, skill: "vocabulary", text: "What does いぬ (inu) mean?", art: null, choices: ["treasure", "moon", "bird", "dog", "ship"], answer: "D", calc: () => "dog", why: "いぬ (inu) means dog." },
    { id: "JJ9-3", points: 4, skill: "vocabulary", text: "What number is 四 (yon)?", art: null, choices: [1, 2, 5, 4, 3], answer: "D", calc: () => "一二三四五".indexOf("四") + 1, why: "四 is yon: 4." },
    { id: "JJ9-4", points: 5, skill: "letters", text: "What comes next? はひふへ", art: {"kind": "bigtext", "lines": ["は ひ ふ へ ？"], "size": 80}, choices: ["ろ", "ね", "ぬ", "ほ", "な"], answer: "D", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".charAt("あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".indexOf("へ") + 1), why: "The hiragana go in order: はひふへほ." }
  ] },
  { code: "JJ10", level: "k", title: "Voyage 10", questions: [
    { id: "JJ10-1", points: 3, skill: "letters", text: "Which hiragana says “ha”?", art: null, choices: ["を", "そ", "り", "き", "は"], answer: "E", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"[["a", "i", "u", "e", "o", "ka", "ki", "ku", "ke", "ko", "sa", "shi", "su", "se", "so", "ta", "chi", "tsu", "te", "to", "na", "ni", "nu", "ne", "no", "ha", "hi", "fu", "he", "ho", "ma", "mi", "mu", "me", "mo", "ya", "yu", "yo", "ra", "ri", "ru", "re", "ro", "wa", "wo", "n"].indexOf("ha")], why: "は says ha." },
    { id: "JJ10-2", points: 3, skill: "vocabulary", text: "What does そら (sora) mean?", art: null, choices: ["sky", "dog", "treasure", "star", "ship"], answer: "A", calc: () => "sky", why: "そら (sora) means sky." },
    { id: "JJ10-3", points: 4, skill: "vocabulary", text: "What number is 二 (ni)?", art: null, choices: [5, 4, 2, 1, 3], answer: "C", calc: () => "一二三四五".indexOf("二") + 1, why: "二 has two lines: ni, 2." },
    { id: "JJ10-4", points: 5, skill: "letters", text: "What comes next? まみむめ", art: {"kind": "bigtext", "lines": ["ま み む め ？"], "size": 80}, choices: ["り", "も", "え", "つ", "れ"], answer: "B", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".charAt("あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".indexOf("め") + 1), why: "The hiragana go in order: まみむめも." }
  ] },
  { code: "JR1", level: "g2", title: "Voyage 1", questions: [
    { id: "JR1-1", points: 3, skill: "letters", text: "Which katakana matches ひ?", art: null, choices: ["ス", "コ", "マ", "ヒ", "ヲ"], answer: "D", calc: () => String.fromCharCode("ひ".charCodeAt(0) + 0x60), why: "ひ and ヒ are the same sound." },
    { id: "JR1-2", points: 3, skill: "vocabulary", text: "What does 山 (やま) mean?", art: null, choices: ["mountain", "river", "treasure", "sea", "ship"], answer: "A", calc: () => "mountain", why: "山 (やま) means mountain." },
    { id: "JR1-3", points: 4, skill: "vocabulary", text: "What does ヒーロー (hīrō) mean?", art: null, choices: ["cake", "knife", "dragon", "ramen", "hero"], answer: "E", calc: () => "hero", why: "ヒーロー (hīrō) means hero." },
    { id: "JR1-4", points: 5, skill: "grammar", text: "わたし___ かいぞくです。 (I am a pirate.)", art: null, choices: ["に", "へ", "の", "は", "を"], answer: "D", calc: () => "は", why: "は marks the topic: わたしは…" }
  ] },
  { code: "JR2", level: "g2", title: "Voyage 2", questions: [
    { id: "JR2-1", points: 3, skill: "letters", text: "Which katakana matches あ?", art: null, choices: ["コ", "チ", "ト", "ア", "シ"], answer: "D", calc: () => String.fromCharCode("あ".charCodeAt(0) + 0x60), why: "あ and ア are the same sound." },
    { id: "JR2-2", points: 3, skill: "vocabulary", text: "What does 川 (かわ) mean?", art: null, choices: ["mountain", "tree", "water", "river", "sea"], answer: "D", calc: () => "river", why: "川 (かわ) means river." },
    { id: "JR2-3", points: 4, skill: "vocabulary", text: "What does ドラゴン (doragon) mean?", art: null, choices: ["ramen", "knife", "hero", "dragon", "cake"], answer: "D", calc: () => "dragon", why: "ドラゴン (doragon) means dragon." },
    { id: "JR2-4", points: 5, skill: "grammar", text: "おにく___ たべる。 (I eat meat.)", art: null, choices: ["と", "に", "へ", "を", "の"], answer: "D", calc: () => "を", why: "を marks the thing you eat." }
  ] },
  { code: "JR3", level: "g2", title: "Voyage 3", questions: [
    { id: "JR3-1", points: 3, skill: "letters", text: "Which katakana matches す?", art: null, choices: ["ハ", "ソ", "ヤ", "ス", "レ"], answer: "D", calc: () => String.fromCharCode("す".charCodeAt(0) + 0x60), why: "す and ス are the same sound." },
    { id: "JR3-2", points: 3, skill: "vocabulary", text: "What does 火 (ひ) mean?", art: null, choices: ["sea", "water", "fire", "treasure", "ship"], answer: "C", calc: () => "fire", why: "火 (ひ) means fire." },
    { id: "JR3-3", points: 4, skill: "vocabulary", text: "What does ケーキ (kēki) mean?", art: null, choices: ["knife", "dragon", "ramen", "juice", "cake"], answer: "E", calc: () => "cake", why: "ケーキ (kēki) means cake." },
    { id: "JR3-4", points: 5, skill: "grammar", text: "ふね___ のる。 (I ride the ship.)", art: null, choices: ["と", "の", "に", "を", "か"], answer: "C", calc: () => "に", why: "We ride ON a ship: ふねにのる." }
  ] },
  { code: "JR4", level: "g2", title: "Voyage 4", questions: [
    { id: "JR4-1", points: 3, skill: "letters", text: "Which katakana matches ね?", art: null, choices: ["ヌ", "ナ", "ク", "ネ", "コ"], answer: "D", calc: () => String.fromCharCode("ね".charCodeAt(0) + 0x60), why: "ね and ネ are the same sound." },
    { id: "JR4-2", points: 3, skill: "vocabulary", text: "What does 水 (みず) mean?", art: null, choices: ["river", "treasure", "water", "ship", "tree"], answer: "C", calc: () => "water", why: "水 (みず) means water." },
    { id: "JR4-3", points: 4, skill: "vocabulary", text: "What does ジュース (jūsu) mean?", art: null, choices: ["ramen", "dragon", "juice", "knife", "hero"], answer: "C", calc: () => "juice", why: "ジュース (jūsu) means juice." },
    { id: "JR4-4", points: 5, skill: "grammar", text: "キップ___ ともだち。 (Kip's friend.)", art: null, choices: ["を", "の", "に", "で", "へ"], answer: "B", calc: () => "の", why: "の shows who it belongs to." }
  ] },
  { code: "JR5", level: "g2", title: "Voyage 5", questions: [
    { id: "JR5-1", points: 3, skill: "letters", text: "Which katakana matches ほ?", art: null, choices: ["フ", "サ", "オ", "ホ", "ム"], answer: "D", calc: () => String.fromCharCode("ほ".charCodeAt(0) + 0x60), why: "ほ and ホ are the same sound." },
    { id: "JR5-2", points: 3, skill: "vocabulary", text: "What does 木 (き) mean?", art: null, choices: ["star", "water", "fire", "river", "tree"], answer: "E", calc: () => "tree", why: "木 (き) means tree." },
    { id: "JR5-3", points: 4, skill: "vocabulary", text: "What does ラーメン (rāmen) mean?", art: null, choices: ["hero", "ramen", "dragon", "juice", "knife"], answer: "B", calc: () => "ramen", why: "ラーメン (rāmen) means ramen." },
    { id: "JR5-4", points: 5, skill: "vocabulary", text: "Which means “thank you”?", art: null, choices: ["こんにちは", "ごめんなさい", "ありがとう", "さようなら", "おはよう"], answer: "C", calc: () => "ありがとう", why: "ありがとう means thank you." }
  ] },
  { code: "JR6", level: "g2", title: "Voyage 6", questions: [
    { id: "JR6-1", points: 3, skill: "letters", text: "Which katakana matches う?", art: null, choices: ["ナ", "ヨ", "ウ", "タ", "ネ"], answer: "C", calc: () => String.fromCharCode("う".charCodeAt(0) + 0x60), why: "う and ウ are the same sound." },
    { id: "JR6-2", points: 3, skill: "vocabulary", text: "What does 月 (つき) mean?", art: null, choices: ["moon", "sea", "star", "sun", "rice field"], answer: "A", calc: () => "moon", why: "月 (つき) means moon." },
    { id: "JR6-3", points: 4, skill: "vocabulary", text: "What does ピザ (piza) mean?", art: null, choices: ["ramen", "coffee", "TV", "juice", "pizza"], answer: "E", calc: () => "pizza", why: "ピザ (piza) means pizza." },
    { id: "JR6-4", points: 5, skill: "grammar", text: "ほん___ よむ。 (I read a book.)", art: null, choices: ["に", "へ", "の", "を", "と"], answer: "D", calc: () => "を", why: "を marks the thing you read." }
  ] },
  { code: "JR7", level: "g2", title: "Voyage 7", questions: [
    { id: "JR7-1", points: 3, skill: "letters", text: "Which katakana matches き?", art: null, choices: ["キ", "ソ", "コ", "ム", "テ"], answer: "A", calc: () => String.fromCharCode("き".charCodeAt(0) + 0x60), why: "き and キ are the same sound." },
    { id: "JR7-2", points: 3, skill: "vocabulary", text: "What does 日 (ひ) mean?", art: null, choices: ["mountain", "rice field", "sun", "person", "fire"], answer: "C", calc: () => "sun", why: "日 (ひ) means sun." },
    { id: "JR7-3", points: 4, skill: "vocabulary", text: "What does バナナ (banana) mean?", art: null, choices: ["pizza", "piano", "banana", "dragon", "coffee"], answer: "C", calc: () => "banana", why: "バナナ (banana) means banana." },
    { id: "JR7-4", points: 5, skill: "grammar", text: "がっこう___ いく。 (I go to school.)", art: null, choices: ["へ", "と", "の", "か", "を"], answer: "A", calc: () => "へ", why: "へ shows the direction." }
  ] },
  { code: "JR8", level: "g2", title: "Voyage 8", questions: [
    { id: "JR8-1", points: 3, skill: "letters", text: "Which katakana matches て?", art: null, choices: ["ニ", "ヲ", "ヨ", "ユ", "テ"], answer: "E", calc: () => String.fromCharCode("て".charCodeAt(0) + 0x60), why: "て and テ are the same sound." },
    { id: "JR8-2", points: 3, skill: "vocabulary", text: "What does 人 (ひと) mean?", art: null, choices: ["water", "fish", "ship", "person", "sun"], answer: "D", calc: () => "person", why: "人 (ひと) means person." },
    { id: "JR8-3", points: 4, skill: "vocabulary", text: "What does コーヒー (kōhī) mean?", art: null, choices: ["coffee", "pizza", "juice", "piano", "banana"], answer: "A", calc: () => "coffee", why: "コーヒー (kōhī) means coffee." },
    { id: "JR8-4", points: 5, skill: "grammar", text: "ともだち___ あそぶ。 (I play with a friend.)", art: null, choices: ["が", "か", "の", "を", "と"], answer: "E", calc: () => "と", why: "と means with." }
  ] },
  { code: "JR9", level: "g2", title: "Voyage 9", questions: [
    { id: "JR9-1", points: 3, skill: "letters", text: "Which katakana matches ま?", art: null, choices: ["マ", "ン", "メ", "ラ", "ネ"], answer: "A", calc: () => String.fromCharCode("ま".charCodeAt(0) + 0x60), why: "ま and マ are the same sound." },
    { id: "JR9-2", points: 3, skill: "vocabulary", text: "What does 田 (た) mean?", art: null, choices: ["fish", "moon", "river", "treasure", "rice field"], answer: "E", calc: () => "rice field", why: "田 (た) means rice field." },
    { id: "JR9-3", points: 4, skill: "vocabulary", text: "What does テレビ (terebi) mean?", art: null, choices: ["pizza", "juice", "coffee", "TV", "banana"], answer: "D", calc: () => "TV", why: "テレビ (terebi) means TV." },
    { id: "JR9-4", points: 5, skill: "grammar", text: "わたし___ いぬ。 (My dog.)", art: null, choices: ["を", "の", "と", "に", "へ"], answer: "B", calc: () => "の", why: "の shows who it belongs to." }
  ] },
  { code: "JR10", level: "g2", title: "Voyage 10", questions: [
    { id: "JR10-1", points: 3, skill: "letters", text: "Which katakana matches ろ?", art: null, choices: ["ロ", "ナ", "ノ", "エ", "ヘ"], answer: "A", calc: () => String.fromCharCode("ろ".charCodeAt(0) + 0x60), why: "ろ and ロ are the same sound." },
    { id: "JR10-2", points: 3, skill: "vocabulary", text: "What does 花 (はな) mean?", art: null, choices: ["fish", "treasure", "star", "tree", "flower"], answer: "E", calc: () => "flower", why: "花 (はな) means flower." },
    { id: "JR10-3", points: 4, skill: "vocabulary", text: "What does ピアノ (piano) mean?", art: null, choices: ["ramen", "coffee", "pizza", "piano", "cake"], answer: "D", calc: () => "piano", why: "ピアノ (piano) means piano." },
    { id: "JR10-4", points: 5, skill: "vocabulary", text: "Which means “good morning”?", art: null, choices: ["こんばんは", "ありがとう", "おはよう", "いただきます", "さようなら"], answer: "C", calc: () => "おはよう", why: "おはよう is good morning." }
  ] },
  { code: "JW1", level: "g3", title: "Voyage 1", questions: [
    { id: "JW1-1", points: 3, skill: "sounds", text: "How do you read 海賊? (pirate)", art: null, choices: ["かいぞく", "ゆうじょう", "つよい", "ぼうけん", "けんし"], answer: "A", calc: () => "かいぞく", why: "海賊 is read かいぞく: pirate." },
    { id: "JW1-2", points: 3, skill: "vocabulary", text: "What does 宝島 (たからじま) mean?", art: null, choices: ["strong", "treasure island", "swordsman", "sky", "dream"], answer: "B", calc: () => "treasure island", why: "宝島 (たからじま) means treasure island." },
    { id: "JW1-3", points: 4, skill: "figurative", text: "In manga, ドキドキ (dokidoki) shows…", art: null, choices: ["rain", "eating", "excited", "smiling", "heart pounding"], answer: "E", calc: () => "heart pounding", why: "ドキドキ (dokidoki): heart pounding." },
    { id: "JW1-4", points: 5, skill: "sounds", text: "How do you read ドラゴン? (dragon)", art: null, choices: ["dolagon", "doragom", "doragon", "dorogan", "doragun"], answer: "C", calc: () => "doragon", why: "ドラゴン is doragon." }
  ] },
  { code: "JW2", level: "g3", title: "Voyage 2", questions: [
    { id: "JW2-1", points: 3, skill: "sounds", text: "How do you read 仲間? (crew)", art: null, choices: ["かいぞく", "たからじま", "ゆうき", "なかま", "けんし"], answer: "D", calc: () => "なかま", why: "仲間 is read なかま: crew." },
    { id: "JW2-2", points: 3, skill: "vocabulary", text: "What does 剣士 (けんし) mean?", art: null, choices: ["crew", "pirate", "treasure island", "friendship", "swordsman"], answer: "E", calc: () => "swordsman", why: "剣士 (けんし) means swordsman." },
    { id: "JW2-3", points: 4, skill: "figurative", text: "In manga, ワクワク (wakuwaku) shows…", art: null, choices: ["rattling", "heart pounding", "excited", "rain", "sparkling"], answer: "C", calc: () => "excited", why: "ワクワク (wakuwaku): excited." },
    { id: "JW2-4", points: 5, skill: "reading", text: "Kip is a かいぞく. Pirates sail on the…", art: null, choices: ["river", "desert", "mountain", "sky", "sea"], answer: "E", calc: () => "sea", why: "うみ is the sea." }
  ] },
  { code: "JW3", level: "g3", title: "Voyage 3", questions: [
    { id: "JW3-1", points: 3, skill: "sounds", text: "How do you read 冒険? (adventure)", art: null, choices: ["ぼうけん", "かいぞく", "つよい", "なかま", "たからじま"], answer: "A", calc: () => "ぼうけん", why: "冒険 is read ぼうけん: adventure." },
    { id: "JW3-2", points: 3, skill: "vocabulary", text: "What does 友情 (ゆうじょう) mean?", art: null, choices: ["treasure island", "friendship", "swordsman", "crew", "adventure"], answer: "B", calc: () => "friendship", why: "友情 (ゆうじょう) means friendship." },
    { id: "JW3-3", points: 4, skill: "figurative", text: "In manga, キラキラ (kirakira) shows…", art: null, choices: ["sparkling", "excited", "hungry", "sleeping", "smiling"], answer: "A", calc: () => "sparkling", why: "キラキラ (kirakira): sparkling." },
    { id: "JW3-4", points: 5, skill: "word-relations", text: "Which is NOT nature?", art: {"kind": "bigtext", "lines": [{"t": "山  川  木  船  火", "size": 56}]}, choices: ["木", "船", "火", "川", "山"], answer: "B", calc: () => "船", why: "山 mountain, 川 river, 木 tree, 火 fire are nature. 船 is a ship." }
  ] },
  { code: "JW4", level: "g3", title: "Voyage 4", questions: [
    { id: "JW4-1", points: 3, skill: "sounds", text: "How do you read 勇気? (courage)", art: null, choices: ["かいぞく", "つよい", "ゆうき", "たからじま", "なかま"], answer: "C", calc: () => "ゆうき", why: "勇気 is read ゆうき: courage." },
    { id: "JW4-2", points: 3, skill: "vocabulary", text: "What does 強い (つよい) mean?", art: null, choices: ["courage", "adventure", "strong", "dream", "crew"], answer: "C", calc: () => "strong", why: "強い (つよい) means strong." },
    { id: "JW4-3", points: 4, skill: "figurative", text: "In manga, ニコニコ (nikoniko) shows…", art: null, choices: ["sparkling", "eating", "smiling", "heart pounding", "sleeping"], answer: "C", calc: () => "smiling", why: "ニコニコ (nikoniko): smiling." },
    { id: "JW4-4", points: 5, skill: "vocabulary", text: "三人 (さんにん) means ___ people.", art: null, choices: [1, 3, 2, 5, 4], answer: "B", calc: () => 3, why: "三 is three." }
  ] },
  { code: "JW5", level: "g3", title: "Voyage 5", questions: [
    { id: "JW5-1", points: 3, skill: "sounds", text: "How do you read 夢? (dream)", art: null, choices: ["かいぞく", "ゆうき", "なかま", "ゆめ", "けんし"], answer: "D", calc: () => "ゆめ", why: "夢 is read ゆめ: dream." },
    { id: "JW5-2", points: 3, skill: "vocabulary", text: "What does 空 (そら) mean?", art: null, choices: ["sky", "friendship", "dream", "treasure island", "strong"], answer: "A", calc: () => "sky", why: "空 (そら) means sky." },
    { id: "JW5-3", points: 4, skill: "figurative", text: "In manga, ペコペコ (pekopeko) shows…", art: null, choices: ["smiling", "heart pounding", "excited", "rain", "hungry"], answer: "E", calc: () => "hungry", why: "ペコペコ (pekopeko): hungry." },
    { id: "JW5-4", points: 5, skill: "reading", text: "What does Kip ride?  キップは ふねに のります。", art: {"kind": "bigtext", "lines": [{"t": "キップは ふねに のります。", "size": 42, "weight": 600}]}, choices: ["plane", "bike", "ship", "car", "horse"], answer: "C", calc: () => "ship", why: "ふね is a ship." }
  ] },
  { code: "JW6", level: "g3", title: "Voyage 6", questions: [
    { id: "JW6-1", points: 3, skill: "sounds", text: "How do you read 剣士? (swordsman)", art: null, choices: ["けんし", "かいぞく", "たからじま", "ゆうき", "ぼうけん"], answer: "A", calc: () => "けんし", why: "剣士 is read けんし: swordsman." },
    { id: "JW6-2", points: 3, skill: "vocabulary", text: "What does 海賊 (かいぞく) mean?", art: null, choices: ["courage", "pirate", "adventure", "strong", "treasure island"], answer: "B", calc: () => "pirate", why: "海賊 (かいぞく) means pirate." },
    { id: "JW6-3", points: 4, skill: "figurative", text: "In manga, ゴロゴロ (gorogoro) shows…", art: null, choices: ["hungry", "smiling", "thunder rumbling", "rattling", "rain"], answer: "C", calc: () => "thunder rumbling", why: "ゴロゴロ (gorogoro): thunder rumbling." },
    { id: "JW6-4", points: 5, skill: "vocabulary", text: "四人 (よにん) means ___ people.", art: null, choices: [3, 1, 2, 5, 4], answer: "E", calc: () => 4, why: "四 is four." }
  ] },
  { code: "JW7", level: "g3", title: "Voyage 7", questions: [
    { id: "JW7-1", points: 3, skill: "sounds", text: "How do you read 宝島? (treasure island)", art: null, choices: ["たからじま", "ゆうじょう", "つよい", "そら", "かいぞく"], answer: "A", calc: () => "たからじま", why: "宝島 is read たからじま: treasure island." },
    { id: "JW7-2", points: 3, skill: "vocabulary", text: "What does 仲間 (なかま) mean?", art: null, choices: ["pirate", "dream", "strong", "crew", "courage"], answer: "D", calc: () => "crew", why: "仲間 (なかま) means crew." },
    { id: "JW7-3", points: 4, skill: "figurative", text: "In manga, フワフワ (fuwafuwa) shows…", art: null, choices: ["smiling", "thunder rumbling", "spinning round", "soft and fluffy", "sparkling"], answer: "D", calc: () => "soft and fluffy", why: "フワフワ (fuwafuwa): soft and fluffy." },
    { id: "JW7-4", points: 5, skill: "word-relations", text: "Which is NOT a number?", art: {"kind": "bigtext", "lines": [{"t": "一  二  三  山  五", "size": 56}]}, choices: ["山", "五", "二", "一", "三"], answer: "A", calc: () => "山", why: "一 二 三 五 are numbers. 山 is a mountain." }
  ] },
  { code: "JW8", level: "g3", title: "Voyage 8", questions: [
    { id: "JW8-1", points: 3, skill: "sounds", text: "How do you read 強い? (strong)", art: null, choices: ["つよい", "ゆうき", "けんし", "なかま", "そら"], answer: "A", calc: () => "つよい", why: "強い is read つよい: strong." },
    { id: "JW8-2", points: 3, skill: "vocabulary", text: "What does 冒険 (ぼうけん) mean?", art: null, choices: ["courage", "adventure", "dream", "pirate", "strong"], answer: "B", calc: () => "adventure", why: "冒険 (ぼうけん) means adventure." },
    { id: "JW8-3", points: 4, skill: "figurative", text: "In manga, グルグル (guruguru) shows…", art: null, choices: ["thunder rumbling", "spinning round", "sleeping", "hungry", "heart pounding"], answer: "B", calc: () => "spinning round", why: "グルグル (guruguru): spinning round." },
    { id: "JW8-4", points: 5, skill: "reading", text: "Under the つき the crew sails. つき means…", art: null, choices: ["sea", "sun", "moon", "star", "rain"], answer: "C", calc: () => "moon", why: "つき is the moon." }
  ] },
  { code: "JW9", level: "g3", title: "Voyage 9", questions: [
    { id: "JW9-1", points: 3, skill: "sounds", text: "How do you read 友情? (friendship)", art: null, choices: ["なかま", "ゆめ", "ぼうけん", "ゆうじょう", "たからじま"], answer: "D", calc: () => "ゆうじょう", why: "友情 is read ゆうじょう: friendship." },
    { id: "JW9-2", points: 3, skill: "vocabulary", text: "What does 勇気 (ゆうき) mean?", art: null, choices: ["treasure island", "adventure", "sky", "strong", "courage"], answer: "E", calc: () => "courage", why: "勇気 (ゆうき) means courage." },
    { id: "JW9-3", points: 4, skill: "figurative", text: "In manga, ザーザー (zāzā) shows…", art: null, choices: ["rattling", "excited", "rain", "soft and fluffy", "spinning round"], answer: "C", calc: () => "rain", why: "ザーザー (zāzā): rain." },
    { id: "JW9-4", points: 5, skill: "reading", text: "What did Pip eat?", art: {"kind": "bigtext", "lines": [{"t": "ピップは ふねの うえで おにぎり", "size": 34, "weight": 600}, {"t": "を たべました。", "size": 34, "weight": 600}, {"t": "とても おいしかった！", "size": 34, "weight": 600}]}, choices: ["cake", "ramen", "fish", "rice ball", "bread"], answer: "D", calc: () => "rice ball", why: "おにぎり is a rice ball." }
  ] },
  { code: "JW10", level: "g3", title: "Voyage 10", questions: [
    { id: "JW10-1", points: 3, skill: "sounds", text: "How do you read 空? (sky)", art: null, choices: ["かいぞく", "そら", "ゆうき", "つよい", "たからじま"], answer: "B", calc: () => "そら", why: "空 is read そら: sky." },
    { id: "JW10-2", points: 3, skill: "vocabulary", text: "What does 夢 (ゆめ) mean?", art: null, choices: ["strong", "sky", "dream", "courage", "pirate"], answer: "C", calc: () => "dream", why: "夢 (ゆめ) means dream." },
    { id: "JW10-3", points: 4, skill: "figurative", text: "In manga, ガタガタ (gatagata) shows…", art: null, choices: ["spinning round", "soft and fluffy", "excited", "rattling", "heart pounding"], answer: "D", calc: () => "rattling", why: "ガタガタ (gatagata): rattling." },
    { id: "JW10-4", points: 5, skill: "reading", text: "おいしかった means it was ___.", art: {"kind": "bigtext", "lines": [{"t": "ピップは ふねの うえで おにぎり", "size": 34, "weight": 600}, {"t": "を たべました。", "size": 34, "weight": 600}, {"t": "とても おいしかった！", "size": 34, "weight": 600}]}, choices: ["heavy", "scary", "cold", "tasty", "small"], answer: "D", calc: () => "tasty", why: "おいしい is tasty." }
  ] },
  { code: "JF1", level: "g4", title: "Voyage 1", questions: [
    { id: "JF1-1", points: 3, skill: "grammar", text: "わたしは ふね___ のります。 (I ride a ship.)", art: null, choices: ["と", "の", "か", "に", "を"], answer: "D", calc: () => "に", why: "のる takes に: ふねにのる." },
    { id: "JF1-2", points: 3, skill: "word-forms", text: "たべる (eat) → polite form?", art: null, choices: ["たべて", "たべます", "たべよう", "たべない", "たべた"], answer: "B", calc: () => "たべます", why: "る → ます: たべます." },
    { id: "JF1-3", points: 4, skill: "vocabulary", text: "Which ending is for a teacher? キップ___", art: null, choices: ["ちゃん", "さん", "せんせい", "どの", "くん"], answer: "C", calc: () => "せんせい", why: "せんせい is for a teacher." },
    { id: "JF1-4", points: 5, skill: "word-forms", text: "かいぞくに ___。 (I want to become a pirate.)", art: null, choices: ["なる", "なりたい", "なった", "ならない", "なれ"], answer: "B", calc: () => "なりたい", why: "なりたい means want to become." }
  ] },
  { code: "JF2", level: "g4", title: "Voyage 2", questions: [
    { id: "JF2-1", points: 3, skill: "grammar", text: "ともだち___ いっしょに いく。 (Go together with a friend.)", art: null, choices: ["を", "と", "が", "か", "の"], answer: "B", calc: () => "と", why: "と means with." },
    { id: "JF2-2", points: 3, skill: "word-forms", text: "いく (go) → past form?", art: null, choices: ["いきった", "いった", "いきた", "いかた", "いくた"], answer: "B", calc: () => "いった", why: "いく becomes いった." },
    { id: "JF2-3", points: 4, skill: "vocabulary", text: "A cute little friend: キップ___", art: null, choices: ["どの", "せんぱい", "さま", "ちゃん", "せんせい"], answer: "D", calc: () => "ちゃん", why: "ちゃん is soft and friendly." },
    { id: "JF2-4", points: 5, skill: "reading", text: "Where did Kip find the treasure?", art: {"kind": "bigtext", "lines": [{"t": "キップは ふねで うみへ いきました。", "size": 30, "weight": 600}, {"t": "しまで たからを みつけました。", "size": 30, "weight": 600}]}, choices: ["sky", "ship", "sea", "island", "mountain"], answer: "D", calc: () => "island", why: "しま is an island." }
  ] },
  { code: "JF3", level: "g4", title: "Voyage 3", questions: [
    { id: "JF3-1", points: 3, skill: "grammar", text: "ナイフ___ にくを きる。 (Cut meat with a knife.)", art: null, choices: ["と", "を", "で", "が", "に"], answer: "C", calc: () => "で", why: "で shows the tool you use." },
    { id: "JF3-2", points: 3, skill: "word-forms", text: "みる (see) → not see?", art: null, choices: ["みよう", "みて", "みます", "みた", "みない"], answer: "E", calc: () => "みない", why: "る → ない: みない." },
    { id: "JF3-3", points: 4, skill: "vocabulary", text: "The most respectful ending: キップ___", art: null, choices: ["さま", "ちゃん", "くん", "せんぱい", "こ"], answer: "A", calc: () => "さま", why: "さま is very respectful." },
    { id: "JF3-4", points: 5, skill: "reading", text: "How did Kip go to the sea?", art: {"kind": "bigtext", "lines": [{"t": "キップは ふねで うみへ いきました。", "size": 30, "weight": 600}, {"t": "しまで たからを みつけました。", "size": 30, "weight": 600}]}, choices: ["car", "ship", "bike", "plane", "train"], answer: "B", calc: () => "ship", why: "ふねで means by ship." }
  ] },
  { code: "JF4", level: "g4", title: "Voyage 4", questions: [
    { id: "JF4-1", points: 3, skill: "grammar", text: "しま___ みえる。 (An island is visible.)", art: null, choices: ["を", "の", "と", "へ", "が"], answer: "E", calc: () => "が", why: "みえる goes with が." },
    { id: "JF4-2", points: 3, skill: "word-forms", text: "のむ (drink) → て-form?", art: null, choices: ["のって", "のんで", "のみて", "のむて", "のんた"], answer: "B", calc: () => "のんで", why: "のむ becomes のんで." },
    { id: "JF4-3", points: 4, skill: "figurative", text: "ザーザー (zāzā) is the sound of…", art: null, choices: ["fire", "rain", "snow", "crying", "eating"], answer: "B", calc: () => "rain", why: "ザーザー is heavy rain." },
    { id: "JF4-4", points: 5, skill: "word-relations", text: "つよい (strong) → the opposite?", art: null, choices: ["はやい", "たかい", "あかい", "よわい", "おおきい"], answer: "D", calc: () => "よわい", why: "つよい and よわい are opposites." }
  ] },
  { code: "JF5", level: "g4", title: "Voyage 5", questions: [
    { id: "JF5-1", points: 3, skill: "grammar", text: "うみ___ いく。 (Go to the sea.)", art: null, choices: ["を", "の", "へ", "が", "と"], answer: "C", calc: () => "へ", why: "へ shows the direction." },
    { id: "JF5-2", points: 3, skill: "word-forms", text: "する (do) → polite form?", art: null, choices: ["します", "しるます", "すます", "せます", "するます"], answer: "A", calc: () => "します", why: "する becomes します." },
    { id: "JF5-3", points: 4, skill: "figurative", text: "ガタガタ (gatagata) is the sound of…", art: null, choices: ["eating", "rattling", "singing", "sleeping", "laughing"], answer: "B", calc: () => "rattling", why: "ガタガタ is shaking or rattling." },
    { id: "JF5-4", points: 5, skill: "grammar", text: "Which is NOT a verb? たべる のむ いく つよい みる", art: null, choices: ["いく", "のむ", "つよい", "みる", "たべる"], answer: "C", calc: () => "つよい", why: "つよい is an adjective: strong." }
  ] },
  { code: "JF6", level: "g4", title: "Voyage 6", questions: [
    { id: "JF6-1", points: 3, skill: "grammar", text: "ともだち___ はなす。 (Talk to a friend.)", art: null, choices: ["へ", "を", "の", "に", "で"], answer: "D", calc: () => "に", why: "はなす takes に for the person." },
    { id: "JF6-2", points: 3, skill: "word-forms", text: "のむ (drink) → polite form?", art: null, choices: ["のんで", "のみます", "のもう", "のまない", "のんだ"], answer: "B", calc: () => "のみます", why: "のむ → のみます." },
    { id: "JF6-3", points: 4, skill: "vocabulary", text: "A boy friend: ボー___", art: null, choices: ["どの", "くん", "せんぱい", "せんせい", "さま"], answer: "B", calc: () => "くん", why: "くん is for a boy friend." },
    { id: "JF6-4", points: 5, skill: "word-relations", text: "おおきい (big) → the opposite?", art: null, choices: ["つよい", "たかい", "はやい", "ちいさい", "あかい"], answer: "D", calc: () => "ちいさい", why: "おおきい and ちいさい are opposites." }
  ] },
  { code: "JF7", level: "g4", title: "Voyage 7", questions: [
    { id: "JF7-1", points: 3, skill: "grammar", text: "バス___ いく。 (Go by bus.)", art: null, choices: ["で", "の", "が", "に", "を"], answer: "A", calc: () => "で", why: "で shows the way you travel." },
    { id: "JF7-2", points: 3, skill: "word-forms", text: "あそぶ (play) → past form?", art: null, choices: ["あそびた", "あそんで", "あそばた", "あそぶた", "あそんだ"], answer: "E", calc: () => "あそんだ", why: "あそぶ becomes あそんだ." },
    { id: "JF7-3", points: 4, skill: "vocabulary", text: "Polite for anyone: ピップ___", art: null, choices: ["ちゃん", "さま", "くん", "せんせい", "さん"], answer: "E", calc: () => "さん", why: "さん is polite and neutral." },
    { id: "JF7-4", points: 5, skill: "reading", text: "What did Bo do first?", art: {"kind": "bigtext", "lines": [{"t": "ボーは あさ はやく おきました。", "size": 30, "weight": 600}, {"t": "ごはんを たべて、", "size": 30, "weight": 600}, {"t": "ふねの そうじを しました。", "size": 30, "weight": 600}]}, choices: ["got up", "swam", "slept", "cooked", "sailed"], answer: "A", calc: () => "got up", why: "おきました is got up." }
  ] },
  { code: "JF8", level: "g4", title: "Voyage 8", questions: [
    { id: "JF8-1", points: 3, skill: "grammar", text: "ねこ___ すき。 (I like cats.)", art: null, choices: ["に", "が", "へ", "で", "の"], answer: "B", calc: () => "が", why: "すき goes with が." },
    { id: "JF8-2", points: 3, skill: "word-forms", text: "はなす (talk) → not talk?", art: null, choices: ["はなして", "はなそう", "はなさない", "はなします", "はなした"], answer: "C", calc: () => "はなさない", why: "はなす → はなさない." },
    { id: "JF8-3", points: 4, skill: "vocabulary", text: "An older student: ピップ___", art: null, choices: ["こ", "さま", "くん", "ちゃん", "せんぱい"], answer: "E", calc: () => "せんぱい", why: "せんぱい is for an older student." },
    { id: "JF8-4", points: 5, skill: "reading", text: "What did Bo clean?", art: {"kind": "bigtext", "lines": [{"t": "ボーは あさ はやく おきました。", "size": 30, "weight": 600}, {"t": "ごはんを たべて、", "size": 30, "weight": 600}, {"t": "ふねの そうじを しました。", "size": 30, "weight": 600}]}, choices: ["island", "sea", "table", "ship", "house"], answer: "D", calc: () => "ship", why: "ふねの そうじ: cleaning the ship." }
  ] },
  { code: "JF9", level: "g4", title: "Voyage 9", questions: [
    { id: "JF9-1", points: 3, skill: "grammar", text: "ほし___ みる。 (Look at a star.)", art: null, choices: ["で", "が", "の", "を", "に"], answer: "D", calc: () => "を", why: "みる takes を." },
    { id: "JF9-2", points: 3, skill: "word-forms", text: "よむ (read) → て-form?", art: null, choices: ["よみて", "よって", "よむて", "よんで", "よんだ"], answer: "D", calc: () => "よんで", why: "よむ becomes よんで." },
    { id: "JF9-3", points: 4, skill: "figurative", text: "ゴロゴロ (gorogoro) is the sound of…", art: null, choices: ["eating", "laughing", "singing", "snow", "thunder"], answer: "E", calc: () => "thunder", why: "ゴロゴロ is thunder rumbling." },
    { id: "JF9-4", points: 5, skill: "vocabulary", text: "Which is a place? うみ たべる いく のむ みる", art: null, choices: ["のむ", "みる", "うみ", "たべる", "いく"], answer: "C", calc: () => "うみ", why: "うみ is the sea, a place. The rest are verbs." }
  ] },
  { code: "JF10", level: "g4", title: "Voyage 10", questions: [
    { id: "JF10-1", points: 3, skill: "grammar", text: "キップ___ ふね。 (Kip's ship.)", art: null, choices: ["に", "で", "と", "を", "の"], answer: "E", calc: () => "の", why: "の shows who owns it." },
    { id: "JF10-2", points: 3, skill: "word-forms", text: "くる (come) → polite form?", art: null, choices: ["くます", "きた", "きます", "こます", "くります"], answer: "C", calc: () => "きます", why: "くる becomes きます." },
    { id: "JF10-3", points: 4, skill: "figurative", text: "ペコペコ (pekopeko): the tummy is…", art: null, choices: ["loud", "full", "empty", "sleepy", "hot"], answer: "C", calc: () => "empty", why: "ペコペコ is hungry." },
    { id: "JF10-4", points: 5, skill: "vocabulary", text: "かいぞくは ふねで うみを ___。 (Cross the sea.)", art: null, choices: ["ねる", "たべる", "よむ", "わたる", "きる"], answer: "D", calc: () => "わたる", why: "うみを わたる: cross the sea." }
  ] },
  { code: "JB1", level: "g5", title: "Voyage 1", questions: [
    { id: "JB1-1", points: 3, skill: "vocabulary", text: "What does 勝つ (かつ) mean?", art: null, choices: ["promise", "win", "lose", "courage", "friendship"], answer: "B", calc: () => "win", why: "勝つ (かつ) means win." },
    { id: "JB1-2", points: 3, skill: "word-forms", text: "たべる + たい = ?", art: null, choices: ["たべます", "たべたい", "たべない", "たべて", "たべた"], answer: "B", calc: () => "たべたい", why: "たい means want to: たべたい." },
    { id: "JB1-3", points: 4, skill: "vocabulary", text: "ぜったい (zettai) means…", art: null, choices: ["slowly", "sadly", "maybe", "quietly", "definitely"], answer: "E", calc: () => "definitely", why: "ぜったい is for sure." },
    { id: "JB1-4", points: 5, skill: "reading", text: "When will they share the treasure?", art: {"kind": "bigtext", "lines": [{"t": "あした、ぼくは なかまと うみへ いく。", "size": 30, "weight": 600}, {"t": "ふねに のって、しまを さがす。", "size": 30, "weight": 600}, {"t": "たからを みつけたら、みんなで わける。", "size": 30, "weight": 600}]}, choices: ["sold", "hidden", "found", "lost", "eaten"], answer: "C", calc: () => "found", why: "たからを みつけたら: when they find it." }
  ] },
  { code: "JB2", level: "g5", title: "Voyage 2", questions: [
    { id: "JB2-1", points: 3, skill: "vocabulary", text: "What does 負ける (まける) mean?", art: null, choices: ["win", "friendship", "promise", "lose", "courage"], answer: "D", calc: () => "lose", why: "負ける (まける) means lose." },
    { id: "JB2-2", points: 3, skill: "word-forms", text: "のんでいる means ___.", art: null, choices: ["never", "will", "drank", "drinking", "wants"], answer: "D", calc: () => "drinking", why: "〜ている is happening now." },
    { id: "JB2-3", points: 4, skill: "vocabulary", text: "やった！ (yatta!) shouts…", art: null, choices: ["hooray", "ouch", "hello", "sorry", "help"], answer: "A", calc: () => "hooray", why: "やった means I did it!" },
    { id: "JB2-4", points: 5, skill: "reading", text: "What will they do tomorrow?", art: {"kind": "bigtext", "lines": [{"t": "あした、ぼくは なかまと うみへ いく。", "size": 30, "weight": 600}, {"t": "ふねに のって、しまを さがす。", "size": 30, "weight": 600}, {"t": "たからを みつけたら、みんなで わける。", "size": 30, "weight": 600}]}, choices: ["sail", "eat", "study", "swim", "sleep"], answer: "A", calc: () => "sail", why: "ふねに のって: ride the ship." }
  ] },
  { code: "JB3", level: "g5", title: "Voyage 3", questions: [
    { id: "JB3-1", points: 3, skill: "vocabulary", text: "What does 約束 (やくそく) mean?", art: null, choices: ["promise", "courage", "friendship", "lose", "win"], answer: "A", calc: () => "promise", why: "約束 (やくそく) means promise." },
    { id: "JB3-2", points: 3, skill: "grammar", text: "あめが ふっ___、いかない。 (If it rains, I won't go.)", art: null, choices: ["ない", "たら", "ます", "た", "て"], answer: "B", calc: () => "たら", why: "ふったら means if it rains." },
    { id: "JB3-3", points: 4, skill: "vocabulary", text: "たすけて！ (tasukete!) means…", art: null, choices: ["run", "wait", "help", "stop", "look"], answer: "C", calc: () => "help", why: "たすける is to help." },
    { id: "JB3-4", points: 5, skill: "reading", text: "What is Kip's dream?", art: {"kind": "bigtext", "lines": [{"t": "キップは ゆめが あります。", "size": 30, "weight": 600}, {"t": "せかいで いちばん つよい かいぞくに ", "size": 30, "weight": 600}, {"t": "なりたいです。", "size": 30, "weight": 600}, {"t": "まいにち れんしゅうして います。", "size": 30, "weight": 600}]}, choices: ["pirate", "cook", "singer", "teacher", "doctor"], answer: "A", calc: () => "pirate", why: "かいぞくに なりたい." }
  ] },
  { code: "JB4", level: "g5", title: "Voyage 4", questions: [
    { id: "JB4-1", points: 3, skill: "vocabulary", text: "What does 勇気 (ゆうき) mean?", art: null, choices: ["courage", "promise", "friendship", "win", "lose"], answer: "A", calc: () => "courage", why: "勇気 (ゆうき) means courage." },
    { id: "JB4-2", points: 3, skill: "word-forms", text: "みて ください means “please ___”.", art: null, choices: ["look", "sit", "go", "wait", "eat"], answer: "A", calc: () => "look", why: "みる is look." },
    { id: "JB4-3", points: 4, skill: "vocabulary", text: "まて！ (mate!) means…", art: null, choices: ["wait", "look", "eat", "go", "sleep"], answer: "A", calc: () => "wait", why: "まつ is to wait." },
    { id: "JB4-4", points: 5, skill: "reading", text: "What does he do every day?", art: {"kind": "bigtext", "lines": [{"t": "キップは ゆめが あります。", "size": 30, "weight": 600}, {"t": "せかいで いちばん つよい かいぞくに ", "size": 30, "weight": 600}, {"t": "なりたいです。", "size": 30, "weight": 600}, {"t": "まいにち れんしゅうして います。", "size": 30, "weight": 600}]}, choices: ["play", "practise", "eat", "sleep", "travel"], answer: "B", calc: () => "practise", why: "れんしゅう is practice." }
  ] },
  { code: "JB5", level: "g5", title: "Voyage 5", questions: [
    { id: "JB5-1", points: 3, skill: "vocabulary", text: "What does 友情 (ゆうじょう) mean?", art: null, choices: ["win", "courage", "lose", "friendship", "promise"], answer: "D", calc: () => "friendship", why: "友情 (ゆうじょう) means friendship." },
    { id: "JB5-2", points: 3, skill: "word-forms", text: "かく (write) → て-form?", art: null, choices: ["かくて", "かいて", "かって", "かんで", "かきて"], answer: "B", calc: () => "かいて", why: "かく becomes かいて." },
    { id: "JB5-3", points: 4, skill: "vocabulary", text: "にげろ！ (nigero!) means…", art: null, choices: ["eat", "sleep", "run", "sit", "sing"], answer: "C", calc: () => "run", why: "にげる is to run away." },
    { id: "JB5-4", points: 5, skill: "sentences", text: "Which says “I will definitely win!”?", art: {"kind": "bigtext", "lines": [{"t": "A  ぜったい いく。", "size": 30}, {"t": "B  ぜったい たべる。", "size": 30}, {"t": "C  ぜったい まける。", "size": 30}, {"t": "D  ぜったい かつ。", "size": 30}, {"t": "E  ぜったい ねる。", "size": 30}]}, choices: [{"see": "A"}, {"see": "B"}, {"see": "C"}, {"see": "D"}, {"see": "E"}], answer: "D", calc: () => { const opts = ["ぜったい いく。", "ぜったい たべる。", "ぜったい まける。", "ぜったい かつ。", "ぜったい ねる。"]; return "ABCDE"[opts.indexOf("ぜったい かつ。")]; }, why: "かつ is win." }
  ] },
  { code: "JB6", level: "g5", title: "Voyage 6", questions: [
    { id: "JB6-1", points: 3, skill: "vocabulary", text: "What does 守る (まもる) mean?", art: null, choices: ["freedom", "give up", "believe", "crew", "protect"], answer: "E", calc: () => "protect", why: "守る (まもる) means protect." },
    { id: "JB6-2", points: 3, skill: "word-forms", text: "みる + たい = ?", art: null, choices: ["みます", "みない", "みて", "みたい", "みた"], answer: "D", calc: () => "みたい", why: "たい means want to: みたい." },
    { id: "JB6-3", points: 4, skill: "vocabulary", text: "いくぞ！ (ikuzo!) means…", art: null, choices: ["stop", "hello", "let's go", "help", "sorry"], answer: "C", calc: () => "let's go", why: "いくぞ is let's go!" },
    { id: "JB6-4", points: 5, skill: "reading", text: "Who was left on the island?", art: {"kind": "bigtext", "lines": [{"t": "ピップは ひとりで しまに のこりました。", "size": 28, "weight": 600}, {"t": "でも なかまは かならず むかえに くると", "size": 28, "weight": 600}, {"t": " しんじて いました。", "size": 28, "weight": 600}]}, choices: ["Pip", "Kip", "the cook", "nobody", "Bo"], answer: "A", calc: () => "Pip", why: "ピップは ひとりで のこりました." }
  ] },
  { code: "JB7", level: "g5", title: "Voyage 7", questions: [
    { id: "JB7-1", points: 3, skill: "vocabulary", text: "What does 仲間 (なかま) mean?", art: null, choices: ["crew", "freedom", "protect", "give up", "believe"], answer: "A", calc: () => "crew", why: "仲間 (なかま) means crew." },
    { id: "JB7-2", points: 3, skill: "word-forms", text: "たべている means ___.", art: null, choices: ["wants", "will", "ate", "eating", "never"], answer: "D", calc: () => "eating", why: "〜ている is happening now." },
    { id: "JB7-3", points: 4, skill: "vocabulary", text: "すごい！ (sugoi!) means…", art: null, choices: ["boring", "cold", "amazing", "sleepy", "scary"], answer: "C", calc: () => "amazing", why: "すごい is amazing." },
    { id: "JB7-4", points: 5, skill: "reading", text: "What did Pip believe?", art: {"kind": "bigtext", "lines": [{"t": "ピップは ひとりで しまに のこりました。", "size": 28, "weight": 600}, {"t": "でも なかまは かならず むかえに くると", "size": 28, "weight": 600}, {"t": " しんじて いました。", "size": 28, "weight": 600}]}, choices: ["he is lost", "gold is gone", "crew returns", "night comes", "rain falls"], answer: "C", calc: () => "crew returns", why: "なかまは むかえに くる." }
  ] },
  { code: "JB8", level: "g5", title: "Voyage 8", questions: [
    { id: "JB8-1", points: 3, skill: "vocabulary", text: "What does 諦める (あきらめる) mean?", art: null, choices: ["believe", "crew", "protect", "give up", "freedom"], answer: "D", calc: () => "give up", why: "諦める (あきらめる) means give up." },
    { id: "JB8-2", points: 3, skill: "word-forms", text: "いく (go) → if you go?", art: null, choices: ["いこう", "いけば", "いきた", "いかない", "いって"], answer: "B", calc: () => "いけば", why: "いく → いけば: if you go." },
    { id: "JB8-3", points: 4, skill: "vocabulary", text: "あぶない！ (abunai!) means…", art: null, choices: ["thanks", "watch out", "hello", "tasty", "hooray"], answer: "B", calc: () => "watch out", why: "あぶない is dangerous." },
    { id: "JB8-4", points: 5, skill: "reading", text: "What did Bo say?", art: {"kind": "bigtext", "lines": [{"t": "ボーは ともだちに ありがとうと いいました。", "size": 24, "weight": 600}, {"t": "ともだちは わらって「いいよ」と こたえました。", "size": 24, "weight": 600}]}, choices: ["sorry", "please", "hello", "goodbye", "thanks"], answer: "E", calc: () => "thanks", why: "ありがとう is thanks." }
  ] },
  { code: "JB9", level: "g5", title: "Voyage 9", questions: [
    { id: "JB9-1", points: 3, skill: "vocabulary", text: "What does 信じる (しんじる) mean?", art: null, choices: ["give up", "protect", "crew", "believe", "freedom"], answer: "D", calc: () => "believe", why: "信じる (しんじる) means believe." },
    { id: "JB9-2", points: 3, skill: "word-forms", text: "ねむい (sleepy) → not sleepy?", art: null, choices: ["ねむくて", "ねむいです", "ねむかった", "ねむいない", "ねむくない"], answer: "E", calc: () => "ねむくない", why: "い → くない: not." },
    { id: "JB9-3", points: 4, skill: "vocabulary", text: "がんばれ！ (ganbare!) means…", art: null, choices: ["be quiet", "give up", "do your best", "go home", "sit down"], answer: "C", calc: () => "do your best", why: "がんばる is to try hard." },
    { id: "JB9-4", points: 5, skill: "reading", text: "What did the friend do?", art: {"kind": "bigtext", "lines": [{"t": "ボーは ともだちに ありがとうと いいました。", "size": 24, "weight": 600}, {"t": "ともだちは わらって「いいよ」と こたえました。", "size": 24, "weight": 600}]}, choices: ["slept", "left", "smiled", "ran", "cried"], answer: "C", calc: () => "smiled", why: "わらって: smiling or laughing." }
  ] },
  { code: "JB10", level: "g5", title: "Voyage 10", questions: [
    { id: "JB10-1", points: 3, skill: "vocabulary", text: "What does 自由 (じゆう) mean?", art: null, choices: ["protect", "crew", "believe", "freedom", "give up"], answer: "D", calc: () => "freedom", why: "自由 (じゆう) means freedom." },
    { id: "JB10-2", points: 3, skill: "vocabulary", text: "Which means “please wait”?", art: null, choices: ["みてください", "まってください", "たべてください", "かいてください", "いってください"], answer: "B", calc: () => "まってください", why: "まつ is wait: まってください." },
    { id: "JB10-3", points: 4, skill: "vocabulary", text: "ごめん！ (gomen!) means…", art: null, choices: ["sorry", "please", "hello", "goodbye", "thanks"], answer: "A", calc: () => "sorry", why: "ごめん is sorry." },
    { id: "JB10-4", points: 5, skill: "sentences", text: "Which says “I want to protect my crew!”?", art: {"kind": "bigtext", "lines": [{"t": "A  なかまが いない！", "size": 30}, {"t": "B  なかまを たべたい！", "size": 30}, {"t": "C  なかまは のみたい！", "size": 30}, {"t": "D  なかまを まもりたい！", "size": 30}, {"t": "E  なかまを ねたい！", "size": 30}]}, choices: [{"see": "A"}, {"see": "B"}, {"see": "C"}, {"see": "D"}, {"see": "E"}], answer: "D", calc: () => { const opts = ["なかまが いない！", "なかまを たべたい！", "なかまは のみたい！", "なかまを まもりたい！", "なかまを ねたい！"]; return "ABCDE"[opts.indexOf("なかまを まもりたい！")]; }, why: "まもる is protect: まもりたい." }
  ] },
  { code: "JU1", level: "g6", title: "Voyage 1", questions: [
    { id: "JU1-1", points: 3, skill: "figurative", text: "一石二鳥 (いっせきにちょう): one stone, two birds. One action, ___ results.", art: null, choices: ["ten", "no", "one", "three", "two"], answer: "E", calc: () => "two", why: "一石二鳥: one stone, two birds. One action, two results." },
    { id: "JU1-2", points: 3, skill: "word-forms", text: "Which is the casual form of たべます?", art: null, choices: ["たべよう", "たべない", "たべて", "たべる", "たべた"], answer: "D", calc: () => "たべる", why: "ます → る: casual speech." },
    { id: "JU1-3", points: 4, skill: "vocabulary", text: "海賊王 (かいぞくおう) means pirate…", art: null, choices: ["flag", "ship", "crew", "king", "map"], answer: "D", calc: () => "king", why: "王 (おう) is a king." },
    { id: "JU1-4", points: 5, skill: "reading", text: "What is Kip?", art: {"kind": "bigtext", "lines": [{"t": "うみは ひろくて、おわりが みえません。", "size": 28, "weight": 600}, {"t": "でも キップは ふねの せんちょうです。", "size": 28, "weight": 600}, {"t": "なかまと いっしょに たびを つづけます。", "size": 28, "weight": 600}]}, choices: ["child", "doctor", "sailor", "cook", "captain"], answer: "E", calc: () => "captain", why: "せんちょう is the captain." }
  ] },
  { code: "JU2", level: "g6", title: "Voyage 2", questions: [
    { id: "JU2-1", points: 3, skill: "figurative", text: "七転八起 (ななころびやおき): fall down seven times, get up ___ times.", art: null, choices: ["eight", "nine", "ten", "six", "seven"], answer: "A", calc: () => "eight", why: "七転八起: fall down seven times, get up eight times." },
    { id: "JU2-2", points: 3, skill: "word-forms", text: "Which is the casual form of いきます?", art: null, choices: ["いく", "いって", "いかない", "いこう", "いった"], answer: "A", calc: () => "いく", why: "いきます → いく." },
    { id: "JU2-3", points: 4, skill: "vocabulary", text: "What does 船長 (せんちょう) mean?", art: null, choices: ["captain", "map", "voyage", "treasure", "pirate king"], answer: "A", calc: () => "captain", why: "船長 (せんちょう) means captain." },
    { id: "JU2-4", points: 5, skill: "reading", text: "What does the crew keep doing?", art: {"kind": "bigtext", "lines": [{"t": "うみは ひろくて、おわりが みえません。", "size": 28, "weight": 600}, {"t": "でも キップは ふねの せんちょうです。", "size": 28, "weight": 600}, {"t": "なかまと いっしょに たびを つづけます。", "size": 28, "weight": 600}]}, choices: ["resting", "sleeping", "cooking", "fighting", "sailing"], answer: "E", calc: () => "sailing", why: "たびを つづける: keep travelling." }
  ] },
  { code: "JU3", level: "g6", title: "Voyage 3", questions: [
    { id: "JU3-1", points: 3, skill: "figurative", text: "一心同体 (いっしんどうたい): one heart, one body. A crew like that acts as ___.", art: null, choices: ["one", "none", "two", "many", "ten"], answer: "A", calc: () => "one", why: "一心同体: one heart, one body. A crew like that acts as one." },
    { id: "JU3-2", points: 3, skill: "word-forms", text: "Which means “was eaten”?", art: null, choices: ["たべさせた", "たべたい", "たべます", "たべられた", "たべない"], answer: "D", calc: () => "たべられた", why: "〜られた is passive past." },
    { id: "JU3-3", points: 4, skill: "vocabulary", text: "What does 航海 (こうかい) mean?", art: null, choices: ["pirate king", "voyage", "map", "treasure", "captain"], answer: "B", calc: () => "voyage", why: "航海 (こうかい) means voyage." },
    { id: "JU3-4", points: 5, skill: "reading", text: "What was Bo like at first?", art: {"kind": "bigtext", "lines": [{"t": "ボーは こわがりでした。", "size": 30, "weight": 600}, {"t": "でも ともだちが ピンチの とき、", "size": 30, "weight": 600}, {"t": "ゆうきを だして たすけました。", "size": 30, "weight": 600}]}, choices: ["proud", "scared", "angry", "brave", "lazy"], answer: "B", calc: () => "scared", why: "こわがり means easily scared." }
  ] },
  { code: "JU4", level: "g6", title: "Voyage 4", questions: [
    { id: "JU4-1", points: 3, skill: "figurative", text: "以心伝心 (いしんでんしん): heart to heart: understanding without ___.", art: null, choices: ["light", "words", "money", "sleep", "food"], answer: "B", calc: () => "words", why: "以心伝心: heart to heart: understanding without words." },
    { id: "JU4-2", points: 3, skill: "word-forms", text: "およげる (oyogeru) means ___ swim.", art: null, choices: ["must", "can", "never", "will", "want"], answer: "B", calc: () => "can", why: "〜られる / ける: able to." },
    { id: "JU4-3", points: 4, skill: "vocabulary", text: "What does 地図 (ちず) mean?", art: null, choices: ["treasure", "pirate king", "map", "captain", "voyage"], answer: "C", calc: () => "map", why: "地図 (ちず) means map." },
    { id: "JU4-4", points: 5, skill: "reading", text: "Why did Bo help?", art: {"kind": "bigtext", "lines": [{"t": "ボーは こわがりでした。", "size": 30, "weight": 600}, {"t": "でも ともだちが ピンチの とき、", "size": 30, "weight": 600}, {"t": "ゆうきを だして たすけました。", "size": 30, "weight": 600}]}, choices: ["money", "fame", "food", "friend", "treasure"], answer: "D", calc: () => "friend", why: "ともだちが ピンチ: a friend in trouble." }
  ] },
  { code: "JU5", level: "g6", title: "Voyage 5", questions: [
    { id: "JU5-1", points: 3, skill: "figurative", text: "弱肉強食 (じゃくにくきょうしょく): weak meat, strong eat: the ___ win.", art: null, choices: ["old", "slow", "small", "weak", "strong"], answer: "E", calc: () => "strong", why: "弱肉強食: weak meat, strong eat: the strong win." },
    { id: "JU5-2", points: 3, skill: "word-forms", text: "Which means “if it is cheap”?", art: null, choices: ["やすいです", "やすければ", "やすかった", "やすくない", "やすくて"], answer: "B", calc: () => "やすければ", why: "い → ければ: if." },
    { id: "JU5-3", points: 4, skill: "vocabulary", text: "What does 宝物 (たからもの) mean?", art: null, choices: ["voyage", "captain", "pirate king", "map", "treasure"], answer: "E", calc: () => "treasure", why: "宝物 (たからもの) means treasure." },
    { id: "JU5-4", points: 5, skill: "logic", text: "All pirates ride ships. Kip is a pirate. So Kip…", art: {"kind": "bigtext", "lines": [{"t": "A  たべる", "size": 30}, {"t": "B  ひこうきに のる", "size": 30}, {"t": "C  うまに のる", "size": 30}, {"t": "D  ねる", "size": 30}, {"t": "E  ふねに のる", "size": 30}]}, choices: [{"see": "A"}, {"see": "B"}, {"see": "C"}, {"see": "D"}, {"see": "E"}], answer: "E", calc: () => { const opts = ["たべる", "ひこうきに のる", "うまに のる", "ねる", "ふねに のる"]; return "ABCDE"[opts.indexOf("ふねに のる")]; }, why: "If all pirates ride ships and Kip is a pirate, he rides a ship." }
  ] },
  { code: "JU6", level: "g6", title: "Voyage 6", questions: [
    { id: "JU6-1", points: 3, skill: "figurative", text: "十人十色 (じゅうにんといろ): ten people, ten colours: everyone is ___.", art: null, choices: ["slow", "different", "tall", "old", "same"], answer: "B", calc: () => "different", why: "十人十色: ten people, ten colours: everyone is different." },
    { id: "JU6-2", points: 3, skill: "word-forms", text: "Which is the casual form of のみます?", art: null, choices: ["のむ", "のまない", "のもう", "のんで", "のんだ"], answer: "A", calc: () => "のむ", why: "ます → む: casual speech." },
    { id: "JU6-3", points: 4, skill: "vocabulary", text: "What does 嵐 (あらし) mean?", art: null, choices: ["crew", "island", "storm", "flag", "wave"], answer: "C", calc: () => "storm", why: "嵐 (あらし) means storm." },
    { id: "JU6-4", points: 5, skill: "reading", text: "What was the weather?", art: {"kind": "bigtext", "lines": [{"t": "あらしの よる、", "size": 28, "weight": 600}, {"t": "ふねは おおきく ゆれました。", "size": 28, "weight": 600}, {"t": "ピップは こわかったですが、", "size": 28, "weight": 600}, {"t": "キップが「だいじょうぶ！", "size": 28, "weight": 600}, {"t": "」と こえを かけて くれました。", "size": 28, "weight": 600}]}, choices: ["calm", "snowy", "storm", "sunny", "hot"], answer: "C", calc: () => "storm", why: "あらし is a storm." }
  ] },
  { code: "JU7", level: "g6", title: "Voyage 7", questions: [
    { id: "JU7-1", points: 3, skill: "figurative", text: "自由自在 (じゆうじざい): free and easy: do it as you ___.", art: null, choices: ["lose", "sell", "wish", "hide", "fear"], answer: "C", calc: () => "wish", why: "自由自在: free and easy: do it as you wish." },
    { id: "JU7-2", points: 3, skill: "word-forms", text: "Which is the casual form of きます (come)?", art: null, choices: ["こない", "こよう", "くる", "きた", "きて"], answer: "C", calc: () => "くる", why: "きます → くる." },
    { id: "JU7-3", points: 4, skill: "vocabulary", text: "What does 波 (なみ) mean?", art: null, choices: ["storm", "wave", "flag", "crew", "island"], answer: "B", calc: () => "wave", why: "波 (なみ) means wave." },
    { id: "JU7-4", points: 5, skill: "reading", text: "What did Kip say?", art: {"kind": "bigtext", "lines": [{"t": "あらしの よる、", "size": 28, "weight": 600}, {"t": "ふねは おおきく ゆれました。", "size": 28, "weight": 600}, {"t": "ピップは こわかったですが、", "size": 28, "weight": 600}, {"t": "キップが「だいじょうぶ！", "size": 28, "weight": 600}, {"t": "」と こえを かけて くれました。", "size": 28, "weight": 600}]}, choices: ["hello", "run", "sorry", "help", "it's okay"], answer: "E", calc: () => "it's okay", why: "だいじょうぶ is okay." }
  ] },
  { code: "JU8", level: "g6", title: "Voyage 8", questions: [
    { id: "JU8-1", points: 3, skill: "figurative", text: "勇気百倍 (ゆうきひゃくばい): courage times ___.", art: null, choices: ["1000", "2", "0", "10", "100"], answer: "E", calc: () => "100", why: "勇気百倍: courage times 100." },
    { id: "JU8-2", points: 3, skill: "word-forms", text: "Which means “can eat”?", art: null, choices: ["たべます", "たべない", "たべられる", "たべたい", "たべさせる"], answer: "C", calc: () => "たべられる", why: "〜られる: able to." },
    { id: "JU8-3", points: 4, skill: "vocabulary", text: "What does 島 (しま) mean?", art: null, choices: ["flag", "wave", "storm", "crew", "island"], answer: "E", calc: () => "island", why: "島 (しま) means island." },
    { id: "JU8-4", points: 5, skill: "reading", text: "Where is the treasure?", art: {"kind": "bigtext", "lines": [{"t": "ちずを みると、", "size": 28, "weight": 600}, {"t": "たからは あの しまの おくに あります。", "size": 28, "weight": 600}, {"t": "でも ひとりでは いけません。", "size": 28, "weight": 600}, {"t": "みんなで いくことに しました。", "size": 28, "weight": 600}]}, choices: ["in the sea", "at home", "deep in the island", "in the sky", "on the ship"], answer: "C", calc: () => "deep in the island", why: "しまの おく: deep in the island." }
  ] },
  { code: "JU9", level: "g6", title: "Voyage 9", questions: [
    { id: "JU9-1", points: 3, skill: "figurative", text: "一期一会 (いちごいちえ): one time, one meeting: treasure every ___.", art: null, choices: ["meal", "meeting", "song", "island", "coin"], answer: "B", calc: () => "meeting", why: "一期一会: one time, one meeting: treasure every meeting." },
    { id: "JU9-2", points: 3, skill: "word-forms", text: "Which means “didn't go”?", art: null, choices: ["いきます", "いかなかった", "いった", "いかない", "いけば"], answer: "B", calc: () => "いかなかった", why: "〜なかった is past negative." },
    { id: "JU9-3", points: 4, skill: "vocabulary", text: "What does 仲間 (なかま) mean?", art: null, choices: ["flag", "crew", "wave", "island", "storm"], answer: "B", calc: () => "crew", why: "仲間 (なかま) means crew." },
    { id: "JU9-4", points: 5, skill: "reading", text: "How did they decide to go?", art: {"kind": "bigtext", "lines": [{"t": "ちずを みると、", "size": 28, "weight": 600}, {"t": "たからは あの しまの おくに あります。", "size": 28, "weight": 600}, {"t": "でも ひとりでは いけません。", "size": 28, "weight": 600}, {"t": "みんなで いくことに しました。", "size": 28, "weight": 600}]}, choices: ["slowly", "by plane", "alone", "at night", "all together"], answer: "E", calc: () => "all together", why: "みんなで: all together." }
  ] },
  { code: "JU10", level: "g6", title: "Voyage 10", questions: [
    { id: "JU10-1", points: 3, skill: "figurative", text: "天下無敵 (てんかむてき): no enemy under heaven: nobody can ___ you.", art: null, choices: ["see", "beat", "ask", "thank", "hear"], answer: "B", calc: () => "beat", why: "天下無敵: no enemy under heaven: nobody can beat you." },
    { id: "JU10-2", points: 3, skill: "word-forms", text: "おおきいです is the ___ form of おおきい.", art: null, choices: ["past", "casual", "negative", "polite", "passive"], answer: "D", calc: () => "polite", why: "です makes it polite." },
    { id: "JU10-3", points: 4, skill: "vocabulary", text: "What does 旗 (はた) mean?", art: null, choices: ["island", "storm", "flag", "wave", "crew"], answer: "C", calc: () => "flag", why: "旗 (はた) means flag." },
    { id: "JU10-4", points: 5, skill: "logic", text: "No pirate is afraid of the sea. Bo is afraid of the sea. So Bo is…", art: null, choices: ["a captain", "a cook", "not a pirate", "brave", "a pirate"], answer: "C", calc: () => "not a pirate", why: "If no pirate fears the sea and Bo does, Bo is not a pirate." }
  ] }
]);
