import sys
import pymupdf

sys.stdout.reconfigure(encoding='utf-8')
doc = pymupdf.open(r'D:\Project\StudyEnglish\38. Destination B1.pdf')

for p in [233, 234, 243, 244]:
    print(f"=== Page {p} ===")
    t = doc[p].get_text('text')
    lines = [l.strip() for l in t.splitlines() if l.strip()]
    for l in lines:
        if any(w in l.lower() for w in ['unit', 'preposition', 'comparative', 'superlative', '8', '26']):
            print("  ", l)

