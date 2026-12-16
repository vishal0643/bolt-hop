/* Synthesized sound effects (Web Audio). No audio files. */
(function (g) {
  const BH = g.BH = g.BH || {};
  let ctx = null, master = null, noise = null, muted = false;
  function setMuted(m) { muted = m; if (master) master.gain.value = m ? 0 : 0.55; }
  function unlock() {
    if (!ctx) { const AC = g.AudioContext || g.webkitAudioContext; if (!AC) return; try { ctx = new AC(); } catch (e) { return; }
      master = ctx.createGain(); master.gain.value = muted ? 0 : 0.55; master.connect(ctx.destination);
      const n = ctx.sampleRate >> 1, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; noise = b; }
    if (ctx.state === 'suspended') ctx.resume();
  }
  function tone(type, f0, f1, dur, vol, delay) {
    if (!ctx || muted) return; const t = ctx.currentTime + (delay || 0), o = ctx.createOscillator(), gn = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(vol, t + 0.012); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(gn); gn.connect(master); o.start(t); o.stop(t + dur + 0.02);
  }
  function hiss(kind, f0, f1, dur, vol, delay) {
    if (!ctx || muted || !noise) return; const t = ctx.currentTime + (delay || 0), s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), gn = ctx.createGain();
    s.buffer = noise; f.type = kind; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dur);
    gn.gain.setValueAtTime(vol, t); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f); f.connect(gn); gn.connect(master); s.start(t, Math.random() * 0.3); s.stop(t + dur + 0.02);
  }
  const N = { C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5, E6: 1318.5, G6: 1568 };
  const sfx = {
    tap() { tone('square', 520, 700, 0.06, 0.1); }, undo() { tone('triangle', 460, 280, 0.09, 0.14); }, deny() { tone('square', 180, 130, 0.12, 0.1); },
    go() { tone('triangle', 400, 800, 0.14, 0.16); tone('triangle', 600, 1200, 0.14, 0.12, 0.07); },
    hop() { tone('sine', 300, 760, 0.17, 0.2); }, land() { tone('sine', 210, 110, 0.09, 0.16); },
    crack() { hiss('highpass', 4200, 1800, 0.09, 0.3); tone('square', 1000, 260, 0.06, 0.07); }, crumble() { hiss('lowpass', 1500, 180, 0.55, 0.45); tone('sawtooth', 130, 45, 0.3, 0.1); },
    core() { tone('sine', 880, 1320, 0.14, 0.16); tone('sine', 1320, 1760, 0.12, 0.12, 0.07); }, tele() { tone('sine', 300, 1200, 0.3, 0.14); tone('triangle', 1200, 300, 0.3, 0.1, 0.16); },
    coin() { tone('square', 988, 988, 0.07, 0.1); tone('square', 1319, 1319, 0.2, 0.1, 0.07); }, power() { tone('triangle', 660, 1320, 0.25, 0.16); tone('sine', 1320, 1980, 0.2, 0.1, 0.1); },
    fall() { tone('sawtooth', 420, 70, 0.6, 0.14); }, hint() { tone('sine', 1200, 1200, 0.12, 0.12); tone('sine', 1600, 1600, 0.16, 0.1, 0.1); },
    star(i) { const f = [N.C6, N.E6, N.G6][i] || N.C6; tone('square', f, f, 0.22, 0.1); tone('triangle', f * 2, f * 2, 0.3, 0.06, 0.02); },
    tick() { tone('square', 1500, 1500, 0.03, 0.05); },
    win() { [N.C5, N.E5, N.G5, N.C6, N.G5, N.C6].forEach((f, i) => tone('square', f, f * 1.003, 0.16, 0.1, i * 0.09)); tone('triangle', N.E6, N.E6, 0.5, 0.12, 0.55); },
    lose() { [392, 349, 311, 262].forEach((f, i) => tone('sawtooth', f, f * 0.96, 0.3, 0.12, i * 0.22)); tone('sine', 110, 60, 0.7, 0.18, 0.7); },
    unlock() { [N.C5, N.E5, N.G5, N.C6, N.E6, N.G6].forEach((f, i) => { tone('square', f, f, 0.14, 0.09, i * 0.07); tone('triangle', f * 2, f * 2, 0.2, 0.05, i * 0.07); }); },
    buy() { tone('square', 1319, 1319, 0.08, 0.1); tone('square', 1760, 1760, 0.08, 0.1, 0.08); tone('square', 2349, 2349, 0.25, 0.1, 0.16); hiss('highpass', 6000, 3000, 0.15, 0.12, 0.16); },
    whoosh() { hiss('bandpass', 400, 2400, 0.22, 0.14); }, pop() { tone('sine', 500, 900, 0.08, 0.14); },
  };
  BH.audio = { unlock, setMuted, sfx };
})(typeof window !== 'undefined' ? window : globalThis);
