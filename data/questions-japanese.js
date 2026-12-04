/* Learning Kangaroo: Japanese through pirate adventures and manga sounds. Same format as data/questions.js.
   JJ = Joey (kindergarten), JR = Roo (grade 2), JW = Wallaby (grade 3), JF = Flyer (grade 4), JB = Boomer (grade 5), JU = Euro (grade 6): five worksheets each.
   Each sheet has the easiest question first and the hardest (a reading or logic question) last.
   Our own sentences, Kangaroo format: pirate and manga themes only, no lines or art from any real manga. Characters: Kip, Bo and Pip.
   Written by Claude, not yet checked by a Japanese speaker. */
window.LKG_SHEETS = (window.LKG_SHEETS || []).concat([
  { code: "JJ1", level: "k", title: "Voyage 1", questions: [
    { id: "JJ1-1", points: 3, text: "Which hiragana says “ka”?", art: null, choices: ["せ", "け", "も", "か", "ね"], answer: "D", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"[["a", "i", "u", "e", "o", "ka", "ki", "ku", "ke", "ko", "sa", "shi", "su", "se", "so", "ta", "chi", "tsu", "te", "to", "na", "ni", "nu", "ne", "no", "ha", "hi", "fu", "he", "ho", "ma", "mi", "mu", "me", "mo", "ya", "yu", "yo", "ra", "ri", "ru", "re", "ro", "wa", "wo", "n"].indexOf("ka")], why: "か says ka." },
    { id: "JJ1-2", points: 3, text: "What does うみ (umi) mean?", art: null, choices: ["moon", "sea", "bird", "star", "cat"], answer: "B", calc: () => "sea", why: "うみ (umi) means sea." },
    { id: "JJ1-3", points: 4, text: "Which word is “ship” (fune)?", art: null, choices: ["うみ", "ほし", "ねこ", "ふね", "つき"], answer: "D", calc: () => "ふね", why: "ふね (fune) means ship." },
    { id: "JJ1-4", points: 5, text: "What comes next? あいうえ", art: {"kind": "bigtext", "lines": ["あ い う え ？"], "size": 80}, choices: ["お", "き", "ら", "く", "ゆ"], answer: "A", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".charAt("あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".indexOf("え") + 1), why: "The hiragana go in order: あいうえお." }
  ] },
  { code: "JJ2", level: "k", title: "Voyage 2", questions: [
    { id: "JJ2-1", points: 3, text: "Which hiragana says “mi”?", art: null, choices: ["し", "り", "ぬ", "み", "け"], answer: "D", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"[["a", "i", "u", "e", "o", "ka", "ki", "ku", "ke", "ko", "sa", "shi", "su", "se", "so", "ta", "chi", "tsu", "te", "to", "na", "ni", "nu", "ne", "no", "ha", "hi", "fu", "he", "ho", "ma", "mi", "mu", "me", "mo", "ya", "yu", "yo", "ra", "ri", "ru", "re", "ro", "wa", "wo", "n"].indexOf("mi")], why: "み says mi." },
    { id: "JJ2-2", points: 3, text: "What does ふね (fune) mean?", art: null, choices: ["moon", "cat", "sea", "ship", "bird"], answer: "D", calc: () => "ship", why: "ふね (fune) means ship." },
    { id: "JJ2-3", points: 4, text: "Which word is “treasure” (takara)?", art: null, choices: ["ねこ", "ほし", "たから", "とり", "うみ"], answer: "C", calc: () => "たから", why: "たから (takara) means treasure." },
    { id: "JJ2-4", points: 5, text: "What comes next? かきくけ", art: {"kind": "bigtext", "lines": ["か き く け ？"], "size": 80}, choices: ["え", "と", "こ", "ぬ", "し"], answer: "C", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".charAt("あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん".indexOf("け") + 1), why: "The hiragana go in order: かきくけこ." }
  ] },
  { code: "JJ3", level: "k", title: "Voyage 3", questions: [
    { id: "JJ3-1", points: 3, text: "Which hiragana says “su”?", art: null, choices: ["え", "ぬ", "て", "せ", "す"], answer: "E", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"[["a", "i", "u", "e", "o", "ka", "ki", "ku", "ke", "ko", "sa", "shi", "su", "se", "so", "ta", "chi", "tsu", "te", "to", "na", "ni", "nu", "ne", "no", "ha", "hi", "fu", "he", "ho", "ma", "mi", "mu", "me", "mo", "ya", "yu", "yo", "ra", "ri", "ru", "re", "ro", "wa", "wo", "n"].indexOf("su")], why: "す says su." },
    { id: "JJ3-2", points: 3, text: "What does たから (takara) mean?", art: null, choices: ["fish", "star", "treasure", "moon", "cat"], answer: "C", calc: () => "treasure", why: "たから (takara) means treasure." },
    { id: "JJ3-3", points: 4, text: "Which word is “cat” (neko)?", art: null, choices: ["うみ", "つき", "ねこ", "たから", "とり"], answer: "C", calc: () => "ねこ", why: "ねこ (neko) means cat." },
    { id: "JJ3-4", points: 5, text: "Which word starts with the sound “ta”?", art: null, choices: ["ねこ", "たから", "うみ", "ふね", "さかな"], answer: "B", calc: () => "たから", why: "たから (takara) starts with た." }
  ] },
  { code: "JJ4", level: "k", title: "Voyage 4", questions: [
    { id: "JJ4-1", points: 3, text: "Which hiragana says “ne”?", art: null, choices: ["ね", "ろ", "く", "う", "ち"], answer: "A", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"[["a", "i", "u", "e", "o", "ka", "ki", "ku", "ke", "ko", "sa", "shi", "su", "se", "so", "ta", "chi", "tsu", "te", "to", "na", "ni", "nu", "ne", "no", "ha", "hi", "fu", "he", "ho", "ma", "mi", "mu", "me", "mo", "ya", "yu", "yo", "ra", "ri", "ru", "re", "ro", "wa", "wo", "n"].indexOf("ne")], why: "ね says ne." },
    { id: "JJ4-2", points: 3, text: "What does さかな (sakana) mean?", art: null, choices: ["sea", "cat", "moon", "star", "fish"], answer: "E", calc: () => "fish", why: "さかな (sakana) means fish." },
    { id: "JJ4-3", points: 4, text: "What number is 三 (san)?", art: null, choices: [3, 4, 1, 5, 2], answer: "A", calc: () => "三".length * 3, why: "三 has three lines: san, 3." },
    { id: "JJ4-4", points: 5, text: "Which word ends with the sound “ne”?", art: null, choices: ["ほし", "うみ", "たから", "つき", "ふね"], answer: "E", calc: () => "ふね", why: "ふね (fu-ne) ends with ね." }
  ] },
  { code: "JJ5", level: "k", title: "Voyage 5", questions: [
    { id: "JJ5-1", points: 3, text: "Which hiragana says “ho”?", art: null, choices: ["ほ", "ひ", "を", "ね", "ふ"], answer: "A", calc: () => "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"[["a", "i", "u", "e", "o", "ka", "ki", "ku", "ke", "ko", "sa", "shi", "su", "se", "so", "ta", "chi", "tsu", "te", "to", "na", "ni", "nu", "ne", "no", "ha", "hi", "fu", "he", "ho", "ma", "mi", "mu", "me", "mo", "ya", "yu", "yo", "ra", "ri", "ru", "re", "ro", "wa", "wo", "n"].indexOf("ho")], why: "ほ says ho." },
    { id: "JJ5-2", points: 3, text: "What does ほし (hoshi) mean?", art: null, choices: ["bird", "ship", "star", "sea", "moon"], answer: "C", calc: () => "star", why: "ほし (hoshi) means star." },
    { id: "JJ5-3", points: 4, text: "What number is 五 (go)?", art: null, choices: [2, 1, 5, 4, 3], answer: "C", calc: () => "一二三四五".indexOf("五") + 1, why: "五 is go: 5." },
    { id: "JJ5-4", points: 5, text: "かいぞく (kaizoku) means…", art: null, choices: ["cook", "pirate", "doctor", "teacher", "singer"], answer: "B", calc: () => "pirate", why: "かいぞく is a pirate. Kip's crew!" }
  ] },
  { code: "JR1", level: "g2", title: "Voyage 1", questions: [
    { id: "JR1-1", points: 3, text: "Which katakana matches ひ?", art: null, choices: ["ス", "コ", "マ", "ヒ", "ヲ"], answer: "D", calc: () => String.fromCharCode("ひ".charCodeAt(0) + 0x60), why: "ひ and ヒ are the same sound." },
    { id: "JR1-2", points: 3, text: "What does 山 (やま) mean?", art: null, choices: ["mountain", "river", "treasure", "sea", "ship"], answer: "A", calc: () => "mountain", why: "山 (やま) means mountain." },
    { id: "JR1-3", points: 4, text: "What does ヒーロー (hīrō) mean?", art: null, choices: ["cake", "knife", "dragon", "ramen", "hero"], answer: "E", calc: () => "hero", why: "ヒーロー (hīrō) means hero." },
    { id: "JR1-4", points: 5, text: "わたし___ かいぞくです。 (I am a pirate.)", art: null, choices: ["に", "へ", "の", "は", "を"], answer: "D", calc: () => "は", why: "は marks the topic: わたしは…" }
  ] },
  { code: "JR2", level: "g2", title: "Voyage 2", questions: [
    { id: "JR2-1", points: 3, text: "Which katakana matches あ?", art: null, choices: ["コ", "チ", "ト", "ア", "シ"], answer: "D", calc: () => String.fromCharCode("あ".charCodeAt(0) + 0x60), why: "あ and ア are the same sound." },
    { id: "JR2-2", points: 3, text: "What does 川 (かわ) mean?", art: null, choices: ["mountain", "tree", "water", "river", "sea"], answer: "D", calc: () => "river", why: "川 (かわ) means river." },
    { id: "JR2-3", points: 4, text: "What does ドラゴン (doragon) mean?", art: null, choices: ["ramen", "knife", "hero", "dragon", "cake"], answer: "D", calc: () => "dragon", why: "ドラゴン (doragon) means dragon." },
    { id: "JR2-4", points: 5, text: "おにく___ たべる。 (I eat meat.)", art: null, choices: ["と", "に", "へ", "を", "の"], answer: "D", calc: () => "を", why: "を marks the thing you eat." }
  ] },
  { code: "JR3", level: "g2", title: "Voyage 3", questions: [
    { id: "JR3-1", points: 3, text: "Which katakana matches す?", art: null, choices: ["ハ", "ソ", "ヤ", "ス", "レ"], answer: "D", calc: () => String.fromCharCode("す".charCodeAt(0) + 0x60), why: "す and ス are the same sound." },
    { id: "JR3-2", points: 3, text: "What does 火 (ひ) mean?", art: null, choices: ["sea", "water", "fire", "treasure", "ship"], answer: "C", calc: () => "fire", why: "火 (ひ) means fire." },
    { id: "JR3-3", points: 4, text: "What does ケーキ (kēki) mean?", art: null, choices: ["knife", "dragon", "ramen", "juice", "cake"], answer: "E", calc: () => "cake", why: "ケーキ (kēki) means cake." },
    { id: "JR3-4", points: 5, text: "ふね___ のる。 (I ride the ship.)", art: null, choices: ["と", "の", "に", "を", "か"], answer: "C", calc: () => "に", why: "We ride ON a ship: ふねにのる." }
  ] },
  { code: "JR4", level: "g2", title: "Voyage 4", questions: [
    { id: "JR4-1", points: 3, text: "Which katakana matches ね?", art: null, choices: ["ヌ", "ナ", "ク", "ネ", "コ"], answer: "D", calc: () => String.fromCharCode("ね".charCodeAt(0) + 0x60), why: "ね and ネ are the same sound." },
    { id: "JR4-2", points: 3, text: "What does 水 (みず) mean?", art: null, choices: ["river", "treasure", "water", "ship", "tree"], answer: "C", calc: () => "water", why: "水 (みず) means water." },
    { id: "JR4-3", points: 4, text: "What does ジュース (jūsu) mean?", art: null, choices: ["ramen", "dragon", "juice", "knife", "hero"], answer: "C", calc: () => "juice", why: "ジュース (jūsu) means juice." },
    { id: "JR4-4", points: 5, text: "キップ___ ともだち。 (Kip's friend.)", art: null, choices: ["を", "の", "に", "で", "へ"], answer: "B", calc: () => "の", why: "の shows who it belongs to." }
  ] },
  { code: "JR5", level: "g2", title: "Voyage 5", questions: [
    { id: "JR5-1", points: 3, text: "Which katakana matches ほ?", art: null, choices: ["フ", "サ", "オ", "ホ", "ム"], answer: "D", calc: () => String.fromCharCode("ほ".charCodeAt(0) + 0x60), why: "ほ and ホ are the same sound." },
    { id: "JR5-2", points: 3, text: "What does 木 (き) mean?", art: null, choices: ["star", "water", "fire", "river", "tree"], answer: "E", calc: () => "tree", why: "木 (き) means tree." },
    { id: "JR5-3", points: 4, text: "What does ラーメン (rāmen) mean?", art: null, choices: ["hero", "ramen", "dragon", "juice", "knife"], answer: "B", calc: () => "ramen", why: "ラーメン (rāmen) means ramen." },
    { id: "JR5-4", points: 5, text: "Which means “thank you”?", art: null, choices: ["こんにちは", "ごめんなさい", "ありがとう", "さようなら", "おはよう"], answer: "C", calc: () => "ありがとう", why: "ありがとう means thank you." }
  ] },
  { code: "JW1", level: "g3", title: "Voyage 1", questions: [
    { id: "JW1-1", points: 3, text: "How do you read 海賊? (pirate)", art: null, choices: ["かいぞく", "ゆうじょう", "つよい", "ぼうけん", "けんし"], answer: "A", calc: () => "かいぞく", why: "海賊 is read かいぞく: pirate." },
    { id: "JW1-2", points: 3, text: "What does 宝島 (たからじま) mean?", art: null, choices: ["strong", "treasure island", "swordsman", "sky", "dream"], answer: "B", calc: () => "treasure island", why: "宝島 (たからじま) means treasure island." },
    { id: "JW1-3", points: 4, text: "In manga, ドキドキ (dokidoki) shows…", art: null, choices: ["rain", "eating", "excited", "smiling", "heart pounding"], answer: "E", calc: () => "heart pounding", why: "ドキドキ (dokidoki): heart pounding." },
    { id: "JW1-4", points: 5, text: "How do you read ドラゴン? (dragon)", art: null, choices: ["dolagon", "doragom", "doragon", "dorogan", "doragun"], answer: "C", calc: () => "doragon", why: "ドラゴン is doragon." }
  ] },
  { code: "JW2", level: "g3", title: "Voyage 2", questions: [
    { id: "JW2-1", points: 3, text: "How do you read 仲間? (crew)", art: null, choices: ["かいぞく", "たからじま", "ゆうき", "なかま", "けんし"], answer: "D", calc: () => "なかま", why: "仲間 is read なかま: crew." },
    { id: "JW2-2", points: 3, text: "What does 剣士 (けんし) mean?", art: null, choices: ["crew", "pirate", "treasure island", "friendship", "swordsman"], answer: "E", calc: () => "swordsman", why: "剣士 (けんし) means swordsman." },
    { id: "JW2-3", points: 4, text: "In manga, ワクワク (wakuwaku) shows…", art: null, choices: ["rattling", "heart pounding", "excited", "rain", "sparkling"], answer: "C", calc: () => "excited", why: "ワクワク (wakuwaku): excited." },
    { id: "JW2-4", points: 5, text: "Kip is a かいぞく. Pirates sail on the…", art: null, choices: ["river", "desert", "mountain", "sky", "sea"], answer: "E", calc: () => "sea", why: "うみ is the sea." }
  ] },
  { code: "JW3", level: "g3", title: "Voyage 3", questions: [
    { id: "JW3-1", points: 3, text: "How do you read 冒険? (adventure)", art: null, choices: ["ぼうけん", "かいぞく", "つよい", "なかま", "たからじま"], answer: "A", calc: () => "ぼうけん", why: "冒険 is read ぼうけん: adventure." },
    { id: "JW3-2", points: 3, text: "What does 友情 (ゆうじょう) mean?", art: null, choices: ["treasure island", "friendship", "swordsman", "crew", "adventure"], answer: "B", calc: () => "friendship", why: "友情 (ゆうじょう) means friendship." },
    { id: "JW3-3", points: 4, text: "In manga, キラキラ (kirakira) shows…", art: null, choices: ["sparkling", "excited", "hungry", "sleeping", "smiling"], answer: "A", calc: () => "sparkling", why: "キラキラ (kirakira): sparkling." },
    { id: "JW3-4", points: 5, text: "Which is NOT nature?", art: {"kind": "bigtext", "lines": [{"t": "山  川  木  船  火", "size": 56}]}, choices: ["木", "船", "火", "川", "山"], answer: "B", calc: () => "船", why: "山 mountain, 川 river, 木 tree, 火 fire are nature. 船 is a ship." }
  ] },
  { code: "JW4", level: "g3", title: "Voyage 4", questions: [
    { id: "JW4-1", points: 3, text: "How do you read 勇気? (courage)", art: null, choices: ["かいぞく", "つよい", "ゆうき", "たからじま", "なかま"], answer: "C", calc: () => "ゆうき", why: "勇気 is read ゆうき: courage." },
    { id: "JW4-2", points: 3, text: "What does 強い (つよい) mean?", art: null, choices: ["courage", "adventure", "strong", "dream", "crew"], answer: "C", calc: () => "strong", why: "強い (つよい) means strong." },
    { id: "JW4-3", points: 4, text: "In manga, ニコニコ (nikoniko) shows…", art: null, choices: ["sparkling", "eating", "smiling", "heart pounding", "sleeping"], answer: "C", calc: () => "smiling", why: "ニコニコ (nikoniko): smiling." },
    { id: "JW4-4", points: 5, text: "三人 (さんにん) means ___ people.", art: null, choices: [1, 3, 2, 5, 4], answer: "B", calc: () => 3, why: "三 is three." }
  ] },
  { code: "JW5", level: "g3", title: "Voyage 5", questions: [
    { id: "JW5-1", points: 3, text: "How do you read 夢? (dream)", art: null, choices: ["かいぞく", "ゆうき", "なかま", "ゆめ", "けんし"], answer: "D", calc: () => "ゆめ", why: "夢 is read ゆめ: dream." },
    { id: "JW5-2", points: 3, text: "What does 空 (そら) mean?", art: null, choices: ["sky", "friendship", "dream", "treasure island", "strong"], answer: "A", calc: () => "sky", why: "空 (そら) means sky." },
    { id: "JW5-3", points: 4, text: "In manga, ペコペコ (pekopeko) shows…", art: null, choices: ["smiling", "heart pounding", "excited", "rain", "hungry"], answer: "E", calc: () => "hungry", why: "ペコペコ (pekopeko): hungry." },
    { id: "JW5-4", points: 5, text: "What does Kip ride?  キップは ふねに のります。", art: {"kind": "bigtext", "lines": [{"t": "キップは ふねに のります", "size": 44, "weight": 600}, {"t": "。", "size": 44, "weight": 600}]}, choices: ["plane", "bike", "ship", "car", "horse"], answer: "C", calc: () => "ship", why: "ふね is a ship." }
  ] },
  { code: "JF1", level: "g4", title: "Voyage 1", questions: [
    { id: "JF1-1", points: 3, text: "わたしは ふね___ のります。 (I ride a ship.)", art: null, choices: ["と", "の", "か", "に", "を"], answer: "D", calc: () => "に", why: "のる takes に: ふねにのる." },
    { id: "JF1-2", points: 3, text: "たべる (eat) → polite form?", art: null, choices: ["たべて", "たべます", "たべよう", "たべない", "たべた"], answer: "B", calc: () => "たべます", why: "る → ます: たべます." },
    { id: "JF1-3", points: 4, text: "Which ending is for a teacher? キップ___", art: null, choices: ["ちゃん", "さん", "せんせい", "どの", "くん"], answer: "C", calc: () => "せんせい", why: "せんせい is for a teacher." },
    { id: "JF1-4", points: 5, text: "かいぞくに ___。 (I want to become a pirate.)", art: null, choices: ["なる", "なりたい", "なった", "ならない", "なれ"], answer: "B", calc: () => "なりたい", why: "なりたい means want to become." }
  ] },
  { code: "JF2", level: "g4", title: "Voyage 2", questions: [
    { id: "JF2-1", points: 3, text: "ともだち___ いっしょに いく。 (Go together with a friend.)", art: null, choices: ["を", "と", "が", "か", "の"], answer: "B", calc: () => "と", why: "と means with." },
    { id: "JF2-2", points: 3, text: "いく (go) → past form?", art: null, choices: ["いきった", "いった", "いきた", "いかた", "いくた"], answer: "B", calc: () => "いった", why: "いく becomes いった." },
    { id: "JF2-3", points: 4, text: "A cute little friend: キップ___", art: null, choices: ["どの", "せんぱい", "さま", "ちゃん", "せんせい"], answer: "D", calc: () => "ちゃん", why: "ちゃん is soft and friendly." },
    { id: "JF2-4", points: 5, text: "Where did Kip find the treasure?", art: {"kind": "bigtext", "lines": [{"t": "キップは ふねで うみへ いきました", "size": 32, "weight": 600}, {"t": "。しまで たからを みつけました。", "size": 32, "weight": 600}]}, choices: ["sky", "ship", "sea", "island", "mountain"], answer: "D", calc: () => "island", why: "しま is an island." }
  ] },
  { code: "JF3", level: "g4", title: "Voyage 3", questions: [
    { id: "JF3-1", points: 3, text: "ナイフ___ にくを きる。 (Cut meat with a knife.)", art: null, choices: ["と", "を", "で", "が", "に"], answer: "C", calc: () => "で", why: "で shows the tool you use." },
    { id: "JF3-2", points: 3, text: "みる (see) → not see?", art: null, choices: ["みよう", "みて", "みます", "みた", "みない"], answer: "E", calc: () => "みない", why: "る → ない: みない." },
    { id: "JF3-3", points: 4, text: "The most respectful ending: キップ___", art: null, choices: ["さま", "ちゃん", "くん", "せんぱい", "こ"], answer: "A", calc: () => "さま", why: "さま is very respectful." },
    { id: "JF3-4", points: 5, text: "How did Kip go to the sea?", art: {"kind": "bigtext", "lines": [{"t": "キップは ふねで うみへ いきました", "size": 32, "weight": 600}, {"t": "。しまで たからを みつけました。", "size": 32, "weight": 600}]}, choices: ["car", "ship", "bike", "plane", "train"], answer: "B", calc: () => "ship", why: "ふねで means by ship." }
  ] },
  { code: "JF4", level: "g4", title: "Voyage 4", questions: [
    { id: "JF4-1", points: 3, text: "しま___ みえる。 (An island is visible.)", art: null, choices: ["を", "の", "と", "へ", "が"], answer: "E", calc: () => "が", why: "みえる goes with が." },
    { id: "JF4-2", points: 3, text: "のむ (drink) → て-form?", art: null, choices: ["のって", "のんで", "のみて", "のむて", "のんた"], answer: "B", calc: () => "のんで", why: "のむ becomes のんで." },
    { id: "JF4-3", points: 4, text: "ザーザー (zāzā) is the sound of…", art: null, choices: ["fire", "rain", "snow", "crying", "eating"], answer: "B", calc: () => "rain", why: "ザーザー is heavy rain." },
    { id: "JF4-4", points: 5, text: "つよい (strong) → the opposite?", art: null, choices: ["はやい", "たかい", "あかい", "よわい", "おおきい"], answer: "D", calc: () => "よわい", why: "つよい and よわい are opposites." }
  ] },
  { code: "JF5", level: "g4", title: "Voyage 5", questions: [
    { id: "JF5-1", points: 3, text: "うみ___ いく。 (Go to the sea.)", art: null, choices: ["を", "の", "へ", "が", "と"], answer: "C", calc: () => "へ", why: "へ shows the direction." },
    { id: "JF5-2", points: 3, text: "する (do) → polite form?", art: null, choices: ["します", "しるます", "すます", "せます", "するます"], answer: "A", calc: () => "します", why: "する becomes します." },
    { id: "JF5-3", points: 4, text: "ガタガタ (gatagata) is the sound of…", art: null, choices: ["eating", "rattling", "singing", "sleeping", "laughing"], answer: "B", calc: () => "rattling", why: "ガタガタ is shaking or rattling." },
    { id: "JF5-4", points: 5, text: "Which is NOT a verb? たべる のむ いく つよい みる", art: null, choices: ["いく", "のむ", "つよい", "みる", "たべる"], answer: "C", calc: () => "つよい", why: "つよい is an adjective: strong." }
  ] },
  { code: "JB1", level: "g5", title: "Voyage 1", questions: [
    { id: "JB1-1", points: 3, text: "What does 勝つ (かつ) mean?", art: null, choices: ["promise", "win", "lose", "courage", "friendship"], answer: "B", calc: () => "win", why: "勝つ (かつ) means win." },
    { id: "JB1-2", points: 3, text: "たべる + たい = ?", art: null, choices: ["たべます", "たべたい", "たべない", "たべて", "たべた"], answer: "B", calc: () => "たべたい", why: "たい means want to: たべたい." },
    { id: "JB1-3", points: 4, text: "ぜったい (zettai) means…", art: null, choices: ["slowly", "sadly", "maybe", "quietly", "definitely"], answer: "E", calc: () => "definitely", why: "ぜったい is for sure." },
    { id: "JB1-4", points: 5, text: "When will they share the treasure?", art: {"kind": "bigtext", "lines": [{"t": "あした、ぼくは なかまと うみへ いく。", "size": 30, "weight": 600}, {"t": "ふねに のって、しまを さがす。", "size": 30, "weight": 600}, {"t": "たからを みつけたら、みんなで わける。", "size": 30, "weight": 600}]}, choices: ["sold", "hidden", "found", "lost", "eaten"], answer: "C", calc: () => "found", why: "たからを みつけたら: when they find it." }
  ] },
  { code: "JB2", level: "g5", title: "Voyage 2", questions: [
    { id: "JB2-1", points: 3, text: "What does 負ける (まける) mean?", art: null, choices: ["win", "friendship", "promise", "lose", "courage"], answer: "D", calc: () => "lose", why: "負ける (まける) means lose." },
    { id: "JB2-2", points: 3, text: "のんでいる means ___.", art: null, choices: ["never", "will", "drank", "drinking", "wants"], answer: "D", calc: () => "drinking", why: "〜ている is happening now." },
    { id: "JB2-3", points: 4, text: "やった！ (yatta!) shouts…", art: null, choices: ["hooray", "ouch", "hello", "sorry", "help"], answer: "A", calc: () => "hooray", why: "やった means I did it!" },
    { id: "JB2-4", points: 5, text: "What will they do tomorrow?", art: {"kind": "bigtext", "lines": [{"t": "あした、ぼくは なかまと うみへ いく。", "size": 30, "weight": 600}, {"t": "ふねに のって、しまを さがす。", "size": 30, "weight": 600}, {"t": "たからを みつけたら、みんなで わける。", "size": 30, "weight": 600}]}, choices: ["sail", "eat", "study", "swim", "sleep"], answer: "A", calc: () => "sail", why: "ふねに のって: ride the ship." }
  ] },
  { code: "JB3", level: "g5", title: "Voyage 3", questions: [
    { id: "JB3-1", points: 3, text: "What does 約束 (やくそく) mean?", art: null, choices: ["promise", "courage", "friendship", "lose", "win"], answer: "A", calc: () => "promise", why: "約束 (やくそく) means promise." },
    { id: "JB3-2", points: 3, text: "あめが ふっ___、いかない。 (If it rains, I won't go.)", art: null, choices: ["ない", "たら", "ます", "た", "て"], answer: "B", calc: () => "たら", why: "ふったら means if it rains." },
    { id: "JB3-3", points: 4, text: "たすけて！ (tasukete!) means…", art: null, choices: ["run", "wait", "help", "stop", "look"], answer: "C", calc: () => "help", why: "たすける is to help." },
    { id: "JB3-4", points: 5, text: "What is Kip's dream?", art: {"kind": "bigtext", "lines": [{"t": "キップは ゆめが あります。", "size": 30, "weight": 600}, {"t": "せかいで いちばん つよい かいぞくに ", "size": 30, "weight": 600}, {"t": "なりたいです。", "size": 30, "weight": 600}, {"t": "まいにち れんしゅうして います。", "size": 30, "weight": 600}]}, choices: ["pirate", "cook", "singer", "teacher", "doctor"], answer: "A", calc: () => "pirate", why: "かいぞくに なりたい." }
  ] },
  { code: "JB4", level: "g5", title: "Voyage 4", questions: [
    { id: "JB4-1", points: 3, text: "What does 勇気 (ゆうき) mean?", art: null, choices: ["courage", "promise", "friendship", "win", "lose"], answer: "A", calc: () => "courage", why: "勇気 (ゆうき) means courage." },
    { id: "JB4-2", points: 3, text: "みて ください means “please ___”.", art: null, choices: ["look", "sit", "go", "wait", "eat"], answer: "A", calc: () => "look", why: "みる is look." },
    { id: "JB4-3", points: 4, text: "まて！ (mate!) means…", art: null, choices: ["wait", "look", "eat", "go", "sleep"], answer: "A", calc: () => "wait", why: "まつ is to wait." },
    { id: "JB4-4", points: 5, text: "What does he do every day?", art: {"kind": "bigtext", "lines": [{"t": "キップは ゆめが あります。", "size": 30, "weight": 600}, {"t": "せかいで いちばん つよい かいぞくに ", "size": 30, "weight": 600}, {"t": "なりたいです。", "size": 30, "weight": 600}, {"t": "まいにち れんしゅうして います。", "size": 30, "weight": 600}]}, choices: ["play", "practise", "eat", "sleep", "travel"], answer: "B", calc: () => "practise", why: "れんしゅう is practice." }
  ] },
  { code: "JB5", level: "g5", title: "Voyage 5", questions: [
    { id: "JB5-1", points: 3, text: "What does 友情 (ゆうじょう) mean?", art: null, choices: ["win", "courage", "lose", "friendship", "promise"], answer: "D", calc: () => "friendship", why: "友情 (ゆうじょう) means friendship." },
    { id: "JB5-2", points: 3, text: "かく (write) → て-form?", art: null, choices: ["かくて", "かいて", "かって", "かんで", "かきて"], answer: "B", calc: () => "かいて", why: "かく becomes かいて." },
    { id: "JB5-3", points: 4, text: "にげろ！ (nigero!) means…", art: null, choices: ["eat", "sleep", "run", "sit", "sing"], answer: "C", calc: () => "run", why: "にげる is to run away." },
    { id: "JB5-4", points: 5, text: "Which says “I will definitely win!”?", art: {"kind": "bigtext", "lines": [{"t": "A  ぜったい いく。", "size": 30}, {"t": "B  ぜったい たべる。", "size": 30}, {"t": "C  ぜったい まける。", "size": 30}, {"t": "D  ぜったい かつ。", "size": 30}, {"t": "E  ぜったい ねる。", "size": 30}]}, choices: [{"see": "A"}, {"see": "B"}, {"see": "C"}, {"see": "D"}, {"see": "E"}], answer: "D", calc: () => { const opts = ["ぜったい いく。", "ぜったい たべる。", "ぜったい まける。", "ぜったい かつ。", "ぜったい ねる。"]; return "ABCDE"[opts.indexOf("ぜったい かつ。")]; }, why: "かつ is win." }
  ] },
  { code: "JU1", level: "g6", title: "Voyage 1", questions: [
    { id: "JU1-1", points: 3, text: "一石二鳥 (いっせきにちょう): one stone, two birds. One action, ___ results.", art: null, choices: ["ten", "no", "one", "three", "two"], answer: "E", calc: () => "two", why: "一石二鳥: one stone, two birds. One action, two results." },
    { id: "JU1-2", points: 3, text: "Which is the casual form of たべます?", art: null, choices: ["たべよう", "たべない", "たべて", "たべる", "たべた"], answer: "D", calc: () => "たべる", why: "ます → る: casual speech." },
    { id: "JU1-3", points: 4, text: "海賊王 (かいぞくおう) means pirate…", art: null, choices: ["flag", "ship", "crew", "king", "map"], answer: "D", calc: () => "king", why: "王 (おう) is a king." },
    { id: "JU1-4", points: 5, text: "What is Kip?", art: {"kind": "bigtext", "lines": [{"t": "うみは ひろくて、おわりが みえません。", "size": 30, "weight": 600}, {"t": "でも キップは ふねの せんちょうです。", "size": 30, "weight": 600}, {"t": "なかまと いっしょに たびを つづけます", "size": 30, "weight": 600}, {"t": "。", "size": 30, "weight": 600}]}, choices: ["child", "doctor", "sailor", "cook", "captain"], answer: "E", calc: () => "captain", why: "せんちょう is the captain." }
  ] },
  { code: "JU2", level: "g6", title: "Voyage 2", questions: [
    { id: "JU2-1", points: 3, text: "七転八起 (ななころびやおき): fall down seven times, get up ___ times.", art: null, choices: ["eight", "nine", "ten", "six", "seven"], answer: "A", calc: () => "eight", why: "七転八起: fall down seven times, get up eight times." },
    { id: "JU2-2", points: 3, text: "Which is the casual form of いきます?", art: null, choices: ["いく", "いって", "いかない", "いこう", "いった"], answer: "A", calc: () => "いく", why: "いきます → いく." },
    { id: "JU2-3", points: 4, text: "What does 船長 (せんちょう) mean?", art: null, choices: ["captain", "map", "voyage", "treasure", "pirate king"], answer: "A", calc: () => "captain", why: "船長 (せんちょう) means captain." },
    { id: "JU2-4", points: 5, text: "What does the crew keep doing?", art: {"kind": "bigtext", "lines": [{"t": "うみは ひろくて、おわりが みえません。", "size": 30, "weight": 600}, {"t": "でも キップは ふねの せんちょうです。", "size": 30, "weight": 600}, {"t": "なかまと いっしょに たびを つづけます", "size": 30, "weight": 600}, {"t": "。", "size": 30, "weight": 600}]}, choices: ["resting", "sleeping", "cooking", "fighting", "sailing"], answer: "E", calc: () => "sailing", why: "たびを つづける: keep travelling." }
  ] },
  { code: "JU3", level: "g6", title: "Voyage 3", questions: [
    { id: "JU3-1", points: 3, text: "一心同体 (いっしんどうたい): one heart, one body. A crew like that acts as ___.", art: null, choices: ["one", "none", "two", "many", "ten"], answer: "A", calc: () => "one", why: "一心同体: one heart, one body. A crew like that acts as one." },
    { id: "JU3-2", points: 3, text: "Which means “was eaten”?", art: null, choices: ["たべさせた", "たべたい", "たべます", "たべられた", "たべない"], answer: "D", calc: () => "たべられた", why: "〜られた is passive past." },
    { id: "JU3-3", points: 4, text: "What does 航海 (こうかい) mean?", art: null, choices: ["pirate king", "voyage", "map", "treasure", "captain"], answer: "B", calc: () => "voyage", why: "航海 (こうかい) means voyage." },
    { id: "JU3-4", points: 5, text: "What was Bo like at first?", art: {"kind": "bigtext", "lines": [{"t": "ボーは こわがりでした。", "size": 30, "weight": 600}, {"t": "でも ともだちが ピンチの とき、", "size": 30, "weight": 600}, {"t": "ゆうきを だして たすけました。", "size": 30, "weight": 600}]}, choices: ["proud", "scared", "angry", "brave", "lazy"], answer: "B", calc: () => "scared", why: "こわがり means easily scared." }
  ] },
  { code: "JU4", level: "g6", title: "Voyage 4", questions: [
    { id: "JU4-1", points: 3, text: "以心伝心 (いしんでんしん): heart to heart: understanding without ___.", art: null, choices: ["light", "words", "money", "sleep", "food"], answer: "B", calc: () => "words", why: "以心伝心: heart to heart: understanding without words." },
    { id: "JU4-2", points: 3, text: "およげる (oyogeru) means ___ swim.", art: null, choices: ["must", "can", "never", "will", "want"], answer: "B", calc: () => "can", why: "〜られる / ける: able to." },
    { id: "JU4-3", points: 4, text: "What does 地図 (ちず) mean?", art: null, choices: ["treasure", "pirate king", "map", "captain", "voyage"], answer: "C", calc: () => "map", why: "地図 (ちず) means map." },
    { id: "JU4-4", points: 5, text: "Why did Bo help?", art: {"kind": "bigtext", "lines": [{"t": "ボーは こわがりでした。", "size": 30, "weight": 600}, {"t": "でも ともだちが ピンチの とき、", "size": 30, "weight": 600}, {"t": "ゆうきを だして たすけました。", "size": 30, "weight": 600}]}, choices: ["money", "fame", "food", "friend", "treasure"], answer: "D", calc: () => "friend", why: "ともだちが ピンチ: a friend in trouble." }
  ] },
  { code: "JU5", level: "g6", title: "Voyage 5", questions: [
    { id: "JU5-1", points: 3, text: "弱肉強食 (じゃくにくきょうしょく): weak meat, strong eat: the ___ win.", art: null, choices: ["old", "slow", "small", "weak", "strong"], answer: "E", calc: () => "strong", why: "弱肉強食: weak meat, strong eat: the strong win." },
    { id: "JU5-2", points: 3, text: "Which means “if it is cheap”?", art: null, choices: ["やすいです", "やすければ", "やすかった", "やすくない", "やすくて"], answer: "B", calc: () => "やすければ", why: "い → ければ: if." },
    { id: "JU5-3", points: 4, text: "What does 宝物 (たからもの) mean?", art: null, choices: ["voyage", "captain", "pirate king", "map", "treasure"], answer: "E", calc: () => "treasure", why: "宝物 (たからもの) means treasure." },
    { id: "JU5-4", points: 5, text: "All pirates ride ships. Kip is a pirate. So Kip…", art: {"kind": "bigtext", "lines": [{"t": "A  たべる", "size": 30}, {"t": "B  ひこうきに のる", "size": 30}, {"t": "C  うまに のる", "size": 30}, {"t": "D  ねる", "size": 30}, {"t": "E  ふねに のる", "size": 30}]}, choices: [{"see": "A"}, {"see": "B"}, {"see": "C"}, {"see": "D"}, {"see": "E"}], answer: "E", calc: () => { const opts = ["たべる", "ひこうきに のる", "うまに のる", "ねる", "ふねに のる"]; return "ABCDE"[opts.indexOf("ふねに のる")]; }, why: "If all pirates ride ships and Kip is a pirate, he rides a ship." }
  ] }
]);
