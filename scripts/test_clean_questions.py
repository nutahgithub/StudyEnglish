import sys
import json
import re

sys.stdout.reconfigure(encoding='utf-8')

with open('frontend/src/units_raw.json', 'r', encoding='utf-8') as f:
    raw_units = json.load(f)

def extract_clean_questions_for_unit(u_id, exercise_raw, ak_lines):
    lines = [l.strip() for l in exercise_raw.splitlines() if l.strip() and not l.startswith('--- Page') and not l.startswith('www.')]
    
    # Clean answer items from ak_lines: ignore standalone single digits 1-10
    clean_answers = []
    for ak in ak_lines:
        ak_s = ak.strip()
        if re.match(r'^\d+$', ak_s) and int(ak_s) < 30:
            continue
        if ak_s and len(ak_s) > 1 and not ak_s.startswith('Unit') and not ak_s.startswith('Review'):
            # remove leading number if present, e.g. "2 didn't come" -> "didn't come"
            m = re.match(r'^\d+[\.\s]+(.*)$', ak_s)
            clean_answers.append(m.group(1).strip() if m else ak_s)
            
    questions = []
    
    for l in lines:
        # Check if line contains a real sentence with blanks or brackets or slash
        is_sentence = len(l) > 20 and not l.startswith('Unit') and not l.startswith('Grammar') and not l.startswith('Vocabulary')
        if not is_sentence:
            continue
            
        # Ignore instruction lines
        if re.search(r'^(Complete|Circle|Choose|Rewrite|Match|Write|Look at|Underline)\b', l, re.IGNORECASE) and len(l) < 90:
            continue
            
        # Pattern 1: Slash options (Circle the correct word)
        m_slash = re.search(r'([A-Za-z\s\']+)\s*/\s*([A-Za-z\s\']+)', l)
        if m_slash and len(m_slash.group(1).split()) <= 4 and len(m_slash.group(2).split()) <= 4:
            opt1 = m_slash.group(1).strip()
            opt2 = m_slash.group(2).strip()
            # remove numbering at start
            clean_prompt = re.sub(r'^\d+[\.\s\)]+', '', l).strip()
            # replace slash with blank or highlight
            clean_prompt = clean_prompt.replace(f"{opt1} / {opt2}", f"[{opt1} / {opt2}]")
            
            # match answer from clean_answers
            correct = opt1
            for ans in clean_answers:
                if ans.lower() == opt2.lower():
                    correct = opt2
                    break
                elif ans.lower() == opt1.lower():
                    correct = opt1
                    break
                    
            questions.append({
                "id": len(questions) + 1,
                "type": "multiple_choice",
                "prompt": clean_prompt,
                "options": [opt1, opt2],
                "correctAnswer": correct,
                "explanation": f"Theo ngữ pháp Destination B1 Unit {u_id}, lựa chọn chính xác là '{correct}'."
            })
            continue
            
        # Pattern 2: Verb in brackets (Fill in the blank)
        if '(' in l and ')' in l and ('.' in l or '_' in l or '?' in l):
            clean_prompt = re.sub(r'^\d+[\.\s\)]+', '', l).strip()
            # Format dots nicely
            clean_prompt = re.sub(r'\.{3,}', '______', clean_prompt)
            # Find bracket content
            b_match = re.findall(r'\((.*?)\)', clean_prompt)
            base_word = b_match[-1] if b_match else ""
            
            # find answer
            corr = base_word
            for ans in clean_answers:
                if len(ans) > 2 and (base_word.lower() in ans.lower() or len(clean_answers) >= len(questions)):
                    # pick candidate
                    pass
            if clean_answers and len(questions) < len(clean_answers):
                corr = clean_answers[len(questions)]
                
            questions.append({
                "id": len(questions) + 1,
                "type": "fill_in_the_blank",
                "prompt": clean_prompt,
                "options": None,
                "correctAnswer": corr,
                "explanation": f"Chia động từ '{base_word}' phù hợp với thì và cấu trúc câu: '{corr}'."
            })
            continue

        # Pattern 3: Standard blank with dots (e.g. vocabulary or missing word)
        if ('.....' in l or '____' in l) and len(l) > 25:
            clean_prompt = re.sub(r'^\d+[\.\s\)]+', '', l).strip()
            clean_prompt = re.sub(r'\.{3,}', '______', clean_prompt)
            corr = clean_answers[len(questions)] if len(questions) < len(clean_answers) else "answer"
            questions.append({
                "id": len(questions) + 1,
                "type": "fill_in_the_blank",
                "prompt": clean_prompt,
                "options": None,
                "correctAnswer": corr,
                "explanation": f"Từ thích hợp để hoàn thành câu chuẩn xác: '{corr}'."
            })
            
    return questions

# Test on Unit 1 and 2
for u in raw_units[:3]:
    q_list = extract_clean_questions_for_unit(u['id'], u['exerciseRaw'], [])
    print(f"Unit {u['id']}: {u['title']} -> extracted {len(q_list)} clean questions.")
    for q in q_list[:3]:
        print(f"   [{q['type']}] {q['prompt'][:65]} -> Ans: {q['correctAnswer']}")

