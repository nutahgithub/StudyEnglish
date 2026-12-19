import sys
import json

sys.stdout.reconfigure(encoding='utf-8')
with open('frontend/src/destination_b1_data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

for u_idx in [0, 1, 2, 9]:
    u = data[u_idx]
    print(f"\n==========================================")
    print(f"UNIT {u['id']}: {u['title']} ({u['type']})")
    print(f"Theories: {len(u['theories'])} sections")
    for t in u['theories']:
        print(f"  - {t['heading']}")
    print(f"Exercises: {len(u['exercises'])}")
    for ex in u['exercises']:
        print(f"  * Ex {ex['id']} ({len(ex['questions'])} Qs): {ex['instruction']}")
        for q in ex['questions'][:2]:
            print(f"     Q{q['id']} [{q['type']}]: {q['prompt']}")
            print(f"        Options: {q.get('options')}")
            print(f"        Correct: {q['correctAnswer']}")
            print(f"        Explain: {q.get('explanation')}")

