import sys
import json
import re

sys.stdout.reconfigure(encoding='utf-8')
with open('frontend/src/units_raw.json', 'r', encoding='utf-8') as f:
    raw = json.load(f)

u1 = raw[0]
print(f"=== UNIT 1: {u1['title']} ===")
lines = [l.strip() for l in u1['exerciseRaw'].splitlines() if l.strip() and not l.startswith('--- Page') and not l.startswith('www.')]

# Find all instructions
instructions = []
for l in lines:
    if re.search(r'(\bLook at\b|\bComplete\b|\bRewrite\b|\bCircle\b|\bUnderline\b|\bMatch\b|\bChoose\b)', l, re.IGNORECASE) and len(l) > 15:
        instructions.append(l)

print(f"Found {len(instructions)} exercise instructions in Unit 1:")
for idx, inst in enumerate(instructions):
    print(f"   [{chr(65+idx)}] {inst[:85]}")

