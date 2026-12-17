# Title: Evolve The Cosmos — weekly social pack builder
"""
Builds social/NNN/ (pack.json + index.html + JPG slides) and social/latest.json
from an issue's social drafts, so an outside agent (Meta Muse) can fetch the
week's Instagram carousels and Threads posts from one public URL.

Usage:
  python3 tools/build_social_pack.py NNN <drafts-dir> <monday-of-posting-week YYYY-MM-DD>
  python3 tools/build_social_pack.py NNN <drafts-dir> <date-of-first-short YYYY-MM-DD> --daily

--daily (nightly cadence since 2026-12-16: one Short every night at 7 PM ET). Story items follow the Shorts
in file order: story thread k goes out on Short k's night at 19:15 ET, story carousel k the next day at
12:00 ET. The roundup ("week-in-*" carousel, "The week in ..." thread) goes out the first day at 09:00 ET.
Write the drafts in the same order as the week's Shorts.

<drafts-dir> holds instagram-carousels.md, x-threads.md and carousels/<name>/<name>-NN.png
(the layout the weekly social step already writes to /mnt/project-files/uap-briefs/social/issue-NNN/).
"""
import datetime as dt
import html
import json
import re
import sys
from pathlib import Path

from PIL import Image

SITE = "https://evolvethecosmos.com"
ROOT = Path(__file__).resolve().parent.parent

# Reels/Shorts go out Mon/Tue/Wed 7 PM ET, so carousels take the other days.
# Offsets are days after the posting week's Monday; times are ET.
CAROUSEL_SLOTS = [(3, "12:00"), (4, "12:00"), (5, "12:00"), (6, "12:00")]
# Threads posts follow the X plan: roundup Monday morning, story threads with their Reel.
THREAD_SLOTS = [(0, "09:00"), (1, "19:00"), (0, "19:00"), (2, "19:00")]


def parse_carousels(text):
    out = []
    for m in re.finditer(r"^## \d+\. ([a-z0-9-]+) \((\d+) slides\).*?\n\*\*Caption:\*\*\n(.*?)(?=\n---|\Z)", text, re.S | re.M):
        out.append({"name": m.group(1), "slides": int(m.group(2)), "caption": m.group(3).strip()})
    return out


def parse_threads(text):
    out = []
    for block in re.split(r"^## Thread \d+ · ", text, flags=re.M)[1:]:
        title = block.split("\n", 1)[0]
        title = re.sub(r"\s*\(.*\)\s*$", "", title).strip()
        posts = [p.strip() for p in re.split(r"^\[\d+/\d+\]\n", block, flags=re.M)[1:]]
        posts = [re.split(r"\n---", p)[0].strip() for p in posts]
        out.append({"title": title, "posts": posts})
    return out


def is_roundup(name):
    return name.startswith("week-in") or name.lower().startswith("the week in")


def daily_slots(names, story_offset, story_time):
    out, k = [], 0
    for n in names:
        if is_roundup(n):
            out.append((0, "09:00"))
        else:
            out.append((k + story_offset, story_time))
            k += 1
    return out


def slot(monday, offset_time):
    off, hhmm = offset_time
    return f"{(monday + dt.timedelta(days=off)).isoformat()} {hhmm} America/New_York"


def main():
    issue, drafts, monday = sys.argv[1], Path(sys.argv[2]), dt.date.fromisoformat(sys.argv[3])
    daily = "--daily" in sys.argv[4:]
    out_dir = ROOT / "social" / issue
    out_dir.mkdir(parents=True, exist_ok=True)

    carousels = parse_carousels((drafts / "instagram-carousels.md").read_text())
    threads = parse_threads((drafts / "x-threads.md").read_text())
    if not carousels or not threads:
        sys.exit("No carousels or threads parsed; check the drafts format.")

    c_slots = daily_slots([c["name"] for c in carousels], 1, "12:00") if daily else [CAROUSEL_SLOTS[i % len(CAROUSEL_SLOTS)] for i in range(len(carousels))]
    t_slots = daily_slots([t["title"] for t in threads], 0, "19:15") if daily else [THREAD_SLOTS[i % len(THREAD_SLOTS)] for i in range(len(threads))]

    items = []
    for i, c in enumerate(carousels):
        urls = []
        for n in range(1, c["slides"] + 1):
            src = drafts / "carousels" / c["name"] / f"{c['name']}-{n:02d}.png"
            dst = out_dir / f"{c['name']}-{n:02d}.jpg"
            Image.open(src).convert("RGB").save(dst, "JPEG", quality=90)
            urls.append(f"{SITE}/social/{issue}/{dst.name}")
        items.append({
            "platform": "instagram", "type": "carousel", "id": c["name"],
            "suggested_time": slot(monday, c_slots[i]),
            "caption": c["caption"], "images": urls,
        })
    for i, t in enumerate(threads):
        items.append({
            "platform": "threads", "type": "thread", "id": f"thread-{i + 1}", "title": t["title"],
            "suggested_time": slot(monday, t_slots[i]),
            "posts": t["posts"],
        })

    pack = {"issue": issue, "brief": f"{SITE}/briefs/{issue}/", "status": "approved-for-scheduling",
            "rules": "Post images in listed order. Keep captions as written. Link only in the last Threads post.",
            "items": items}
    (out_dir / "pack.json").write_text(json.dumps(pack, indent=2, ensure_ascii=False) + "\n")
    (ROOT / "social" / "latest.json").write_text(json.dumps(
        {"issue": issue, "pack": f"{SITE}/social/{issue}/pack.json", "page": f"{SITE}/social/{issue}/"}, indent=2) + "\n")

    e = html.escape
    rows = []
    for it in items:
        if it["type"] == "carousel":
            imgs = "".join(f'<a href="{e(u)}"><img src="{e(u)}" width="135" height="169" alt="" loading="lazy"></a>' for u in it["images"])
            rows.append(f'<section><h2>Instagram · {e(it["id"])}</h2><p class="t">{e(it["suggested_time"])}</p><div class="imgs">{imgs}</div><pre>{e(it["caption"])}</pre></section>')
        else:
            posts = "".join(f"<pre>{e(p)}</pre>" for p in it["posts"])
            rows.append(f'<section><h2>Threads · {e(it["title"])}</h2><p class="t">{e(it["suggested_time"])}</p>{posts}</section>')
    page = f"""<!DOCTYPE html>
<!-- Title: UAP Research Desk social pack {e(issue)} -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Social pack {e(issue)} · UAP Research Desk</title>
<style>body{{font-family:system-ui,sans-serif;background:#0b0f1a;color:#e5e7eb;max-width:900px;margin:auto;padding:24px}}
section{{border-top:1px solid #334155;padding:16px 0}}.t{{color:#22d3ee}}.imgs{{display:flex;flex-wrap:wrap;gap:6px}}
pre{{white-space:pre-wrap;background:#111827;padding:12px;border-radius:8px}}a{{color:#22d3ee}}</style></head>
<body><h1>UAP Research Desk · social pack {e(issue)}</h1>
<p>Machine-readable version: <a href="pack.json">pack.json</a>. Brief: <a href="{e(pack['brief'])}">{e(pack['brief'])}</a></p>
{''.join(rows)}
<!-- End of social pack page --></body></html>
"""
    (out_dir / "index.html").write_text(page)
    print(f"Wrote {len(items)} items to social/{issue}/")


if __name__ == "__main__":
    main()

# End of tools/build_social_pack.py
