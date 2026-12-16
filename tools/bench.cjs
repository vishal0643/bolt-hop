// Measures GPU/CPU work per frame (software GL = relative proxy) for a small and a max-size board.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 390, height: 780 } });
  const url = process.argv[2] || 'file:///home/claude/bolthop/index.html';
  await p.goto(url); await p.evaluate(() => { BH.save.d.seen.age = true; BH.save.d.seen.tutorial = true; BH.save.persist(); location.reload(); }); await p.waitForTimeout(2500);
  const run = async (label, fn) => { await p.evaluate(fn); await p.waitForTimeout(800);
    const r = await p.evaluate(() => { const S = BH.scene, t = []; for (let i = 0; i < 40; i++) { const a = performance.now(); S.ambient(0.016, i * 0.016, false); S.render(); S.renderer.getContext().finish(); t.push(performance.now() - a); } t.sort((a, b) => a - b); const i = S.info(); return { ms: +(t[20]).toFixed(1), calls: i.calls, tris: i.triangles }; });
    console.log(label, JSON.stringify(r)); };
  await run('3 tiles ', () => { BH.game.demoStop(); document.querySelectorAll('.screen').forEach(s => { s.classList.remove('open'); s.hidden = true; }); BH.ui.stack.length = 0; BH.game.startPack(BH.logic.parsePack('s b g').levels, 'custom'); BH.ui.hudMode(true); BH.game.overlay = false; });
  await run('level 13 ', () => { BH.game.start(12); });
  await run('7x7 board', () => { BH.game.startPack(BH.logic.parsePack('s b b b b b b\nb b b b b b b\nb b b b b b b\nb b b b b b b\nb b b b b b b\nb b b b b b b\nb b b b b b g').levels, 'custom'); });
  await b.close();
})();
