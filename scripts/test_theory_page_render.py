import sys
import os
import pymupdf

sys.stdout.reconfigure(encoding='utf-8')
doc = pymupdf.open(r'D:\Project\StudyEnglish\38. Destination B1.pdf')

os.makedirs('frontend/public/unit_assets', exist_ok=True)

# Map each unit to its theory page
# In Destination B1:
# Unit 1 theory is page 3 (book page 6)
# Unit 2 theory is page 6 (book page 9)
# Unit 3 theory is page 9 (book page 12)
# Unit 4 theory is page 13 (book page 16)
# Unit 5 theory is page 16 (book page 19)
# Unit 6 theory is page 19 (book page 22)
# Let's verify by searching "Unit X" on each page
theory_page_map = {}
for p in range(3, 220):
    text = doc[p].get_text('text')
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    for l in lines[:5]:
        if l in ['Grammar', '- Vocabulary', 'Vocabulary']:
            # check next lines
            for l2 in lines[:10]:
                if any(kw in l2 for kw in ['statement', 'negative', 'topic vocabulary', 'Topic vocabulary', 'have/has +', 'had +']):
                    # This is a theory page!
                    # Find unit number
                    for l3 in lines[:15]:
                        if 'Unit ' in l3:
                            import re
                            m = re.search(r'\bUnit\s*(\d+)\b', l3, re.IGNORECASE)
                            if m:
                                u_num = int(m.group(1))
                                if u_num not in theory_page_map:
                                    theory_page_map[u_num] = p

print(f"Detected theory pages for {len(theory_page_map)} units:")
for u in sorted(theory_page_map.keys())[:10]:
    print(f"   Unit {u} -> PDF Page {theory_page_map[u]}")

