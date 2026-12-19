import sys
import json
import re

sys.stdout.reconfigure(encoding='utf-8')

with open('frontend/src/units_raw.json', 'r', encoding='utf-8') as f:
    raw_units = json.load(f)

print(f"Total units in raw: {len(raw_units)}")
for u in raw_units[:5]:
    t = u['theoryRaw']
    lines = [l.strip() for l in t.splitlines() if l.strip() and not l.startswith('www.')]
    print(f"--- Unit {u['id']}: {u['title']} ({len(lines)} lines) ---")
    print("\n".join(lines[:10]))

