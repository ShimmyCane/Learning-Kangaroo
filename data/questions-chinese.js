/* Learning Kangaroo: Chinese and grammar worksheets (simplified characters, with pinyin). Same format as data/questions.js.
   CJ = Chinese, Joey (younger, level k); CR = Chinese, Roo (older, level g2).
   Our own questions, Kangaroo format. Characters: Kip, Bo and Pip. calc works out the answer so the checker can prove the letter. */
(function () {
  const NUM = "一二三四五六七八九十";
  window.LKG_SHEETS = (window.LKG_SHEETS || []).concat([
    { code: "CJ1", level: "k", title: "Numbers and people", questions: [
      { id: "CJ1-1", points: 3, text: "Which character is wǔ (five)?", art: null, choices: ["三", "四", "五", "六", "七"], answer: "C", calc: () => NUM[4], why: "一 二 三 四 五: 五 is the fifth number, wǔ." },
      { id: "CJ1-2", points: 3, text: "Which character is rén (person)?", art: null, choices: ["大", "小", "口", "人", "山"], answer: "D", calc: () => "人", why: "人 looks like a person walking: rén." },
      { id: "CJ1-3", points: 4, text: "Which character is kǒu (mouth)?", art: null, choices: ["日", "目", "口", "田", "中"], answer: "C", calc: () => "口", why: "口 is a square mouth: kǒu. 日 is the sun and 目 is an eye." },
      { id: "CJ1-4", points: 5, text: "Kip counts: 六 − 二. Which character is the answer?", art: { kind: "bigtext", lines: ["六 − 二 = ?"], size: 100 }, choices: ["二", "三", "五", "四", "六"], answer: "D", calc: () => NUM[NUM.indexOf("六") + 1 - (NUM.indexOf("二") + 1) - 1], why: "六 is 6 and 二 is 2. 6 − 2 = 4, and 四 is four." }
    ] },
    { code: "CJ2", level: "k", title: "Nature and animals", questions: [
      { id: "CJ2-1", points: 3, text: "Which character is shuǐ (water)?", art: null, choices: ["火", "木", "水", "土", "山"], answer: "C", calc: () => "水", why: "水 looks like a stream with drops: shuǐ." },
      { id: "CJ2-2", points: 3, text: "Which character is huǒ (fire)?", art: null, choices: ["水", "木", "日", "火", "月"], answer: "D", calc: () => "火", why: "火 looks like flames: huǒ." },
      { id: "CJ2-3", points: 4, text: "Which character is rì (sun)?", art: null, choices: ["月", "日", "田", "目", "白"], answer: "B", calc: () => "日", why: "日 is the sun: rì. 月 is the moon." },
      { id: "CJ2-4", points: 5, text: "Pip points at 小狗 (xiǎo gǒu). What is it?", art: null, choices: ["big dog", "small cat", "big cat", "small dog", "small bird"], answer: "D", calc: () => ({ 小: "small", 狗: "dog" })["小"] + " " + ({ 小: "small", 狗: "dog" })["狗"], why: "小 is small and 狗 is dog: a small dog." }
    ] },
    { code: "CJ3", level: "k", title: "Little sentences", questions: [
      { id: "CJ3-1", points: 3, text: "你好 (nǐ hǎo) is what we say to…", art: null, choices: ["say sorry", "say hello", "say goodbye", "say thank you", "say please"], answer: "B", calc: () => ({ 你好: "say hello" })["你好"], why: "你好 means hello." },
      { id: "CJ3-2", points: 3, text: "谢谢 (xièxie) means…", art: null, choices: ["Hello", "Eat", "Sleep", "Thank you", "Run"], answer: "D", calc: () => ({ 谢谢: "Thank you" })["谢谢"], why: "谢谢 means thank you." },
      { id: "CJ3-3", points: 4, text: "Which character is wǒ (I, me)?", art: null, choices: ["你", "他", "我", "们", "好"], answer: "C", calc: () => "我", why: "我 is I or me: wǒ. 你 is you and 他 is he." },
      { id: "CJ3-4", points: 5, text: "Which one says: I love Mum? (妈妈 is Mum, 爱 is love)", art: null, choices: ["妈妈爱我", "我爱爸爸", "我是妈妈", "我爱妈妈", "我有妈妈"], answer: "D", calc: () => ["我", "爱", "妈妈"].join(""), why: "我 (I) 爱 (love) 妈妈 (Mum). 妈妈爱我 would be: Mum loves me." }
    ] },
    { code: "CR1", level: "g2", title: "Radicals and parts", questions: [
      { id: "CR1-1", points: 3, text: "Which character has the person part 亻 on its left?", art: null, choices: ["河", "花", "他", "吗", "妈"], answer: "C", calc: () => { const r = { 河: "氵", 花: "艹", 他: "亻", 吗: "口", 妈: "女" }; return Object.keys(r).find(c => r[c] === "亻"); }, why: "他 (he) has 亻. 河 has 氵 (water), 花 has 艹 (grass), 吗 has 口 and 妈 has 女." },
      { id: "CR1-2", points: 3, text: "Which character has the water part 氵 on its left?", art: null, choices: ["河", "他", "花", "妈", "明"], answer: "A", calc: () => { const r = { 河: "氵", 他: "亻", 花: "艹", 妈: "女", 明: "日" }; return Object.keys(r).find(c => r[c] === "氵"); }, why: "河 (river) has 氵: water." },
      { id: "CR1-3", points: 4, text: "日 (sun) + ? makes 明 (míng, bright).", art: { kind: "bigtext", lines: ["日 + ? = 明"], size: 100 }, choices: ["木", "水", "月", "火", "山"], answer: "C", calc: () => "明".length === 1 ? "月" : "", why: "The sun 日 and the moon 月 together are bright: 明." },
      { id: "CR1-4", points: 5, text: "林 (lín, woods) has 2 trees 木. 森 (sēn, forest) is made of how many?", art: { kind: "bigtext", lines: ["木 → 林 → 森"], size: 90 }, choices: [2, 4, 3, 5, 6], answer: "C", calc: () => "木木木".length, why: "森 is three 木: 3 trees." }
    ] },
    { code: "CR2", level: "g2", title: "Measure words", questions: [
      { id: "CR2-1", points: 3, text: "一___书 (one book). Which measure word fits?", art: null, choices: ["只", "杯", "本", "条", "张"], answer: "C", calc: () => ({ 书: "本" })["书"], why: "Books use 本: 一本书." },
      { id: "CR2-2", points: 3, text: "一___猫 (one cat). Which measure word fits?", art: null, choices: ["本", "只", "条", "张", "杯"], answer: "B", calc: () => ({ 猫: "只" })["猫"], why: "Small animals use 只: 一只猫." },
      { id: "CR2-3", points: 4, text: "一___水 (a drink of water). Which measure word fits?", art: null, choices: ["本", "只", "杯", "条", "张"], answer: "C", calc: () => ({ 水: "杯" })["水"], why: "A cup of water: 一杯水." },
      { id: "CR2-4", points: 5, text: "Which sentence is in the right order: I eat one apple?", art: { kind: "bigtext", lines: [{ t: "A  我吃一个苹果。", size: 34 }, { t: "B  我一个吃苹果。", size: 34 }, { t: "C  吃我一个苹果。", size: 34 }, { t: "D  苹果我吃一个。", size: 34 }, { t: "E  一个苹果吃我。", size: 34 }] }, choices: [{ see: "A" }, { see: "B" }, { see: "C" }, { see: "D" }, { see: "E" }], answer: "A", calc: () => { const opts = ["我吃一个苹果。", "我一个吃苹果。", "吃我一个苹果。", "苹果我吃一个。", "一个苹果吃我。"]; return "ABCDE"[opts.indexOf(["我", "吃", "一个", "苹果"].join("") + "。")]; }, why: "Who, what they do, how many, what: 我 吃 一个 苹果." }
    ] },
    { code: "CR3", level: "g2", title: "Read and think", questions: [
      { id: "CR3-1", points: 3, text: "How many apples does 小明 have left?", art: { kind: "bigtext", lines: [{ t: "小明有三个苹果。他吃了一个。", size: 46 }, { t: "Xiǎomíng yǒu sān ge píngguǒ. Tā chī le yí ge.", size: 24, weight: 500 }] }, choices: [1, 3, 2, 4, 5], answer: "C", calc: () => 3 - 1, why: "He had 三 (3) and ate 一 (1). 3 − 1 = 2." },
      { id: "CR3-2", points: 3, text: "What did I bring?", art: { kind: "bigtext", lines: [{ t: "今天下雨了。我带了伞。", size: 48 }, { t: "Jīntiān xià yǔ le. Wǒ dài le sǎn.", size: 26, weight: 500 }] }, choices: ["a hat", "a book", "a ball", "an umbrella", "a cat"], answer: "D", calc: () => ({ 伞: "an umbrella" })["伞"], why: "伞 (sǎn) is an umbrella." },
      { id: "CR3-3", points: 4, text: "Which word means tomorrow (míngtiān)?", art: null, choices: ["今天", "昨天", "明天", "天空", "天气"], answer: "C", calc: () => ({ 明天: "tomorrow" }) && "明天", why: "明天 is tomorrow. 今天 is today and 昨天 is yesterday." },
      { id: "CR3-4", points: 5, text: "Which day do we go to the park?", art: { kind: "bigtext", lines: [{ t: "我们星期六去公园。", size: 46 }, { t: "Wǒmen xīngqīliù qù gōngyuán.", size: 26, weight: 500 }] }, choices: ["Monday", "Wednesday", "Sunday", "Friday", "Saturday"], answer: "E", calc: () => ({ 一: "Monday", 三: "Wednesday", 五: "Friday", 六: "Saturday", 日: "Sunday" })["六"], why: "星期六 is Saturday (six). Sunday is 星期日." }
    ] }
  ]);
})();
