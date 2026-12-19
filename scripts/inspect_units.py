import sys
import json

sys.stdout.reconfigure(encoding='utf-8')
with open('frontend/src/units_raw.json', 'r', encoding='utf-8') as f:
    raw = json.load(f)

for u in raw[1:6]:
    print(f"=== UNIT {u['id']}: {u['title']} ===")
    lines = [l.strip() for l in u['exerciseRaw'].splitlines() if l.strip()]
    for l in lines[:15]:
        print("  ", l[:80])

