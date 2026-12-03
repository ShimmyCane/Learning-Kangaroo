/* Learning Kangaroo: Chinese and grammar, the four higher tiers (simplified characters). Same format as data/questions.js.
   CW = Wallaby (grade 3), CF = Flyer (grade 4), CB = Boomer (grade 5), CU = Euro (grade 6): ten worksheets each.
   Prompts mix English and Chinese; pinyin is given at Wallaby and Flyer and mostly dropped at Boomer and Euro.
   Our own questions, Kangaroo format. calc states the answer for facts of language and computes it for counting. */
window.LKG_SHEETS = (window.LKG_SHEETS || []).concat([
  { code: "CW1", level: "g3", title: "Mixed set 1", questions: [
    { id: "CW1-1", points: 3, text: "What does 马 (mǎ) mean?", art: null, choices: ["horse", "bird", "nose", "blue", "rain"], answer: "A", calc: () => "horse", why: "马 (mǎ) means horse." },
    { id: "CW1-2", points: 3, text: "“大”的反义词是什么？ Which is the opposite of 大?", art: null, choices: ["远", "少", "上", "黑", "小"], answer: "E", calc: () => "小", why: "大 and 小 are opposites." },
    { id: "CW1-3", points: 4, text: "What does 电话 (diànhuà) mean?", art: null, choices: ["phone", "student", "melon", "milk", "computer"], answer: "A", calc: () => "phone", why: "电话 (diànhuà) means phone." },
    { id: "CW1-4", points: 5, text: "我家有几口人？ How many people?", art: {"kind": "bigtext", "lines": [{"t": "我家有四口人：爸爸、妈妈、哥哥和", "size": 36, "weight": 700}, {"t": "我。", "size": 36, "weight": 700}, {"t": "Wǒ jiā yǒu sì kǒu rén: bàba, māma, gēge hé wǒ.", "size": 20, "weight": 500}]}, choices: [6, 3, 5, 4, 2], answer: "D", calc: () => 4, why: "爸爸、妈妈、哥哥和我: 四口人." }
  ] },
  { code: "CW2", level: "g3", title: "Mixed set 2", questions: [
    { id: "CW2-1", points: 3, text: "What does 鱼 (yú) mean?", art: null, choices: ["fish", "door", "pen", "tree", "head"], answer: "A", calc: () => "fish", why: "鱼 (yú) means fish." },
    { id: "CW2-2", points: 3, text: "“多”的反义词是什么？ Which is the opposite of 多?", art: null, choices: ["白", "少", "新", "矮", "下"], answer: "B", calc: () => "少", why: "多 and 少 are opposites." },
    { id: "CW2-3", points: 4, text: "What does 电视 (diànshì) mean?", art: null, choices: ["milk", "apple", "melon", "TV", "phone"], answer: "D", calc: () => "TV", why: "电视 (diànshì) means TV." },
    { id: "CW2-4", points: 5, text: "A gēge (哥哥) is a…", art: {"kind": "bigtext", "lines": [{"t": "我家有四口人：爸爸、妈妈、哥哥和", "size": 36, "weight": 700}, {"t": "我。", "size": 36, "weight": 700}, {"t": "Wǒ jiā yǒu sì kǒu rén: bàba, māma, gēge hé wǒ.", "size": 20, "weight": 500}]}, choices: ["grandpa", "sister", "brother", "baby", "dad"], answer: "C", calc: () => "brother", why: "哥哥 means older brother." }
  ] },
  { code: "CW3", level: "g3", title: "Mixed set 3", questions: [
    { id: "CW3-1", points: 3, text: "What does 花 (huā) mean?", art: null, choices: ["foot", "book", "bird", "door", "flower"], answer: "E", calc: () => "flower", why: "花 (huā) means flower." },
    { id: "CW3-2", points: 3, text: "“高”的反义词是什么？ Which is the opposite of 高?", art: null, choices: ["热", "上", "大", "黑", "矮"], answer: "E", calc: () => "矮", why: "高 and 矮 are opposites." },
    { id: "CW3-3", points: 4, text: "What does 医生 (yīshēng) mean?", art: null, choices: ["computer", "egg", "bread", "teacher", "doctor"], answer: "E", calc: () => "doctor", why: "医生 (yīshēng) means doctor." },
    { id: "CW3-4", points: 5, text: "今天星期几？ Which day is today?", art: {"kind": "bigtext", "lines": [{"t": "今天是星期三。下午我们去公园玩，", "size": 36, "weight": 700}, {"t": "天气很好。", "size": 36, "weight": 700}, {"t": "Jīntiān shì xīngqīsān. Xiàwǔ wǒmen qù gōngyuán wán,", "size": 20, "weight": 500}, {"t": "tiānqì hěn hǎo.", "size": 20, "weight": 500}]}, choices: ["Friday", "Sunday", "Wednesday", "Saturday", "Monday"], answer: "C", calc: () => "Wednesday", why: "星期三 is Wednesday." }
  ] },
  { code: "CW4", level: "g3", title: "Mixed set 4", questions: [
    { id: "CW4-1", points: 3, text: "What does 门 (mén) mean?", art: null, choices: ["rain", "hand", "yellow", "door", "cow"], answer: "D", calc: () => "door", why: "门 (mén) means door." },
    { id: "CW4-2", points: 3, text: "“冷”的反义词是什么？ Which is the opposite of 冷?", art: null, choices: ["白", "热", "近", "矮", "下"], answer: "B", calc: () => "热", why: "冷 and 热 are opposites." },
    { id: "CW4-3", points: 4, text: "What does 西瓜 (xīguā) mean?", art: null, choices: ["apple", "friend", "melon", "train", "teacher"], answer: "C", calc: () => "melon", why: "西瓜 (xīguā) means melon." },
    { id: "CW4-4", points: 5, text: "他们下午去哪儿？ Where do they go?", art: {"kind": "bigtext", "lines": [{"t": "今天是星期三。下午我们去公园玩，", "size": 36, "weight": 700}, {"t": "天气很好。", "size": 36, "weight": 700}, {"t": "Jīntiān shì xīngqīsān. Xiàwǔ wǒmen qù gōngyuán wán,", "size": 20, "weight": 500}, {"t": "tiānqì hěn hǎo.", "size": 20, "weight": 500}]}, choices: ["park", "shop", "home", "school", "zoo"], answer: "A", calc: () => "park", why: "公园 is a park." }
  ] },
  { code: "CW5", level: "g3", title: "Mixed set 5", questions: [
    { id: "CW5-1", points: 3, text: "What does 雨 (yǔ) mean?", art: null, choices: ["door", "blue", "car", "fish", "rain"], answer: "E", calc: () => "rain", why: "雨 (yǔ) means rain." },
    { id: "CW5-2", points: 3, text: "一___书。哪个量词合适？ (a book)", art: null, choices: ["张", "条", "朵", "本", "双"], answer: "D", calc: () => "本", why: "一本书: a book." },
    { id: "CW5-3", points: 4, text: "What does 面包 (miànbāo) mean?", art: null, choices: ["teacher", "bread", "schoolbag", "milk", "phone"], answer: "B", calc: () => "bread", why: "面包 (miànbāo) means bread." },
    { id: "CW5-4", points: 5, text: "小猫喜欢喝什么？ What does the cat like to drink?", art: {"kind": "bigtext", "lines": [{"t": "小猫喜欢喝牛奶。", "size": 36, "weight": 700}, {"t": "它每天早上都喝一杯。", "size": 36, "weight": 700}, {"t": "Xiǎomāo xǐhuan hē niúnǎi. Tā měitiān zǎoshang dōu hē", "size": 20, "weight": 500}, {"t": "yì bēi.", "size": 20, "weight": 500}]}, choices: ["juice", "soup", "milk", "tea", "water"], answer: "C", calc: () => "milk", why: "牛奶 is milk." }
  ] },
  { code: "CW6", level: "g3", title: "Mixed set 6", questions: [
    { id: "CW6-1", points: 3, text: "哪个是“cow”？ Which one means cow (niú)?", art: null, choices: ["书", "马", "牛", "鱼", "星"], answer: "C", calc: () => "牛", why: "牛 (niú) means cow." },
    { id: "CW6-2", points: 3, text: "一___鱼。哪个量词合适？ (a fish)", art: null, choices: ["棵", "张", "双", "条", "只"], answer: "D", calc: () => "条", why: "一条鱼: a fish." },
    { id: "CW6-3", points: 4, text: "What does 电脑 (diànnǎo) mean?", art: null, choices: ["train", "melon", "student", "bread", "computer"], answer: "E", calc: () => "computer", why: "电脑 (diànnǎo) means computer." },
    { id: "CW6-4", points: 5, text: "它什么时候喝？ When does it drink?", art: {"kind": "bigtext", "lines": [{"t": "小猫喜欢喝牛奶。", "size": 36, "weight": 700}, {"t": "它每天早上都喝一杯。", "size": 36, "weight": 700}, {"t": "Xiǎomāo xǐhuan hē niúnǎi. Tā měitiān zǎoshang dōu hē", "size": 20, "weight": 500}, {"t": "yì bēi.", "size": 20, "weight": 500}]}, choices: ["night", "afternoon", "evening", "morning", "noon"], answer: "D", calc: () => "morning", why: "早上 is morning." }
  ] },
  { code: "CW7", level: "g3", title: "Mixed set 7", questions: [
    { id: "CW7-1", points: 3, text: "哪个是“tree”？ Which one means tree (shù)?", art: null, choices: ["星", "笔", "草", "云", "树"], answer: "E", calc: () => "树", why: "树 (shù) means tree." },
    { id: "CW7-2", points: 3, text: "一___水。哪个量词合适？ (a cup of water)", art: null, choices: ["杯", "支", "张", "朵", "棵"], answer: "A", calc: () => "杯", why: "一杯水: a cup of water." },
    { id: "CW7-3", points: 4, text: "What does 书包 (shūbāo) mean?", art: null, choices: ["friend", "schoolbag", "teacher", "egg", "computer"], answer: "B", calc: () => "schoolbag", why: "书包 (shūbāo) means schoolbag." },
    { id: "CW7-4", points: 5, text: "How many blue pens (蓝笔)?", art: {"kind": "bigtext", "lines": [{"t": "小红有三支红笔和两支蓝笔。", "size": 36, "weight": 700}, {"t": "Xiǎohóng yǒu sān zhī hóng bǐ hé liǎng zhī lán bǐ.", "size": 20, "weight": 500}]}, choices: [5, 2, 4, 3, 1], answer: "B", calc: () => 2, why: "两支蓝笔: two blue pens." }
  ] },
  { code: "CW8", level: "g3", title: "Mixed set 8", questions: [
    { id: "CW8-1", points: 3, text: "哪个是“pen”？ Which one means pen (bǐ)?", art: null, choices: ["笔", "黄", "花", "树", "马"], answer: "A", calc: () => "笔", why: "笔 (bǐ) means pen." },
    { id: "CW8-2", points: 3, text: "一___花。哪个量词合适？ (a flower)", art: null, choices: ["辆", "朵", "张", "把", "支"], answer: "B", calc: () => "朵", why: "一朵花: a flower." },
    { id: "CW8-3", points: 4, text: "Which word means train (huǒchē)? 哪个词是“火车”？", art: null, choices: ["汽车", "火车", "老师", "电话", "书包"], answer: "B", calc: () => "火车", why: "火 (fire) + 车 (car) = 火车, a train." },
    { id: "CW8-4", points: 5, text: "How many pens in all? 一共有几支笔？", art: {"kind": "bigtext", "lines": [{"t": "小红有三支红笔和两支蓝笔。", "size": 36, "weight": 700}, {"t": "Xiǎohóng yǒu sān zhī hóng bǐ hé liǎng zhī lán bǐ.", "size": 20, "weight": 500}]}, choices: [5, 4, 2, 6, 3], answer: "A", calc: () => 3 + 2, why: "三 + 两 = 五." }
  ] },
  { code: "CW9", level: "g3", title: "Mixed set 9", questions: [
    { id: "CW9-1", points: 3, text: "哪个是“blue”？ Which one means blue (lán)?", art: null, choices: ["雨", "绿", "蓝", "云", "耳"], answer: "C", calc: () => "蓝", why: "蓝 (lán) means blue." },
    { id: "CW9-2", points: 3, text: "一___车。哪个量词合适？ (a car)", art: null, choices: ["辆", "张", "杯", "支", "条"], answer: "A", calc: () => "辆", why: "一辆车: a car." },
    { id: "CW9-3", points: 4, text: "Which word means teacher (lǎoshī)? 哪个词是“老师”？", art: null, choices: ["朋友", "学生", "同学", "医生", "老师"], answer: "E", calc: () => "老师", why: "老师 is teacher. 学生 is student." },
    { id: "CW9-4", points: 5, text: "我___妈妈一起去商店。", art: null, choices: ["的", "呢", "了", "和", "吗"], answer: "D", calc: () => "和", why: "和 means and / with." }
  ] },
  { code: "CW10", level: "g3", title: "Mixed set 10", questions: [
    { id: "CW10-1", points: 3, text: "哪个是“hand”？ Which one means hand (shǒu)?", art: null, choices: ["门", "笔", "耳", "手", "星"], answer: "D", calc: () => "手", why: "手 (shǒu) means hand." },
    { id: "CW10-2", points: 3, text: "一___鞋。哪个量词合适？ (a pair of shoes)", art: null, choices: ["双", "棵", "支", "只", "本"], answer: "A", calc: () => "双", why: "一双鞋: a pair of shoes." },
    { id: "CW10-3", points: 4, text: "Which one is “apple”? 哪个词是“苹果”？ (píngguǒ)", art: null, choices: ["西瓜", "苹果", "鸡蛋", "面包", "牛奶"], answer: "B", calc: () => "苹果", why: "苹果 (píngguǒ) is apple." },
    { id: "CW10-4", points: 5, text: "你是中国人___？", art: null, choices: ["和", "吗", "在", "了", "的"], answer: "B", calc: () => "吗", why: "吗 turns a sentence into a yes/no question." }
  ] },
  { code: "CF1", level: "g4", title: "Mixed set 1", questions: [
    { id: "CF1-1", points: 3, text: "What does 河 (hé) mean?", art: null, choices: ["west", "island", "river", "village", "boat"], answer: "C", calc: () => "river", why: "河 (hé) means river." },
    { id: "CF1-2", points: 3, text: "哪个字有“氵”？ Which has the water radical?", art: null, choices: ["河", "认", "进", "树", "奶"], answer: "A", calc: () => "河", why: "河 has 氵 (water)." },
    { id: "CF1-3", points: 4, text: "他跑___很快。", art: null, choices: ["了", "得", "的", "地", "吗"], answer: "B", calc: () => "得", why: "跑得很快: 得 links a verb to how well it is done." },
    { id: "CF1-4", points: 5, text: "What season is it? 现在是什么季节？", art: {"kind": "bigtext", "lines": [{"t": "春天来了，小草绿了，花也开了。", "size": 30, "weight": 700}, {"t": "小鸟在树上唱歌，孩子们在外面放风筝。", "size": 30, "weight": 700}, {"t": "Chūntiān lái le, xiǎocǎo lǜ le, huā yě kāi le.", "size": 20, "weight": 500}, {"t": "Xiǎoniǎo zài shù shang chànggē, háizimen zài wàimiàn", "size": 20, "weight": 500}, {"t": "fàng fēngzheng.", "size": 20, "weight": 500}]}, choices: ["winter", "summer", "monsoon", "spring", "autumn"], answer: "D", calc: () => "spring", why: "春天 is spring." }
  ] },
  { code: "CF2", level: "g4", title: "Mixed set 2", questions: [
    { id: "CF2-1", points: 3, text: "What does 桥 (qiáo) mean?", art: null, choices: ["summer", "west", "bridge", "lake", "village"], answer: "C", calc: () => "bridge", why: "桥 (qiáo) means bridge." },
    { id: "CF2-2", points: 3, text: "哪个字有“木”？ Which has the tree radical?", art: null, choices: ["林", "好", "她", "妈", "近"], answer: "A", calc: () => "林", why: "林 has 木 (tree)." },
    { id: "CF2-3", points: 4, text: "小鸟快乐___唱歌。", art: null, choices: ["地", "吗", "得", "的", "了"], answer: "A", calc: () => "地", why: "快乐地唱歌: 地 turns a describing word into how." },
    { id: "CF2-4", points: 5, text: "The children fly… 孩子们放什么？", art: {"kind": "bigtext", "lines": [{"t": "春天来了，小草绿了，花也开了。", "size": 30, "weight": 700}, {"t": "小鸟在树上唱歌，孩子们在外面放风筝。", "size": 30, "weight": 700}, {"t": "Chūntiān lái le, xiǎocǎo lǜ le, huā yě kāi le.", "size": 20, "weight": 500}, {"t": "Xiǎoniǎo zài shù shang chànggē, háizimen zài wàimiàn", "size": 20, "weight": 500}, {"t": "fàng fēngzheng.", "size": 20, "weight": 500}]}, choices: ["boats", "planes", "balloons", "kites", "birds"], answer: "D", calc: () => "kites", why: "风筝 (fēngzheng) is a kite." }
  ] },
  { code: "CF3", level: "g4", title: "Mixed set 3", questions: [
    { id: "CF3-1", points: 3, text: "What does 船 (chuán) mean?", art: null, choices: ["boat", "summer", "lake", "bridge", "island"], answer: "A", calc: () => "boat", why: "船 (chuán) means boat." },
    { id: "CF3-2", points: 3, text: "哪个字有“辶”？ Which has the walk radical?", art: null, choices: ["你", "请", "过", "他", "读"], answer: "C", calc: () => "过", why: "过 has 辶 (walk)." },
    { id: "CF3-3", points: 4, text: "这是我___书包。", art: null, choices: ["的", "了", "地", "吗", "得"], answer: "A", calc: () => "的", why: "我的书包: 的 shows who it belongs to." },
    { id: "CF3-4", points: 5, text: "How many pens (笔)?", art: {"kind": "bigtext", "lines": [{"t": "小明的书包里有一本书、两支笔和一个苹果。", "size": 30, "weight": 700}, {"t": "他中午会吃苹果。", "size": 30, "weight": 700}, {"t": "Xiǎomíng de shūbāo li yǒu yì běn shū, liǎng zhī bǐ hé", "size": 20, "weight": 500}, {"t": "yí ge píngguǒ. Tā zhōngwǔ huì chī píngguǒ.", "size": 20, "weight": 500}]}, choices: [1, 3, 4, 2, 5], answer: "D", calc: () => 2, why: "两支笔: two pens." }
  ] },
  { code: "CF4", level: "g4", title: "Mixed set 4", questions: [
    { id: "CF4-1", points: 3, text: "What does 城 (chéng) mean?", art: null, choices: ["lake", "west", "winter", "sea", "city"], answer: "E", calc: () => "city", why: "城 (chéng) means city." },
    { id: "CF4-2", points: 3, text: "一___衣服。哪个量词合适？ (a piece of clothing)", art: null, choices: ["辆", "双", "朵", "杯", "件"], answer: "E", calc: () => "件", why: "一件衣服: a piece of clothing." },
    { id: "CF4-3", points: 4, text: "因为下雨，___我们没去公园。", art: null, choices: ["虽然", "如果", "或者", "但是", "所以"], answer: "E", calc: () => "所以", why: "因为…所以…: because…so…" },
    { id: "CF4-4", points: 5, text: "他什么时候吃苹果？ When does he eat the apple?", art: {"kind": "bigtext", "lines": [{"t": "小明的书包里有一本书、两支笔和一个苹果。", "size": 30, "weight": 700}, {"t": "他中午会吃苹果。", "size": 30, "weight": 700}, {"t": "Xiǎomíng de shūbāo li yǒu yì běn shū, liǎng zhī bǐ hé", "size": 20, "weight": 500}, {"t": "yí ge píngguǒ. Tā zhōngwǔ huì chī píngguǒ.", "size": 20, "weight": 500}]}, choices: ["night", "evening", "noon", "morning", "dawn"], answer: "C", calc: () => "noon", why: "中午 is noon." }
  ] },
  { code: "CF5", level: "g4", title: "Mixed set 5", questions: [
    { id: "CF5-1", points: 3, text: "哪个是“sea”？ Which one means sea (hǎi)?", art: null, choices: ["秋", "海", "船", "村", "路"], answer: "B", calc: () => "海", why: "海 (hǎi) means sea." },
    { id: "CF5-2", points: 3, text: "一___伞。哪个量词合适？ (an umbrella)", art: null, choices: ["位", "条", "朵", "双", "把"], answer: "E", calc: () => "把", why: "一把伞: an umbrella." },
    { id: "CF5-3", points: 4, text: "他比我___。 (taller)", art: null, choices: ["高", "很高", "非常高", "太高", "十分高"], answer: "A", calc: () => "高", why: "With 比 we do not add 很: 他比我高." },
    { id: "CF5-4", points: 5, text: "他们去了哪里？ Where did they go?", art: {"kind": "bigtext", "lines": [{"t": "昨天我和爸爸去海边玩。海水很蓝，", "size": 30, "weight": 700}, {"t": "沙子很软。我们捡了很多贝壳。", "size": 30, "weight": 700}, {"t": "Zuótiān wǒ hé bàba qù hǎibiān wán. Hǎishuǐ hěn lán,", "size": 20, "weight": 500}, {"t": "shāzi hěn ruǎn. Wǒmen jiǎn le hěn duō bèiké.", "size": 20, "weight": 500}]}, choices: ["mountain", "beach", "zoo", "school", "park"], answer: "B", calc: () => "beach", why: "海边 is the seaside." }
  ] },
  { code: "CF6", level: "g4", title: "Mixed set 6", questions: [
    { id: "CF6-1", points: 3, text: "哪个是“village”？ Which one means village (cūn)?", art: null, choices: ["春", "河", "东", "村", "海"], answer: "D", calc: () => "村", why: "村 (cūn) means village." },
    { id: "CF6-2", points: 3, text: "一___笔。哪个量词合适？ (a pen)", art: null, choices: ["支", "张", "朵", "匹", "棵"], answer: "A", calc: () => "支", why: "一支笔: a pen." },
    { id: "CF6-3", points: 4, text: "我___家里看书。", art: null, choices: ["是", "去", "再", "在", "有"], answer: "D", calc: () => "在", why: "在 means at / in. 再 means again." },
    { id: "CF6-4", points: 5, text: "What did they pick up? 他们捡了什么？", art: {"kind": "bigtext", "lines": [{"t": "昨天我和爸爸去海边玩。海水很蓝，", "size": 30, "weight": 700}, {"t": "沙子很软。我们捡了很多贝壳。", "size": 30, "weight": 700}, {"t": "Zuótiān wǒ hé bàba qù hǎibiān wán. Hǎishuǐ hěn lán,", "size": 20, "weight": 500}, {"t": "shāzi hěn ruǎn. Wǒmen jiǎn le hěn duō bèiké.", "size": 20, "weight": 500}]}, choices: ["fish", "sand", "shells", "stones", "crabs"], answer: "C", calc: () => "shells", why: "贝壳 (bèiké) are shells." }
  ] },
  { code: "CF7", level: "g4", title: "Mixed set 7", questions: [
    { id: "CF7-1", points: 3, text: "哪个是“road”？ Which one means road (lù)?", art: null, choices: ["城", "西", "路", "船", "南"], answer: "C", calc: () => "路", why: "路 (lù) means road." },
    { id: "CF7-2", points: 3, text: "“高兴”的反义词是什么？ Which is the opposite of 高兴?", art: null, choices: ["聪明", "难过", "勇敢", "安静", "骄傲"], answer: "B", calc: () => "难过", why: "高兴 and 难过 are opposites." },
    { id: "CF7-3", points: 4, text: "银行的“行”怎么读？ How do we say 行 in 银行?", art: null, choices: ["háng", "hàng", "héng", "xíng", "xìng"], answer: "A", calc: () => "háng", why: "银行 (yínháng) is a bank: 行 is háng." },
    { id: "CF7-4", points: 5, text: "旺旺是什么颜色？ What colour is Wàngwàng?", art: {"kind": "bigtext", "lines": [{"t": "我的小狗叫旺旺。它有一身白毛，喜欢追球。", "size": 30, "weight": 700}, {"t": "每天晚上我带它散步。", "size": 30, "weight": 700}, {"t": "Wǒ de xiǎogǒu jiào Wàngwàng. Tā yǒu yì shēn bái máo,", "size": 20, "weight": 500}, {"t": "xǐhuan zhuī qiú. Měitiān wǎnshang wǒ dài tā sànbù.", "size": 20, "weight": 500}]}, choices: ["brown", "white", "yellow", "grey", "black"], answer: "B", calc: () => "white", why: "白毛: white fur." }
  ] },
  { code: "CF8", level: "g4", title: "Mixed set 8", questions: [
    { id: "CF8-1", points: 3, text: "“左”的反义词是什么？ Which is the opposite of 左?", art: null, choices: ["右", "开", "外", "后", "去"], answer: "A", calc: () => "右", why: "左 and 右 are opposites." },
    { id: "CF8-2", points: 3, text: "“干净”的反义词是什么？ Which is the opposite of 干净?", art: null, choices: ["脏", "容易", "新鲜", "漂亮", "安静"], answer: "A", calc: () => "脏", why: "干净 and 脏 are opposites." },
    { id: "CF8-3", points: 4, text: "长大的“长”怎么读？ How do we say 长 in 长大?", art: null, choices: ["cháng", "zhǎng", "zhàng", "zháng", "chǎng"], answer: "B", calc: () => "zhǎng", why: "长大 (zhǎngdà) means grow up." },
    { id: "CF8-4", points: 5, text: "我什么时候带它散步？ When do I walk it?", art: {"kind": "bigtext", "lines": [{"t": "我的小狗叫旺旺。它有一身白毛，喜欢追球。", "size": 30, "weight": 700}, {"t": "每天晚上我带它散步。", "size": 30, "weight": 700}, {"t": "Wǒ de xiǎogǒu jiào Wàngwàng. Tā yǒu yì shēn bái máo,", "size": 20, "weight": 500}, {"t": "xǐhuan zhuī qiú. Měitiān wǎnshang wǒ dài tā sànbù.", "size": 20, "weight": 500}]}, choices: ["afternoon", "noon", "dawn", "morning", "evening"], answer: "E", calc: () => "evening", why: "晚上 is evening." }
  ] },
  { code: "CF9", level: "g4", title: "Mixed set 9", questions: [
    { id: "CF9-1", points: 3, text: "“里”的反义词是什么？ Which is the opposite of 里?", art: null, choices: ["外", "晚", "去", "来", "关"], answer: "A", calc: () => "外", why: "里 and 外 are opposites." },
    { id: "CF9-2", points: 3, text: "春 → 夏 → 秋 → ？", art: {"kind": "bigtext", "lines": [{"t": "春  →  夏  →  秋  →  ？", "size": 56, "weight": 700}]}, choices: ["雨", "东", "春", "冬", "北"], answer: "D", calc: () => "冬", why: "春夏秋冬: the four seasons in order." },
    { id: "CF9-3", points: 4, text: "妈妈说，___很爱我。 (she)", art: null, choices: ["们", "她", "它", "你", "他"], answer: "B", calc: () => "她", why: "她 is she. 他 is he. 它 is it." },
    { id: "CF9-4", points: 5, text: "哪个词不属于这一组？ 苹果 香蕉 西瓜 书包 橘子", art: {"kind": "bigtext", "lines": [{"t": "苹果  香蕉  西瓜", "size": 44, "weight": 700}, {"t": "书包  橘子", "size": 44, "weight": 700}]}, choices: ["橘子", "苹果", "香蕉", "西瓜", "书包"], answer: "E", calc: () => "书包", why: "The others are fruit; 书包 is a schoolbag." }
  ] },
  { code: "CF10", level: "g4", title: "Mixed set 10", questions: [
    { id: "CF10-1", points: 3, text: "“早”的反义词是什么？ Which is the opposite of 早?", art: null, choices: ["晚", "去", "关", "左", "后"], answer: "A", calc: () => "晚", why: "早 and 晚 are opposites." },
    { id: "CF10-2", points: 3, text: "夏天最热。哪个季节最冷？ Which season is the coldest?", art: null, choices: ["夏", "东", "秋", "春", "冬"], answer: "E", calc: () => "冬", why: "冬 (dōng) is winter." },
    { id: "CF10-3", points: 4, text: "“一心一意”means being…", art: null, choices: ["careless", "focused", "angry", "lazy", "slow"], answer: "B", calc: () => "focused", why: "一心一意: with all your heart." },
    { id: "CF10-4", points: 5, text: "东 → 南 → 西 → ？", art: {"kind": "bigtext", "lines": [{"t": "东  →  南  →  西  →  ？", "size": 56, "weight": 700}]}, choices: ["左", "上", "下", "右", "北"], answer: "E", calc: () => "北", why: "东南西北: east, south, west, north." }
  ] },
  { code: "CB1", level: "g5", title: "Mixed set 1", questions: [
    { id: "CB1-1", points: 3, text: "《静夜思》：“床前明月光”的下一句是？ What comes next?", art: {"kind": "bigtext", "lines": [{"t": "A  白毛浮绿水", "size": 28}, {"t": "B  疑是地上霜", "size": 28}, {"t": "C  锄禾日当午", "size": 28}, {"t": "D  夜来风雨声", "size": 28}, {"t": "E  游子身上衣", "size": 28}]}, choices: [{"see": "A"}, {"see": "B"}, {"see": "C"}, {"see": "D"}, {"see": "E"}], answer: "B", calc: () => { const opts = ["白毛浮绿水", "疑是地上霜", "锄禾日当午", "夜来风雨声", "游子身上衣"]; return "ABCDE"[opts.indexOf("疑是地上霜")]; }, why: "《静夜思》 by 李白: 床前明月光，疑是地上霜。" },
    { id: "CB1-2", points: 3, text: "虽然天很冷，___我们还是去爬山了。", art: null, choices: ["只要", "如果", "因为", "所以", "但是"], answer: "E", calc: () => "但是", why: "虽然…但是…: although…still…" },
    { id: "CB1-3", points: 4, text: "一___风。哪个量词合适？ (a gust of wind)", art: null, choices: ["首", "幅", "粒", "盘", "阵"], answer: "E", calc: () => "阵", why: "一阵风: a gust of wind." },
    { id: "CB1-4", points: 5, text: "爷爷住在哪儿？ Where does Grandpa live?", art: {"kind": "bigtext", "lines": [{"t": "小明的爷爷住在乡下。每年暑假，", "size": 32, "weight": 700}, {"t": "小明都会去看爷爷。", "size": 32, "weight": 700}, {"t": "爷爷带他去河边钓鱼，", "size": 32, "weight": 700}, {"t": "晚上还给他讲故事。", "size": 32, "weight": 700}]}, choices: ["city", "country", "school", "hospital", "park"], answer: "B", calc: () => "country", why: "乡下 is the countryside." }
  ] },
  { code: "CB2", level: "g5", title: "Mixed set 2", questions: [
    { id: "CB2-1", points: 3, text: "《春晓》：“春眠不觉晓”的下一句是？ What comes next?", art: {"kind": "bigtext", "lines": [{"t": "A  谁知盘中餐", "size": 28}, {"t": "B  孤舟蓑笠翁", "size": 28}, {"t": "C  处处闻啼鸟", "size": 28}, {"t": "D  欲穷千里目", "size": 28}, {"t": "E  白日依山尽", "size": 28}]}, choices: [{"see": "A"}, {"see": "B"}, {"see": "C"}, {"see": "D"}, {"see": "E"}], answer: "C", calc: () => { const opts = ["谁知盘中餐", "孤舟蓑笠翁", "处处闻啼鸟", "欲穷千里目", "白日依山尽"]; return "ABCDE"[opts.indexOf("处处闻啼鸟")]; }, why: "《春晓》 by 孟浩然: 春眠不觉晓，处处闻啼鸟。" },
    { id: "CB2-2", points: 3, text: "他不但聪明，___很努力。", art: null, choices: ["如果", "但是", "因为", "而且", "所以"], answer: "D", calc: () => "而且", why: "不但…而且…: not only…but also…" },
    { id: "CB2-3", points: 4, text: "一___画。哪个量词合适？ (a painting)", art: null, choices: ["盏", "堆", "粒", "幅", "群"], answer: "D", calc: () => "幅", why: "一幅画: a painting." },
    { id: "CB2-4", points: 5, text: "爷爷晚上给小明讲什么？ Grandpa tells him…", art: {"kind": "bigtext", "lines": [{"t": "小明的爷爷住在乡下。每年暑假，", "size": 32, "weight": 700}, {"t": "小明都会去看爷爷。", "size": 32, "weight": 700}, {"t": "爷爷带他去河边钓鱼，", "size": 32, "weight": 700}, {"t": "晚上还给他讲故事。", "size": 32, "weight": 700}]}, choices: ["lessons", "news", "poems", "stories", "songs"], answer: "D", calc: () => "stories", why: "故事 is a story." }
  ] },
  { code: "CB3", level: "g5", title: "Mixed set 3", questions: [
    { id: "CB3-1", points: 3, text: "《咏鹅》：“鹅鹅鹅”的下一句是？ What comes next?", art: {"kind": "bigtext", "lines": [{"t": "A  欲穷千里目", "size": 28}, {"t": "B  夜来风雨声", "size": 28}, {"t": "C  孤舟蓑笠翁", "size": 28}, {"t": "D  曲项向天歌", "size": 28}, {"t": "E  红豆生南国", "size": 28}]}, choices: [{"see": "A"}, {"see": "B"}, {"see": "C"}, {"see": "D"}, {"see": "E"}], answer: "D", calc: () => { const opts = ["欲穷千里目", "夜来风雨声", "孤舟蓑笠翁", "曲项向天歌", "红豆生南国"]; return "ABCDE"[opts.indexOf("曲项向天歌")]; }, why: "《咏鹅》 by 骆宾王: 鹅鹅鹅，曲项向天歌。" },
    { id: "CB3-2", points: 3, text: "___你努力，就一定能成功。", art: null, choices: ["但是", "虽然", "只要", "不但", "因为"], answer: "C", calc: () => "只要", why: "只要…就…: as long as…" },
    { id: "CB3-3", points: 4, text: "一___歌。哪个量词合适？ (a song)", art: null, choices: ["阵", "座", "首", "束", "封"], answer: "C", calc: () => "首", why: "一首歌: a song." },
    { id: "CB3-4", points: 5, text: "蜜蜂忙着采什么？ Bees collect…", art: {"kind": "bigtext", "lines": [{"t": "春天，蜜蜂在花丛中飞来飞去，", "size": 32, "weight": 700}, {"t": "忙着采蜜。它们的工作很辛苦，", "size": 32, "weight": 700}, {"t": "所以人们常说“蜜蜂最勤劳”。", "size": 32, "weight": 700}]}, choices: ["honey", "leaves", "wood", "water", "seeds"], answer: "A", calc: () => "honey", why: "采蜜: collect honey." }
  ] },
  { code: "CB4", level: "g5", title: "Mixed set 4", questions: [
    { id: "CB4-1", points: 3, text: "《悯农》：“锄禾日当午”的下一句是？ What comes next?", art: {"kind": "bigtext", "lines": [{"t": "A  白毛浮绿水", "size": 28}, {"t": "B  独钓寒江雪", "size": 28}, {"t": "C  疑是地上霜", "size": 28}, {"t": "D  汗滴禾下土", "size": 28}, {"t": "E  红豆生南国", "size": 28}]}, choices: [{"see": "A"}, {"see": "B"}, {"see": "C"}, {"see": "D"}, {"see": "E"}], answer: "D", calc: () => { const opts = ["白毛浮绿水", "独钓寒江雪", "疑是地上霜", "汗滴禾下土", "红豆生南国"]; return "ABCDE"[opts.indexOf("汗滴禾下土")]; }, why: "《悯农》 by 李绅: 锄禾日当午，汗滴禾下土。" },
    { id: "CB4-2", points: 3, text: "妈妈一边做饭，___唱歌。", art: null, choices: ["如果", "但是", "而且", "所以", "一边"], answer: "E", calc: () => "一边", why: "一边…一边…: while…" },
    { id: "CB4-3", points: 4, text: "一___山。哪个量词合适？ (a mountain)", art: null, choices: ["阵", "束", "座", "粒", "盏"], answer: "C", calc: () => "座", why: "一座山: a mountain." },
    { id: "CB4-4", points: 5, text: "人们说蜜蜂最___？ People say bees are the most…", art: {"kind": "bigtext", "lines": [{"t": "春天，蜜蜂在花丛中飞来飞去，", "size": 32, "weight": 700}, {"t": "忙着采蜜。它们的工作很辛苦，", "size": 32, "weight": 700}, {"t": "所以人们常说“蜜蜂最勤劳”。", "size": 32, "weight": 700}]}, choices: ["quiet", "angry", "big", "diligent", "lazy"], answer: "D", calc: () => "diligent", why: "勤劳 means hardworking." }
  ] },
  { code: "CB5", level: "g5", title: "Mixed set 5", questions: [
    { id: "CB5-1", points: 3, text: "《登鹳雀楼》：“白日依山尽”的下一句是？ What comes next?", art: {"kind": "bigtext", "lines": [{"t": "A  粒粒皆辛苦", "size": 28}, {"t": "B  谁知盘中餐", "size": 28}, {"t": "C  黄河入海流", "size": 28}, {"t": "D  游子身上衣", "size": 28}, {"t": "E  孤舟蓑笠翁", "size": 28}]}, choices: [{"see": "A"}, {"see": "B"}, {"see": "C"}, {"see": "D"}, {"see": "E"}], answer: "C", calc: () => { const opts = ["粒粒皆辛苦", "谁知盘中餐", "黄河入海流", "游子身上衣", "孤舟蓑笠翁"]; return "ABCDE"[opts.indexOf("黄河入海流")]; }, why: "《登鹳雀楼》 by 王之涣: 白日依山尽，黄河入海流。" },
    { id: "CB5-2", points: 3, text: "你___来，我就去。", art: null, choices: ["而且", "虽然", "如果", "但是", "因为"], answer: "C", calc: () => "如果", why: "如果…就…: if…then…" },
    { id: "CB5-3", points: 4, text: "一___灯。哪个量词合适？ (a lamp)", art: null, choices: ["盏", "束", "封", "座", "堆"], answer: "A", calc: () => "盏", why: "一盏灯: a lamp." },
    { id: "CB5-4", points: 5, text: "他们做了什么？ What did they make?", art: {"kind": "bigtext", "lines": [{"t": "星期天，我和妹妹在家做饼干。", "size": 30, "weight": 700}, {"t": "我们先把面粉和鸡蛋放在一起，再放进烤箱。", "size": 30, "weight": 700}, {"t": "半个小时后，家里全是香味。", "size": 30, "weight": 700}]}, choices: ["bread", "dumplings", "cookies", "cake", "noodles"], answer: "C", calc: () => "cookies", why: "饼干 is cookies." }
  ] },
  { code: "CB6", level: "g5", title: "Mixed set 6", questions: [
    { id: "CB6-1", points: 3, text: "“画蛇添足”：drawing a snake and adding legs. It means doing something ___.", art: null, choices: ["unnecessary", "lazy", "quick", "kind", "brave"], answer: "A", calc: () => "unnecessary", why: "画蛇添足: drawing a snake and adding legs. It means doing something unnecessary." },
    { id: "CB6-2", points: 3, text: "Which word means the same as 美丽 (měilì)?", art: null, choices: ["难看", "安静", "漂亮", "干净", "容易"], answer: "C", calc: () => "漂亮", why: "美丽 and 漂亮 both mean beautiful." },
    { id: "CB6-3", points: 4, text: "“爱好”的“好”怎么读？ How do we say 好 in 爱好?", art: null, choices: ["hǎu", "háo", "hào", "hāo", "hǎo"], answer: "C", calc: () => "hào", why: "爱好 (àihào) is a hobby: 好 is hào." },
    { id: "CB6-4", points: 5, text: "烤了多少分钟？ How many minutes in the oven? (半个小时)", art: {"kind": "bigtext", "lines": [{"t": "星期天，我和妹妹在家做饼干。", "size": 30, "weight": 700}, {"t": "我们先把面粉和鸡蛋放在一起，再放进烤箱。", "size": 30, "weight": 700}, {"t": "半个小时后，家里全是香味。", "size": 30, "weight": 700}]}, choices: [30, 45, 20, 60, 10], answer: "A", calc: () => 60 / 2, why: "半个小时 is half an hour: 30 minutes." }
  ] },
  { code: "CB7", level: "g5", title: "Mixed set 7", questions: [
    { id: "CB7-1", points: 3, text: "“守株待兔”：waiting by a stump for a rabbit. It means waiting for ___ instead of working.", art: null, choices: ["food", "luck", "friends", "rain", "night"], answer: "B", calc: () => "luck", why: "守株待兔: waiting by a stump for a rabbit. It means waiting for luck instead of working." },
    { id: "CB7-2", points: 3, text: "Which word means the same as 高兴 (gāoxìng)?", art: null, choices: ["害怕", "安静", "生气", "难过", "快乐"], answer: "E", calc: () => "快乐", why: "高兴 and 快乐 both mean happy." },
    { id: "CB7-3", points: 4, text: "“音乐”的“乐”怎么读？ How do we say 乐 in 音乐?", art: null, choices: ["lè", "yuè", "luè", "yào", "yuē"], answer: "B", calc: () => "yuè", why: "音乐 (yīnyuè) is music: 乐 is yuè. In 快乐 it is lè." },
    { id: "CB7-4", points: 5, text: "小红用什么补书包？ What did she use to mend it?", art: {"kind": "bigtext", "lines": [{"t": "小红的书包破了一个洞。她没有哭，", "size": 32, "weight": 700}, {"t": "而是用针线把洞补好了。", "size": 32, "weight": 700}, {"t": "妈妈夸她是个能干的孩子。", "size": 32, "weight": 700}]}, choices: ["paper", "nail", "tape", "glue", "needle"], answer: "E", calc: () => "needle", why: "针线: needle and thread." }
  ] },
  { code: "CB8", level: "g5", title: "Mixed set 8", questions: [
    { id: "CB8-1", points: 3, text: "“亡羊补牢”：fixing the pen after a sheep is lost. Better late than ___.", art: null, choices: ["lost", "early", "tired", "alone", "never"], answer: "E", calc: () => "never", why: "亡羊补牢: fixing the pen after a sheep is lost. Better late than never." },
    { id: "CB8-2", points: 3, text: "Which word means the same as 认真 (rènzhēn)?", art: null, choices: ["仔细", "懒惰", "吵闹", "胆小", "马虎"], answer: "A", calc: () => "仔细", why: "认真 and 仔细 both mean careful." },
    { id: "CB8-3", points: 4, text: "“重新”的“重”怎么读？ How do we say 重 in 重新?", art: null, choices: ["chōng", "chòng", "chóng", "zhòng", "zhōng"], answer: "C", calc: () => "chóng", why: "重新 (chóngxīn) means anew: 重 is chóng. In 很重 it is zhòng." },
    { id: "CB8-4", points: 5, text: "妈妈觉得小红怎么样？ Mum thinks Xiaohong is…", art: {"kind": "bigtext", "lines": [{"t": "小红的书包破了一个洞。她没有哭，", "size": 32, "weight": 700}, {"t": "而是用针线把洞补好了。", "size": 32, "weight": 700}, {"t": "妈妈夸她是个能干的孩子。", "size": 32, "weight": 700}]}, choices: ["careless", "lazy", "noisy", "capable", "shy"], answer: "D", calc: () => "capable", why: "能干 means capable." }
  ] },
  { code: "CB9", level: "g5", title: "Mixed set 9", questions: [
    { id: "CB9-1", points: 3, text: "“井底之蛙”：a frog in a well. It has a ___ view of the world.", art: null, choices: ["bright", "long", "wide", "high", "narrow"], answer: "E", calc: () => "narrow", why: "井底之蛙: a frog in a well. It has a narrow view of the world." },
    { id: "CB9-2", points: 3, text: "“勇敢”的反义词是什么？ Which is the opposite of 勇敢?", art: null, choices: ["聪明", "漂亮", "胆小", "安静", "高大"], answer: "C", calc: () => "胆小", why: "勇敢 and 胆小 are opposites." },
    { id: "CB9-3", points: 4, text: "“小溪笑着流向远方”用了什么手法？ (figure of speech)", art: null, choices: ["夸张", "对比", "比喻", "排比", "拟人"], answer: "E", calc: () => "拟人", why: "The stream laughs: a thing is given a person's action. 拟人." },
    { id: "CB9-4", points: 5, text: "哪个不是动物？ 老虎 狮子 大象 书桌 熊猫", art: {"kind": "bigtext", "lines": [{"t": "老虎  狮子  大象", "size": 44, "weight": 700}, {"t": "书桌  熊猫", "size": 44, "weight": 700}]}, choices: ["大象", "老虎", "书桌", "熊猫", "狮子"], answer: "C", calc: () => "书桌", why: "The others are animals; 书桌 is a desk." }
  ] },
  { code: "CB10", level: "g5", title: "Mixed set 10", questions: [
    { id: "CB10-1", points: 3, text: "“对牛弹琴”：playing music to a cow. It means ___ effort.", art: null, choices: ["kind", "loud", "proud", "wasted", "quick"], answer: "D", calc: () => "wasted", why: "对牛弹琴: playing music to a cow. It means wasted effort." },
    { id: "CB10-2", points: 3, text: "“热闹”的反义词是什么？ Which is the opposite of 热闹?", art: null, choices: ["漂亮", "干净", "勇敢", "安静", "明亮"], answer: "D", calc: () => "安静", why: "热闹 and 安静 are opposites." },
    { id: "CB10-3", points: 4, text: "“月亮像一个大圆盘”用了什么手法？ (figure of speech)", art: null, choices: ["比喻", "反问", "排比", "夸张", "拟人"], answer: "A", calc: () => "比喻", why: "The moon is compared to a plate with 像: 比喻 (simile)." },
    { id: "CB10-4", points: 5, text: "二，四，六，八，？", art: {"kind": "bigtext", "lines": [{"t": "二，四，六，八，？", "size": 60, "weight": 700}]}, choices: ["十一", "十", "十二", "七", "九"], answer: "B", calc: () => "十", why: "Counting by twos: 二四六八十." }
  ] },
  { code: "CU1", level: "g6", title: "Mixed set 1", questions: [
    { id: "CU1-1", points: 3, text: "《江雪》：“千山鸟飞绝”的下一句是？ What comes next?", art: {"kind": "bigtext", "lines": [{"t": "A  疑是地上霜", "size": 28}, {"t": "B  欲穷千里目", "size": 28}, {"t": "C  举头望明月", "size": 28}, {"t": "D  万径人踪灭", "size": 28}, {"t": "E  慈母手中线", "size": 28}]}, choices: [{"see": "A"}, {"see": "B"}, {"see": "C"}, {"see": "D"}, {"see": "E"}], answer: "D", calc: () => { const opts = ["疑是地上霜", "欲穷千里目", "举头望明月", "万径人踪灭", "慈母手中线"]; return "ABCDE"[opts.indexOf("万径人踪灭")]; }, why: "《江雪》 by 柳宗元: 千山鸟飞绝，万径人踪灭。" },
    { id: "CU1-2", points: 3, text: "“掩耳盗铃”：covering your ears to steal a bell. It means ___ yourself.", art: null, choices: ["helping", "teaching", "praising", "forgetting", "fooling"], answer: "E", calc: () => "fooling", why: "掩耳盗铃: covering your ears to steal a bell. It means fooling yourself." },
    { id: "CU1-3", points: 4, text: "“风儿在唱歌”用了什么手法？ (figure of speech)", art: null, choices: ["拟人", "排比", "夸张", "比喻", "反问"], answer: "A", calc: () => "拟人", why: "The wind sings: 拟人." },
    { id: "CU1-4", points: 5, text: "小猴子在水里看见了什么？ What did it see in the water?", art: {"kind": "bigtext", "lines": [{"t": "有一天，小猴子在河边看见水里有一个月亮。", "size": 30, "weight": 700}, {"t": "它想：“月亮掉进水里了，我要把它捞上来！", "size": 30, "weight": 700}, {"t": "”小猴子伸手去捞，却只捞到一手水。", "size": 30, "weight": 700}]}, choices: ["moon", "sun", "fish", "star", "tree"], answer: "A", calc: () => "moon", why: "月亮 is the moon." }
  ] },
  { code: "CU2", level: "g6", title: "Mixed set 2", questions: [
    { id: "CU2-1", points: 3, text: "《相思》：“红豆生南国”的下一句是？ What comes next?", art: {"kind": "bigtext", "lines": [{"t": "A  谁知盘中餐", "size": 28}, {"t": "B  白日依山尽", "size": 28}, {"t": "C  独钓寒江雪", "size": 28}, {"t": "D  春来发几枝", "size": 28}, {"t": "E  花落知多少", "size": 28}]}, choices: [{"see": "A"}, {"see": "B"}, {"see": "C"}, {"see": "D"}, {"see": "E"}], answer: "D", calc: () => { const opts = ["谁知盘中餐", "白日依山尽", "独钓寒江雪", "春来发几枝", "花落知多少"]; return "ABCDE"[opts.indexOf("春来发几枝")]; }, why: "《相思》 by 王维: 红豆生南国，春来发几枝。" },
    { id: "CU2-2", points: 3, text: "“刻舟求剑”：marking the boat where a sword fell. It warns against refusing to ___.", art: null, choices: ["swim", "hurry", "travel", "change", "share"], answer: "D", calc: () => "change", why: "刻舟求剑: marking the boat where a sword fell. It warns against refusing to change." },
    { id: "CU2-3", points: 4, text: "“我饿得能吃下一头牛”用了什么手法？ (figure of speech)", art: null, choices: ["对比", "排比", "比喻", "拟人", "夸张"], answer: "E", calc: () => "夸张", why: "Eating a whole cow is an exaggeration: 夸张." },
    { id: "CU2-4", points: 5, text: "它为什么没捞到？ It was only a ___.", art: {"kind": "bigtext", "lines": [{"t": "有一天，小猴子在河边看见水里有一个月亮。", "size": 30, "weight": 700}, {"t": "它想：“月亮掉进水里了，我要把它捞上来！", "size": 30, "weight": 700}, {"t": "”小猴子伸手去捞，却只捞到一手水。", "size": 30, "weight": 700}]}, choices: ["lamp", "ball", "stone", "reflection", "cloud"], answer: "D", calc: () => "reflection", why: "The moon was only a reflection in the water." }
  ] },
  { code: "CU3", level: "g6", title: "Mixed set 3", questions: [
    { id: "CU3-1", points: 3, text: "《望庐山瀑布》：“日照香炉生紫烟”的下一句是？ What comes next?", art: {"kind": "bigtext", "lines": [{"t": "A  遥看瀑布挂前川", "size": 26}, {"t": "B  窗含西岭千秋雪", "size": 26}, {"t": "C  门泊东吴万里船", "size": 26}, {"t": "D  两个黄鹂鸣翠柳", "size": 26}, {"t": "E  一行白鹭上青天", "size": 26}]}, choices: [{"see": "A"}, {"see": "B"}, {"see": "C"}, {"see": "D"}, {"see": "E"}], answer: "A", calc: () => { const opts = ["遥看瀑布挂前川", "窗含西岭千秋雪", "门泊东吴万里船", "两个黄鹂鸣翠柳", "一行白鹭上青天"]; return "ABCDE"[opts.indexOf("遥看瀑布挂前川")]; }, why: "《望庐山瀑布》 by 李白: 日照香炉生紫烟，遥看瀑布挂前川。" },
    { id: "CU3-2", points: 3, text: "“狐假虎威”：a fox borrows a tiger's ___.", art: null, choices: ["shoes", "tail", "power", "home", "food"], answer: "C", calc: () => "power", why: "狐假虎威: a fox borrows a tiger's power." },
    { id: "CU3-3", points: 4, text: "“时间像流水一样”用了什么手法？ (figure of speech)", art: null, choices: ["夸张", "排比", "拟人", "反问", "比喻"], answer: "E", calc: () => "比喻", why: "Time is compared to flowing water with 像: 比喻." },
    { id: "CU3-4", points: 5, text: "李老师每天早上做什么？ Teacher Li every morning…", art: {"kind": "bigtext", "lines": [{"t": "李老师常说：“读书要用心。", "size": 32, "weight": 700}, {"t": "”他每天早上都在教室里读书，", "size": 32, "weight": 700}, {"t": "从不迟到。同学们都很尊敬他。", "size": 32, "weight": 700}]}, choices: ["reads", "cooks", "sleeps", "plays", "sings"], answer: "A", calc: () => "reads", why: "读书 means to read." }
  ] },
  { code: "CU4", level: "g6", title: "Mixed set 4", questions: [
    { id: "CU4-1", points: 3, text: "《游子吟》：“慈母手中线”的下一句是？ What comes next?", art: {"kind": "bigtext", "lines": [{"t": "A  游子身上衣", "size": 28}, {"t": "B  更上一层楼", "size": 28}, {"t": "C  粒粒皆辛苦", "size": 28}, {"t": "D  汗滴禾下土", "size": 28}, {"t": "E  愿君多采撷", "size": 28}]}, choices: [{"see": "A"}, {"see": "B"}, {"see": "C"}, {"see": "D"}, {"see": "E"}], answer: "A", calc: () => { const opts = ["游子身上衣", "更上一层楼", "粒粒皆辛苦", "汗滴禾下土", "愿君多采撷"]; return "ABCDE"[opts.indexOf("游子身上衣")]; }, why: "《游子吟》 by 孟郊: 慈母手中线，游子身上衣。" },
    { id: "CU4-2", points: 3, text: "“画龙点睛”：adding the eyes to a painted dragon. It means adding the final ___.", art: null, choices: ["leg", "rope", "touch", "stone", "boat"], answer: "C", calc: () => "touch", why: "画龙点睛: adding the eyes to a painted dragon. It means adding the final touch." },
    { id: "CU4-3", points: 4, text: "“即使明天下雨，我们___去。”", art: null, choices: ["却", "就", "又", "也", "才"], answer: "D", calc: () => "也", why: "即使…也…: even if…still…" },
    { id: "CU4-4", points: 5, text: "同学们觉得李老师怎么样？ The students feel…", art: {"kind": "bigtext", "lines": [{"t": "李老师常说：“读书要用心。", "size": 32, "weight": 700}, {"t": "”他每天早上都在教室里读书，", "size": 32, "weight": 700}, {"t": "从不迟到。同学们都很尊敬他。", "size": 32, "weight": 700}]}, choices: ["anger", "respect", "pity", "fear", "envy"], answer: "B", calc: () => "respect", why: "尊敬 means respect." }
  ] },
  { code: "CU5", level: "g6", title: "Mixed set 5", questions: [
    { id: "CU5-1", points: 3, text: "《绝句》：“两个黄鹂鸣翠柳”的下一句是？ What comes next?", art: {"kind": "bigtext", "lines": [{"t": "A  日照香炉生紫烟", "size": 26}, {"t": "B  飞流直下三千尺", "size": 26}, {"t": "C  遥看瀑布挂前川", "size": 26}, {"t": "D  疑是银河落九天", "size": 26}, {"t": "E  一行白鹭上青天", "size": 26}]}, choices: [{"see": "A"}, {"see": "B"}, {"see": "C"}, {"see": "D"}, {"see": "E"}], answer: "E", calc: () => { const opts = ["日照香炉生紫烟", "飞流直下三千尺", "遥看瀑布挂前川", "疑是银河落九天", "一行白鹭上青天"]; return "ABCDE"[opts.indexOf("一行白鹭上青天")]; }, why: "《绝句》 by 杜甫: 两个黄鹂鸣翠柳，一行白鹭上青天。" },
    { id: "CU5-2", points: 3, text: "“水滴石穿”：dripping water wears through stone. ___ wins in the end.", art: null, choices: ["Patience", "Noise", "Luck", "Anger", "Speed"], answer: "A", calc: () => "Patience", why: "水滴石穿: dripping water wears through stone. Patience wins in the end." },
    { id: "CU5-3", points: 4, text: "“只有认真读书，___能取得好成绩。”", art: null, choices: ["也", "又", "才", "就", "都"], answer: "C", calc: () => "才", why: "只有…才…: only if…then…" },
    { id: "CU5-4", points: 5, text: "渔船什么时候出海？ When do the boats go out?", art: {"kind": "bigtext", "lines": [{"t": "海边的小镇总是很安静。清晨，渔船出海捕鱼；", "size": 28, "weight": 500}, {"t": "傍晚，渔船带着满满的鱼回来。", "size": 28, "weight": 500}, {"t": "孩子们在码头等着爸爸，脸上满是笑容。", "size": 28, "weight": 500}]}, choices: ["noon", "morning", "dusk", "night", "midnight"], answer: "B", calc: () => "morning", why: "清晨 is early morning." }
  ] },
  { code: "CU6", level: "g6", title: "Mixed set 6", questions: [
    { id: "CU6-1", points: 3, text: "《江雪》是谁写的？ Who wrote it?", art: null, choices: ["孟郊", "柳宗元", "骆宾王", "杜甫", "王之涣"], answer: "B", calc: () => "柳宗元", why: "《江雪》 was written by 柳宗元." },
    { id: "CU6-2", points: 3, text: "“胸有成竹”：having bamboo in your chest. It means being ___ about the plan.", art: null, choices: ["lazy", "worried", "silent", "angry", "confident"], answer: "E", calc: () => "confident", why: "胸有成竹: having bamboo in your chest. It means being confident about the plan." },
    { id: "CU6-3", points: 4, text: "“无论刮风还是下雨，他___坚持跑步。”", art: null, choices: ["都", "却", "就", "才", "又"], answer: "A", calc: () => "都", why: "无论…都…: no matter what…" },
    { id: "CU6-4", points: 5, text: "孩子们等着谁？ The children wait for their…", art: {"kind": "bigtext", "lines": [{"t": "海边的小镇总是很安静。清晨，渔船出海捕鱼；", "size": 28, "weight": 500}, {"t": "傍晚，渔船带着满满的鱼回来。", "size": 28, "weight": 500}, {"t": "孩子们在码头等着爸爸，脸上满是笑容。", "size": 28, "weight": 500}]}, choices: ["cats", "friends", "fathers", "mothers", "teachers"], answer: "C", calc: () => "fathers", why: "爸爸 is dad." }
  ] },
  { code: "CU7", level: "g6", title: "Mixed set 7", questions: [
    { id: "CU7-1", points: 3, text: "《相思》是谁写的？ Who wrote it?", art: null, choices: ["柳宗元", "孟浩然", "王维", "李白", "孟郊"], answer: "C", calc: () => "王维", why: "《相思》 was written by 王维." },
    { id: "CU7-2", points: 3, text: "“杯弓蛇影”：a bow's reflection looks like a snake. It means needless ___.", art: null, choices: ["fear", "anger", "joy", "hunger", "pride"], answer: "A", calc: () => "fear", why: "杯弓蛇影: a bow's reflection looks like a snake. It means needless fear." },
    { id: "CU7-3", points: 4, text: "Which word means the same as 勤奋 (qínfèn)?", art: null, choices: ["马虎", "骄傲", "刻苦", "胆小", "懒惰"], answer: "C", calc: () => "刻苦", why: "勤奋 and 刻苦 both mean hardworking." },
    { id: "CU7-4", points: 5, text: "彩虹有几种颜色？ How many colours?", art: {"kind": "bigtext", "lines": [{"t": "雨停了，天边出现了一道彩虹，", "size": 32, "weight": 700}, {"t": "红橙黄绿青蓝紫，美丽极了。", "size": 32, "weight": 700}, {"t": "小明高兴地喊：“妈妈，快来看！”", "size": 32, "weight": 700}]}, choices: [6, 8, 7, 5, 9], answer: "C", calc: () => "红橙黄绿青蓝紫".length, why: "红橙黄绿青蓝紫: seven." }
  ] },
  { code: "CU8", level: "g6", title: "Mixed set 8", questions: [
    { id: "CU8-1", points: 3, text: "《游子吟》是谁写的？ Who wrote it?", art: null, choices: ["李绅", "李白", "孟郊", "柳宗元", "杜甫"], answer: "C", calc: () => "孟郊", why: "《游子吟》 was written by 孟郊." },
    { id: "CU8-2", points: 3, text: "“拔苗助长”：pulling seedlings to help them grow. It means being too ___.", art: null, choices: ["quiet", "careful", "slow", "kind", "hasty"], answer: "E", calc: () => "hasty", why: "拔苗助长: pulling seedlings to help them grow. It means being too hasty." },
    { id: "CU8-3", points: 4, text: "“谦虚”的反义词是什么？ Which is the opposite of 谦虚?", art: null, choices: ["漂亮", "骄傲", "热闹", "聪明", "勤奋"], answer: "B", calc: () => "骄傲", why: "谦虚 and 骄傲 are opposites." },
    { id: "CU8-4", points: 5, text: "小明的心情怎么样？ How does Xiaoming feel?", art: {"kind": "bigtext", "lines": [{"t": "雨停了，天边出现了一道彩虹，", "size": 32, "weight": 700}, {"t": "红橙黄绿青蓝紫，美丽极了。", "size": 32, "weight": 700}, {"t": "小明高兴地喊：“妈妈，快来看！”", "size": 32, "weight": 700}]}, choices: ["bored", "sad", "happy", "scared", "angry"], answer: "C", calc: () => "happy", why: "高兴地喊: he shouts happily." }
  ] },
  { code: "CU9", level: "g6", title: "Mixed set 9", questions: [
    { id: "CU9-1", points: 3, text: "《绝句》是谁写的？ Who wrote it?", art: null, choices: ["李白", "孟浩然", "李绅", "杜甫", "王维"], answer: "D", calc: () => "杜甫", why: "《绝句》 was written by 杜甫." },
    { id: "CU9-2", points: 3, text: "“愚公移山”：an old man moves a mountain. It shows ___.", art: null, choices: ["greed", "fear", "luck", "grit", "pride"], answer: "D", calc: () => "grit", why: "愚公移山: an old man moves a mountain. It shows grit." },
    { id: "CU9-3", points: 4, text: "Which word means the same as 立刻 (lìkè)?", art: null, choices: ["以后", "慢慢", "昨天", "马上", "从前"], answer: "D", calc: () => "马上", why: "立刻 and 马上 both mean at once." },
    { id: "CU9-4", points: 5, text: "一，三，五，七，？", art: {"kind": "bigtext", "lines": [{"t": "一，三，五，七，？", "size": 60, "weight": 700}]}, choices: ["六", "九", "八", "十一", "十"], answer: "B", calc: () => "九", why: "Odd numbers: 一三五七九." }
  ] },
  { code: "CU10", level: "g6", title: "Mixed set 10", questions: [
    { id: "CU10-1", points: 3, text: "《望庐山瀑布》是谁写的？ Who wrote it?", art: null, choices: ["李白", "杜甫", "李绅", "骆宾王", "柳宗元"], answer: "A", calc: () => "李白", why: "《望庐山瀑布》 was written by 李白." },
    { id: "CU10-2", points: 3, text: "“守口如瓶”：keeping your mouth shut like a bottle. It means keeping a ___.", art: null, choices: ["promise", "meal", "secret", "game", "song"], answer: "C", calc: () => "secret", why: "守口如瓶: keeping your mouth shut like a bottle. It means keeping a secret." },
    { id: "CU10-3", points: 4, text: "“增加”的反义词是什么？ Which is the opposite of 增加?", art: null, choices: ["改变", "发现", "复习", "提高", "减少"], answer: "E", calc: () => "减少", why: "增加 and 减少 are opposites." },
    { id: "CU10-4", points: 5, text: "所有的鸟都有羽毛。企鹅是鸟。所以企鹅…", art: null, choices: ["住在树上", "会飞", "有羽毛", "有四条腿", "不是鸟"], answer: "C", calc: () => "有羽毛", why: "If all birds have feathers and a penguin is a bird, it has feathers." }
  ] }
]);
