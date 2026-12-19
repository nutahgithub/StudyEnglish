import sys
import pymupdf

sys.stdout.reconfigure(encoding='utf-8')
doc = pymupdf.open(r'D:\Project\StudyEnglish\38. Destination B1.pdf')

page = doc[230]
# Page 230 width
w = page.rect.width
print("Page width:", w)

# Get words: (x0, y0, x1, y1, word, block_no, line_no, word_no)
words = page.get_text('words')

# Let's sort words into 3 columns:
# col 0: x < w/3, col 1: w/3 <= x < 2w/3, col 2: x >= 2w/3
cols = {0: [], 1: [], 2: []}
col_w = w / 3.0
for word in words:
    col_idx = min(2, int(word[0] / col_w))
    cols[col_idx].append(word)

for c in range(3):
    print(f"\n--- COLUMN {c} ---")
    # sort by y0
    cols[c].sort(key=lambda x: (round(x[1] / 5) * 5, x[0]))
    # Group words into lines by y0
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
    for l in lines[:30]:
        print(l)

