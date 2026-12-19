import json
import re
import sys
from pathlib import Path

if sys.platform == "win32":
    sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

from curated_visual_cards_part1 import CURATED_CARDS_PART1
from curated_visual_cards_part2 import CURATED_CARDS_PART2
from import_videocreator_assets import assign_cards_to_theories

ALL_CURATED = {**CURATED_CARDS_PART1, **CURATED_CARDS_PART2}

DATA_PATH = ROOT / "frontend" / "src" / "video_series_data.json"
FRONTEND_SRC = ROOT / "frontend" / "src"

b1_units = {u["id"]: u for u in json.loads((FRONTEND_SRC / "destination_b1_data.json").read_text(encoding="utf-8"))}
b2_units = {u["id"]: u for u in json.loads((FRONTEND_SRC / "destination_b2_data.json").read_text(encoding="utf-8"))}
course_theories = {"b1": b1_units, "b2": b2_units}

data = json.loads(DATA_PATH.read_text(encoding="utf-8"))

total = 0
matched = 0
unmatched = []

for course in ["b1", "b2"]:
    for u_str, item in sorted(data[course].items(), key=lambda kv: int(kv[0])):
        u_id = int(u_str)
        for idx, vc in enumerate(item["visualCards"]):
            total += 1
            stem = Path(vc["imageUrl"]).stem
            if stem in ALL_CURATED:
                title, takeaway, en_ex, vi_meaning = ALL_CURATED[stem]
                vc["title"] = title
                vc["takeaway"] = takeaway
                vc["englishExample"] = en_ex
                vc["vietnameseMeaning"] = vi_meaning
                matched += 1
            else:
                unmatched.append((course, u_id, idx, stem))

        unit_obj = course_theories.get(course, {}).get(u_id, {})
        assign_cards_to_theories(item["visualCards"], unit_obj.get("theories", []))

DATA_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")

print(f"Total visual cards: {total}")
print(f"Matched with 100% curated textbook examples: {matched}/{total}")
if unmatched:
    print("UNMATCHED STEMS:", unmatched)

# Strict verification pass
VN_CHARS = "àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ"
errors = []
for course in ["b1", "b2"]:
    for u_str, item in data[course].items():
        for idx, vc in enumerate(item["visualCards"]):
            en = vc.get("englishExample", "").strip()
            tk = vc.get("takeaway", "").strip()
            vm = vc.get("vietnameseMeaning", "").strip()
            if len(en) < 15 or re.search(f"[{VN_CHARS}]", en, re.IGNORECASE) or en[-1] not in (".", "!", "?", "'"):
                errors.append((course, u_str, idx, "BAD_EN", en))
            if len(tk) < 20 or not re.search(f"[{VN_CHARS}]", tk, re.IGNORECASE):
                errors.append((course, u_str, idx, "BAD_TK", tk))
            if len(vm) < 12 or not re.search(f"[{VN_CHARS}]", vm, re.IGNORECASE):
                errors.append((course, u_str, idx, "BAD_VM", vm))

print(f"Strict validation errors: {len(errors)}")
for e in errors[:10]:
    print("  ERR:", e)
