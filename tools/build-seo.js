#!/usr/bin/env node
// Title: Evolve The Cosmos — SEO builder for UAP Research Desk briefs
//
// Run from the repo root after adding or editing an issue:
//     node tools/build-seo.js
// then rebuild CSS:  npx tailwindcss@3 -i src/input.css -o styles.css --minify
//
// What it does (no dependencies, safe to re-run):
//   1. Reads every briefs/NNN/index.html (the issue pages).
//   2. Gives each story <section> a stable id (an anchor) and a "Story page" link.
//   3. Writes one page per story at briefs/NNN/<slug>/index.html with its own
//      title, description, canonical URL, Open Graph tags and NewsArticle data.
//   4. Adds Article + Breadcrumb structured data to each issue page.
//   5. Writes the archive page briefs/index.html and sitemap.xml.
//
// Issue page conventions the builder relies on (keep them in new issues):
//   - <title>, <meta name="description">, and the first <h1> in the article.
//   - A line like "UAP RESEARCH DESK · ISSUE 001 · DECEMBER 14, 2026".
//   - Each story is a <section> whose heading is <h2 class="font-display text-xl mt-3">N. Story title</h2>.

'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://evolvethecosmos.com';
const BRAND = 'Evolve The Cosmos';
const DESK = 'UAP Research Desk';
const DEFAULT_OG = '/og/uap-research-desk.png';

const MONTHS = ['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'];

// ---------- small helpers ----------
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const write = (p, s) => {
  const full = path.join(ROOT, p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  const old = fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : null;
  if (old !== s) { fs.writeFileSync(full, s); console.log('wrote', p); }
};
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const text = (html) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const clip = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:.\s]+$/, '') + '…');
// Keyword slug: drop filler words, keep up to 8 words. A section's existing id always wins,
// so published URLs never change when a title is edited.
const STOP = new Set(['a', 'an', 'the', 'is', 'are', 'its', 'of', 'to', 'in', 'on', 'and', 'again', 'says', 'it', 'for', 'with']);
const slugify = (s) => s.toLowerCase().replace(/['’"“”]/g, '').replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').split('-').filter((w) => w && !STOP.has(w)).slice(0, 8).join('-');
const jsonld = (obj) => '<script type="application/ld+json">\n' + JSON.stringify(obj, null, 2).replace(/</g, '\\u003c') + '\n</script>';
const pick = (html, re) => { const m = html.match(re); return m ? m[1] : ''; };

function isoDate(line) {
  const m = line.match(/([A-Z]+)\s+(\d{1,2}),\s*(\d{4})/);
  if (!m || MONTHS.indexOf(m[1]) < 0) return '';
  return `${m[3]}-${String(MONTHS.indexOf(m[1]) + 1).padStart(2, '0')}-${String(m[2]).padStart(2, '0')}`;
}
function niceDate(iso) {
  const [y, mo, d] = iso.split('-').map(Number);
  const name = MONTHS[mo - 1];
  return name.charAt(0) + name.slice(1).toLowerCase() + ' ' + d + ', ' + y;
}

// Replace the block between two markers, or insert it before `before`.
function upsertBlock(html, name, block, before) {
  const start = `<!-- seo:${name} -->`, end = `<!-- /seo:${name} -->`;
  const full = `${start}\n${block}\n${end}`;
  const re = new RegExp(`${start}[\\s\\S]*?${end}`);
  if (re.test(html)) return html.replace(re, full);
  return html.replace(before, `${full}\n${before}`);
}

const PUBLISHER = {
  '@type': 'Organization',
  name: BRAND,
  url: SITE + '/',
  logo: { '@type': 'ImageObject', url: SITE + '/og/logo.png', width: 512, height: 512 }
};

// ---------- read issues ----------
function loadIssues() {
  const dir = path.join(ROOT, 'briefs');
  return fs.readdirSync(dir)
    .filter((n) => /^\d{3}$/.test(n) && fs.existsSync(path.join(dir, n, 'index.html')))
    .sort()
    .map((num) => {
      const file = `briefs/${num}/index.html`;
      const html = read(file);
      const dateLine = pick(html, /(ISSUE\s+\d+\s*·\s*[A-Z]+\s+\d{1,2},\s*\d{4})/);
      const date = isoDate(dateLine);
      if (!date) throw new Error(`${file}: no "ISSUE NNN · MONTH D, YYYY" line found`);
      const headline = text(pick(html, /<h1[^>]*>([\s\S]*?)<\/h1>/));
      const description = decode(pick(html, /<meta name="description" content="([^"]*)"/));
      const ogImage = fs.existsSync(path.join(ROOT, `og/issue-${num}.png`)) ? `/og/issue-${num}.png` : DEFAULT_OG;
      const stories = [];
      const secRe = /<section(?:\s+id="([^"]*)")?>\s*([\s\S]*?)<\/section>/g;
      let m;
      while ((m = secRe.exec(html))) {
        const body = m[2];
        const h2 = body.match(/<h2 class="font-display text-xl mt-3">\s*(\d+)\.\s*([\s\S]*?)<\/h2>/);
        if (!h2) continue;
        const title = text(h2[2]);
        const slug = m[1] || slugify(title);
        const tags = [...body.matchAll(/<span class="tag ([^"]*)">([\s\S]*?)<\/span>/g)].map((t) => ({ cls: t[1], label: text(t[2]) }));
        const paras = [...body.matchAll(/<p class="mt-2 text-dim">([\s\S]*?)<\/p>/g)].map((p) => p[1]);
        const sources = [...body.matchAll(/<a [^>]*href="(https?:[^"]+)"/g)].map((a) => a[1]);
        stories.push({ n: Number(h2[1]), title, slug, tags, body: body.replace(/\s*<p class="mt-2 text-sm"><a [^>]*data-seo="story-link"[\s\S]*?<\/p>/, '').trim(), summary: text(paras[0] || ''), sources });
      }
      return { num, file, html, date, headline, description, ogImage, stories, url: `${SITE}/briefs/${num}/` };
    });
}

