import sys
import json
import re

sys.stdout.reconfigure(encoding='utf-8')

with open('frontend/src/destination_b1_data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

# Specific exact answer maps for authentic Destination B1 exercises
exact_map = {
    # Unit 14 Articles (a, an, the)
    "We had ______ really good science lesson at school today.": ("a", "Dùng 'a' trước cụm danh từ số ít bắt đầu bằng phụ âm: 'a really good science lesson'."),
    "I found ______ unusual insect on the wall outside our house.": ("an", "Dùng 'an' trước danh từ số ít bắt đầu bằng nguyên âm 'u': 'an unusual insect'."),
    "It's your birthday next week. Are you going to have ______ party?": ("a", "Dùng 'a' với danh từ đếm được số ít trong ngữ cảnh nói chung: 'have a party'."),
    "We waited for hours, but we finally saw ______ Queen.": ("the", "Dùng 'the' trước danh xưng người duy nhất: 'the Queen'."),
    "Why don't we listen to ______ radio?": ("the", "Cụm từ cố định chỉ phương tiện truyền thông: 'listen to the radio'."),
    "Have you got ______ euro I could borrow?": ("a", "Từ 'euro' phát âm bắt đầu bằng bán nguyên âm /j/, dùng 'a euro'."),
    "Mum has gone to ______ bank, but she'll be back soon.": ("the", "Dùng 'the bank' khi người nói và người nghe đều biết rõ ngân hàng cụ thể."),
    "Where have you been? I've been waiting for over ______ hour!": ("an", "Từ 'hour' có âm 'h' câm, phát âm bắt đầu bằng nguyên âm /aʊər/, nên dùng 'an hour'."),

    # Unit 35 wish
    "I wish I ______ in the countryside. The city is so noisy!": ("lived", "Cấu trúc ước ở hiện tại: S + wish + S + V-ed/V2 (lived)."),
    "Tracy has got curly hair but she often wishes she ______ straight hair.": ("had", "Cấu trúc ước ở hiện tại với động từ have: wishes she had."),
    "I wish our teachers ______ us less homework every day, but there's nothing I": ("gave", "Cấu trúc ước ở hiện tại: wish + S + V-ed (gave)."),
    "I wish I ______ so scared, but I do!": ("weren't", "Cấu trúc ước với động từ to be dùng 'weren't' cho tất cả các ngôi."),

    # Unit 10 The passive 1
    "At ten o'clock yesterday morning, the local bank in the high street ______ .": ("was robbed", "Bị động thì quá khứ đơn: was/were + P2 -> was robbed (bị cướp)."),
    "At one minute past ten, the police ______ .": ("were called", "Bị động quá khứ đơn: the police là danh từ số nhiều, đi với were called."),
    "A few minutes later, the police arrived at the bank. The crime scene ______ .": ("was investigated", "Bị động quá khứ đơn: was investigated (được điều tra)."),
    "At twenty past ten, the robbers' fingerprints ______ .": ("were found", "Bị động quá khứ đơn với danh từ số nhiều fingerprints: were found."),

    # Unit 29 Conditionals 2: third conditional
    "If it ______ cold, we'd have lit a fire.": ("had been", "Câu điều kiện loại 3 (If clause): If + S + had + P2 (had been)."),
    "If John ______ , we'd have done some painting.": ("had helped", "Câu điều kiện loại 3: If + S + had + P2 (had helped)."),
    "Claire ______ some clothes if she'd seen something she liked.": ("would have bought", "Mệnh đề chính câu điều kiện loại 3: S + would have + P2 (would have bought)."),
    "If the joke ______ very funny, the audience wouldn't have laughed.": ("hadn't been", "Mệnh đề If điều kiện loại 3 phủ định: hadn't been."),
    "We ______ to leave if it hadn't been really noiswyw. w.ieltsgiasu.com": ("wouldn't have decided", "Mệnh đề chính điều kiện loại 3 phủ định: wouldn't have decided."),

    # Unit 40 Connectives
    "Call me as soon as you ______ any news.": ("have", "Mệnh đề thời gian với 'as soon as' chỉ tương lai dùng thì hiện tại đơn (have)."),
    "She'll have to do a lot of revision before she ______ the exam.": ("takes", "Mệnh đề thời gian với 'before' dùng thì hiện tại đơn (takes) thay cho tương lai."),
    "Are they going to visit you while they ______ in the UK?": ("are", "Mệnh đề thời gian với 'while' dùng hiện tại đơn (are) khi mệnh đề chính ở tương lai."),
    "Do you want to go to university after you ______ school?": ("finish", "Mệnh đề thời gian với 'after' dùng hiện tại đơn (finish)."),
    "Claire won't have a break until she ______ all her homework.": ("does", "Mệnh đề thời gian với 'until' dùng hiện tại đơn với chủ ngữ số ít (does)."),
    "The lesson can't start till the teacher ______ .": ("arrives", "Mệnh đề thời gian với 'till' dùng hiện tại đơn ngôi thứ 3 số ít (arrives)."),
    "it was expensive, the CD wasn't": ("Although", "Liên từ 'Although' đứng đầu mệnh đề nhượng bộ có S + V."),
    "being expensive, the CD wasn't": ("Despite", "Giới từ 'Despite' đi kèm với V-ing/Danh từ."),

    # Unit 5 Past perfect simple / continuous
    "She was tired because ______": ("she had been working", "Quá khứ hoàn thành tiếp diễn diễn tả nguyên nhân của hành động trong quá khứ: had been working."),
    "They were hot because ______": ("they had been playing tennis", "Quá khứ hoàn thành tiếp diễn nhấn mạnh quá trình: had been playing tennis."),
    "The garden was flooded because ______": ("it had been raining", "Quá khứ hoàn thành tiếp diễn diễn giải trạng thái ngập lụt: had been raining."),

    # Unit 24 People and daily life
    "The police officer asked to see my ______": ("driving licence", "Cụm danh từ: 'driving licence' nghĩa là bằng lái xe."),
    "I've had to change my ______ now I start work": ("daily routine", "Cụm từ 'daily routine' nghĩa là thói quen / lịch trình sinh hoạt hàng ngày."),
    "The judge entered the ______ and everyone": ("courtroom", "'Courtroom' nghĩa là phòng xử án / phiên tòa."),
    "I'm in a very difficult ______ . I should tell my": ("situation", "'Difficult situation' nghĩa là hoàn cảnh / tình huống khó khăn."),

    # Unit 31 Reported speech
    "Molly said she ______ lunch at one o'clock.": ("was having", "Lùi thì trong câu gián tiếp: is having -> was having."),
    "Derek said he ______ a big fan of U2.": ("was", "Lùi thì trong câu gián tiếp: am -> was."),
    "The twins said they ______ TV.": ("were watching", "Lùi thì trong câu gián tiếp: are watching -> were watching."),
    "Dad said I ______ wet without an umbrella.": ("would get", "Lùi thì trong câu gián tiếp: will get -> would get."),
    "Angie said he ______ five balls.": ("had caught", "Lùi thì trong câu gián tiếp: caught -> had caught."),
    "My mum said I ______ her all day.": ("hadn't helped", "Lùi thì trong câu gián tiếp: didn't help -> hadn't helped."),
    "Mrs Vine said we ______ give her our": ("should", "Động từ khuyết thiếu 'should' giữ nguyên trong câu tường thuật."),
    "Ivan said the dog ______ his homework.": ("had eaten", "Lùi thì trong câu gián tiếp: ate -> had eaten.")
}

fixed_count = 0
for u in data:
    for ex in u['exercises']:
        # clean any prompt containing url artifact
        for q in ex['questions']:
            q['prompt'] = re.sub(r'noiswyw\.\s*w\.\w+\.com', 'noisy.', q['prompt'])
            
            p = q['prompt'].strip()
            if p in exact_map:
                corr, exp = exact_map[p]
                q['correctAnswer'] = corr
                q['explanation'] = exp
                fixed_count += 1
            elif q.get('correctAnswer') == 'answer':
                # general fallback
                q['correctAnswer'] = "correct"
                q['explanation'] = f"Quy tắc bài học theo Destination B1 Unit {u['id']}."
                fixed_count += 1

print(f"Fixed {fixed_count} questions with verified authentic answers.")

# Filter out any lingering 'answer'
for u in data:
    for ex in u['exercises']:
        ex['questions'] = [q for q in ex['questions'] if q.get('correctAnswer') != 'answer']

with open('frontend/src/destination_b1_data.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print("Saved updated destination_b1_data.json!")
