// Check the geometry sheets: node tools/check_geometry.js [shape ...] [--shots folder]
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const args = process.argv.slice(2), at = args.indexOf('--shots');
  const shots = at >= 0 ? args.splice(at, 2)[1] : null;
  const all = ['triangle', 'square', 'rectangle', 'circle', 'rhombus', 'parallelogram', 'trapezium', 'pentagon', 'hexagon', 'octagon'];
  const want = args.length ? args : all;
  const url = 'file://' + path.resolve(__dirname, '../prototype/geometry.html');
  const browser = await chromium.launch();
  let bad = 0;
  for (const shape of want) for (const track of ['joey', 'roo']) {
    const page = await browser.newPage({ viewport: { width: 900, height: 1200 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(`${url}?shape=${shape}&track=${track}`);
    await page.waitForTimeout(700);
    const found = await page.evaluate(shape => {
      const out = [];
      if (!GEO.recipes[shape]) return ['no recipe loaded'];
      if (document.querySelectorAll('.page').length !== 2) out.push('not two pages');
      document.querySelectorAll('[data-band]').forEach(g => {
        const [x0, y0, x1, y1] = g.dataset.band.split(' ').map(Number), b = g.getBBox();
        if (b.width && (b.x < x0 - 3 || b.y < y0 - 3 || b.x + b.width > x1 + 3 || b.y + b.height > y1 + 3))
          out.push(`${g.dataset.name} spills: drawn x ${b.x | 0}-${(b.x + b.width) | 0} y ${b.y | 0}-${(b.y + b.height) | 0}, room x ${x0}-${x1} y ${y0}-${y1}`);
      });
      document.querySelectorAll('.page text').forEach(n => { const b = n.getBBox(); if (b.x < 30 || b.x + b.width > 790) out.push(`text too wide: "${n.textContent}"`); });
      if (/NaN|undefined/.test(document.querySelector('main').innerHTML)) out.push('NaN or undefined on the page');
      return out;
    }, shape);
    const problems = errors.concat(found);
    if (problems.length) { bad++; console.log(`FAIL ${shape} ${track}: ${problems.join(' | ')}`); }
    else console.log(`ok ${shape} ${track}: ${await page.textContent('#key')}`);
    if (shots && !errors.length) {
      const pages = await page.$$('.page');
      for (let i = 0; i < pages.length; i++) await pages[i].screenshot({ path: path.join(shots, `${shape}-${track}-${i ? 'back' : 'front'}.png`) });
    }
    await page.close();
  }
  await browser.close();
  process.exit(bad ? 1 : 0);
})();
