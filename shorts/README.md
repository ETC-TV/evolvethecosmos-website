# UAP Research Desk — weekly shorts (cloud pipeline)

Renders the 3 weekly shorts and schedules them after approval, using the **UAP shorts** GitHub Action
(`.github/workflows/uap-shorts.yml`). Nothing is posted until Papi approves and the `post` stage is run.

1. Write `issues/NNN/scripts.json`: `{"v1":{"name":"UAP-NNN-slug","text":"…"},…}` (ending with "evolve the cosmos dot com.").
2. Run stage **voice** for NNN on your branch. It voices each script as Manu (ElevenLabs API) and commits
   `issues/NNN/voice/<key>.mp3` and `<key>.json` (word `starts` + `dur`) to that branch.
3. Write `issues/NNN/data.js` (scenes, CTA, covers; see `issues/001/data.js`) with `starts`/`dur` copied from the voice JSON.
4. Run stage **render**. Finals, covers and check stills go to the draft release `shorts-NNN` (visible only to repo admins).
5. After approval, write `issues/NNN/posts.json` on `main` and run stage **post**. It schedules each video on
   TikTok, YouTube Shorts and Instagram Reels through Upload-Post, once only.

Secrets: `ELEVENLABS_API_KEY`, `UPLOAD_POST_API_KEY`. Stage **check** confirms the Upload-Post accounts.
Local tools: `voice.js`, `apply-voice.js`, `make.js`, `mux.sh`, `post.js`, `engine.html`.
