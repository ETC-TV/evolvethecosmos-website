// Title: UAP Research Desk — daily public stats snapshot (YouTube, TikTok, Kit)
// Reads public counts without any login, so the morning report works even when Papi's Mac is asleep.
// Writes metrics/out/latest.json. Each source is independent: one failing does not stop the others.
const fs = require("fs");

const YT_CHANNEL = "UCqJacDHokDdi6i-3oaA-O7Q";
const TIKTOK_USER = "thewatcherbeyondtheveil";
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

async function get(url, headers = {}) {
  const r = await fetch(url, { headers: { "user-agent": UA, "accept-language": "en-US,en;q=0.9", ...headers } });
  if (!r.ok) throw new Error(`${url} -> HTTP ${r.status}`);
  return r.text();
}

async function youtube() {
  const xml = await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${YT_CHANNEL}`);
  const videos = xml.split("<entry>").slice(1).map((e) => ({
    id: (e.match(/<yt:videoId>([^<]+)/) || [])[1],
    title: (e.match(/<title>([^<]+)/) || [])[1],
    published: (e.match(/<published>([^<]+)/) || [])[1],
    views: Number((e.match(/<media:statistics views="(\d+)"/) || [])[1] ?? NaN),
    likes: Number((e.match(/<media:starRating count="(\d+)"/) || [])[1] ?? NaN),
  }));
  let subscribers = null;
  try {
    const html = await get(`https://www.youtube.com/channel/${YT_CHANNEL}`, { cookie: "CONSENT=YES+1" });
    const m = html.match(/"([\d.,]+[KM]?) subscribers?"/) || html.match(/([\d.,]+[KM]?)\s*subscribers?/);
    if (m) subscribers = m[1];
    else console.error("youtube subscribers: not in page;", (html.match(/.{80}subscriber.{80}/) || ["no 'subscriber' text"])[0]);
  } catch (e) { console.error("youtube subscribers:", e.message); }
  return { subscribers, videos };
}

async function tiktok() {
  const html = await get(`https://www.tiktok.com/@${TIKTOK_USER}`);
  const m = html.match(/"followerCount":(\d+).*?"heartCount":(\d+).*?"videoCount":(\d+)/s);
  if (!m) throw new Error("tiktok: stats not found in page (likely a bot check)");
  return { followers: Number(m[1]), likes: Number(m[2]), videos: Number(m[3]) };
}

async function kit() {
  const key = process.env.KIT_API_KEY;
  if (!key) return { skipped: "no KIT_API_KEY secret" };
  const r = await fetch("https://api.kit.com/v4/subscribers?status=active&include_total_count=true&per_page=1", { headers: { "X-Kit-Api-Key": key } });
  if (!r.ok) throw new Error(`kit -> HTTP ${r.status}`);
  const j = await r.json();
  return { subscribers: j.pagination?.total_count ?? null };
}

(async () => {
  const out = { taken_at: new Date().toISOString() };
  for (const [name, fn] of Object.entries({ youtube, tiktok, kit })) {
    try { out[name] = await fn(); } catch (e) { out[name] = { error: e.message }; }
  }
  fs.mkdirSync("metrics/out", { recursive: true });
  fs.writeFileSync("metrics/out/latest.json", JSON.stringify(out, null, 2));
  console.log(JSON.stringify(out, null, 2));
})();