// ---------- shared page chrome ----------
function head({ title, description, url, ogType, ogImage, ogImageAlt, extra = '' }) {
  return `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${attr(description)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<meta property="og:site_name" content="${BRAND}">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:type" content="${ogType}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${attr(ogImageAlt)}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(title)}">
<meta name="twitter:description" content="${attr(description)}">
<meta name="twitter:image" content="${SITE}${ogImage}">
${extra}<link rel="alternate" type="application/rss+xml" title="${DESK}" href="/briefs/feed.xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
<script src="/main.js" defer></script>`;
}

const NAV = `<header class="sticky top-0 z-40 bg-deep/80 backdrop-blur border-b border-cyan-glow/10">
    <nav class="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
      <a href="/" class="font-display font-bold tracking-widest text-sm text-ink">EVOLVE<span class="text-cyan-glow">·</span>THE<span class="text-cyan-glow">·</span>COSMOS</a>
      <div class="flex items-center gap-6">
        <a href="/briefs/" class="hidden sm:inline text-dim text-base hover:text-cyan-glow">All briefs</a>
        <a href="#signup" class="btn btn-ghost !py-2 !px-4 whitespace-nowrap">FREE BRIEF</a>
      </div>
    </nav>
  </header>`;

const SIGNUP = `<section id="signup" class="mt-14">
      <div class="card rounded-xl p-8 md:p-12 text-center">
        <h2 class="font-display font-bold text-3xl">Get the next issue free</h2>
        <p class="mt-3 text-dim">The top UAP stories of the week, rated and sourced. Every Friday.</p>
        <form id="signup-form" class="mt-8 flex flex-col sm:flex-row gap-3" novalidate>
          <label for="email" class="sr-only">Email address</label>
          <input id="email" name="email_address" type="email" required autocomplete="email" placeholder="you@example.com"
                 class="flex-1 bg-deep border border-cyan-glow/30 rounded px-4 py-3 text-ink placeholder-dim focus:border-cyan-glow outline-none">
          <button type="submit" class="btn btn-primary">SUBSCRIBE</button>
        </form>
        <div id="signup-status" role="status" aria-live="polite" class="hidden mt-5 rounded px-4 py-3 text-base"></div>
        <p class="mt-4 text-sm text-dim">By subscribing you agree to our <a href="/privacy-policy" class="underline hover:text-cyan-glow">Privacy Policy</a>.</p>
      </div>
    </section>`;

