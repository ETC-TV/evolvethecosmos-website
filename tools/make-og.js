#!/usr/bin/env node
// Title: Evolve The Cosmos — social share image maker (Open Graph cards)
//
// Renders 1200x630 share cards and a 512x512 logo into og/ with Playwright,
// using the brand fonts in shorts/fonts. Run from the repo root:
//     node tools/make-og.js            # site card, logo, and a card for every issue
// Then run node tools/build-seo.js so pages point at the new issue card.

'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const font = (f) => 'data:font/ttf;base64,' + fs.readFileSync(path.join(ROOT, 'shorts/fonts', f)).toString('base64');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const text = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

const CSS = `
@font-face { font-family: Orb; font-weight: 500; src: url(${font('orb500.ttf')}); }
@font-face { font-family: Orb; font-weight: 700; src: url(${font('orb700.ttf')}); }
@font-face { font-family: Orb; font-weight: 900; src: url(${font('orb900.ttf')}); }
@font-face { font-family: Raj; font-weight: 600; src: url(${font('raj600.ttf')}); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #030308; color: #e8e8f0; font-family: Raj; overflow: hidden; position: relative; }
.grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(0,245,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,.06) 1px, transparent 1px); background-size: 60px 60px; }
.halo { position: absolute; right: -180px; top: -160px; width: 720px; height: 720px; border-radius: 50%; background: radial-gradient(circle, rgba(123,47,255,.35), transparent 65%); }
.halo2 { position: absolute; left: -200px; bottom: -260px; width: 700px; height: 700px; border-radius: 50%; background: radial-gradient(circle, rgba(0,245,255,.18), transparent 65%); }
.wrap { position: absolute; inset: 64px 72px; display: flex; flex-direction: column; }
.kicker { font-family: Orb; font-weight: 700; font-size: 22px; letter-spacing: .22em; color: #00f5ff; }
h1 { font-family: Orb; font-weight: 900; color: #e8e8f0; text-shadow: 0 0 34px rgba(0,245,255,.45); line-height: 1.12; margin-top: 28px; }
p.sub { font-size: 34px; color: #b9b9d2; margin-top: 22px; line-height: 1.25; max-width: 980px; }
.foot { margin-top: auto; display: flex; align-items: center; justify-content: space-between; font-family: Orb; font-weight: 700; font-size: 22px; letter-spacing: .18em; }
.brand { display: flex; align-items: center; gap: 16px; }
.dot { color: #00f5ff; }
.tags span { font-family: Orb; font-size: 15px; letter-spacing: .14em; padding: 6px 12px; border-radius: 5px; margin-left: 10px; }
.d { background: rgba(52,211,153,.15); color: #6ee7b7; } .t { background: rgba(251,191,36,.15); color: #fcd34d; }
.r { background: rgba(56,189,248,.15); color: #7dd3fc; } .u { background: rgba(251,113,133,.15); color: #fda4af; }
`;
const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="48" height="48"><rect width="64" height="64" rx="12" fill="#030308" stroke="rgba(0,245,255,.4)"/><ellipse cx="32" cy="34" rx="24" ry="8" fill="none" stroke="#00f5ff" stroke-width="3"/><circle cx="32" cy="30" r="10" fill="#00f5ff"/></svg>`;

function card({ kicker, title, size, sub }) {
  return `<!DOCTYPE html><html><head><style>${CSS}</style></head><body>
<div class="grid"></div><div class="halo"></div><div class="halo2"></div>
<div class="wrap">
  <div class="kicker">${esc(kicker)}</div>
  <h1 style="font-size:${size}px">${esc(title)}</h1>
  ${sub ? `<p class="sub">${esc(sub)}</p>` : ''}
  <div class="foot">
    <div class="brand">${LOGO}<span>EVOLVE<span class="dot">·</span>THE<span class="dot">·</span>COSMOS</span></div>
    <div class="tags"><span class="d">DOCUMENTED</span><span class="t">TESTIMONY</span><span class="r">REPORTED</span><span class="u">UNVERIFIED</span></div>
  </div>
</div></body></html>`;
}

(async () => {
  fs.mkdirSync(path.join(ROOT, 'og'), { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const shot = async (html, out, clip) => {
    await page.setContent(html);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(ROOT, out), clip });
    console.log('wrote', out);
  };

  await shot(card({
    kicker: 'UAP RESEARCH DESK · WEEKLY',
    title: 'UAP news, minus the noise.',
    size: 76,
    sub: 'Every claim linked to its primary source and rated for evidence strength.'
  }), 'og/uap-research-desk.png');

  for (const num of fs.readdirSync(path.join(ROOT, 'briefs')).filter((n) => /^\d{3}$/.test(n)).sort()) {
    const html = fs.readFileSync(path.join(ROOT, 'briefs', num, 'index.html'), 'utf8');
    const h1 = text((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '');
    const date = ((html.match(/ISSUE\s+\d+\s*·\s*([A-Z]+\s+\d{1,2},\s*\d{4})/) || [])[1] || '');
    await shot(card({
      kicker: `UAP RESEARCH DESK · ISSUE ${num}${date ? ' · ' + date : ''}`,
      title: h1,
      size: h1.length > 70 ? 54 : 62,
      sub: 'Sourced and rated for evidence strength. Analysis, not hype.'
    }), `og/issue-${num}.png`);
  }

  // Square logo for structured data (publisher.logo)
  await page.setViewportSize({ width: 512, height: 512 });
  await page.setContent(`<html><body style="margin:0;background:#030308">${LOGO.replace('width="48" height="48"', 'width="512" height="512"')}</body></html>`);
  await page.screenshot({ path: path.join(ROOT, 'og/logo.png') });
  console.log('wrote og/logo.png');
  await browser.close();
})();
