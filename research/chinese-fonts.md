# Chinese fonts for the worksheets

Written 2026-12-03.

## The four kinds of Chinese type

| Style | What it is | Used for |
|---|---|---|
| **Kai** 楷体 | Regular script: the shapes of a pen or brush, strokes with curves and an easy rhythm | Children's readers and textbooks; stroke-order guides for beginners |
| **Song / Ming** 宋体 | Squarer, built for printing; thin horizontals, heavy verticals | Newspapers, books |
| **Hei** 黑体 | Sans serif, even weight | Headings, screens |
| **Brush / cursive** | Fast calligraphy; strokes join up | Display only; hard for a learner to read |

For children learning to write, kai is the right model: its shapes are how a hand actually moves. Sources: [Chinese typefaces: Kai, Song, Ming, Hei](https://jealousmarkup.xyz/texts/chinese-typefaces-kai-song-ming-hei), [Chinese calligraphy fonts (LingoAce)](https://www.lingoace.com/blog/chinese-calligraphy-font/), [Kai in typography (Lineto)](https://lineto.com/articles/kleisch). None of these is an education-ministry statement, so "kai for beginners" is a well-supported convention, not an official rule.

## Choice: LXGW WenKai (GB version)

- Open source (SIL Open Font License 1.1), derived from Klee One, a kai face with a hint of Song. Described as handwritten and literary in feel.
- The **GB** build follows mainland standard glyph forms and stroke orders, which is what simplified-Chinese textbooks use. That matters: other builds draw some characters the Taiwan or Japan way.
- Available as a web font on jsDelivr (npm `lxgw-wenkai-webfont`), regular and bold, so nothing is installed.
- Sources: [Fontsource: LXGW WenKai](https://fontsource.org/fonts/lxgw-wenkai/about), [LXGW WenKai GB docs](https://docsearch.algolia.com/mcp/docs/repo/lxgw/lxgwwenkaigb), [webfont package](https://redirect.github.com/chawyehsu/lxgw-wenkai-webfont).

How it is used (`js/kangaroo.js`, `CJK_FONTS`): `'LXGW WenKai', 'Kaiti SC', 'STKaiti', 'KaiTi', 'Noto Sans SC'`. If the web font is not there, the phone or computer's own kai face (Kaiti SC on Apple, KaiTi on Windows) is used; only then a plain sans.

Chinese characters are drawn 40% larger than the English around them, because a character has to hold all its strokes in one square. Pinyin is Playpen Sans, matching the English.

## Other candidates (not tested, judgement from memory)

- **Ma Shan Zheng** (brush, Google Fonts): lovely but too brushy for a learner to read the stroke shapes.
- **ZCOOL KuaiLe** (cute, rounded): playful, but shapes are cartoon, not handwriting.
- **Long Cang / Zhi Mang Xing** (cursive): joined-up strokes; too hard for grade 2.

## Open questions

- Is the Kai look right for the kids, or would a round, friendly sans (Noto Sans SC) be easier to read at kindergarten? Test by printing one Joey sheet each way.
- Pinyin tone marks in Playpen Sans: check ǎ ǐ ǒ ǔ ǚ print clearly at 22 px.