const DISCLAIMER = `<p class="mt-10 text-sm text-dim border border-dim/30 rounded-lg p-6">The UAP Research Desk publishes research summaries and analysis of public information. It does not claim that any unidentified phenomenon is extraterrestrial, non-human or otherwise explained. Evidence ratings describe the type of source, not whether a claim is true. Always read the primary source before drawing conclusions. Evolve The Cosmos LLC is not affiliated with any government agency.</p>`;

const FOOTER = `<footer class="border-t border-cyan-glow/10">
    <div class="max-w-6xl mx-auto px-5 py-8 flex flex-col md:flex-row gap-4 justify-between text-sm text-dim">
      <p>© <span id="year">2026</span> Evolve The Cosmos LLC</p>
      <div class="flex gap-6">
        <a href="/" class="hover:text-cyan-glow">Home</a>
        <a href="/briefs/" class="hover:text-cyan-glow">All briefs</a>
        <a href="/privacy-policy" class="hover:text-cyan-glow">Privacy Policy</a>
        <a href="/terms" class="hover:text-cyan-glow">Terms</a>
      </div>
    </div>
  </footer>`;

function page({ comment, headHtml, mainHtml }) {
  return `<!DOCTYPE html>
<!--
  Title: ${comment}
  Generated by tools/build-seo.js from the issue page. Edit the issue, then re-run the builder.
-->
<html lang="en">
<head>
${headHtml}
</head>
<body class="font-body text-ink text-lg antialiased">
<canvas id="stars" aria-hidden="true"></canvas>
<div class="grid-bg fixed inset-0 z-0 pointer-events-none" aria-hidden="true"></div>

<div class="relative z-10">
  ${NAV}

  <main class="max-w-4xl mx-auto px-5 py-14">
${mainHtml}

    ${SIGNUP}

    ${DISCLAIMER}
  </main>

  ${FOOTER}
</div>
</body>
</html>
`;
}

function crumbs(items) {
  const html = `<nav aria-label="Breadcrumb" class="text-sm text-dim mb-6"><ol class="flex flex-wrap gap-2">` +
    items.map((it, i) => i < items.length - 1
      ? `<li><a href="${it.path}" class="hover:text-cyan-glow">${esc(it.name)}</a> <span aria-hidden="true">›</span></li>`
      : `<li aria-current="page" class="text-ink">${esc(it.name)}</li>`).join('') + `</ol></nav>`;
  const data = {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: SITE + it.path }))
  };
  return { html, data };
}

