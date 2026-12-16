/* Robot roster. spec drives the procedural model (see js/game/scene.js). Only the EQUIPPED robot is ever built.
   unlock: {free} | {stage:n} (clear stage n's last level) | price {coins|power} (store) | season (limited-time store item) */
(function (g) {
  const BH = g.BH = g.BH || {};
  const R = (id, name, spec, o) => Object.assign({ id, name, spec: Object.assign({ body: 0xf3f8ff, trim: 0x4aa8ff, visor: 0x16264a, eye: 0x59f3ff, tread: 'tread', hat: 'none' }, spec) }, o);
  const list = [
    R('bolt', 'Bolt', {}, { free: true, tag: 'start' }),
    R('sprout', 'Sprout', { body: 0xc8f58a, trim: 0x3fae4c, eye: 0xfff27a, tread: 'wheel', hat: 'sprout' }, { stage: 1 }),
    R('prism', 'Prism', { body: 0xd2f4ff, trim: 0x7a6cff, eye: 0xff7ae6, hat: 'crystal' }, { stage: 2 }),
    R('ember', 'Ember', { body: 0xffb98a, trim: 0xd9402a, eye: 0xfff06a, hat: 'spikes' }, { stage: 3 }),
    R('warp', 'Warp', { body: 0xeacbff, trim: 0xb13dff, eye: 0xff6bd6, tread: 'hover', hat: 'ring' }, { stage: 4 }),
    R('zap', 'Zap', { body: 0xffec80, trim: 0x34437a, eye: 0xffffff, tread: 'wheel', hat: 'bolt' }, { stage: 5 }),
    R('echo', 'Echo', { body: 0xf7e7a8, trim: 0xd9a21a, eye: 0x7affd6, tread: 'hover', hat: 'crown' }, { stage: 6 }),
    R('nova', 'Nova', { body: 0xffd0ea, trim: 0xff5fa8, eye: 0xffffff, tread: 'wheel', hat: 'propeller' }, { price: { coins: 250 } }),
    R('panda', 'Panda', { body: 0xffffff, trim: 0x2b2b3a, visor: 0x2b2b3a, eye: 0xffffff, hat: 'ears' }, { price: { coins: 400 } }),
    R('cosmo', 'Cosmo', { body: 0xbfe3ff, trim: 0x2f6bff, eye: 0xffe45c, tread: 'hover', hat: 'dome' }, { price: { power: 12 } }),
    R('rex', 'Rex', { body: 0x9cf08b, trim: 0x2d8a3a, eye: 0xff5a5a, hat: 'horns' }, { price: { power: 20 } }),
    R('jingle', 'Jingle', { body: 0xff5a64, trim: 0xffffff, eye: 0xffffff, tread: 'wheel', hat: 'santa', scarf: 0x2fb44f }, { price: { power: 8 }, season: 'xmas' }),
  ];
  const byId = {}; list.forEach((r) => (byId[r.id] = r));
  BH.robots = { list, byId, get: (id) => byId[id] || byId.bolt };
})(typeof window !== 'undefined' ? window : globalThis);
