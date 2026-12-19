import sys
import json

sys.stdout.reconfigure(encoding='utf-8')
with open('frontend/src/destination_b1_data.json', encoding='utf-8') as f:
    data = json.load(f)

for u in data[:10]:
    total_q = sum(len(ex['questions']) for ex in u['exercises'])
    print(f"Unit {u['id']:2d}: {u['title'][:32]:32s} -> {len(u['exercises'])} Exercises, {total_q:2d} Questions")

