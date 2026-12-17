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
   TikTok, YouTube Shorts and Instagram Reels through Upload-Post, once only.

Secrets: `ELEVENLABS_API_KEY`, `UPLOAD_POST_API_KEY`. Push a change to `shorts/check.txt` to run **check** (keys + connected accounts; result on release `shorts-check`).
Local tools: `voice.js`, `apply-voice.js`, `make.js`, `mux.sh`, `post.js`, `engine.html`.

## Friday Night Files (weekly animated story, issues 9NN)
One 60–90 s animated reconstruction of a real case, posted Fridays 8 PM ET. Issue numbers 901, 902, … keep it apart from the briefs.
1. Push `issues/9NN/scripts.json` (one script, key `v1`) on a working branch: the **voice** stage voices it as Manu.
2. Make 8 stills + 7 Gen-4 Turbo 5 s clips in the Runway web agent; save them as `issues/9NN/art/s1.mp4 … s7.mp4` and `s8.jpg`.
3. Write `issues/9NN/story.json` (scene start times from `voice/v1.json`; see `story.js` header) and run `node story.js issues/9NN`
   locally (needs ffmpeg). It writes `final/<name>.mp4`, which is committed (the post stage uses it instead of a release asset).
4. After Papi approves, push `issues/9NN/posts.json` to main to schedule it.
