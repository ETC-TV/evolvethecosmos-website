// Title: UAP Research Desk — schedule an approved issue's shorts on TikTok, YouTube Shorts and Instagram Reels
// Usage: UPLOAD_POST_API_KEY=... node post.js issues/NNN [--check]
// Reads issues/NNN/posts.json and the final MP4s in issues/NNN/final/ (the workflow downloads them from the
// issue's draft release first). Each post is scheduled on Upload-Post for its `at` time on every platform listed.
// posts.json: {"profile":"uap","platforms":["tiktok","youtube","instagram"],
//   "posts":[{"video":"UAP-NNN-slug","at":"2026-12-21T19:00:00-05:00","title":"YouTube title","caption":"caption + #tags"}]}
// --check only lists the Upload-Post profiles and their connected accounts; it schedules nothing.
const fs = require('fs'), path = require('path');
const KEY = process.env.UPLOAD_POST_API_KEY, API = 'https://api.upload-post.com/api';
const dir = path.join(__dirname, process.argv[2] || '');
if (!KEY) { console.error('UPLOAD_POST_API_KEY is not set (add it as a repository secret).'); process.exit(1); }
const auth = { Authorization: `Apikey ${KEY}` };

(async () => {
  if (process.argv.includes('--check')) {
    const r = await fetch(`${API}/uploadposts/users`, { headers: auth });
    const t = await r.text();
    // Print profile names and which platforms are connected, never tokens.
    try {
      const j = JSON.parse(t);
      for (const p of j.profiles || []) console.log('profile', p.username, 'connected:', Object.entries(p.social_accounts || {}).filter(([, v]) => v).map(([k]) => k).join(', ') || 'none');
      if (!j.profiles) console.log('status', r.status, Object.keys(j));
    } catch { console.log('status', r.status, t.slice(0, 300)); }
    // Status of recent uploads and of the scheduled jobs listed in shorts/status-jobs.txt (read-only).
    const hr = await fetch(`${API}/uploadposts/history?limit=50&page=1`, { headers: auth });
    try { const j = await hr.json(); for (const h of (j.history || []).slice(0, 8)) console.log('HIST', h.upload_timestamp, h.platform, h.success ? 'ok' : 'FAIL', (h.post_title || '').slice(0, 40).replace(/\s+/g, ' '), h.post_url || '', h.error_message ? 'ERR ' + String(h.error_message).slice(0, 150) : ''); console.log('in_progress', (j.in_progress || []).length, 'total', j.total); } catch (e) { console.log('history status', hr.status); }
    const jobs = fs.existsSync(path.join(__dirname, 'status-jobs.txt')) ? fs.readFileSync(path.join(__dirname, 'status-jobs.txt'), 'utf8').split('\n').map(x => x.trim()).filter(Boolean) : [];
    for (const line of jobs) {
      const [label, id] = line.split(/\s+/);
      const sr = await fetch(`${API}/uploadposts/status?job_id=${id}`, { headers: auth });
      const st = await sr.text();
      try { const j = JSON.parse(st); console.log('JOB', label, id.slice(0, 8), j.status, (j.results || []).map(x => `${x.platform}:${x.success ? 'ok' : (x.status || 'fail')}${x.post_url ? ' ' + x.post_url : ''}${x.message && !x.success ? ' ' + String(x.message).slice(0, 120) : ''}`).join(' | ')); }
      catch { console.log('JOB', label, sr.status, st.slice(0, 200)); }
    }
    process.exit(r.ok ? 0 : 1);
  }
  const cfg = JSON.parse(fs.readFileSync(path.join(dir, 'posts.json'), 'utf8'));
  const platforms = cfg.platforms || ['tiktok', 'youtube', 'instagram'];
  let failed = 0;
  for (const p of cfg.posts) {
    const file = path.join(dir, 'final', `${p.video}.mp4`);
    if (!fs.existsSync(file)) { console.error('missing video', file); failed++; continue; }
    if (new Date(p.at) <= new Date()) { console.error('time already passed, skipping', p.video, p.at); failed++; continue; }
    const f = new FormData();
    f.append('user', cfg.profile || 'uap');
    for (const pl of platforms) f.append('platform[]', pl);
    f.append('video', new Blob([fs.readFileSync(file)], { type: 'video/mp4' }), path.basename(file));
    f.append('title', p.caption);                 // default caption (TikTok, Instagram)
    f.append('youtube_title', (p.title || p.caption).slice(0, 100));
    f.append('youtube_description', p.caption);
    f.append('privacyStatus', 'public');
    f.append('privacy_level', 'PUBLIC_TO_EVERYONE');
    f.append('media_type', 'REELS');
    f.append('share_to_feed', 'true');
    f.append('scheduled_date', new Date(p.at).toISOString());
    if (cfg.aigc) f.append('is_aigc', 'true');    // AI-generated content label (TikTok), set "aigc": true in posts.json
    f.append('async_upload', 'true');
    const r = await fetch(`${API}/upload`, { method: 'POST', headers: auth, body: f });
    const t = await r.text();
    let ok = r.ok; try { const j = JSON.parse(t); if (j.success === false) ok = false; } catch {}
    console.log(ok ? 'OK' : 'FAILED', p.video, p.at, r.status, t.slice(0, 400).replace(/\s+/g, ' '));
    if (!ok) failed++;
  }
  process.exit(failed ? 1 : 0);
})();
