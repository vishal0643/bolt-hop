// 1) levels/levels.js  <- levels.txt (built-in copy used on double-click/offline)  2) dist/bolthop.html single file (logo.png embedded if present)
const fs = require('fs'), path = require('path'); const root = path.join(__dirname, '..');
const txt = fs.readFileSync(path.join(root, 'levels.txt'), 'utf8').replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
fs.mkdirSync(path.join(root, 'levels'), { recursive: true });
fs.writeFileSync(path.join(root, 'levels/levels.js'), '/* generated from levels.txt by tools/build.cjs - edit levels.txt, not this file */\n(window.BH = window.BH || {}).levelText = `' + txt + '`;\n');
let h = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
h = h.replace(/<link rel="stylesheet" href="([^"]+)">/, (m, f) => '<style>' + fs.readFileSync(path.join(root, f), 'utf8') + '</style>');
h = h.replace(/<script src="([^"]+)"><\/script>/g, (m, f) => '<script>' + fs.readFileSync(path.join(root, f), 'utf8').replace(/<\/script/gi, '<\\/script') + '</script>');
// Assets/ -> embedded into the single file (icons first shrunk to 256px with python PIL when available; logo/loading kept but capped at 1280px)
const AD = path.join(root, 'Assets'), emb = {}; const cp = require('child_process');
function pack(fp, max) { try { const out = cp.execFileSync('python3', ['-c', 'import sys,io,base64\nfrom PIL import Image\nim=Image.open(sys.argv[1]).convert("RGBA");im.thumbnail((int(sys.argv[2]),int(sys.argv[2])));b=io.BytesIO();im.save(b,"PNG",optimize=True);sys.stdout.write(base64.b64encode(b.getvalue()).decode())', fp, String(max)], { encoding: 'utf8', maxBuffer: 1 << 28 }); if (out) return 'data:image/png;base64,' + out; } catch (e) {} return 'data:image/png;base64,' + fs.readFileSync(fp).toString('base64'); }
if (fs.existsSync(AD)) { for (const f of fs.readdirSync(AD)) { if (!/\.png$/i.test(f) || /sheet/i.test(f)) continue; const big = /^(logo|loading)\.png$/i.test(f); emb[f] = pack(path.join(AD, f), big ? 1280 : 256); }
  const lg = emb['Logo.png'], ld = emb['Loading.png']; if (ld) h = h.split('url("Assets/Loading.png")').join('url("' + ld + '")').split("im.src='Assets/Loading.png'").join("im.src='" + ld + "'");
  delete emb['Loading.png']; h = h.replace('<div id="app">', '<script>window.__EMB=' + JSON.stringify(emb) + ';</script><div id="app">'); }
else console.log('note: Assets/ not found (optional)');
fs.mkdirSync(path.join(root, 'dist'), { recursive: true }); fs.writeFileSync(path.join(root, 'dist/bolthop.html'), h); console.log('levels.js ok; single file', (h.length / 1024) | 0, 'KB');
