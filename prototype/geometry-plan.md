# Geometry: plan for the ten sheets (draft for review)

All ten sheets are drafted in `geometry.html` (one recipe per shape in `geometry/shapes/`). Where a sheet differs from the table below, the sheet is the newer version. The five extras and the review sheet are not built.

## The same seven tasks on every sheet

1. Find it at home and draw it.
2. Trace, then draw your own.
3. Draw the mirror half.
4. Draw every mirror line.
5. Move it on a grid.
6. Count the shapes, and find lines that never meet or make a square corner.
7. Make something solid (or tile with it).

Few words, same tasks for Joey and Roo, harder numbers for Roo. Shape path at the bottom.

## The nine other shapes

| # | Shape | Find at home | Mirror lines | Parallel pairs | Grid move | Tile or solid | The new idea |
|---|---|---|---|---|---|---|---|
| 2 | Square | window pane, cracker | 4 | 2 | slide, then flip | tiles; net of a cube | square corners |
| 3 | Rectangle | door, book | 2 (diagonals are not mirror lines) | 2 | quarter turn | tiles like bricks; net of a box | a square is a special rectangle |
| 4 | Circle | coin, plate | too many to count | none | find the centre by coordinates | leaves gaps; rolls into a can or cone | no sides, one centre |
| 5 | Rhombus | kite, playing-card diamond | 2 | 2 | flip | three make a picture of a cube | all sides equal, corners need not be |
| 6 | Parallelogram | a box pushed sideways | 0 | 2 | half turn | tiles; cut one end off to make a rectangle | turning can match when a mirror does not |
| 7 | Trapezium | bucket, lampshade (side view) | 0 or 1 | 1 | flip | two make a parallelogram | one pair only |
| 8 | Pentagon | a house drawn with a roof, football patch | 5 (regular) | 0 (regular) | corners by coordinates | does not tile: see the gap | some shapes leave gaps |
| 9 | Hexagon | honeycomb, pencil end | 6 (regular) | 3 | slide along a pattern | tiles; six triangles make one | links back to sheet 1 |
| 10 | Octagon | stop sign | 8 (regular) | 4 | draw it by cutting the corners off a square | needs small squares to fill the gaps | many sides start to look round |

## Count puzzle (task 6), easy / harder

- Square: 2 by 2 grid (5 squares) / 3 by 3 (14).
- Rectangle: strip of 3 (6 rectangles) / 2 by 2 block (9).
- Other shapes: set when built, and counted by the script, not typed by hand.

## Order and pace

- Week 1: sheets 1 to 5. Week 2: sheets 6 to 10.
- Five extras, printed only if wanted, one per idea: mirrors, parallel and square corners, tiling and nets, grid moves, solids.
- One review sheet, separate, after sheet 10. It ends with a puzzle using two or three shapes.

## Building it

One layout (`geometry/engine.js`), one short recipe per shape, so a change to the layout changes all ten. `node tools/check_geometry.js` checks that everything stays in its place and prints the answer keys. Format: `geometry/README.md`.
