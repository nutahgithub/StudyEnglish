import sys
import json
import re
import pymupdf

sys.stdout.reconfigure(encoding='utf-8')

# Open PDF
doc = pymupdf.open(r'D:\Project\StudyEnglish\38. Destination B1.pdf')

with open('frontend/src/units_raw.json', 'r', encoding='utf-8') as f:
    raw_units = json.load(f)

print(f"Loaded {len(raw_units)} raw units.")

# 1. Extract Answer Key for all 42 units
# Pages 230 to 253
print("Parsing Answer Key from PDF pages 230-253...")
ak_text_by_unit = {}
curr_unit = 0

for p in range(230, 254):
    page = doc[p]
    w = page.rect.width
    words = page.get_text('words')
    # 3 columns
    col_w = w / 3.0
    cols = {0: [], 1: [], 2: []}
    for word in words:
        c_idx = min(2, int(word[0] / col_w))
        cols[c_idx].append(word)
    
    for c in range(3):
        cols[c].sort(key=lambda x: (round(x[1] / 5) * 5, x[0]))
        # Assemble lines
        lines = []
        curr_y = None
        curr_line = []
        for wrd in cols[c]:
            y = round(wrd[1] / 6) * 6
            if curr_y is None or abs(y - curr_y) <= 4:
                curr_line.append(wrd[4])
                curr_y = y
            else:
                lines.append(" ".join(curr_line))
                curr_line = [wrd[4]]
                curr_y = y
        if curr_line:
            lines.append(" ".join(curr_line))
            
        for line in lines:
            line_str = line.strip()
            # check for Unit X
            m_u = re.match(r'^Unit\s*(\d+)$', line_str, re.IGNORECASE)
            if m_u:
                curr_unit = int(m_u.group(1))
                if curr_unit not in ak_text_by_unit:
                    ak_text_by_unit[curr_unit] = []
            elif curr_unit > 0:
                if re.match(r'^(Revision|Progress|Review|Photocopiable)', line_str, re.IGNORECASE):
                    curr_unit = 0
                else:
                    ak_text_by_unit[curr_unit].append(line_str)

print("Answer Key units found:", sorted(ak_text_by_unit.keys()))
for u in [1, 2, 3]:
    print(f"Unit {u} raw AK lines count: {len(ak_text_by_unit.get(u, []))}")
    print("Sample AK lines:", ak_text_by_unit.get(u, [])[:15])

