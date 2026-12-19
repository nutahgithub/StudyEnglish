import sys
import os
import re
import pymupdf

sys.stdout.reconfigure(encoding='utf-8')
doc = pymupdf.open(r'D:\Project\StudyEnglish\38. Destination B1.pdf')

os.makedirs('frontend/public/unit_assets', exist_ok=True)

# Scan all pages for theory starts
unit_theory_pages = {}

for p in range(len(doc)):
    text = doc[p].get_text('text')
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    if not lines:
        continue
    # check first 5 lines
    top_text = " ".join(lines[:6]).lower()
    if 'grammar' in top_text or 'vocabulary' in top_text:
        # Check if it has theory keywords
        if any(kw in top_text for kw in ['simple', 'continuous', 'perfect', 'modals', 'passive', 'used to', 'topic vocabulary', 'prepositions', 'nouns', 'articles', 'relative', 'reported', 'conditionals', 'ing and infinitive', 'connectives', 'causative', 'wish', 'direct and indirect', 'both, either', 'comparatives']):
            # find unit number
            for l in lines[:10]:
                m = re.search(r'\bUnit\s*(\d+)\b', l, re.IGNORECASE)
                if m:
                    u_id = int(m.group(1))
                    if 1 <= u_id <= 42 and u_id not in unit_theory_pages:
                        unit_theory_pages[u_id] = p
                        break

print(f"Detected theory pages for {len(unit_theory_pages)} units:")
for u_id in sorted(unit_theory_pages.keys()):
    p = unit_theory_pages[u_id]
    print(f"   Unit {u_id:2d} -> Page {p}")
    # Render page image
    page = doc[p]
    pix = page.get_pixmap(dpi=130)
    out_img = f"frontend/public/unit_assets/unit_{u_id}_theory.png"
    pix.save(out_img)

print("Exported theory images to frontend/public/unit_assets/!")

