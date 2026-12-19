import re
import json

def parse_answer_key(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        text = f.read()

    # Split by Unit sections in Answer key
    # Pattern: Unit 1, Unit 2, Unit 42 etc
    unit_chunks = re.split(r'\bUnit\s*(\d+)\b', text, flags=re.IGNORECASE)
    
    # map unit_id -> { exercise_letter: [answers...] }
    unit_answers = {}
    
    for i in range(1, len(unit_chunks), 2):
        u_num = int(unit_chunks[i])
        content = unit_chunks[i+1]
        # Next unit or review test stops it
        stop_match = re.search(r'\b(Review|Progress|Revision|Unit\s*\d+)\b', content, flags=re.IGNORECASE)
        if stop_match:
            content = content[:stop_match.start()]
            
        ex_chunks = re.split(r'\n\s*([A-Z])\s*\n', content)
        ex_map = {}
        for j in range(1, len(ex_chunks), 2):
            letter = ex_chunks[j]
            ans_block = ex_chunks[j+1]
            lines = [l.strip() for l in ans_block.splitlines() if l.strip()]
            answers = []
            for l in lines:
                m = re.match(r'^(\d+)\s+(.*)$', l)
                if m:
                    answers.append(m.group(2).strip())
                else:
                    answers.append(l)
            ex_map[letter] = answers
        unit_answers[u_num] = ex_map

    return unit_answers

if __name__ == '__main__':
    res = parse_answer_key(r'D:\Project\StudyEnglish\frontend\src\answer_key_raw.txt')
    print('Found answer keys for units:', sorted(res.keys()))
    print('Unit 1 answers:', res.get(1))
    print('Unit 4 answers:', res.get(4))

