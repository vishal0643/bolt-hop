const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 390, height: 780 } }); const c = await p.context().newCDPSession(p); await c.send('Performance.enable');
  await p.goto('file:///home/claude/bolthop/index.html'); await p.evaluate(() => { BH.save.d.seen.age = true; BH.save.d.seen.tutorial = true; BH.save.persist(); location.reload(); }); await p.waitForTimeout(2500);
  const m = async () => { const r = await c.send('Performance.getMetrics'); const g = (n) => r.metrics.find(x => x.name === n).value; return [g('TaskDuration'), g('Timestamp'), g('JSHeapUsedSize')]; };
  async function meas(label) { const a = await m(); await p.waitForTimeout(5000); const z = await m(); console.log(label, 'cpu%', ((z[0] - a[0]) / (z[1] - a[1]) * 100).toFixed(1), 'heapMB', (z[2] / 1e6).toFixed(1)); }
  await meas('menu(demo) ');
  await p.evaluate(() => { __game.demoStop(); __ui.closeAll && 0; document.querySelectorAll('.screen').forEach(s => { s.classList.remove('open'); s.hidden = true; }); __ui.stack.length = 0; __game.start(12); __ui.hudMode(true); __game.overlay = false; }); await p.waitForTimeout(1500);
  await meas('level idle  ');
  console.log('draw', JSON.stringify(await p.evaluate(() => { const i = BH.scene.info(); return [i.calls, i.triangles]; })));
  await b.close();
})();
