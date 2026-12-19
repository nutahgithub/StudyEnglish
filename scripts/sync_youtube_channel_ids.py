import json
import re
import subprocess
import sys
from pathlib import Path

if sys.platform == "win32":
    sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / "frontend" / "src" / "video_series_data.json"
CHANNEL_URL = "https://www.youtube.com/@thanh.study.channel/videos"


def main():
    print(f"Fetching published videos from {CHANNEL_URL} ...")
    res = subprocess.run(
        ["yt-dlp", "--flat-playlist", "--print", "%(id)s|||%(title)s", CHANNEL_URL],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="ignore",
    )
    if res.returncode != 0:
        print("yt-dlp failed:", res.stderr)
        sys.exit(1)

    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    updated = 0

    for line in res.stdout.splitlines():
        if "|||" not in line:
            continue
        vid, title = line.split("|||", 1)
        vid = vid.strip()
        title = title.strip()

        # Match Destination B1 / B2 / C1-C2 + Unit N or #N
        m_course = re.search(r"Destination\s+(B1|B2|C1[\-\s&]*C2)", title, re.IGNORECASE)
        m_unit = re.search(r"(?:Unit\s*|#)(\d+)", title, re.IGNORECASE)
        if not m_course or not m_unit:
            continue

        c_raw = m_course.group(1).lower()
        course = "c1c2" if "c1" in c_raw else c_raw
        unit_str = str(int(m_unit.group(1)))

        if course in data and unit_str in data[course]:
            data[course][unit_str]["youtubeId"] = vid
            updated += 1
            print(f"  [LINKED] {course.upper()} Unit {int(unit_str):02d} -> https://youtu.be/{vid} ({title})")

    DATA_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"\nSynced {updated} published YouTube videos into {DATA_PATH}!")


if __name__ == "__main__":
    main()