// ---------- story pages ----------
function buildStory(issue, s, i) {
  const url = `${issue.url}${s.slug}/`;
  const title = `${s.title} | ${DESK}`;
  const description = clip(s.summary, 158);
  const rating = s.tags.map((t) => t.label).join(' + ');
  const bc = crumbs([
    { name: 'Home', path: '/' },
    { name: 'Briefs', path: '/briefs/' },
    { name: `Issue ${issue.num}`, path: `/briefs/${issue.num}/` },
    { name: s.title, path: `/briefs/${issue.num}/${s.slug}/` }
  ]);
  const prev = issue.stories[i - 1], next = issue.stories[i + 1];
  const article = {
    '@context': 'https://schema.org',
    '@graph': [{
      '@type': 'NewsArticle',
      headline: clip(s.title, 110),
      description,
      datePublished: issue.date,
      dateModified: issue.date,
      url,
      mainEntityOfPage: url,
      image: [SITE + issue.ogImage],
      author: { '@type': 'Organization', name: DESK, url: SITE + '/' },
      publisher: PUBLISHER,
      isPartOf: { '@type': 'CreativeWorkSeries', name: DESK, url: SITE + '/briefs/' },
      articleSection: 'UAP news',
      keywords: ['UAP', 'UFO', rating].filter(Boolean).join(', '),
      citation: s.sources
    }, bc.data]
  };
  const main = `    ${bc.html}
    <article class="card rounded-xl p-6 md:p-10">
      <header class="border-b border-cyan-glow/10 pb-6 mb-8">
        <p class="font-display text-xs tracking-widest text-dim">${DESK.toUpperCase()} · ISSUE ${issue.num} · STORY ${s.n} OF ${issue.stories.length}</p>
        <h1 class="font-display font-bold text-3xl md:text-4xl mt-3 leading-tight">${esc(s.title)}</h1>
        <p class="text-dim mt-3">Published <time datetime="${issue.date}">${niceDate(issue.date)}</time> in <a href="/briefs/${issue.num}/" class="underline hover:text-cyan-glow">Issue ${issue.num}: ${esc(issue.headline)}</a></p>
      </header>
      <section>
        ${s.body.replace(/<h2 class="font-display text-xl mt-3">[\s\S]*?<\/h2>\s*/, '')}
      </section>
      <p class="mt-8 text-base text-dim">Ratings: <span class="text-emerald-300">Documented</span> = an official record or published study. <span class="text-amber-300">Testimony</span> = on-the-record statements by named people. <span class="text-sky-300">Reported</span> = established outlets citing sources we can't check. <span class="text-rose-300">Unverified</span> = social posts, anonymous claims and viral clips. A rating describes the type of source, not whether a claim is true.</p>
      <nav class="mt-10 pt-6 border-t border-cyan-glow/10 grid sm:grid-cols-2 gap-4 text-base" aria-label="More from this issue">
        <div>${prev ? `<span class="text-dim text-sm block">Previous story</span><a href="/briefs/${issue.num}/${prev.slug}/" class="text-ink hover:text-cyan-glow">${esc(prev.title)}</a>` : `<span class="text-dim text-sm block">Full issue</span><a href="/briefs/${issue.num}/" class="text-ink hover:text-cyan-glow">Read all ${issue.stories.length} stories</a>`}</div>
        <div class="sm:text-right">${next ? `<span class="text-dim text-sm block">Next story</span><a href="/briefs/${issue.num}/${next.slug}/" class="text-ink hover:text-cyan-glow">${esc(next.title)}</a>` : `<span class="text-dim text-sm block">Full issue</span><a href="/briefs/${issue.num}/" class="text-ink hover:text-cyan-glow">Read all ${issue.stories.length} stories</a>`}</div>
      </nav>
    </article>`;
  write(`briefs/${issue.num}/${s.slug}/index.html`, page({
    comment: `${DESK} — Issue ${issue.num}, story ${s.n}: ${s.title}`,
    headHtml: head({
      title, description, url, ogType: 'article', ogImage: issue.ogImage,
      ogImageAlt: `${DESK} Issue ${issue.num}`,
      extra: `<meta property="article:published_time" content="${issue.date}">\n<meta property="article:section" content="UAP news">\n${jsonld(article)}\n`
    }),
    mainHtml: main
  }));
  return { url, path: `/briefs/${issue.num}/${s.slug}/` };
}

