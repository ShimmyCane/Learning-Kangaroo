# Geometry sheet recipes

One file per shape in `shapes/`. `engine.js` draws the layout; a recipe fills it. Copy `shapes/triangle.js`.
The plan for each shape is in `../geometry-plan.md`.

`t.roo` is true for Roo (harder numbers), false for Joey. Page is 816 x 1056.

| Field | What it is | Room (x, y) |
|---|---|---|
| `id`, `plural`, `a` | 'square', 'squares', 'a square' | |
| `before` | grown-up note: what to cut out and find at home | not printed |
| `trace.words(t)`, `trace.draw(g,t,h)` | task 2: dotted shapes to trace, a box for their own | 80-778, 318-470 |
| `mirrorHalf(t)` | task 3: dots `[col 0-8, row 0-6]`, open path starting and ending on col 8 | |
| `mirrors(t)` | task 4: 2 items (Joey), 3-4 (Roo): `{name, pts}` in a 120 x 135 cell, or `{name, circle: radius}` | |
| `move(t)` | task 5: `{words, pts, kind:'slide', by:[c,r]}`, `{kind:'flip', at:col}`, `{kind:'turn', deg:90 or 180, about:[c,r]}`, or `{words, draw(g,t,h,P,u), key}`; grid is 18 x 7 squares, `P([c,r])` gives page x,y, `u` is one square | grid |
| `count.words(t)`, `count.draw(g,t,h)` | task 6 left puzzle; `draw` returns the answer as text, worked out by code | 80-348, 420-625 (the engine writes "I see:" at 646) |
| `lines.draw(g,t,h)` | task 6 right box: parallel lines or square corners; may return a key line | 356-770, 426-658 |
| `make.words(t)`, `make.draw(g,t,h)`, `make.fill(t)` | task 7: solid or tiling; `draw` may return a key line; `fill` gives `{lead, blanks:[...]}` or `{}` | draw 80-778, 716-878 |

Words must fit one line: task titles under about 55 characters. Lines inside the right box of task 6 under about 38.

Helpers in `h`: `line(g,x1,y1,x2,y2,opts)`, `poly(g,pts,opts)` (opts: `width`, `dash`, `fill`, `straight`), `circle(g,x,y,r,opts)`,
`text(g,x,y,words,size,attrs)`, `box(g,x,y,w,h)`, `writeLine(g,x,y,label)`, `regular(cx,cy,r,sides,turnRadians)`,
`mirrorCount(pts)`, `parallelPairs(pts)`, `gridPuzzle(g,x,y,cols,rows,w,h,skew)` returns `{squares, all}`,
`hunt(g,{x,y,w,h,target,others,drawTarget(g,cx,cy,r,i),drawOther(g,cx,cy,r,i)})` returns `target`,
`net(g,cx,cy,sixCells,[a,b,c])` draws a cube or box net and returns true if it folds up.

Check: `node tools/check_geometry.js square` (from the repo root; add a folder as a second argument to save screenshots).
