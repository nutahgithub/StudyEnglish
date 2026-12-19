import sys
import pymupdf

sys.stdout.reconfigure(encoding='utf-8')
doc = pymupdf.open(r'D:\Project\StudyEnglish\38. Destination B1.pdf')

print("Doc pages:", len(doc))
for p in range(230, 240):
    t = doc[p].get_text('text')
    lines = [l.strip() for l in t.splitlines() if l.strip()]
    unit_headers = [l for l in lines if 'Unit ' in l]
    print(f"Page {p}: Units mentioned: {unit_headers}")

