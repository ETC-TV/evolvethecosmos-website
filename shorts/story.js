// Title: Friday Night Files — assemble one weekly animated story video (Runway clips + Manu voice + captions)
// Usage: node story.js issues/9NN      (reads issues/9NN/story.json, voice/v1.mp3 + voice/v1.json, art/*)
// Output: issues/9NN/final/<name>.mp4 (1080x1920, 30 fps, AAC) and issues/9NN/out/<name>-cover.jpg + check stills.
// story.json:
//   {"name":"FNF-001-slug","caseLabel":"CASE 001","kicker":"PLACE · DATE","captionsUntil":145,
//    "endCard":{"at":60.32,"title":"FRIDAY NIGHT FILES","sub":"A real case, every Friday","url":"evolvethecosmos.com"},
//    "scenes":[{"clip":"art/s1.mp4","start":0},...,{"still":"art/s8.jpg","start":52,"stamp":"UNIDENTIFIED","stampAt":55.6}]}
// A scene runs from its start to the next scene's start (the last one to endCard.at). Clips are re-timed to fit
// (slowed with frame blending, never sped up past 1.25x); stills get a slow push-in. Captions are word-synced from
// the voice timings, 1–3 words at a time, and stop at word index captionsUntil (the spoken CTA is shown on the end card).
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const dir = path.resolve(__dirname, process.argv[2] || '');
const S = JSON.parse(fs.readFileSync(path.join(dir, 'story.json'), 'utf8'));
const V = JSON.parse(fs.readFileSync(path.join(dir, 'voice/v1.json'), 'utf8'));
const W = 1080, H = 1920, FPS = 30;
const tmp = fs.mkdtempSync('/tmp/story-');
const out = path.join(dir, 'final'), chk = path.join(dir, 'out');
fs.mkdirSync(out, { recursive: true }); fs.mkdirSync(chk, { recursive: true });
const ff = (args) => execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...args], { stdio: 'inherit' });
const probe = (f) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
const total = V.dur + 1.2;

