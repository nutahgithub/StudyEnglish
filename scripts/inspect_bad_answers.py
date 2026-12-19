import sys
import json
import re

sys.stdout.reconfigure(encoding='utf-8')

with open('frontend/src/destination_b1_data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

for u in data:
    for ex in u['exercises']:
        for q in ex['questions']:
            if q.get('correctAnswer') == 'answer':
                print(f"Unit {u['id']} ({u['title']}): '{q['prompt'][:80]}'")

