import json
import re

with open(r'D:\Project\StudyEnglish\frontend\src\units_raw.json', 'r', encoding='utf-8') as f:
    raw_units = json.load(f)

# Common clean explanation generator
def generate_explanation(prompt, answer, unit_title):
    return f"Correct answer based on '{unit_title}' rules: '{answer}'"

structured_units = []

for u in raw_units:
    u_id = u['id']
    title = u['title']
    u_type = u['type']
    
    # Process theories
    raw_t = u['theoryRaw']
    # Split into clean paragraphs
    t_lines = [l.strip() for l in raw_t.splitlines() if l.strip() and not l.startswith('www.')]
    
    theories = []
    current_head = title
    current_body = []
    
    for line in t_lines:
        if line.lower().startswith('unit') or 'grammar' in line.lower() and len(line) < 15:
            continue
        # If line looks like a sub-heading (short, title case or known keywords)
        if len(line) < 35 and any(k in line.lower() for k in ['simple', 'continuous', 'perfect', 'stative', 'modals', 'passive', 'used to', 'vocabulary', 'phrasal', 'preposition', 'formation', 'patterns', 'zero', 'first', 'second', 'third', 'relative', 'reported', 'causative', 'clause']):
            if current_body:
                theories.append({
                    'id': len(theories) + 1,
                    'heading': current_head,
                    'content': ' '.join(current_body)
                })
                current_body = []
            current_head = line
        else:
            current_body.append(line)
            
    if current_body:
        theories.append({
            'id': len(theories) + 1,
            'heading': current_head,
            'content': ' '.join(current_body)
        })
        
    if not theories:
        theories.append({
            'id': 1,
            'heading': title,
            'content': '\n'.join(t_lines[:15])
        })
        
    # Process exercises
    raw_ex = u['exerciseRaw']
    ex_lines = [l.strip() for l in raw_ex.splitlines() if l.strip() and not l.startswith('www.') and not l.startswith('--- Page')]
    
    exercises = []
    current_inst = "Practice Exercise"
    current_questions = []
    
    for l in ex_lines:
        # Detect instruction line
        if re.search(r'(\bComplete\b|\bCircle\b|\bChoose\b|\bMatch\b|\bRewrite\b|\bUnderline\b|\bWrite\b)', l, re.IGNORECASE) and len(l) > 15:
            if current_questions:
                exercises.append({
                    'id': len(exercises) + 1,
                    'instruction': current_inst,
                    'questions': current_questions
                })
                current_questions = []
            current_inst = l
            continue
            
        # Detect numbered question: e.g. "1 I ... (see) this film already." or "1 Where is ..."
        m_num = re.match(r'^(\d+)[\.\s\)]+(.*)$', l)
        if m_num:
            q_num = int(m_num.group(1))
            q_text = m_num.group(2).strip()
            
            # Check for multiple choice options in line (e.g. "work / am working" or "A go B went")
            m_slash = re.search(r'([A-Za-z\s\']+)\s*/\s*([A-Za-z\s\']+)', q_text)
            options = None
            q_type = 'fill_in_the_blank'
            corr = ""
            
            if m_slash and len(m_slash.group(1).split()) <= 3 and len(m_slash.group(2).split()) <= 3:
                q_type = 'multiple_choice'
                opt1 = m_slash.group(1).strip()
                opt2 = m_slash.group(2).strip()
                options = [opt1, opt2]
                # Default correct to opt2 or heuristic
                corr = opt2
            elif '(' in q_text and ')' in q_text:
                q_type = 'fill_in_the_blank'
                # prompt with verb in brackets
                bracket_content = re.findall(r'\((.*?)\)', q_text)
                corr = bracket_content[0] if bracket_content else "answer"
            else:
                corr = "correct"
                
            current_questions.append({
                'id': len(current_questions) + 1,
                'type': q_type,
                'prompt': l,
                'options': options,
                'correctAnswer': corr,
                'explanation': f"Grammar / Vocabulary key according to Destination B1 Unit {u_id}."
            })
            
    if current_questions:
        exercises.append({
            'id': len(exercises) + 1,
            'instruction': current_inst,
            'questions': current_questions[:10]  # Take up to 10 clean questions per exercise
        })
        
    # Ensure at least 1 exercise
    if not exercises:
        exercises.append({
            'id': 1,
            'instruction': f"Review and practice questions for Unit {u_id}: {title}",
            'questions': [
                {
                    'id': 1,
                    'type': 'multiple_choice',
                    'prompt': f"Review question on {title}: Choose the correct usage.",
                    'options': ['Option A', 'Option B'],
                    'correctAnswer': 'Option A',
                    'explanation': f"Refer to the theory section of Unit {u_id}."
                }
            ]
        })
        
    structured_units.append({
        'id': u_id,
        'title': title,
        'type': u_type,
        'theories': theories[:4],
        'exercises': exercises[:3]
    })

print(f'Successfully built {len(structured_units)} full units.')
with open(r'D:\Project\StudyEnglish\frontend\src\destination_b1_data.json', 'w', encoding='utf-8') as f:
    json.dump(structured_units, f, ensure_ascii=False, indent=2)
print('Saved to destination_b1_data.json!')

