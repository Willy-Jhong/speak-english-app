// Draws the app icons from the brand mark (needs Playwright with Chromium: `node tools/icons.js`).
// The mark: an ink tile, a speech bubble in signal orange (one squared corner, like the app's chat bubbles) holding a play triangle,
// and two subtitle bars under it (white English line, yellow Chinese line).
const { chromium } = require('playwright');
const path = require('path');
const OUT = path.join(__dirname, '..', 'icons');
const mark = (scale, round) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="${round ? 14 : 0}" fill="#0D1420"/>
  <g transform="translate(32 32) scale(${scale}) translate(-32 -31.75)">
    <path d="M17.5 13h29a6.5 6.5 0 0 1 6.5 6.5v18a1.5 1.5 0 0 1-1.5 1.5h-34a6.5 6.5 0 0 1-6.5-6.5v-13a6.5 6.5 0 0 1 6.5-6.5z" fill="#FF6A1F"/>
    <path d="M27.5 19.8v12.4l11-6.2z" fill="#0D1420"/>
    <rect x="11" y="45" width="27" height="5.5" rx="2.75" fill="#F4F6F9"/>
    <rect x="42" y="45" width="11" height="5.5" rx="2.75" fill="#FFD84A"/>
  </g></svg>`;
// [file, pixels, content scale, rounded corners]: maskable keeps the mark inside the 80% safe circle; iOS masks the square itself
const JOBS = [['icon-512.png', 512, 1, true], ['icon-192.png', 192, 1, true], ['icon-maskable-512.png', 512, .8, false], ['icon-180.png', 180, .92, false]];
(async () => {
  const b = await chromium.launch();
  for (const [file, px, scale, round] of JOBS) {
    const p = await b.newPage({ viewport: { width: px, height: px }, deviceScaleFactor: 1 });
    await p.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${px}px;height:${px}px}</style>${mark(scale, round)}`);
    await p.screenshot({ path: path.join(OUT, file), omitBackground: true });
    await p.close(); console.log(file, px);
  }
  await b.close();
})();
