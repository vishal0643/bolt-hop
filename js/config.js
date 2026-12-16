/* Bolt Hop - global config. Edit this file to rename the game, switch platform, point at your Blogger blog, tune prices. */
(function (g) {
  const BH = g.BH = g.BH || {};
    BH.CONFIG = {
    name: 'Bolt Hop',
    version: '2.1',
    levelsUrl: 'levels.txt',                      // read live when hosted (http/https); the built-in copy (levels/levels.js) is used offline or on double-click
    platform: 'web',                              // 'web' | 'crazygames' | 'youtube'  (network features are off unless 'web')
    blogger: { enabled: true, blog: 'https://ai-backlabs.blogspot.com', label: 'bolthop-levels', max: 40 },
    economy: { baseCoins: 10, coinsPerStar: 5, coinPickup: 1, powerPerCore: 1, powerThreeStar: 2, hintPower: 1 },
    season: { id: 'xmas', from: [11, 1], to: [0, 6] },   // [month(0-11), day]  Dec 1 -> Jan 6
    // one entry per stage (20 levels each)
    worlds: [
      { name: 'Sunny Meadow',  sky: ['#4fb2f7', '#8fd6ff', '#e6f7ff'], accent: '#44c957', theme: 'meadow',  robot: 'sprout' },
      { name: 'Crystal Cliffs', sky: ['#6a7cf0', '#a9b7ff', '#e9edff'], accent: '#35c8f0', theme: 'crystal', robot: 'prism' },
      { name: 'Spike Valley',  sky: ['#ff8a4c', '#ffc27a', '#fff0d2'], accent: '#ff6a3d', theme: 'lava',    robot: 'ember' },
      { name: 'Portal Peaks',  sky: ['#9a4fe0', '#d08cff', '#f6e5ff'], accent: '#ff5fd0', theme: 'neon',    robot: 'warp' },
      { name: 'Storm Reach',   sky: ['#3f5fa8', '#7d93c9', '#cfd8ee'], accent: '#ffd23d', theme: 'storm',   robot: 'zap' },
      { name: 'Echo Summit',   sky: ['#f7a63a', '#ffd27a', '#fff4d6'], accent: '#ffc83d', theme: 'gold',    robot: 'echo' },
    ],
    stageSize: 25,
  };
})(typeof window !== 'undefined' ? window : globalThis);

(window.BH).worldOf = (w) => BH.CONFIG.worlds[((w % BH.CONFIG.worlds.length) + BH.CONFIG.worlds.length) % BH.CONFIG.worlds.length];
