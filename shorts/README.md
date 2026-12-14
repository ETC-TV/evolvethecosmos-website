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