// 1) Each scene as its own 1080x1920 30 fps segment of the exact length.
const segs = [];
S.scenes.forEach((sc, i) => {
  const end = i + 1 < S.scenes.length ? S.scenes[i + 1].start : S.endCard.at;
  const len = +(end - sc.start).toFixed(3), f = path.join(tmp, `seg${i}.mp4`);
  const grade = 'eq=contrast=1.05:saturation=1.05,vignette=PI/5';
  if (sc.clip) {
    const src = path.join(dir, sc.clip), d = probe(src), k = Math.max(len / d, 0.8);
    ff(['-i', src, '-vf', `setpts=${k.toFixed(4)}*PTS,framerate=fps=${FPS},scale=${W}:${H}:force_original_aspect_ratio=increase:flags=lanczos,crop=${W}:${H},${grade},tpad=stop_mode=clone:stop_duration=5,fps=${FPS}`,
      '-t', String(len), '-an', '-c:v', 'libx264', '-crf', '16', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f]);
  } else {
    const n = Math.round(len * FPS);
    ff(['-loop', '1', '-i', path.join(dir, sc.still), '-vf', `scale=${W * 2}:${H * 2}:force_original_aspect_ratio=increase,crop=${W * 2}:${H * 2},zoompan=z='1+0.08*on/${n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${n}:s=${W}x${H}:fps=${FPS},${grade}`,
      '-frames:v', String(n), '-c:v', 'libx264', '-crf', '16', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f]);
  }
  segs.push(f);
});
// End card: dark plate (text comes from the subtitle layer).
const endLen = +(total - S.endCard.at).toFixed(3), endF = path.join(tmp, 'end.mp4');
ff(['-f', 'lavfi', '-i', `color=c=0x05060d:s=${W}x${H}:r=${FPS}`, '-vf', 'vignette=PI/4', '-t', String(endLen), '-c:v', 'libx264', '-crf', '16', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', endF]);
segs.push(endF);
fs.writeFileSync(path.join(tmp, 'list.txt'), segs.map((s) => `file '${s}'`).join('\n'));

// 2) Subtitle layer (ASS): header, kicker, AI label, word-synced captions, stamp, end card.
const t = (x) => { const h = Math.floor(x / 3600), m = Math.floor(x / 60) % 60, s = (x % 60).toFixed(2).padStart(5, '0'); return `${h}:${String(m).padStart(2, '0')}:${s}`; };
const esc = (s) => s.replace(/[{}]/g, '');
const words = V.text.split(/\s+/), st = V.starts, lines = [];
const ev = (a, b, style, txt) => lines.push(`Dialogue: 0,${t(a)},${t(b)},${style},,0,0,0,,${txt}`);
ev(0, S.endCard.at, 'Head', `FRIDAY NIGHT FILES {\\c&H00FFF500&}·{\\c&HF0E8E8&} ${esc(S.caseLabel)}`);
ev(0, S.endCard.at, 'Label', 'ANIMATED RECONSTRUCTION · AI');
ev(0.2, Math.min(5.5, S.scenes[1]?.start || 5.5), 'Kicker', `{\\fad(300,300)}${esc(S.kicker)}`);
// Captions: break after punctuation or every 3 words.
let i = 0; const until = S.captionsUntil ?? words.length;
while (i < until) {
  let j = i; while (j < until - 1 && j - i < 2 && !/[.,:;!?]$/.test(words[j])) j++;
  const a = st[i], b = j + 1 < st.length ? Math.min(st[j + 1], a + 3) : V.dur;
  const txt = words.slice(i, j + 1).join(' ').replace(/[,;]$/, '').toUpperCase();
  ev(a, b, 'Cap', `{\\fad(60,0)}${esc(txt)}`); i = j + 1;
}
S.scenes.filter((s) => s.stamp).forEach((s) => ev(s.stampAt, S.endCard.at, 'Stamp', `{\\fad(150,0)\\frz-8\\t(0,180,\\fscx100\\fscy100)\\fscx160\\fscy160}${esc(s.stamp)}`));
const E = S.endCard;
ev(E.at, total, 'EndT', `{\\fad(400,0)}${esc(E.title)}`);
ev(E.at + 0.4, total, 'EndS', `{\\fad(400,0)}${esc(E.sub)}`);
ev(E.at + 2.4, total, 'EndU', `{\\fad(300,0)}FREE BRIEF + PDF GUIDE\\N{\\c&H00FFF500&}${esc(E.url)}`);
const ass = `[Script Info]
ScriptType: v4.00+
PlayResX: ${W}
PlayResY: ${H}
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Head,Orbitron,40,&H00F0E8E8,&H00000000,&H00000000,&H64000000,1,0,0,0,100,100,3,0,1,2,2,8,40,40,110,1
Style: Label,Rajdhani,30,&H00C8C8D0,&H00000000,&H00000000,&H64000000,1,0,0,0,100,100,4,0,1,1.5,1,8,40,40,165,1
Style: Kicker,Orbitron,44,&H0047D3FC,&H00000000,&H00000000,&H80000000,1,0,0,0,100,100,2,0,1,3,2,5,60,60,0,1
Style: Cap,Rajdhani,92,&H00FFFFFF,&H00000000,&H00000000,&H96000000,1,0,0,0,100,100,1,0,1,5,3,2,70,70,430,1
Style: Stamp,Orbitron,96,&H004040FF,&H00000000,&H00000000,&H00000000,1,0,0,0,100,100,6,0,1,4,0,5,40,40,0,1
Style: EndT,Orbitron,78,&H00FFF500,&H00000000,&H00000000,&H00000000,1,0,0,0,100,100,4,0,1,0,0,5,40,40,0,1
Style: EndS,Rajdhani,60,&H00F0E8E8,&H00000000,&H00000000,&H00000000,1,0,0,0,100,100,2,0,1,0,0,5,40,40,0,1
Style: EndU,Orbitron,46,&H00F0E8E8,&H00000000,&H00000000,&H00000000,1,0,0,0,100,100,2,0,1,0,0,2,40,40,520,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
${lines.join('\n')}
`;
// End-card title/sub sit above centre: shift them with \pos.
const assFile = path.join(tmp, 'subs.ass');
fs.writeFileSync(assFile, ass.replace(/EndT,,0,0,0,,\{/, `EndT,,0,0,0,,{\\pos(${W / 2},${H / 2 - 120})`).replace(/EndS,,0,0,0,,\{/, `EndS,,0,0,0,,{\\pos(${W / 2},${H / 2})`));

// 3) Low ambient drone under the voice, then mix and burn subtitles.
const fonts = path.join(__dirname, 'fonts'), name = S.name, final = path.join(out, `${name}.mp4`);
ff(['-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'list.txt'),
  '-i', path.join(dir, 'voice/v1.mp3'),
  '-f', 'lavfi', '-t', String(total), '-i', 'anoisesrc=color=brown:amplitude=0.5:r=48000',
  '-f', 'lavfi', '-t', String(total), '-i', 'sine=frequency=55:sample_rate=48000',
  '-filter_complex',
  `[0:v]ass=${assFile}:fontsdir=${fonts},format=yuv420p[v];` +
  `[2:a]lowpass=f=180,volume=0.06[n];[3:a]volume=0.035,tremolo=f=0.15:d=0.6[s];[n][s]amix=inputs=2:normalize=0,afade=t=in:d=2,afade=t=out:st=${(total - 2).toFixed(2)}:d=2[bed];` +
  `[1:a]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,apad[vo];[vo][bed]amix=inputs=2:normalize=0:duration=first[a]`,
  '-map', '[v]', '-map', '[a]', '-t', String(total), '-c:v', 'libx264', '-crf', '20', '-maxrate', '4M', '-bufsize', '8M', '-preset', 'medium', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
  '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', final]);

// 4) Cover (frame from the hook) and check stills.
ff(['-ss', '1.2', '-i', final, '-frames:v', '1', '-q:v', '2', path.join(chk, `${name}-cover.jpg`)]);
[3, 13, 22, 28, 35, 41, 48, 56, 63].forEach((s, k) => s < total && ff(['-ss', String(s), '-i', final, '-frames:v', '1', '-q:v', '4', '-vf', 'scale=360:-1', path.join(chk, `${name}_check_${k}.jpg`)]));
console.log('done', final, probe(final).toFixed(2), 's');
