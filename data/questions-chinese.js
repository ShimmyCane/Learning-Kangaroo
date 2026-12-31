/* Learning Kangaroo: Chinese and grammar worksheets (simplified characters, with pinyin). Same format as data/questions.js.
   CJ = Chinese, Joey (younger, level k); CR = Chinese, Roo (older, level g2).
   The prompts mix English and Chinese: English is the stronger language, so Joey's prompts are mostly English with Chinese in
   the question or the answers, and Roo's often start in Chinese with the English beside them. Some are all Chinese with pinyin.
   Our own questions, Kangaroo format. Characters: Kip, Bo and Pip. calc works out the answer so the checker can prove the letter. */
(function () {
  const NUM = "一二三四五六七八九十";
  window.LKG_SHEETS = (window.LKG_SHEETS || []).concat([
    { code: "CJ1", level: "k", title: "Count in Chinese", questions: [
      { id: "CJ1-1", points: 3, skill: "count", text: "How many apples? 有几个苹果？ Pick the Chinese number.", art: { kind: "tree", n: 3 }, choices: ["四", "二", "三", "五", "一"], answer: "C", calc: a => NUM[a.art.n - 1], why: "3 apples: 三 (sān)." },
      { id: "CJ1-2", points: 3, skill: "count", text: "How many dots in all? 一共有几个点？", art: { kind: "dice", a: 2, b: 3 }, choices: ["三", "四", "六", "五", "七"], answer: "D", calc: a => NUM[a.art.a + a.art.b - 1], why: "2 dots and 3 dots make 5: 五 (wǔ)." },
      { id: "CJ1-3", points: 4, skill: "sequences", text: "Which number is missing? 缺了哪个数字？", art: { kind: "bigtext", lines: ["一  二  三  ？  五"], size: 80 }, choices: ["六", "四", "七", "二", "九"], answer: "B", calc: () => NUM[NUM.indexOf("三") + 1], why: "一 二 三 四 五: the missing one is 四 (sì)." },
      { id: "CJ1-4", points: 5, skill: "count", text: "Don't count the cupcakes with an X. 没有 X 的有几个？", art: { kind: "cupcakes", n: 5, eaten: 2 }, choices: ["四", "五", "三", "二", "六"], answer: "C", calc: a => NUM[a.art.n - a.art.eaten - 1], why: "5 cupcakes, 2 with an X: 3 are left. 三 (sān)." }
    ] },
    { code: "CJ2", level: "k", title: "First characters", questions: [
      { id: "CJ2-1", points: 3, skill: "letters", text: "哪个是“水”(shuǐ)？ Which one means water?", art: null, choices: ["火", "木", "水", "土", "山"], answer: "C", calc: () => "水", why: "水 looks like a stream with drops: shuǐ." },
      { id: "CJ2-2", points: 3, skill: "letters", text: "Which character is rì (sun)?", art: null, choices: ["月", "日", "田", "目", "白"], answer: "B", calc: () => "日", why: "日 is the sun: rì. 月 is the moon." },
      { id: "CJ2-3", points: 4, skill: "letters", text: "哪个字是“月”(yuè)？ Which one is the moon?", art: null, choices: ["日", "目", "田", "月", "白"], answer: "D", calc: () => "月", why: "月 is the moon: yuè. It looks like a crescent with two lines." },
      { id: "CJ2-4", points: 5, skill: "vocabulary", text: "大 is big, 小 is small, 猫 is a cat. Which one is a big cat?", art: null, choices: ["小猫", "大猫", "小狗", "大狗", "小大"], answer: "B", calc: () => ["大", "猫"].join(""), why: "大 (big) + 猫 (cat) = 大猫, a big cat." }
    ] },
    { code: "CJ3", level: "k", title: "Little words", questions: [
      { id: "CJ3-1", points: 3, skill: "vocabulary", text: "你好 (nǐ hǎo) means…", art: null, choices: ["Sorry", "Hello", "Bye", "Please", "Sleep"], answer: "B", calc: () => ({ 你好: "Hello" })["你好"], why: "你好 means hello." },
      { id: "CJ3-2", points: 3, skill: "vocabulary", text: "谢谢 (xièxie) 是什么意思？", art: null, choices: ["Hello", "Eat", "Sleep", "Thanks", "Run"], answer: "D", calc: () => ({ 谢谢: "Thanks" })["谢谢"], why: "谢谢 means thank you." },
      { id: "CJ3-3", points: 4, skill: "letters", text: "哪个字是“我”(wǒ)？ Which one is I or me?", art: null, choices: ["你", "他", "我", "们", "好"], answer: "C", calc: () => "我", why: "我 is I or me: wǒ. 你 is you and 他 is he." },
      { id: "CJ3-4", points: 5, skill: "sentences", text: "Which one says: I love Mum? (妈妈 is Mum, 爱 is love)", art: null, choices: ["妈妈爱我", "我爱爸爸", "我是妈妈", "我爱妈妈", "我有妈妈"], answer: "D", calc: () => ["我", "爱", "妈妈"].join(""), why: "我 (I) 爱 (love) 妈妈 (Mum). 妈妈爱我 would be: Mum loves me." }
    ] },
    { code: "CR1", level: "g2", title: "Radicals and parts", questions: [
      { id: "CR1-1", points: 3, skill: "letters", text: "哪个字有单人旁“亻”？ Which has the person radical?", art: null, choices: ["河", "花", "他", "吗", "妈"], answer: "C", calc: () => { const r = { 河: "氵", 花: "艹", 他: "亻", 吗: "口", 妈: "女" }; return Object.keys(r).find(c => r[c] === "亻"); }, why: "他 (he) has 亻. 河 has 氵 (water), 花 has 艹 (grass), 吗 has 口 and 妈 has 女." },
      { id: "CR1-2", points: 3, skill: "letters", text: "哪个字有三点水“氵”？ Which has the water radical?", art: null, choices: ["河", "他", "花", "妈", "明"], answer: "A", calc: () => { const r = { 河: "氵", 他: "亻", 花: "艹", 妈: "女", 明: "日" }; return Object.keys(r).find(c => r[c] === "氵"); }, why: "河 (river) has 氵: water." },
      { id: "CR1-3", points: 4, skill: "word-building", text: "日 (sun) + ？ makes 明 (míng, bright).", art: { kind: "bigtext", lines: ["日 + ？ = 明"], size: 100 }, choices: ["木", "水", "月", "火", "山"], answer: "C", calc: () => "月", why: "The sun 日 and the moon 月 together are bright: 明." },
      { id: "CR1-4", points: 5, skill: "letters", text: "林 (lín, woods) has 2 trees 木. 森 (sēn, forest) has how many 木？", art: { kind: "bigtext", lines: ["木 → 林 → 森"], size: 90 }, choices: [2, 4, 3, 5, 6], answer: "C", calc: () => "木木木".length, why: "森 is three 木: 3 trees." }
    ] },
    { code: "CR2", level: "g2", title: "Measure words", questions: [
      { id: "CR2-1", points: 3, skill: "grammar", text: "一___书。哪个量词合适？ (Which measure word fits?)", art: null, choices: ["只", "杯", "本", "条", "张"], answer: "C", calc: () => ({ 书: "本" })["书"], why: "Books use 本: 一本书 (one book)." },
      { id: "CR2-2", points: 3, skill: "grammar", text: "一___猫。哪个量词合适？ (Which measure word fits?)", art: null, choices: ["本", "只", "条", "张", "杯"], answer: "B", calc: () => ({ 猫: "只" })["猫"], why: "Small animals use 只: 一只猫 (one cat)." },
      { id: "CR2-3", points: 4, skill: "grammar", text: "一___水。哪个量词合适？", art: null, choices: ["本", "只", "杯", "条", "张"], answer: "C", calc: () => ({ 水: "杯" })["水"], why: "A cup of water: 一杯水." },
      { id: "CR2-4", points: 5, skill: "sentences", text: "哪句话对？ I eat one apple.", art: { kind: "bigtext", lines: [{ t: "A  我吃一个苹果。", size: 32 }, { t: "B  我一个吃苹果。", size: 32 }, { t: "C  吃我一个苹果。", size: 32 }, { t: "D  苹果我吃一个。", size: 32 }, { t: "E  一个苹果吃我。", size: 32 }] }, choices: [{ see: "A" }, { see: "B" }, { see: "C" }, { see: "D" }, { see: "E" }], answer: "A", calc: () => { const opts = ["我吃一个苹果。", "我一个吃苹果。", "吃我一个苹果。", "苹果我吃一个。", "一个苹果吃我。"]; return "ABCDE"[opts.indexOf(["我", "吃", "一个", "苹果"].join("") + "。")]; }, why: "Who, what they do, how many, what: 我 吃 一个 苹果." }
    ] },
    { code: "CR3", level: "g2", title: "Read and think", questions: [
      { id: "CR3-1", points: 3, skill: "reading", text: "小明的鞋子是什么颜色？ What colour are the shoes?", art: { kind: "bigtext", lines: [{ t: "小明有一个红书包和一双蓝鞋子。", size: 40 }, { t: "Xiǎomíng yǒu yí ge hóng shūbāo hé yì shuāng lán xiézi.", size: 22, weight: 500 }] }, choices: ["red", "green", "blue", "yellow", "black"], answer: "C", calc: () => ({ 红: "red", 蓝: "blue" })["蓝"], why: "蓝 (lán) is blue. The bag is 红, red." },
      { id: "CR3-2", points: 3, skill: "reading", text: "我带了什么？ What did I bring?", art: { kind: "bigtext", lines: [{ t: "今天下雨了。我带了伞。", size: 44 }, { t: "Jīntiān xià yǔ le. Wǒ dài le sǎn.", size: 26, weight: 500 }] }, choices: ["hat", "book", "ball", "umbrella", "cat"], answer: "D", calc: () => ({ 伞: "umbrella" })["伞"], why: "伞 (sǎn) is an umbrella." },
      { id: "CR3-3", points: 4, skill: "vocabulary", text: "Which word means tomorrow (míngtiān)? 哪个词是“明天”？", art: null, choices: ["今天", "昨天", "明天", "天空", "天气"], answer: "C", calc: () => ({ 明天: "tomorrow" }) && "明天", why: "明天 is tomorrow. 今天 is today and 昨天 is yesterday." },
      { id: "CR3-4", points: 5, skill: "reading", text: "我们哪天去公园？ Which day do we go to the park?", art: { kind: "bigtext", lines: [{ t: "我们星期六去公园。", size: 46 }, { t: "Wǒmen xīngqīliù qù gōngyuán.", size: 26, weight: 500 }] }, choices: ["Monday", "Wednesday", "Sunday", "Friday", "Saturday"], answer: "E", calc: () => ({ 一: "Monday", 三: "Wednesday", 五: "Friday", 六: "Saturday", 日: "Sunday" })["六"], why: "星期六 is Saturday (six). Sunday is 星期日." }
    ] }
  ]);
})();