// ---------- issue page: anchors, story links, structured data ----------
function updateIssue(issue) {
  let html = issue.html;
  for (const s of issue.stories) {
    // anchor id on the section
    const h2re = new RegExp(`<section(?:\\s+id="[^"]*")?>(\\s*<div class="flex flex-wrap items-center gap-3">(?:(?!<section)[\\s\\S])*?<h2 class="font-display text-xl mt-3">\\s*${s.n}\\.)`);
    html = html.replace(h2re, `<section id="${s.slug}">$1`);
    // "Story page" link at the end of the section (once)
    const secRe = new RegExp(`(<section id="${s.slug}">[\\s\\S]*?)(\\s*<p class="mt-2 text-sm"><a [^>]*data-seo="story-link"[\\s\\S]*?<\\/p>)?(\\s*<\\/section>)`);
    html = html.replace(secRe, (_, a, _old, c) => `${a}\n          <p class="mt-2 text-sm"><a data-seo="story-link" class="text-cyan-glow hover:underline" href="/briefs/${issue.num}/${s.slug}/">Story page and share link →</a></p>${c}`);
  }
  const bc = crumbs([
    { name: 'Home', path: '/' },
    { name: 'Briefs', path: '/briefs/' },
    { name: `Issue ${issue.num}`, path: `/briefs/${issue.num}/` }
  ]);
  const data = {
    '@context': 'https://schema.org',
    '@graph': [{
      '@type': 'Article',
      headline: clip(issue.headline, 110),
      description: issue.description,
      datePublished: issue.date,
      dateModified: issue.date,
      url: issue.url,
      mainEntityOfPage: issue.url,
      image: [SITE + issue.ogImage],
      author: { '@type': 'Organization', name: DESK, url: SITE + '/' },
      publisher: PUBLISHER,
      isPartOf: { '@type': 'CreativeWorkSeries', name: DESK, url: SITE + '/briefs/' },
      hasPart: issue.stories.map((s) => ({ '@type': 'NewsArticle', headline: clip(s.title, 110), url: `${issue.url}${s.slug}/` }))
    }, bc.data]
  };
  const ogImageTags = [
    '<meta property="og:site_name" content="Evolve The Cosmos">',
    `<meta property="og:image" content="${SITE}${issue.ogImage}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="article:published_time" content="${issue.date}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:image" content="${SITE}${issue.ogImage}">`,
    `<link rel="alternate" type="application/rss+xml" title="${DESK}" href="/briefs/feed.xml">`,
    jsonld(data)
  ].join('\n');
  // "All briefs" link in the footer (once)
  if (!html.includes('<a href="/briefs/" class="hover:text-cyan-glow">All briefs</a>')) {
    html = html.replace(/(<div class="flex gap-6">\s*<a href="\/" class="hover:text-cyan-glow">Home<\/a>)/, '$1\n        <a href="/briefs/" class="hover:text-cyan-glow">All briefs</a>');
  }
  html = upsertBlock(html, 'meta', ogImageTags, '<link rel="preconnect" href="https://fonts.googleapis.com">');
  html = upsertBlock(html, 'breadcrumb', '    ' + bc.html, '    <article class="card rounded-xl p-6 md:p-10">');
  // "All briefs" link in the issue page nav (once)
  if (!html.includes('href="/briefs/" class="hidden sm:inline')) {
    html = html.replace(
      /(<a href="\/" class="font-display font-bold tracking-widest text-sm text-ink">[\s\S]*?<\/a>)\s*\n(\s*)<a href="#signup" class="btn btn-ghost !py-2 !px-4 whitespace-nowrap">FREE BRIEF<\/a>/,
      `$1\n$2<div class="flex items-center gap-6">\n$2  <a href="/briefs/" class="hidden sm:inline text-dim text-base hover:text-cyan-glow">All briefs</a>\n$2  <a href="#signup" class="btn btn-ghost !py-2 !px-4 whitespace-nowrap">FREE BRIEF</a>\n$2</div>`);
  }
  write(issue.file, html);
}

