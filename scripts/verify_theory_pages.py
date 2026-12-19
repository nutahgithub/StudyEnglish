import sys
import pymupdf

sys.stdout.reconfigure(encoding='utf-8')
doc = pymupdf.open(r'D:\Project\StudyEnglish\38. Destination B1.pdf')

for p in [3, 6, 9, 15, 18, 21]:
    t = doc[p].get_text('text')[:300].replace('\n', ' ')
    print(f"Page {p:2d}: {t}")

