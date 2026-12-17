// Title: UAP Research Desk — render all shorts + covers for one issue
// Usage: node make.js issues/NNN [--stills t1,t2,...] [--only v1]
// Needs Playwright (preinstalled) and ffmpeg. Writes issues/NNN/out/<name>_silent.mp4, <name>-cover.png, and contact sheets.
const http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');const {chromium}=require('playwright');
const root=__dirname;const issueDir=process.argv[2];if(!issueDir){console.error('usage: node make.js issues/NNN');process.exit(1);}
const arg=k=>{const i=process.argv.indexOf(k);return i>0?process.argv[i+1]:null;};
const out=path.join(root,issueDir,'out');fs.mkdirSync(out,{recursive:true});
const types={'.html':'text/html','.js':'text/javascript','.ttf':'font/ttf','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.json':'application/json','.mp4':'video/mp4'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
srv.listen(0,async()=>{const port=srv.address().port;const base=`http://127.0.0.1:${port}/engine.html?data=${issueDir}/data.js`;
 const b=await chromium.launch();
 const open=async v=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('console',m=>console.log(v,'console:',m.text()));await p.goto(`${base}&v=${v}`);await p.waitForFunction('window.READY');return p;};
 const p0=await open('v1');const meta=await p0.evaluate(()=>({keys:Object.keys(VIDEOS),names:Object.fromEntries(Object.entries(VIDEOS).map(([k,v])=>[k,v.name||k])),covers:typeof COVERS!=='undefined'?COVERS:null}));await p0.close();
 // motion clips: art/<name>.mp4 -> art/<name>_frames/f0001.jpg... + frames.json (the engine ping-pongs them)
 for(const name of Object.values(meta.names)){const mp4=path.join(root,issueDir,'art',name+'.mp4'),fd=path.join(root,issueDir,'art',name+'_frames');
  if(fs.existsSync(mp4)&&!fs.existsSync(path.join(fd,'frames.json'))){fs.mkdirSync(fd,{recursive:true});
   await new Promise((res,rej)=>spawn('ffmpeg',['-y','-loglevel','error','-i',mp4,'-vf','fps=24,scale=720:-2','-q:v','4',path.join(fd,'f%04d.jpg')]).on('close',c=>c?rej(new Error('ffmpeg clip')):res()));
   const n=fs.readdirSync(fd).filter(f=>/^f\d+\.jpg$/.test(f)).length;fs.writeFileSync(path.join(fd,'frames.json'),JSON.stringify({n,fps:24}));console.log('clip frames',name,n);}}
 const keys=arg('--only')?[arg('--only')]:meta.keys;const stills=arg('--stills');
 await Promise.all(keys.map(async v=>{const p=await open(v);const name=meta.names[v];
  if(stills){for(const t of stills.split(',').map(Number)){const d=await p.evaluate(t=>{renderAt(t);return document.getElementById('c').toDataURL('image/jpeg',0.85);},t);fs.writeFileSync(path.join(out,`${name}_still_${t}.jpg`),Buffer.from(d.slice(23),'base64'));}return;}
  const dur=await p.evaluate(()=>V.dur)+1.5;const fps=30,N=Math.ceil(dur*fps);
  const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart',path.join(out,`${name}_silent.mp4`)]);
  for(let i=0;i<N;i++){const d=await p.evaluate(t=>{renderAt(t);return document.getElementById('c').toDataURL('image/jpeg',0.9);},i/fps);if(!ff.stdin.write(Buffer.from(d.slice(23),'base64')))await new Promise(r=>ff.stdin.once('drain',r));}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));
  if(meta.covers&&meta.covers[v]){await p.evaluate(c=>renderCover(c),meta.covers[v]);const d=await p.evaluate(()=>document.getElementById('c').toDataURL('image/png'));fs.writeFileSync(path.join(out,`${name}-cover.png`),Buffer.from(d.split(',')[1],'base64'));}
  // contact sheet: 6 evenly spaced stills for a quick visual check
  for(let k=0;k<6;k++){const t=(k+0.5)*dur/6;const d=await p.evaluate(t=>{renderAt(t);return document.getElementById('c').toDataURL('image/jpeg',0.7);},t);fs.writeFileSync(path.join(out,`${name}_check_${k}.jpg`),Buffer.from(d.slice(23),'base64'));}
  console.log(v,name,N,'frames');}));
 await b.close();srv.close();});
