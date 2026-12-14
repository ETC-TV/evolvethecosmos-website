// Title: UAP Research Desk — point data.js at the recorded voice take before rendering
// Usage: node apply-voice.js issues/NNN
// Appends newStarts/newDur from issues/NNN/voice/<key>.json to data.js, so the engine remaps scene timings
// (written against `starts`) onto the real take. If `starts` already came from that take, nothing moves.
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, process.argv[2]), vdir = path.join(dir, 'voice');
let add = '\n// added by apply-voice.js\n';
for (const f of fs.readdirSync(vdir).filter(f => f.endsWith('.json')).sort()) {
  const k = f.replace(/\.json$/, ''), v = JSON.parse(fs.readFileSync(path.join(vdir, f), 'utf8'));
  add += `if (VIDEOS.${k}) { VIDEOS.${k}.newStarts=${JSON.stringify(v.starts)}; VIDEOS.${k}.newDur=${v.dur}; if (VIDEOS.${k}.newStarts.length!==VIDEOS.${k}.starts.length) console.log('MISMATCH voice', '${k}'); }\n`;
}
fs.appendFileSync(path.join(dir, 'data.js'), add);
console.log('voice timings applied');
