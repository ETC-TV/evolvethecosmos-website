// Title: UAP Research Desk — Issue 002 shorts: scene, caption and cover data (v1 renamed to bangladesh-shootdown)
const ISSUE = '002';
const CTA_TOKENS = 5; // "evolve the cosmos dot com." -> one caption token
const VIDEOS = {
  v1: {
    name: 'UAP-002-bangladesh-shootdown',
    dur: 45.28,
    text: "A country's air force shot down a UFO last week. Here's what we actually know. On December twelfth, Bangladesh said its air force downed an unidentified flying object at twenty-two thousand feet. That same afternoon, blasts hit villages in Faridpur. A twelve-year-old boy was killed by a metal fragment. Two women were hurt. A day later, sources close to the investigation told local press the object was likely a large gas balloon. Officially? No explanation yet, and no confirmed link between the two. Unidentified usually means not identified yet. We rate this one reported. Every week we rate UAP news by evidence. Free brief at evolve the cosmos dot com.",
    starts: [0, 0.16, 0.68, 0.88, 1.28, 1.6, 1.8, 2, 2.48, 2.8, 3.6, 3.92, 4.08, 4.4, 4.88, 5.76, 5.84, 6.24, 7.04, 7.72, 7.96, 8.2, 8.48, 8.72, 9.08, 9.28, 10, 10.48, 11.08, 11.36, 11.84, 12.32, 13.16, 13.4, 13.6, 14.4, 15, 15.16, 15.68, 15.84, 16.88, 17, 17.6, 17.96, 18.16, 18.56, 18.68, 18.8, 19.12, 20.08, 20.24, 20.64, 20.8, 21.68, 21.84, 22, 22.76, 23.04, 23.32, 23.4, 23.6, 24.4, 24.76, 25.04, 25.44, 25.8, 26.08, 26.32, 26.76, 27.04, 27.28, 27.6, 28.64, 29.52, 29.68, 30.32, 30.92, 31.12, 31.28, 31.76, 32.08, 32.4, 32.6, 33.44, 34.48, 34.88, 35.44, 35.76, 36.48, 37.32, 37.44, 37.68, 37.92, 38.32, 39.48, 39.68, 40, 40.32, 40.52, 41.04, 41.48, 41.68, 42.64, 42.8, 43.24, 43.36, 43.76, 43.96, 44.48, 44.64],
    scenes: [
      { s: 0, e: 5.6, els: [
        { t: 0, type: 'kicker', text: 'BANGLADESH · DECEMBER 12, 2026' },
        { t: 0.15, type: 'title', text: 'AN AIR FORCE SHOT DOWN A "UFO"' },
        { t: 3.6, type: 'note', text: "Here's what we actually know." } ] },
      { s: 5.6, e: 13.0, els: [
        { t: 5.76, type: 'doc', head: 'ISPR STATEMENT · DEC 12', sub: "Bangladesh military press office",
          lines: ['Air force downed an', '"unidentified flying object"', 'Altitude: 22,000 ft', 'Identity: not given'], lineT: [8.72, 9.28, 11.36, 12.32] } ] },
      { s: 13.0, e: 21.5, els: [
        { t: 13.16, type: 'kicker', text: 'SAME AFTERNOON · FARIDPUR' },
        { t: 14.4, type: 'row', label: 'BLASTS', value: '5 SITES', color: '#fda4af' },
        { t: 17.0, type: 'row', label: 'KILLED', value: 'BOY, AGE 12', color: '#fda4af' },
        { t: 18.8, type: 'note', text: 'Struck by a metal fragment.' },
        { t: 20.08, type: 'row', label: 'INJURED', value: '2 WOMEN', color: '#fda4af' } ] },
      { s: 21.5, e: 28.4, els: [
        { t: 21.68, type: 'kicker', text: 'DEC 13 · UNNAMED SOURCES' },
        { t: 22.76, type: 'note', text: 'Sources close to the investigation, via the Dhaka Tribune:' },
        { t: 26.32, type: 'big', text: 'LIKELY A LARGE GAS BALLOON', color: '#7dd3fc' } ] },
      { s: 28.4, e: 33.3, els: [
        { t: 28.64, type: 'kicker', text: 'OFFICIALLY' },
        { t: 29.52, type: 'row', label: 'EXPLANATION', value: 'NONE YET', color: '#fda4af' },
        { t: 31.12, type: 'row', label: 'LINK TO DEATHS', value: 'UNPROVEN', color: '#fda4af' },
        { t: 32.4, type: 'row', label: 'PAYLOAD, ORIGIN', value: 'UNKNOWN', color: '#fda4af' } ] },
      { s: 33.3, e: 37.2, els: [
        { t: 33.44, type: 'big', text: 'UNIDENTIFIED' },
        { t: 35.44, type: 'big', text: '= NOT IDENTIFIED YET', color: '#00f5ff' } ] },
      { s: 37.2, e: 39.4, els: [
        { t: 37.32, type: 'kicker', text: 'DESK RATING' },
        { t: 38.32, type: 'stamp', text: 'REPORTED', color: '#7dd3fc' } ] }
    ],
    ctaAt: 39.4
  },
  v2: {
    name: 'UAP-002-grusch-source-pulled',
    dur: 39.92,
    text: "The outlet that broke the biggest UFO story of the decade just pulled one of its sources. In 2023, The Debrief published David Grusch's claims that the U.S. has recovered non-human craft. This month it added an editor's note. Material from a source called Jonathan Grey was removed. The outlet says it could no longer back up his professional credentials. The authors stand by the rest, and say Grusch's own account is unaffected. The correction is documented. The claims are still testimony. One supporting voice is gone, and that matters. We track the evidence every week. Free brief at evolve the cosmos dot com.",
    starts: [0, 0.24, 0.72, 0.88, 1.12, 1.36, 1.84, 2.32, 2.64, 2.72, 2.88, 3.6, 3.84, 4.24, 4.36, 4.48, 4.84, 5.68, 5.84, 7, 7.12, 7.68, 8.08, 8.4, 8.88, 9.36, 9.52, 9.68, 10.08, 10.24, 10.8, 11.52, 12.56, 12.8, 13.28, 13.6, 13.84, 14, 14.48, 15.28, 15.84, 16, 16.16, 16.48, 16.8, 17.36, 17.84, 18.32, 19.12, 19.28, 19.72, 19.92, 20.08, 20.24, 20.48, 20.8, 21.12, 21.28, 21.64, 22.28, 23.12, 23.4, 23.76, 24, 24.12, 24.24, 24.84, 24.96, 25.16, 25.68, 25.96, 26.24, 26.4, 27.52, 27.6, 28.16, 28.32, 29.44, 29.6, 30.16, 30.32, 30.64, 31.84, 32.2, 32.56, 32.88, 33.04, 33.72, 33.84, 34.04, 34.96, 35.24, 35.4, 35.52, 36.08, 36.4, 37.12, 37.36, 37.84, 38.04, 38.4, 38.6, 39.12, 39.4],
    scenes: [
      { s: 0, e: 5.5, els: [
        { t: 0, type: 'kicker', text: "THE DEBRIEF · EDITOR'S NOTE" },
        { t: 0.15, type: 'title', text: 'THE BIGGEST UFO STORY JUST LOST A SOURCE' } ] },
      { s: 5.5, e: 12.4, els: [
        { t: 5.68, type: 'doc', head: 'THE DEBRIEF · JUNE 2023', sub: 'The article that broke the Grusch story',
          lines: ['Source: David Grusch', 'Claim: the U.S. has recovered', 'non-human craft'], lineT: [8.08, 9.36, 10.8] } ] },
      { s: 12.4, e: 19.0, els: [
        { t: 12.56, type: 'kicker', text: "EDITOR'S NOTE · DECEMBER 2026" },
        { t: 16.8, type: 'row', label: 'SOURCE', value: '"JONATHAN GREY"', color: '#e8e8f0' },
        { t: 18.32, type: 'row', label: 'HIS MATERIAL', value: 'REMOVED', color: '#fda4af' } ] },
      { s: 19.0, e: 22.9, els: [
        { t: 19.12, type: 'kicker', text: 'THE DEBRIEF SAYS IT' },
        { t: 20.08, type: 'note', text: '"Could no longer substantiate" his professional credentials.' } ] },
      { s: 22.9, e: 27.4, els: [
        { t: 23.12, type: 'row', label: 'THE AUTHORS', value: 'STAND BY IT', color: '#e8e8f0' },
        { t: 25.16, type: 'row', label: "GRUSCH'S ACCOUNT", value: 'UNAFFECTED', color: '#e8e8f0' },
        { t: 26.4, type: 'note', text: 'According to The Debrief.' } ] },
      { s: 27.4, e: 31.7, els: [
        { t: 27.52, type: 'kicker', text: 'DESK TAKE' },
        { t: 27.6, type: 'row', label: 'CORRECTION', value: 'DOCUMENTED', color: '#6ee7b7' },
        { t: 29.6, type: 'row', label: 'CLAIMS', value: 'STILL TESTIMONY', color: '#fcd34d' } ] },
      { s: 31.7, e: 34.9, els: [
        { t: 31.84, type: 'big', text: 'ONE SUPPORTING VOICE: GONE', color: '#00f5ff' },
        { t: 33.84, type: 'stamp', text: 'DOCUMENTED · TESTIMONY', color: '#6ee7b7', small: true } ] }
    ],
    ctaAt: 34.9
  },
  v3: {
    name: 'UAP-002-wright-patt-radios',
    dur: 41.6,
    text: "Airmen at Wright-Patterson say their radios died when the drones got close. These are real FBI files. December 2024, a week of drone incursions over the Ohio Air Force base. One security officer said, about eighty feet from the drones, his radio could not send a signal. It worked again after they left. Another saw four drones in a diamond turn off their lights and climb away together. All three investigations are closed. The operators were never identified. Jamming or interference could explain the radios. The files never checked. We rate it documented record, testimony content. Free weekly brief at evolve the cosmos dot com.",
    starts: [0, 0.4, 0.56, 1.52, 1.8, 2.04, 2.48, 2.96, 3.08, 3.2, 3.64, 4, 4.72, 5, 5.2, 5.6, 6.16, 7.2, 7.68, 8.96, 9.12, 9.4, 9.6, 9.92, 10.56, 10.76, 10.88, 11.36, 11.6, 11.92, 12.72, 13.12, 13.44, 13.84, 14.56, 14.8, 15.12, 15.36, 15.52, 15.6, 16.32, 16.48, 16.96, 17.2, 17.52, 17.72, 17.84, 18.56, 18.72, 18.96, 19.52, 19.76, 19.92, 20.64, 21.12, 21.52, 21.84, 22.2, 22.32, 22.48, 23.12, 23.36, 23.52, 23.68, 24.08, 24.24, 24.64, 24.88, 25.68, 26, 26.24, 26.96, 27.32, 27.92, 28.08, 28.64, 28.96, 29.2, 30.32, 30.8, 31.04, 31.68, 32.04, 32.28, 32.4, 33.32, 33.44, 34, 34.32, 35.12, 35.32, 35.52, 35.84, 36.48, 37.16, 37.68, 38.64, 38.8, 39.32, 39.6, 39.76, 40.08, 40.28, 40.8, 40.96],
    scenes: [
      { s: 0, e: 4.6, els: [
        { t: 0, type: 'kicker', text: 'WRIGHT-PATTERSON AFB · OHIO' },
        { t: 0.15, type: 'title', text: '"OUR RADIOS DIED WHEN THE DRONES GOT CLOSE"' } ] },
      { s: 4.6, e: 12.6, els: [
        { t: 4.72, type: 'doc', head: 'FBI FOIPA 1708151-000', sub: 'Air Force OSI files · 7 pages',
          lines: ['Base: Wright-Patterson AFB', 'Dates: Dec 11-17, 2024', 'A week of drone incursions', 'Operators: unknown'], lineT: [5.6, 7.2, 9.6, 11.6] } ] },
      { s: 12.6, e: 20.5, els: [
        { t: 12.72, type: 'kicker', text: 'SECURITY FORCES MEMBER' },
        { t: 14.56, type: 'row', label: 'DISTANCE', value: 'ABOUT 80 FT', color: '#00f5ff' },
        { t: 16.32, type: 'big', text: 'RADIO: NO SIGNAL', color: '#fda4af' },
        { t: 17.2, type: 'note', text: 'His radio "could not send a signal."' },
        { t: 18.56, type: 'note', text: 'It worked again once they left.' } ] },
      { s: 20.5, e: 25.5, els: [
        { t: 20.64, type: 'kicker', text: 'ANOTHER WITNESS' },
        { t: 21.52, type: 'row', label: 'DRONES', value: '4', color: '#00f5ff' },
        { t: 22.48, type: 'row', label: 'FORMATION', value: 'DIAMOND', color: '#00f5ff' },
        { t: 23.36, type: 'row', label: 'LIGHTS', value: 'OFF, THEN CLIMBED', color: '#00f5ff' } ] },
      { s: 25.5, e: 30.2, els: [
        { t: 25.68, type: 'row', label: 'INVESTIGATIONS', value: '3 · CLOSED', color: '#e8e8f0' },
        { t: 27.92, type: 'row', label: 'OPERATORS', value: 'NOT IDENTIFIED', color: '#fda4af' } ] },
      { s: 30.2, e: 35.0, els: [
        { t: 30.3, type: 'kicker', text: 'DESK TAKE' },
        { t: 30.32, type: 'row', label: 'INTERFERENCE', value: 'POSSIBLE', color: '#fcd34d' },
        { t: 33.32, type: 'row', label: 'TESTED IN FILES', value: '✗ NO', color: '#fda4af' } ] },
      { s: 35.0, e: 38.5, els: [
        { t: 35.12, type: 'kicker', text: 'DESK RATING' },
        { t: 35.84, type: 'stamp', text: 'DOCUMENTED RECORD', color: '#6ee7b7', small: true },
        { t: 37.16, type: 'stamp', text: 'TESTIMONY CONTENT', color: '#fcd34d', small: true } ] }
    ],
    ctaAt: 38.5
  }
};
// Manu (cloned voice wYEVZU8eKZ8xfaW3YlV2) takes, 2026-12-16; starts/dur copied from voice/*.json
const COVERS = {
  v1: { kicker: 'BANGLADESH · DECEMBER 12', title: 'THE "UFO" SHOOTDOWN WITH NO ANSWER', stamp: 'REPORTED', color: '#7dd3fc' },
  v2: { kicker: "THE DEBRIEF · EDITOR'S NOTE", title: 'THE GRUSCH STORY LOST A SOURCE', stamp: 'DOCUMENTED · TESTIMONY', color: '#6ee7b7' },
  v3: { kicker: 'FBI FILES · WRIGHT-PATTERSON', title: 'RADIOS DIED NEAR THE DRONES', stamp: 'DOCUMENTED · TESTIMONY', color: '#fcd34d' }
};
