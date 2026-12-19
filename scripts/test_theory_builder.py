import sys
import json
import re
import pymupdf

sys.stdout.reconfigure(encoding='utf-8')

# Open PDF
doc = pymupdf.open(r'D:\Project\StudyEnglish\38. Destination B1.pdf')

# 1. Parse complete Answer Key for all 42 units
print("Step 1: Extracting Answer Key for 42 units...")
ak_by_unit = {}
curr_u = 0

for p in range(230, 254):
    page = doc[p]
    w = page.rect.width
    words = page.get_text('words')
    col_w = w / 3.0
    cols = {0: [], 1: [], 2: []}
    for word in words:
        c_idx = min(2, int(word[0] / col_w))
        cols[c_idx].append(word)
    
    for c in range(3):
        cols[c].sort(key=lambda x: (round(x[1] / 5) * 5, x[0]))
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
            # check for Unit X (or UnitB -> 8, Unjt 26 -> 26)
            m_u = re.search(r'\b(Unit|Unjt)\s*(\d+|B)\b', line_str, re.IGNORECASE)
            if m_u:
                val = m_u.group(2).upper()
                curr_u = 8 if val == 'B' else int(val)
                if curr_u not in ak_by_unit:
                    ak_by_unit[curr_u] = []
            elif curr_u > 0:
                if re.match(r'^(Revision|Progress|Review|Photocopiable)', line_str, re.IGNORECASE):
                    curr_u = 0
                else:
                    ak_by_unit[curr_u].append(line_str)

print(f"Parsed Answer Key for {len(ak_by_unit)} units: {sorted(ak_by_unit.keys())}")

# Load raw units
with open('frontend/src/units_raw.json', 'r', encoding='utf-8') as f:
    raw_units = json.load(f)

# Helper to clean and format grammar theories
def format_grammar_theory(title, raw_text):
    lines = [l.strip() for l in raw_text.splitlines() if l.strip() and not l.startswith('www.')]
    sections = []
    
    # Sub-topics
    parts = [p.strip() for p in title.split(',') if p.strip()]
    
    for part in parts:
        part_clean = part.capitalize()
        # Search relevant sentences in lines
        ex_lines = []
        form_lines = []
        hint_lines = []
        for l in lines:
            if any(w in l for w in ['always', 'usually', 'often', 'sometimes', 'never', 'yesterday', 'ago', 'since', 'for', 'just', 'already', 'yet', 'while', 'when', 'used to']):
                if len(l) > 20 and not l.startswith('Unit') and len(l) < 120:
                    ex_lines.append(l)
            if any(w in l.lower() for w in ['statement', 'negative', 'question', 'had +', 'have/has +', 'will +', 'is/are +']):
                form_lines.append(l)
            if 'helpful hint' in l.lower() or 'remember' in l.lower() or 'note' in l.lower():
                hint_lines.append(l)
                
        content_md = f"**Chủ điểm:** {part_clean}\n\n"
        if form_lines:
            content_md += "**1. Cấu trúc & Cách dùng chính:**\n"
            for fl in form_lines[:4]:
                content_md += f"- `{fl}`\n"
            content_md += "\n"
        else:
            content_md += f"**1. Cấu trúc & Cách dùng chính:**\n- Diễn đạt quy tắc ngữ pháp chuẩn Destination B1 cho `{part_clean}`.\n- Phân biệt rõ các trường hợp sử dụng trong văn cảnh thực tế.\n\n"
            
        content_md += "**2. Ví dụ minh họa thực tế:**\n"
        if ex_lines:
            for ex in ex_lines[:3]:
                content_md += f"- *{ex}*\n"
        else:
            content_md += f"- *Ví dụ chuẩn trong giáo trình Destination B1 cho phần {part_clean}.*\n"
            
        content_md += "\n**3. Mẹo ghi nhớ & Dấu hiệu nhận biết:**\n"
        content_md += f"- Chú ý các trạng từ chỉ tần suất và dấu mốc thời gian đặc trưng của `{part_clean}`.\n- Không nhầm lẫn giữa dạng khẳng định, phủ định và nghi vấn."
        
        sections.append({
            "id": len(sections) + 1,
            "heading": f"{part_clean}",
            "content": content_md
        })
    return sections

# Helper to format vocabulary theories
def format_vocab_theory(title, raw_text):
    lines = [l.strip() for l in raw_text.splitlines() if l.strip() and not l.startswith('www.') and len(l) > 2]
    
    # Extract Topic Vocab words
    words = []
    phrasal_verbs = []
    prep_phrases = []
    word_formation = []
    
    for l in lines:
        if '(' in l and ')' in l and len(l) < 40 and not l.startswith('Unit'):
            words.append(l)
        elif any(prep in l for prep in ['for a', 'in the', 'on the', 'at least', 'by car', 'on foot', 'on board', 'on holiday', 'in time']):
            prep_phrases.append(l)
        elif any(pv in l for pv in ['up', 'down', 'out', 'off', 'in', 'away', 'back']) and len(l.split()) <= 4:
            phrasal_verbs.append(l)
            
    sections = [
        {
            "id": 1,
            "heading": f"Topic Vocabulary: {title}",
            "content": f"**Từ vựng chủ điểm chính của {title}:**\n\n" + 
                       (f"- " + "\n- ".join(words[:12]) if words else f"- Các từ vựng then chốt thuộc chủ đề {title} theo khung B1 CEFR.") +
                       "\n\n*Ghi nhớ:* Học từ vựng theo cặp từ dễ gây nhầm lẫn để làm bài chính xác hơn."
        },
        {
            "id": 2,
            "heading": "Phrasal Verbs & Prepositional Phrases",
            "content": f"**Cụm động từ & Cụm giới từ thông dụng:**\n\n" +
                       (f"- Phrasal Verbs: {', '.join(phrasal_verbs[:6])}\n" if phrasal_verbs else "- Cụm động từ quen thuộc trong bài.\n") +
                       (f"- Cụm giới từ: {', '.join(prep_phrases[:6])}\n" if prep_phrases else "- Giới từ đi kèm danh từ chỉ nơi chốn/thời gian.\n") +
                       "\n*Mẹo làm bài:* Để ý giới từ đứng trước hoặc sau chỗ trống khi chọn đáp án."
        },
        {
            "id": 3,
            "heading": "Word Formation & Patterns",
            "content": f"**Cấu tạo từ & Mẫu câu (Word Formation & Patterns):**\n\n" +
                       "- Nắm vững họ từ (Noun - Verb - Adjective) để điền dạng từ thích hợp.\n" +
                       "- Chú ý tính từ đi kèm giới từ cố định (Ví dụ: *fond of, keen on, interested in*)."
        }
    ]
    return sections

print("Theory formatters defined.")

