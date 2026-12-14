# The family scrapbook: plan

**Goal.** A place to learn and share learning as a family, to flip through years from now. The
notebook records what the parent did; the scrapbook adds the children's own voice and the moments
worth keeping, bound by month.

**Who writes.** Joey, Roo (the profiles, never names), the parent, or the whole family. Children
write their own pages with simple prompts; the parent adds pages too (what I learned as a teacher, a
moment to remember). Every page can carry a sticker, and a photo of the work or a drawing made on
the page.

**Prompts.**
- Children: Today I learned… · This was tricky… · I'm proud of… · A question I have… · I want to learn next…
- Parent: What I learned as a teacher… · A moment to remember…
- Family: Something we figured out together…

"I want to learn next" answers the open question in `philosophy.md` about what the child wants.

**How it binds.** Pages are grouped by month, newest first, with the notebook's actions for that
month beside them. Flip a month at a time, or jump by year. A month prints as a page for a binder.

**Where it lives.** On the device: text in local storage (shared with the notebook), photos and
drawings in the browser's image store. Never in the repo. Export writes one file with everything,
photos included, to keep year by year; import merges a file back without duplicates.

**How it grows.** New page kinds are new prompts in `js/notebook.js`. The blind-spot rules read
the scrapbook too: two weeks with no page in a child's own words is flagged.

**Later, if wanted.** A private sync (for example the family database already used for reviews) so
the scrapbook follows the family across devices. Not done without asking.
