# UAP Research Desk — weekly shorts (cloud pipeline)

Renders the 3 weekly shorts and schedules them after approval, using the **UAP shorts** GitHub Action
(`.github/workflows/uap-shorts.yml`). Stages start when their file is pushed (cloud sessions can push but not start
workflows). Each run writes its result and log tail to the notes of the draft release `shorts-NNN`.
Nothing is posted until Papi approves and `posts.json` lands on `main`.

1. Write `issues/NNN/scripts.json`: `{"v1":{"name":"UAP-NNN-slug","text":"…"},…}` (ending with "evolve the cosmos dot com.").
2. Push it on your working branch (not main): stage **voice** runs. It voices each script as Manu (ElevenLabs API) and commits
   `issues/NNN/voice/<key>.mp3` and `<key>.json` (word `starts` + `dur`) to that branch.
3. Write `issues/NNN/data.js` (scenes, CTA, covers; see `issues/001/data.js`) with `starts`/`dur` copied from the voice JSON.
4. Push it: stage **render** runs. Finals, covers and check stills go to the draft release `shorts-NNN` (visible only to repo admins).
5. After approval, push `issues/NNN/posts.json` to `main`: stage **post** runs. It schedules each video on
   TikTok and YouTube Shorts through Upload-Post, once only. Instagram and Facebook Reels (and Threads) never go through Upload-Post: Muse schedules them from a public mp4 URL.

Secrets: `ELEVENLABS_API_KEY`, `UPLOAD_POST_API_KEY`. Push a change to `shorts/check.txt` to run **check** (keys + connected accounts; result on release `shorts-check`).
Local tools: `voice.js`, `apply-voice.js`, `make.js`, `mux.sh`, `post.js`, `engine.html`.

## Illustrated backgrounds (optional, since 2026-12-16)
Put a text-free illustration at `issues/NNN/art/<video name>.png` (or `.jpg`/`.webp`), e.g. `issues/003/art/UAP-003-black-triangle.jpg`,
or set `bg: 'art/file.jpg'` on a video in `data.js` (`bg: false` turns it off). Any vertical size works; the engine crops it to 1080x1920.
The art shows sharp on the cover and during the hook scene, then fades to a blurred, darker plate under the scene text and CTA.
An "AI ILLUSTRATION" label is drawn under the header whenever art is used. With no image the original star-field background is used.
Images come from Papi's ChatGPT runs, saved on the Mac in `~/Movies/UAP Research Desk/AI Images/` as `YYYY-MM-DD_slug_9x16.png`;
convert to JPEG (about 90 quality) before committing to keep the repo small.

## Motion clips (Runway)
Besides the still, a video can have a 5 s motion clip: put `issues/NNN/art/<video name>.mp4` next to the still (same name). `make.js` turns it into
`art/<name>_frames/` (24 fps JPEGs + `frames.json`) and the engine plays it as a ping-pong loop: sharp during the hook scene, then a soft,
darkened version under the scene text and CTA. The cover still uses the still image. No clip = still image only; no still = star field.
The week's finished stills and clips live in `shorts/art-library/<slug>.jpg|.mp4` (Runway Gen-4 Turbo, 720x1280); copy the ones
you need to `issues/NNN/art/<video name>.jpg|.mp4`. Delete `*_frames/` before committing (they are regenerated in the render).

## Friday Night Files (weekly animated story, issues 9NN)
One 60–90 s animated reconstruction of a real case, posted Fridays 8 PM ET. Issue numbers 901, 902, … keep it apart from the briefs.
1. Push `issues/9NN/scripts.json` (one script, key `v1`) on a working branch: the **voice** stage voices it as Manu.
2. Make 8 stills + 7 Gen-4 Turbo 5 s clips in the Runway web agent; save them as `issues/9NN/art/s1.mp4 … s7.mp4` and `s8.jpg`.
3. Write `issues/9NN/story.json` (scene start times from `voice/v1.json`; see `story.js` header) and run `node story.js issues/9NN`
   locally (needs ffmpeg). It writes `final/<name>.mp4`, which is committed (the post stage uses it instead of a release asset).
4. After Papi approves, push `issues/9NN/posts.json` to main to schedule it.
