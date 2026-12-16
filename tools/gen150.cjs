// Adds 5 solver-verified levels to the end of each of the 6 stages (20 -> 25 per stage = 150 levels). Run once: node tools/gen150.cjs
const fs = require('fs'), path = require('path'), LG = require(path.join(__dirname, '../js/core/logic.js'));
const NAMES = ['Sunny Meadow', 'Crystal Cliffs', 'Spike Valley', 'Portal Peaks', 'Storm Reach', 'Echo Summit'];
let seed = 20261215; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }, ri = (a, b) => a + ((rnd() * (b - a + 1)) | 0), pick = (a) => a[(rnd() * a.length) | 0];
const RANGE = [[9, 12], [11, 14], [12, 15], [13, 16], [14, 17], [14, 18]];
function gen(s) {
  for (let tries = 0; tries < 200000; tries++) {
    const w = ri(s < 2 ? 4 : 5, s < 2 ? 6 : 7), h = ri(s < 2 ? 4 : 5, s < 2 ? 6 : 7), g = Array.from({ length: h }, () => Array.from({ length: w }, () => { const r = rnd(); return r < 0.5 ? 'b' : r < 0.78 ? 'a' : 'c'; }));
    const cells = []; for (let z = 0; z < h; z++) for (let x = 0; x < w; x++) cells.push([x, z]); for (let i = cells.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [cells[i], cells[j]] = [cells[j], cells[i]]; }
    const put = (ch) => { const c = cells.pop(); g[c[1]][c[0]] = ch; return c; };
    put('s'); put('g'); const nc = ri(0, s < 1 ? 1 : 2); for (let i = 0; i < nc; i++) put('e');
    const ns = s === 0 ? ri(0, 2) : ri(1, 4); for (let i = 0; i < ns; i++) put(rnd() < 0.5 ? 'x' : 'y');
    if (s >= 1 && rnd() < 0.55) { const d = ri(1, 4); put(String(d)); put(String(d)); }
    const txt = g.map((r) => r.join(' ')).join('\n'), p = LG.parsePack(txt); if (!p.levels.length) continue; const L = p.levels[0];
    const r = LG.solve(L, 22, 150000); if (!r.path) continue; const par = r.path.length; if (par < RANGE[s][0] || par > RANGE[s][1]) continue;
    const pd = LG.plainDist(L); if (par < pd + 3 && nc === 0) continue; return { txt, par };
  }
  throw new Error('gen failed');
}
const base = fs.readFileSync('/tmp/levels.120.txt', 'utf8').trim().split(/\n\s*\n/), out = [], seen = new Set(base.map((b) => b.split('\n').slice(1).join('\n')));
for (let s = 0; s < 6; s++) {
  for (let k = 0; k < 20; k++) out.push(base[s * 20 + k]);
  for (let k = 21; k <= 25; k++) { let l; do { l = gen(s); } while (seen.has(l.txt)); seen.add(l.txt); out.push('# ' + NAMES[s] + ' ' + k + ' | limit=' + (l.par + 1) + ' | par=' + l.par + '\n' + l.txt); }
}
fs.writeFileSync(path.join(__dirname, '../levels.txt'), out.join('\n\n') + '\n'); console.log('levels', out.length);
