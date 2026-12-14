// Title: UAP Research Desk — voice one issue's scripts with ElevenLabs (Manu) and save word timings
// Usage: ELEVENLABS_API_KEY=... node voice.js issues/NNN [--only v1]
// Reads issues/NNN/scripts.json ({"v1":{"name":"UAP-NNN-slug","text":"..."}}), or the texts in issues/NNN/data.js.
// Writes issues/NNN/voice/<key>.mp3 and issues/NNN/voice/<key>.json ({name, text, starts[], dur}).
// starts[] has one entry per whitespace-separated word of text, which is what data.js `starts` needs.
const fs = require('fs'), path = require('path'), vm = require('vm'), { execFileSync } = require('child_process');

const VOICE_ID = process.env.VOICE_ID || 'wYEVZU8eKZ8xfaW3YlV2'; // Papi's cloned voice "Manu"
const MODEL_ID = process.env.MODEL_ID || 'eleven_v4';
const KEY = process.env.ELEVENLABS_API_KEY;
const issueDir = process.argv[2];
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null;
if (!issueDir) { console.error('usage: node voice.js issues/NNN'); process.exit(1); }
if (!KEY) { console.error('ELEVENLABS_API_KEY is not set (add it as a repository secret).'); process.exit(1); }

function loadScripts() {
  const sj = path.join(__dirname, issueDir, 'scripts.json');
  if (fs.existsSync(sj)) return JSON.parse(fs.readFileSync(sj, 'utf8'));
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, issueDir, 'data.js'), 'utf8') + ';this.VIDEOS=VIDEOS;', ctx);
  return Object.fromEntries(Object.entries(ctx.VIDEOS).map(([k, v]) => [k, { name: v.name || k, text: v.text }]));
}

// Start time of every whitespace-separated word, from ElevenLabs character alignment.
function wordStarts(text, al) {
  const chars = al.characters, st = al.character_start_times_seconds;
  if (chars.join('') !== text) console.warn('warning: alignment text differs from script; mapping by position');
  const out = [];
  for (let i = 0; i < text.length; i++) {
    if (!/\s/.test(text[i]) && (i === 0 || /\s/.test(text[i - 1]))) out.push(Math.round(st[Math.min(i, st.length - 1)] * 1000) / 1000);
  }
  return out;
}

(async () => {
  const scripts = loadScripts();
  const outDir = path.join(__dirname, issueDir, 'voice'); fs.mkdirSync(outDir, { recursive: true });
  for (const [k, s] of Object.entries(scripts)) {
    if (only && k !== only) continue;
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}/with-timestamps?output_format=mp3_44100_128`, {
      method: 'POST', headers: { 'xi-api-key': KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: s.text, model_id: MODEL_ID }),
    });
    if (!res.ok) { console.error(k, 'ElevenLabs error', res.status, await res.text()); process.exit(1); }
    const j = await res.json();
    const mp3 = path.join(outDir, `${k}.mp3`);
    fs.writeFileSync(mp3, Buffer.from(j.audio_base64, 'base64'));
    const al = j.alignment || j.normalized_alignment;
    const starts = wordStarts(s.text, al);
    const probe = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3]).toString());
    const lastEnd = al.character_end_times_seconds[al.character_end_times_seconds.length - 1];
    const dur = Math.round(Math.max(probe || 0, lastEnd || 0) * 100) / 100;
    const words = s.text.split(/\s+/).filter(Boolean).length;
    if (words !== starts.length) { console.error(k, 'word count mismatch', words, starts.length); process.exit(1); }
    fs.writeFileSync(path.join(outDir, `${k}.json`), JSON.stringify({ name: s.name, text: s.text, voice_id: VOICE_ID, model_id: MODEL_ID, dur, starts }, null, 1));
    console.log(k, s.name, `${dur}s`, `${starts.length} words`);
  }
})();
