import sys
import re
import pymupdf

sys.stdout.reconfigure(encoding='utf-8')
doc = pymupdf.open(r'D:\Project\StudyEnglish\38. Destination B1.pdf')

unit_page_map = {}

for p in range(len(doc)):
    text = doc[p].get_text('text')
    # search for Unit X header at top of page
    matches = re.findall(r'\bUnit\s*(\d+)\b', text, re.IGNORECASE)
    for m in matches:
        u_id = int(m)
        if 1 <= u_id <= 42:
            if u_id not in unit_page_map:
                unit_page_map[u_id] = []
            if p not in unit_page_map[u_id]:
                unit_page_map[u_id].append(p)

print(f"Mapped {len(unit_page_map)} units to pages:")
for u_id in sorted(unit_page_map.keys())[:15]:
    pages = unit_page_map[u_id]
    print(f"   Unit {u_id:2d}: Pages {pages}")

