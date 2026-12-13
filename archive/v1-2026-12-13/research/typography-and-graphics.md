# Typography and graphics for the worksheets

Written 2026-12-03. Why the worksheets look the way they do, and what to try next.
Rule kept: what is in the evidence is marked as such; what is my judgement is marked as judgement.

## What was wrong

The sheets drew words in **Patrick Hand** with **Comic Sans MS** behind it, and the card pictures were made as images from the page drawing. An image made from an SVG cannot load web fonts, so every card fell back to Comic Sans (the "comic" look you saw). The drawing was also made of clean geometric lines, which feel printed, not drawn.

## What the research says (and does not say)

- **The evidence on children's typefaces is thin.** One researcher says typeface choices for beginning readers are "largely hypothetical" because little rigorous research backs them. A University of Reading study of 48 children found no significant difference in reading performance between typefaces. So the choice is mostly about fit and feel, not proven reading gains.
  Sources: [Typography in digital products for kids](https://medium.com/ux-of-edtech/typography-in-digital-products-for-kids-f10ce0588555), [University of Hasselt paper](https://documentserver.uhasselt.be/bitstream/1942/27830/1/268-1082-1-PB.pdf), [Children's book typography (Type Today)](https://type.today/en/journal/childrens_book_typography), [The write type (TES)](https://www.tes.com/news/write-type).
- **Infant letterforms** (a single-storey a and g, as children are taught to write them) are the one design feature school typefaces such as Sassoon and Andika are built on. Sue Walker's caution: very specialised faces may not prepare children for ordinary print.
- **Size and spacing.** Dyslexia guidance (British Dyslexia Association, as reported by secondary sources, not read at the source) gives sans-serif type at 12 pt or larger, about 1.5 line spacing, and a little extra letter spacing. Early-reader material is usually set large. No source gave worksheet-specific numbers.
  Sources: [Dyslexia Scotland, typed formats](https://dyslexiascotland.org.uk/dyslexia-friendly-typed-formats), [Smashing Magazine, dyslexia-friendly mode](https://smashingmagazine.com/2021/11/dyslexia-friendly-mode-website), [Ako Aotearoa style guide](https://ako.ac.nz/assets/Knowledge-centre/ALNACC-Resources/Dyslexia-resources/230907-Dyslexia-Friendly-Style-Guide.pdf).
- **No single "dyslexia-friendly" font exists**; a familiar, clear one is better than an exotic one (Dyslexia Scotland).

## Decisions

| Part | Choice | Why |
|---|---|---|
| Words on the sheets and the site | **Playpen Sans** (TypeTogether, open licence, Google Fonts, eight weights) | A handwriting face made for "annotations, instructions and student notes". It has many alternate letter shapes, so repeated letters look slightly different, like real handwriting. It is not a comic face. |
| Chinese | **LXGW WenKai** (see `chinese-fonts.md`) | A kai (regular-script) face: the shapes of handwriting. |
| Lines | **Sketchy**: every outline is drawn twice, a little off, with a gentle wobble | Pencil outline gone over again. The wobble comes from a fixed seed, so a page always prints the same. |
| Card pictures | The page drawn inline, not an image | So the handwriting fonts show on the cards too. |
| Question text | 27 px on a 850-unit page (about 13 pt at print size) | Larger than the 12 pt guidance; wraps at 33 characters so a line never runs under the points label. |

## Risks and things to test with the kids

- **Playpen Sans has a two-storey a** (judgement, from looking at it). For kindergarten, a single-storey a and g is what they are taught to write. If Joey stumbles on a's, switch the Joey sheets to a single-storey face (Andika is the researched candidate; it is plain, not handwritten).
- **Sketchy lines at print size.** Looks good on screen; print one sheet and check the thin second line (0.45 of the main line) does not fill in.
- **Web fonts need the internet the first time.** The fallback stack is Segoe Print / Bradley Hand / Chalkboard SE, then a plain sans. Never Comic Sans.

## Not evaluated

Other handwriting faces on Google Fonts (Kalam, Gaegu, Schoolbell, Caveat, Architects Daughter, Comic Neue). I did not look at them closely. Adobe's teacher guide recommends Comic Neue for early literacy, which is the "comic" direction you said you do not want.
