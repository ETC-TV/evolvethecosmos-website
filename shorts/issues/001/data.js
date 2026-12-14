// Title: UAP Research Desk — Issue 001 shorts: scene, caption and cover data
const ISSUE = '001';
const CTA_TOKENS = 5; // "evolve the cosmos dot com." -> one caption token
const VIDEOS = {
  v1: {
    dur: 42.56,
    text: "The Pentagon just released an email about an alien body. Here's what it actually says. In March 2006, a private citizen wrote that a friend, a retired federal employee, once guarded an alien body near Minot Air Force Base in the 1960s. No name for the friend. No date. No documents. The email is a real record. The claim inside it is thirdhand. And the National Archives says being in the files doesn't make a statement accurate. A government file that contains a claim is not a government claim. We rate it unverified. Every week we rate UAP news by evidence. Free brief at evolve the cosmos dot com.",
    starts: [0,.2,.88,1.12,1.52,1.76,2.28,2.52,2.84,3.12,4,4.32,4.44,4.56,4.96,6,6.16,6.48,7.76,8.04,8.32,8.76,9.04,9.2,9.48,9.96,10.12,10.56,11.16,11.92,12.24,12.68,12.88,13.28,13.68,13.92,14.32,14.56,14.88,15.2,15.32,15.44,17.04,17.2,17.44,17.56,17.68,18.48,18.64,19.36,19.52,20.64,20.8,21.28,21.48,21.68,22,22.76,22.88,23.36,23.68,23.84,24.08,25.12,25.28,25.36,25.84,26.48,26.88,27.16,27.28,27.44,28,28.4,28.56,28.64,29.12,30.08,30.24,30.72,31,31.12,31.64,31.76,32.16,32.48,32.8,32.88,33.36,34.16,34.32,34.6,34.88,36.32,36.64,37.12,37.36,37.68,38.24,38.64,38.88,39.84,40.08,40.56,40.76,41.12,41.36,41.84,42],
    scenes: [
      { s: 0, e: 5.8, els: [
        { t: 0, type: 'kicker', text: 'PENTAGON UAP FILES · RELEASE 09' },
        { t: 0.15, type: 'title', text: 'THE PENTAGON JUST RELEASED AN "ALIEN BODY" EMAIL' },
        { t: 3.9, type: 'note', text: "Here's what it actually says." } ] },
      { s: 5.8, e: 16.9, els: [
        { t: 6.0, type: 'doc', head: 'EMAIL · MARCH 28, 2006', sub: 'Bush Presidential Library · released Dec 11, 2026',
          lines: ['From: a private citizen', 'Claim: a friend, "a retired Fed,"', 'guarded an alien body', 'near Minot AFB, mid-1960s'], lineT: [8.0, 9.4, 12.2, 13.9] } ] },
      { s: 16.9, e: 20.5, els: [
        { t: 16.9, type: 'kicker', text: 'WHAT THE EMAIL DOES NOT HAVE' },
        { t: 17.04, type: 'row', label: 'NAME OF THE "FRIEND"', value: '✗', color: '#fda4af' },
        { t: 18.48, type: 'row', label: 'DATE OF THE EVENT', value: '✗', color: '#fda4af' },
        { t: 19.36, type: 'row', label: 'SUPPORTING DOCUMENTS', value: '✗', color: '#fda4af' } ] },
      { s: 20.5, e: 25.0, els: [
        { t: 20.6, type: 'row', label: 'THE EMAIL', value: 'REAL RECORD ✓', color: '#6ee7b7' },
        { t: 22.76, type: 'row', label: 'THE CLAIM INSIDE', value: 'THIRDHAND', color: '#fcd34d' },
        { t: 23.4, type: 'note', text: 'A friend told the writer, who told the government.' } ] },
      { s: 25.0, e: 30.0, els: [
        { t: 25.1, type: 'kicker', text: 'NATIONAL ARCHIVES' },
        { t: 25.3, type: 'quote', text: 'Being in a presidential library file does not establish whether a statement is accurate.' },
        { t: 26.0, type: 'note', text: '(paraphrased from archives.gov)' } ] },
      { s: 30.0, e: 34.1, els: [
        { t: 30.05, type: 'big', text: 'A FILE THAT CONTAINS A CLAIM' },
        { t: 32.4, type: 'big', text: '≠ A GOVERNMENT CLAIM', color: '#00f5ff' } ] },
      { s: 34.1, e: 36.2, els: [
        { t: 34.1, type: 'kicker', text: 'DESK RATING' },
        { t: 34.88, type: 'stamp', text: 'UNVERIFIED', color: '#fda4af' } ] }
    ],
    ctaAt: 36.2
  },
  v2: {
    dur: 43.12,
    text: "In the Pentagon's newest UFO files, there's one case AARO says still needs investigating. July 2005, a national security site. Two federal employees in a work truck. One saw a gray, smoky mass. The other saw a dark, window-shaped shape. Three feet off the ground. No shadow. Two to three hundred feet in about five seconds. The FBI and AARO interviewed them this year. The memo is real. But it's two witnesses, twenty-one years later, and no sensor data. Unresolved isn't the same as extraordinary. We'll tell you if it gets solved. Free weekly brief at evolve the cosmos dot com.",
    starts: [0,.2,.32,1.04,1.44,2,2.72,3.04,3.28,3.76,4.8,5.12,5.52,5.96,7.12,7.52,8.92,9.04,9.52,10.08,10.88,11.2,11.84,12.24,12.373,12.48,12.72,13.52,13.84,14.16,14.32,14.96,15.44,16.24,16.4,16.8,17.04,17.4,17.92,18.56,19.36,19.68,19.92,20.08,20.16,21.04,21.28,22.16,22.4,22.76,22.96,23.36,23.68,23.92,24.16,24.48,25.44,25.6,26.24,26.48,27.36,27.92,28.12,28.32,29,29.2,29.68,29.92,30.68,30.8,31.16,31.32,32.32,32.72,33.04,33.64,33.84,34.08,34.48,35.2,36,36.32,36.48,36.8,37.08,38.2,38.52,38.68,38.8,38.92,39.04,39.28,40.16,40.4,40.96,41.2,41.4,41.76,41.96,42.44,42.64],
    scenes: [
      { s: 0, e: 7.0, els: [
        { t: 0, type: 'kicker', text: 'FILE DOW-UAP-D276 · "SMOKE OBJECT"' },
        { t: 0.15, type: 'title', text: "AARO CAN'T EXPLAIN THIS ONE (YET)" },
        { t: 3.7, type: 'note', text: 'Pentagon release 09 · December 11, 2026' } ] },
      { s: 7.0, e: 13.4, els: [
        { t: 7.1, type: 'doc', head: 'INCIDENT · JULY 18, 2005', sub: 'AARO + FBI interview memo, 2026',
          lines: ['Location: national security site', '(name redacted)', 'Witnesses: 2 federal employees', 'Position: in a work truck'], lineT: [9.0, 9.6, 10.9, 12.5] } ] },
      { s: 13.4, e: 19.2, els: [
        { t: 13.5, type: 'kicker', text: 'TWO WITNESSES, TWO DESCRIPTIONS' },
        { t: 13.52, type: 'row', label: 'WITNESS 1', value: 'GRAY SMOKY MASS', color: '#e8e8f0' },
        { t: 16.24, type: 'row', label: 'WITNESS 2', value: 'DARK "WINDOW" SHAPE', color: '#e8e8f0' } ] },
      { s: 19.2, e: 25.3, els: [
        { t: 19.2, type: 'kicker', text: 'AS DESCRIBED' },
        { t: 19.36, type: 'row', label: 'HEIGHT', value: '3–4 FT OFF GROUND', color: '#00f5ff' },
        { t: 21.04, type: 'row', label: 'SHADOW', value: 'NONE', color: '#00f5ff' },
        { t: 22.16, type: 'row', label: 'DISTANCE', value: '200–300 FT IN 5 S', color: '#00f5ff' },
        { t: 24.6, type: 'note', text: 'Their speed estimates differed.' } ] },
      { s: 25.3, e: 28.9, els: [
        { t: 25.4, type: 'big', text: 'INTERVIEWED BY' },
        { t: 25.6, type: 'big', text: 'AARO + FBI · 2026', color: '#00f5ff' } ] },
      { s: 28.9, e: 35.15, els: [
        { t: 28.95, type: 'kicker', text: 'DESK TAKE' },
        { t: 29.2, type: 'row', label: 'THE MEMO', value: 'REAL ✓', color: '#6ee7b7' },
        { t: 31.16, type: 'row', label: 'WITNESSES', value: '2', color: '#fcd34d' },
        { t: 32.32, type: 'row', label: 'YEARS LATER', value: '21', color: '#fcd34d' },
        { t: 33.84, type: 'row', label: 'SENSOR DATA', value: 'NONE', color: '#fda4af' } ] },
      { s: 35.15, e: 40.1, els: [
        { t: 35.2, type: 'stamp', text: 'DOCUMENTED RECORD', color: '#6ee7b7', small: true },
        { t: 35.5, type: 'stamp', text: 'TESTIMONY CONTENT', color: '#fcd34d', small: true },
        { t: 36.0, type: 'big', text: 'UNRESOLVED ≠ EXTRAORDINARY', color: '#00f5ff' } ] }
    ],
    ctaAt: 40.1
  },
  v3: {
    dur: 37.68,
    text: "Scientists just listened to the government's UFO videos, and found they aren't the original footage. Seven researchers, including Avi Loeb and skeptic Michael Shermer, analyzed the audio of thirty-six released videos. Several were stitched together from twenty-second chunks. The same markers you get exporting from PowerPoint. Many repeat a frame every three seconds. That doesn't mean anything was faked. It means the public files are processed copies, and copies can't settle much. The study isn't peer reviewed yet. We track the evidence every week. Free brief at evolve the cosmos dot com.",
    starts: [0,.8,1.12,1.48,1.6,1.68,2.32,2.8,3.52,3.76,4.08,4.4,4.68,4.8,5.28,6.4,6.72,7.76,8.08,8.4,8.8,8.96,9.6,9.84,10.84,11.24,11.36,11.76,12.08,12.8,13.2,14.32,14.84,15,15.36,15.88,16.16,16.8,17.6,17.76,18,18.44,18.56,18.84,19.2,19.36,20.48,20.92,21.16,21.28,21.76,22.24,22.56,23.52,23.76,24,24.16,24.56,24.8,25.6,25.76,26.08,26.32,26.64,27.04,27.4,27.76,28.64,28.8,29.36,29.68,30,30.8,30.96,31.36,31.68,31.92,32.44,33.04,33.24,33.44,33.6,34.08,34.48,35.12,35.36,35.76,35.96,36.32,36.56,37.04,37.2],
    scenes: [
      { s: 0, e: 6.3, els: [
        { t: 0, type: 'kicker', text: 'NEW STUDY · arXiv:2612.13663' },
        { t: 0.15, type: 'title', text: "THE GOVERNMENT'S UFO VIDEOS AREN'T THE ORIGINALS" } ] },
      { s: 6.3, e: 14.2, els: [
        { t: 6.4, type: 'row', label: 'RESEARCHERS', value: '7', color: '#00f5ff' },
        { t: 7.9, type: 'note', text: 'incl. Avi Loeb, Ravi Kopparapu and skeptic Michael Shermer' },
        { t: 10.84, type: 'row', label: 'METHOD', value: 'AUDIO FORENSICS', color: '#00f5ff' },
        { t: 12.08, type: 'row', label: 'VIDEOS ANALYZED', value: '36', color: '#00f5ff' } ] },
      { s: 14.2, e: 20.4, els: [
        { t: 14.3, type: 'kicker', text: 'FINDING 1' },
        { t: 14.32, type: 'timeline' },
        { t: 15.0, type: 'note', text: 'Stitched from 20-second segments, with small gaps at each join.' },
        { t: 17.6, type: 'row', label: 'SAME MARKERS AS', value: 'POWERPOINT EXPORT', color: '#fcd34d' } ] },
      { s: 20.4, e: 23.4, els: [
        { t: 20.45, type: 'kicker', text: 'FINDING 2' },
        { t: 20.48, type: 'frames' },
        { t: 21.3, type: 'note', text: 'A repeated frame about every 3 seconds.' } ] },
      { s: 23.4, e: 30.7, els: [
        { t: 23.5, type: 'row', label: 'EVIDENCE OF FAKERY', value: '✗ NO', color: '#fda4af' },
        { t: 25.6, type: 'row', label: 'PROCESSED COPIES', value: '✓ YES', color: '#6ee7b7' },
        { t: 28.64, type: 'big', text: "COPIES CAN'T SETTLE MUCH", color: '#00f5ff' } ] },
      { s: 30.7, e: 35.0, els: [
        { t: 30.75, type: 'kicker', text: 'DESK RATING' },
        { t: 30.8, type: 'stamp', text: 'DOCUMENTED · PREPRINT', color: '#6ee7b7', small: true },
        { t: 31.4, type: 'note', text: 'Not yet peer-reviewed.' } ] }
    ],
    ctaAt: 35.0
  }
};
// Manu (cloned voice wYEVZU8eKZ8xfaW3YlV2) takes, 2026-12-14
VIDEOS.v1.newDur=43.52; VIDEOS.v1.newStarts=[0,.2,.88,1.12,1.56,1.76,2.24,2.48,2.96,3.28,4.32,4.56,4.76,4.96,5.44,6.48,6.64,6.96,8.24,8.4,8.8,9.28,9.6,9.76,10.08,10.6,10.76,11.2,11.52,12.56,12.88,13.32,13.52,13.92,14.32,14.56,15.04,15.28,15.6,15.92,16.04,16.16,17.84,18,18.24,18.36,18.48,19.36,19.52,20.4,20.56,21.76,21.92,22.4,22.56,22.72,23.04,23.92,24.12,24.48,24.8,25.04,25.2,26.24,26.36,26.56,26.88,27.52,27.84,28.08,28.2,28.4,29.04,29.36,29.52,29.6,30.08,31.04,31.28,31.6,31.88,32,32.44,32.56,33.2,33.52,33.84,34.12,34.4,35.28,35.44,35.68,36.08,37.52,37.84,38.16,38.44,38.64,39.2,39.6,39.84,40.8,41.04,41.52,41.68,42.08,42.28,42.8,43.04];
VIDEOS.v2.newDur=43.12; VIDEOS.v2.newStarts=[0,.2,.32,1.08,1.44,1.92,2.72,3.04,3.28,3.92,5.04,5.44,5.84,6.28,7.52,7.92,9.32,9.44,9.92,10.48,11.28,11.6,11.92,12.64,12.72,12.88,13.12,13.92,14.24,14.52,14.72,15.36,15.84,16.72,16.88,17.28,17.56,17.76,18.4,19.12,19.76,20.08,20.32,20.48,20.8,21.44,21.68,22.48,22.64,22.88,23.12,23.52,23.84,23.92,24.32,24.72,25.6,25.76,26.4,26.56,27.52,28,28.16,28.4,29.04,29.2,29.68,29.92,30.72,30.84,31.12,31.36,32.36,32.8,33.04,33.68,33.84,34.08,34.48,35.2,36,36.32,36.48,36.8,37.08,38.213,38.44,38.64,38.76,38.88,39.08,39.24,40.12,40.32,40.84,41.16,41.36,41.72,41.84,42.4,42.56];
VIDEOS.v3.newDur=37.6; VIDEOS.v3.newStarts=[0,.8,1.04,1.4,1.48,1.6,2.16,2.64,3.44,3.6,4.08,4.32,4.6,4.72,5.2,6.32,6.64,7.68,8,8.32,8.72,8.88,9.36,9.76,10.68,11.04,11.2,11.64,11.84,12.56,13.04,14.16,14.56,14.8,15.12,15.64,15.92,16.64,17.52,17.72,18.04,18.28,18.4,18.68,19.04,19.2,20.32,20.72,20.96,21.24,21.52,21.92,22.32,23.36,23.6,23.84,24.08,24.32,24.56,25.36,25.52,25.76,25.92,26.32,26.76,27.16,27.52,28.48,28.8,29.28,29.6,30,30.68,30.92,31.2,31.52,31.68,32.08,32.8,33,33.16,33.28,33.84,34.16,34.92,35.24,35.56,35.8,36.16,36.36,36.88,37.04];
for (const k of ['v1','v2','v3']) if (VIDEOS[k].newStarts.length!==VIDEOS[k].starts.length) console.log('LEN MISMATCH',k,VIDEOS[k].newStarts.length,VIDEOS[k].starts.length);

VIDEOS.v1.name='UAP-001-alien-body-email'; VIDEOS.v2.name='UAP-001-smoke-object'; VIDEOS.v3.name='UAP-001-videos-not-originals';
const COVERS = {
  v1: { kicker: 'PENTAGON UAP FILES · RELEASE 09', title: 'THE "ALIEN BODY" EMAIL', stamp: 'UNVERIFIED', color: '#fda4af' },
  v2: { kicker: 'FILE DOW-UAP-D276', title: "THE SMOKE OBJECT AARO CAN'T EXPLAIN", stamp: 'DOCUMENTED · TESTIMONY', color: '#fcd34d' },
  v3: { kicker: 'NEW STUDY · 36 VIDEOS', title: "THE UFO VIDEOS AREN'T ORIGINALS", stamp: 'DOCUMENTED · PREPRINT', color: '#6ee7b7' }
};
// render test 2026-12-14T04:32:05Z
