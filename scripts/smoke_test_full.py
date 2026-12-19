import sys
import json
import urllib.request

sys.stdout.reconfigure(encoding='utf-8')

print("=== SMOKE TEST 1: SERVER REACHABILITY ===")
try:
    req = urllib.request.urlopen("http://localhost:5173/")
    code = req.getcode()
    html = req.read().decode('utf-8')
    print(f"Server response code: {code}")
    print(f"Title in HTML: {'Destination B1 Master' in html}")
except Exception as e:
    print(f"Server check error: {e}")

print("\n=== SMOKE TEST 2: DATASET INTEGRITY ACROSS ALL 42 UNITS ===")
with open('frontend/src/destination_b1_data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

total_units = len(data)
print(f"Total units loaded: {total_units}")
assert total_units == 42, f"Expected 42 units, got {total_units}"

grammar_count = sum(1 for u in data if u['type'] == 'grammar')
vocab_count = sum(1 for u in data if u['type'] == 'vocabulary')
print(f"Grammar units: {grammar_count} (Expected 28)")
print(f"Vocabulary units: {vocab_count} (Expected 14)")
assert grammar_count == 28, "Grammar count mismatch"
assert vocab_count == 14, "Vocabulary count mismatch"

total_theories = 0
total_exercises = 0
total_questions = 0
mc_count = 0
fib_count = 0
issues = []

for u in data:
    u_id = u['id']
    title = u['title']
    th_list = u.get('theories', [])
    ex_list = u.get('exercises', [])
    
    total_theories += len(th_list)
    total_exercises += len(ex_list)
    
    if len(th_list) == 0:
        issues.append(f"Unit {u_id} has no theories")
    if len(ex_list) == 0:
        issues.append(f"Unit {u_id} has no exercises")
        
    for ex in ex_list:
        for q in ex.get('questions', []):
            total_questions += 1
            q_id = q.get('id')
            q_type = q.get('type')
            prompt = q.get('prompt', '')
            corr = q.get('correctAnswer', '')
            opts = q.get('options')
            exp = q.get('explanation', '')
            
            if q_type == 'multiple_choice':
                mc_count += 1
                if not opts or len(opts) < 2:
                    issues.append(f"Unit {u_id} Ex {ex['id']} Q {q_id}: Multiple choice missing options: {opts}")
                if len(set(opts)) < 2:
                    issues.append(f"Unit {u_id} Ex {ex['id']} Q {q_id}: Duplicate options: {opts}")
            else:
                fib_count += 1
                
            if len(prompt.strip()) < 15:
                issues.append(f"Unit {u_id} Ex {ex['id']} Q {q_id}: Prompt too short: '{prompt}'")
            if not corr or corr.strip() == '' or corr == 'correct' or corr == 'answer':
                issues.append(f"Unit {u_id} Ex {ex['id']} Q {q_id}: Invalid correct answer: '{corr}'")
            if not exp or len(exp.strip()) < 10:
                issues.append(f"Unit {u_id} Ex {ex['id']} Q {q_id}: Explanation missing or too short")

print(f"Total theory sections: {total_theories}")
print(f"Total exercises: {total_exercises}")
print(f"Total questions: {total_questions} (Multiple Choice: {mc_count}, Fill in Blank: {fib_count})")
print(f"Average questions per unit: {total_questions / 42:.1f}")

if issues:
    print(f"\n❌ FOUND {len(issues)} ISSUES:")
    for iss in issues[:10]:
        print(f"  - {iss}")
else:
    print("\n✅ ZERO ISSUES! All 42 units passed 100% data integrity tests.")

print("\n=== SMOKE TEST 3: SPECIFIC EXERCISE CHECK ===")
# Check Unit 1
u1 = data[0]
print(f"Unit 1: '{u1['title']}'")
print(f" - Theories: {[t['heading'] for t in u1['theories']]}")
print(f" - Ex 1 (MC): '{u1['exercises'][0]['questions'][0]['prompt']}' -> Options: {u1['exercises'][0]['questions'][0]['options']} -> Key: '{u1['exercises'][0]['questions'][0]['correctAnswer']}'")
print(f" - Ex 2 (FIB): '{u1['exercises'][1]['questions'][0]['prompt']}' -> Key: '{u1['exercises'][1]['questions'][0]['correctAnswer']}'")

# Check Unit 2
u2 = data[1]
print(f"Unit 2: '{u2['title']}'")
print(f" - Ex 1 (MC): '{u2['exercises'][0]['questions'][0]['prompt']}' -> Key: '{u2['exercises'][0]['questions'][0]['correctAnswer']}'")
print(f" - Ex 2 (FIB): '{u2['exercises'][1]['questions'][0]['prompt']}' -> Key: '{u2['exercises'][1]['questions'][0]['correctAnswer']}'")

# Check Unit 3
u3 = data[2]
print(f"Unit 3: '{u3['title']}'")
print(f" - Ex 1 (MC): '{u3['exercises'][0]['questions'][0]['prompt']}' -> Key: '{u3['exercises'][0]['questions'][0]['correctAnswer']}'")
print(f" - Ex 2 (FIB): '{u3['exercises'][1]['questions'][0]['prompt']}' -> Key: '{u3['exercises'][1]['questions'][0]['correctAnswer']}'")

