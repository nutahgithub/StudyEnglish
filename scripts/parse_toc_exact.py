import sys
import re
import pymupdf

sys.stdout.reconfigure(encoding='utf-8')
doc = pymupdf.open(r'D:\Project\StudyEnglish\38. Destination B1.pdf')

toc1 = doc[1].get_text('text')
toc2 = doc[2].get_text('text')

# Let's inspect the TOC lines
for idx, text in enumerate([toc1, toc2]):
    print(f"=== TOC Page {idx+1} ===")
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    for l in lines:
        if 'unit' in l.lower() or 'pages' in l.lower() or re.match(r'^\d+$', l):
            print("  ", l)