// ---------- archive page ----------
function buildArchive(issues) {
  const url = `${SITE}/briefs/`;
  const newest = [...issues].reverse();
  const bc = crumbs([{ name: 'Home', path: '/' }, { name: 'Briefs', path: '/briefs/' }]);
  const data = {
    '@context': 'https://schema.org',
    '@graph': [{
      '@type': 'CollectionPage',
      name: `${DESK} archive`,
      url,
      isPartOf: { '@type': 'WebSite', name: BRAND, url: SITE + '/' },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: newest.map((is, i) => ({ '@type': 'ListItem', position: i + 1, url: is.url, name: `Issue ${is.num}: ${is.headline}` }))
      }
    }, bc.data]
  };
  const list = newest.map((is) => `      <article class="card rounded-xl p-6 md:p-8">
        <p class="font-display text-xs tracking-widest text-dim">ISSUE ${is.num} · <time datetime="${is.date}">${niceDate(is.date).toUpperCase()}</time></p>
        <h2 class="font-display font-bold text-2xl mt-2"><a href="/briefs/${is.num}/" class="hover:text-cyan-glow">${esc(is.headline)}</a></h2>
        <p class="mt-3 text-dim">${esc(is.description)}</p>
        <ol class="mt-5 space-y-2 text-base">
${is.stories.map((s) => `          <li><a href="/briefs/${is.num}/${s.slug}/" class="text-ink hover:text-cyan-glow">${s.n}. ${esc(s.title)}</a> <span class="text-dim text-sm">· ${esc(s.tags.map((t) => t.label.toLowerCase()).join(', '))}</span></li>`).join('\n')}
        </ol>
      </article>`).join('\n');
  const main = `    ${bc.html}
    <header class="mb-10">
      <p class="tag inline-block bg-cyan-glow/10 text-cyan-glow">${DESK.toUpperCase()} · ARCHIVE</p>
      <h1 class="font-display font-black text-3xl md:text-5xl mt-5 leading-tight glow">Every UAP brief, sourced and rated</h1>
      <p class="mt-4 text-xl text-dim">Weekly summaries of UAP and UFO news: government records, hearings, studies and sightings. Each story links to its primary sources and carries an evidence rating.</p>
    </header>
    <div class="space-y-8">
${list}
    </div>`;
  write('briefs/index.html', page({
    comment: `${DESK} — archive of all issues`,
    headHtml: head({
      title: `UAP News Archive: Every Weekly Brief | ${DESK}`,
      description: `Every issue of the ${DESK}: weekly UAP and UFO news linked to primary sources and rated for evidence strength. Analysis, not hype.`,
      url, ogType: 'website', ogImage: DEFAULT_OG, ogImageAlt: DESK,
      extra: jsonld(data) + '\n'
    }),
    mainHtml: main
  }));
}

// ---------- RSS feed ----------
function buildFeed(issues) {
  const items = [];
  for (const is of [...issues].reverse()) {
    const pub = new Date(is.date + 'T12:00:00Z').toUTCString();
    items.push(`  <item>\n    <title>${esc(`Issue ${is.num}: ${is.headline}`)}</title>\n    <link>${is.url}</link>\n    <guid isPermaLink="true">${is.url}</guid>\n    <pubDate>${pub}</pubDate>\n    <description>${esc(is.description)}</description>\n  </item>`);
  }
  const last = issues.length ? new Date(issues[issues.length - 1].date + 'T12:00:00Z').toUTCString() : new Date().toUTCString();
  write('briefs/feed.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${DESK} | ${BRAND}</title>
  <link>${SITE}/briefs/</link>
  <atom:link href="${SITE}/briefs/feed.xml" rel="self" type="application/rss+xml"/>
  <description>A weekly, source-linked brief on UAP and UFO news, rated for evidence strength.</description>
  <language>en-us</language>
  <lastBuildDate>${last}</lastBuildDate>
${items.join('\n')}
</channel>
</rss>
`);
}

// ---------- sitemap ----------
function buildSitemap(entries) {
  const body = entries.map((e) => `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n  </url>`).join('\n');
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`);
}

// ---------- main ----------
const issues = loadIssues();
const latest = issues.length ? issues[issues.length - 1].date : new Date().toISOString().slice(0, 10);
const entries = [
  { loc: `${SITE}/`, lastmod: latest },
  { loc: `${SITE}/briefs/`, lastmod: latest }
];
for (const issue of issues) {
  updateIssue(issue);
  entries.push({ loc: issue.url, lastmod: issue.date });
  issue.stories.forEach((s, i) => entries.push({ loc: buildStory(issue, s, i).url, lastmod: issue.date }));
}
buildArchive(issues);
buildFeed(issues);
// Legal pages: dates are when they last changed in git.
entries.push({ loc: `${SITE}/privacy-policy`, lastmod: '2026-02-27' }, { loc: `${SITE}/terms`, lastmod: '2026-02-27' });
buildSitemap(entries);
console.log(`done: ${issues.length} issue(s), ${issues.reduce((a, b) => a + b.stories.length, 0)} story page(s)`);
