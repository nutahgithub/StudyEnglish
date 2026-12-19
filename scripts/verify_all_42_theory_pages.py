import sys
import json
import pymupdf

sys.stdout.reconfigure(encoding='utf-8')
doc = pymupdf.open(r'D:\Project\StudyEnglish\38. Destination B1.pdf')

with open('frontend/src/destination_b1_data.json', encoding='utf-8') as f:
    data = json.load(f)

# PDF theory page mapping
theory_pdf_pages = {
    1: 3, 2: 6, 3: 9, 4: 15, 5: 18, 6: 21,
    7: 27, 8: 30, 9: 33, 10: 39, 11: 42, 12: 45,
    13: 51, 14: 54, 15: 57, 16: 63, 17: 66, 18: 69,
    19: 75, 20: 78, 21: 81, 22: 91, 23: 94, 24: 97,
    25: 103, 26: 106, 27: 109, 28: 115, 29: 121, 30: 127,
    31: 130, 32: 133, 33: 139, 34: 142, 35: 145, 36: 151,
    37: 154, 38: 157, 39: 163, 40: 166, 41: 169, 42: 175
}

matches = 0
for u in data:
    u_id = u['id']
    pdf_p = theory_pdf_pages.get(u_id)
    if pdf_p < len(doc):
        t = doc[pdf_p].get_text('text')[:300].replace('\n', ' ')
        # Check if first word of title is in text
        title_word = u['title'].split()[0].lower()
        if title_word in t.lower() or u['title'][:10].lower() in t.lower() or 'grammar' in t.lower() or 'vocabulary' in t.lower():
            matches += 1
            print(f"Unit {u_id:2d} (p.{pdf_p}): Match! Title: {u['title'][:30]}")
        else:
            print(f"Unit {u_id:2d} (p.{pdf_p}): Check text: {t[:60]}")

print(f"\nTotal matches: {matches} / 42")

