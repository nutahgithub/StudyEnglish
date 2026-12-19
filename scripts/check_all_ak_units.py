import sys
import re
import pymupdf

sys.stdout.reconfigure(encoding='utf-8')
doc = pymupdf.open(r'D:\Project\StudyEnglish\38. Destination B1.pdf')

found_units = set()
for p in range(230, 254):
    text = doc[p].get_text('text')
    matches = re.findall(r'\bUnit\s*(\d+)\b', text, re.IGNORECASE)
    for m in matches:
        found_units.add(int(m))

print(f"Total units detected in Answer Key: {len(found_units)} / 42")
print("Units detected:", sorted(list(found_units)))
missing = [i for i in range(1, 43) if i not in found_units]
print("Missing from initial scan:", missing)

