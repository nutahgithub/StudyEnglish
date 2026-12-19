import sys
import json

sys.stdout.reconfigure(encoding="utf-8")

with open("frontend/src/destination_b1_data.json", "r", encoding="utf-8") as f:
    data = json.load(f)

print(f"Total units loaded: {len(data)}")

bad_units = []
for u in data:
    u_id = u["id"]
    exs = u.get("exercises", [])
    total_q = sum(len(e.get("questions", [])) for e in exs)
    bad_q = sum(1 for e in exs for q in e.get("questions", []) if q.get("correctAnswer") == "correct" or len(q.get("prompt", "")) < 10)
    theories = u.get("theories", [])
    if bad_q > 0 or total_q < 4 or len(theories) == 0:
        bad_units.append((u_id, u["title"], total_q, bad_q, len(theories)))

print(f"Units with issues: {len(bad_units)} / {len(data)}")
for b in bad_units:
    print(f"Unit {b[0]:2d}: {b[1][:30]:30s} | Total Q: {b[2]:2d} | Bad Q: {b[3]:2d} | Theories: {b[4]}")

