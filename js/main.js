/* Boot: read levels.txt (live when hosted, built-in copy offline), build scene, open the main menu. */
(function (g) {
  const BH = g.BH; document.title = BH.CONFIG.name; let started = false;
  function start(text) {
    if (started) return; started = true; (BH.icons ? BH.icons.prep() : Promise.resolve()).then(() => boot(text));
  }
  function boot(text) {
 const r = BH.game.loadCampaign(text);
    BH.game.boot(document.getElementById('c'), document.getElementById('app')); BH.game.bindCanvas(document.getElementById('c')); BH.ui.init();
    if (r.errors.length) setTimeout(() => BH.ui.toast('levels.txt: ' + r.errors[0], 'bad'), 600);
    g.__game = BH.game; g.__ui = BH.ui; if (g.__ldone) g.__ldone();
  }
  const url = BH.CONFIG.levelsUrl;
  if (!url || location.protocol === 'file:') return start(BH.levelText);
  const t = setTimeout(() => start(BH.levelText), 3000);
  fetch(url + (url.indexOf('?') < 0 ? '?v=' + Date.now() : ''), { cache: 'no-store' }).then((r) => { if (!r.ok) throw 0; return r.text(); }).then((x) => { clearTimeout(t); start(x.trim() ? x : BH.levelText); }).catch(() => { clearTimeout(t); start(BH.levelText); });
})(window);
