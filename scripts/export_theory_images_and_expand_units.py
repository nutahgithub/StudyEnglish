import sys
import os
import json
import re
import pymupdf

sys.stdout.reconfigure(encoding='utf-8')
doc = pymupdf.open(r'D:\Project\StudyEnglish\38. Destination B1.pdf')

os.makedirs('frontend/public/unit_assets', exist_ok=True)

# 1. Exact page map of Theory pages in Destination B1 (PDF page index: 0-based)
theory_pdf_pages = {
    1: 3, 2: 6, 3: 9, 4: 15, 5: 18, 6: 21,
    7: 27, 8: 30, 9: 33, 10: 39, 11: 42, 12: 45,
    13: 51, 14: 54, 15: 57, 16: 63, 17: 66, 18: 69,
    19: 75, 20: 78, 21: 81, 22: 91, 23: 94, 24: 97,
    25: 103, 26: 106, 27: 109, 28: 115, 29: 121, 30: 127,
    31: 130, 32: 133, 33: 139, 34: 142, 35: 145, 36: 151,
    37: 154, 38: 157, 39: 163, 40: 166, 41: 169, 42: 175
}

print("Step 1: Exporting theory page images for all 42 units...")
for u_id, p in theory_pdf_pages.items():
    if p < len(doc):
        page = doc[p]
        pix = page.get_pixmap(dpi=140)
        img_path = f"frontend/public/unit_assets/unit_{u_id}_theory.png"
        pix.save(img_path)

print(f"Rendered {len(theory_pdf_pages)} theory images successfully.")

# Load destination_b1_data.json
with open('frontend/src/destination_b1_data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

# Comprehensive exercises expansion for Unit 1
unit_1_full_exercises = [
    {
        "id": 1,
        "instruction": "Exercise A: Look at the prompts and complete the sentences with the correct present simple form:",
        "questions": [
            {
                "id": 1,
                "type": "fill_in_the_blank",
                "prompt": "Helen ______ (get up) at half past seven every day.",
                "options": None,
                "correctAnswer": "gets up",
                "explanation": "Hiện tại đơn với chủ ngữ ngôi thứ 3 số ít 'Helen': get up -> gets up (thói quen hàng ngày)."
            },
            {
                "id": 2,
                "type": "fill_in_the_blank",
                "prompt": "Helen often ______ (eat) fast food for lunch.",
                "options": None,
                "correctAnswer": "eats",
                "explanation": "Hiện tại đơn diễn tả thói quen có trạng từ 'often': eat -> eats."
            },
            {
                "id": 3,
                "type": "fill_in_the_blank",
                "prompt": "In the evening, Helen usually ______ (meet) her friends for coffee.",
                "options": None,
                "correctAnswer": "meets",
                "explanation": "Hiện tại đơn với trạng từ 'usually': meet -> meets."
            },
            {
                "id": 4,
                "type": "fill_in_the_blank",
                "prompt": "Once a week, Helen ______ (watch) a film at the cinema.",
                "options": None,
                "correctAnswer": "watches",
                "explanation": "Động từ tận cùng bằng 'ch' thêm 'es': watch -> watches."
            },
            {
                "id": 5,
                "type": "fill_in_the_blank",
                "prompt": "Helen rarely ______ (go) to the gym.",
                "options": None,
                "correctAnswer": "goes",
                "explanation": "Động từ 'go' thêm 'es' với ngôi thứ 3 số ít: goes."
            },
            {
                "id": 6,
                "type": "fill_in_the_blank",
                "prompt": "Helen ______ (have) a driving lesson twice a week.",
                "options": None,
                "correctAnswer": "has",
                "explanation": "Dạng bất quy tắc ở hiện tại đơn của 'have' với ngôi thứ 3 số ít: has."
            }
        ]
    },
    {
        "id": 2,
        "instruction": "Exercise B: Complete using the correct present continuous form of the verbs in brackets:",
        "questions": [
            {
                "id": 1,
                "type": "fill_in_the_blank",
                "prompt": "Gordon? I think he ______ (write) a letter at the moment.",
                "options": None,
                "correctAnswer": "is writing",
                "explanation": "Hiện tại tiếp diễn với 'at the moment': is writing."
            },
            {
                "id": 2,
                "type": "fill_in_the_blank",
                "prompt": "Yes, the match is on TV now, but we ______ (lose).",
                "options": None,
                "correctAnswer": "are losing",
                "explanation": "Hiện tại tiếp diễn với chủ ngữ số nhiều 'we': are losing."
            },
            {
                "id": 3,
                "type": "fill_in_the_blank",
                "prompt": "Right now, Margaret ______ (have) a shower. Do you want to ring later?",
                "options": None,
                "correctAnswer": "is having",
                "explanation": "Hiện tại tiếp diễn với 'Right now': is having."
            },
            {
                "id": 4,
                "type": "fill_in_the_blank",
                "prompt": "Sally ______ (stay) with her aunt for a few days.",
                "options": None,
                "correctAnswer": "is staying",
                "explanation": "Tình huống tạm thời: is staying."
            },
            {
                "id": 5,
                "type": "fill_in_the_blank",
                "prompt": "I ______ (not / lie)! It's true! I did see Madonna at the supermarket.",
                "options": None,
                "correctAnswer": "am not lying",
                "explanation": "Thể phủ định hiện tại tiếp diễn của 'lie': am not lying."
            },
            {
                "id": 6,
                "type": "fill_in_the_blank",
                "prompt": "Josh ______ (always / use) my bike! It's so annoying.",
                "options": None,
                "correctAnswer": "is always using",
                "explanation": "Hiện tại tiếp diễn với 'always' diễn tả thói quen phiền toái: is always using."
            },
            {
                "id": 7,
                "type": "fill_in_the_blank",
                "prompt": "We ______ (have) lunch, but I can come round and help you later.",
                "options": None,
                "correctAnswer": "are having",
                "explanation": "Hành động đang diễn ra tại thời điểm nói: are having lunch."
            },
            {
                "id": 8,
                "type": "fill_in_the_blank",
                "prompt": "______ (you / play) music up there? It's really noisy!",
                "options": None,
                "correctAnswer": "Are you playing",
                "explanation": "Thể nghi vấn hiện tại tiếp diễn: Are you playing."
            }
        ]
    },
    {
        "id": 3,
        "instruction": "Exercise C: Rewrite correctly. Change the verb in bold to the right tense:",
        "questions": [
            {
                "id": 1,
                "type": "fill_in_the_blank",
                "prompt": "Are top musicians studying for many years? -> ______ (Do top musicians study / Are top musicians studying)",
                "options": None,
                "correctAnswer": "Do top musicians study",
                "explanation": "Hỏi về sự thật/nghề nghiệp nói chung, dùng hiện tại đơn: Do top musicians study."
            },
            {
                "id": 2,
                "type": "fill_in_the_blank",
                "prompt": "What's going on? I hope you don't touch my things! -> ______",
                "options": None,
                "correctAnswer": "aren't touching",
                "explanation": "Hành động đang xảy ra ngay lúc nói: aren't touching."
            },
            {
                "id": 3,
                "type": "fill_in_the_blank",
                "prompt": "It's a small business, so each person is doing lots of different jobs. -> ______",
                "options": None,
                "correctAnswer": "does",
                "explanation": "Sự thật lâu dài, tính chất công việc: does."
            },
            {
                "id": 4,
                "type": "fill_in_the_blank",
                "prompt": "I am usually buying a special ticket each week for the bus because it's cheaper. -> ______",
                "options": None,
                "correctAnswer": "usually buy",
                "explanation": "Thói quen hàng tuần với 'usually': usually buy."
            },
            {
                "id": 5,
                "type": "fill_in_the_blank",
                "prompt": "Our washing machine is starting when you press this button. -> ______",
                "options": None,
                "correctAnswer": "starts",
                "explanation": "Quy luật máy móc, sự thật hiển nhiên: starts."
            },
            {
                "id": 6,
                "type": "fill_in_the_blank",
                "prompt": "Many people are enjoying spending time on the beach on holiday. -> ______",
                "options": None,
                "correctAnswer": "enjoy",
                "explanation": "Sở thích chung của mọi người, dùng hiện tại đơn: enjoy."
            }
        ]
    },
    {
        "id": 4,
        "instruction": "Exercise D: Circle the correct word or phrase (Chọn từ hoặc cụm từ đúng):",
        "questions": [
            {
                "id": 1,
                "type": "multiple_choice",
                "prompt": "I [work / am working] at the local library for the summer.",
                "options": ["work", "am working"],
                "correctAnswer": "am working",
                "explanation": "Công việc tạm thời trong kỳ nghỉ hè: am working."
            },
            {
                "id": 2,
                "type": "multiple_choice",
                "prompt": "We [don't go / aren't going] to the theatre very often.",
                "options": ["don't go", "aren't going"],
                "correctAnswer": "don't go",
                "explanation": "Thói quen với trạng từ 'very often': don't go."
            },
            {
                "id": 3,
                "type": "multiple_choice",
                "prompt": "Stacy [gets / is getting] ready for school, so she can't come to the phone.",
                "options": ["gets", "is getting"],
                "correctAnswer": "is getting",
                "explanation": "Đang chuẩn bị đi học lúc này: is getting."
            },
            {
                "id": 4,
                "type": "multiple_choice",
                "prompt": "Does Gary ever [talk / is talking] about his expedition to the Amazon Zoo?",
                "options": ["talk", "is talking"],
                "correctAnswer": "talk",
                "explanation": "Trợ động từ 'Does' đi với động từ nguyên thể: talk."
            },
            {
                "id": 5,
                "type": "multiple_choice",
                "prompt": "In winter, do people usually [wear / are wearing] warmer clothes?",
                "options": ["wear", "are wearing"],
                "correctAnswer": "wear",
                "explanation": "Hiện tại đơn với 'do' và 'usually': wear."
            },
            {
                "id": 6,
                "type": "multiple_choice",
                "prompt": "I [read / am reading] a newspaper at least once a week.",
                "options": ["read", "am reading"],
                "correctAnswer": "read",
                "explanation": "Thói quen định kỳ: read."
            },
            {
                "id": 7,
                "type": "multiple_choice",
                "prompt": "Do you [practise / are practising] the piano for two hours every day?",
                "options": ["practise", "are practising"],
                "correctAnswer": "practise",
                "explanation": "Hiện tại đơn: Do you practise."
            },
            {
                "id": 8,
                "type": "multiple_choice",
                "prompt": "Nadine and Claire [do / are doing] quite well at school at the moment.",
                "options": ["do", "are doing"],
                "correctAnswer": "are doing",
                "explanation": "Hiện tại tiếp diễn với 'at the moment': are doing."
            },
            {
                "id": 9,
                "type": "multiple_choice",
                "prompt": "A good friend [knows / is knowing] when you're upset about something.",
                "options": ["knows", "is knowing"],
                "correctAnswer": "knows",
                "explanation": "Stative verb 'know' không chia ở tiếp diễn: knows."
            },
            {
                "id": 10,
                "type": "multiple_choice",
                "prompt": "How do you [spell / are spelling] your name?",
                "options": ["spell", "are spelling"],
                "correctAnswer": "spell",
                "explanation": "Hiện tại đơn: How do you spell."
            }
        ]
    },
    {
        "id": 5,
        "instruction": "Exercise E: Complete with the present simple or continuous of the verbs (belong, do, have, help, hold, move, use, watch):",
        "questions": [
            {
                "id": 1,
                "type": "fill_in_the_blank",
                "prompt": "In Monopoly, you ______ around the board, buying houses and hotels.",
                "options": None,
                "correctAnswer": "move",
                "explanation": "Quy tắc trò chơi, dùng hiện tại đơn: move."
            },
            {
                "id": 2,
                "type": "fill_in_the_blank",
                "prompt": "______ (you / watch) this programme or can I turn the TV off?",
                "options": None,
                "correctAnswer": "Are you watching",
                "explanation": "Hành động có đang diễn ra lúc này không: Are you watching."
            },
            {
                "id": 3,
                "type": "fill_in_the_blank",
                "prompt": "Regular exercise ______ you to stay healthy.",
                "options": None,
                "correctAnswer": "helps",
                "explanation": "Sự thật hiển nhiên: helps."
            },
            {
                "id": 4,
                "type": "fill_in_the_blank",
                "prompt": "I ______ my brother's guitar until I get a new one.",
                "options": None,
                "correctAnswer": "am using",
                "explanation": "Hành động tạm thời với 'until': am using."
            },
            {
                "id": 5,
                "type": "fill_in_the_blank",
                "prompt": "______ Simon always ______ the washing-up after lunch?",
                "options": None,
                "correctAnswer": "Does Simon always do",
                "explanation": "Câu hỏi hiện tại đơn với Simon: Does Simon always do."
            },
            {
                "id": 6,
                "type": "fill_in_the_blank",
                "prompt": "You ______ the kite right. Let me show you.",
                "options": None,
                "correctAnswer": "aren't holding",
                "explanation": "Hành động đang xảy ra tại thời điểm nói: aren't holding."
            },
            {
                "id": 7,
                "type": "fill_in_the_blank",
                "prompt": "Dad ______ to the local astronomy club.",
                "options": None,
                "correctAnswer": "belongs",
                "explanation": "Động từ trạng thái 'belong' chỉ sở thuộc: belongs."
            }
        ]
    },
    {
        "id": 6,
        "instruction": "Exercise F: Underline the wrong tense and rewrite it correctly:",
        "questions": [
            {
                "id": 1,
                "type": "fill_in_the_blank",
                "prompt": "One game I am loving is backgammon. -> ______",
                "options": None,
                "correctAnswer": "love",
                "explanation": "'Love' là stative verb, chuyển sang hiện tại đơn: love."
            },
            {
                "id": 2,
                "type": "fill_in_the_blank",
                "prompt": "You are throwing the dice and then you move your pieces. -> ______",
                "options": None,
                "correctAnswer": "throw",
                "explanation": "Quy tắc trò chơi, dùng hiện tại đơn: throw."
            },
            {
                "id": 3,
                "type": "fill_in_the_blank",
                "prompt": "It is seeming quite easy, but in fact you need to be careful. -> ______",
                "options": None,
                "correctAnswer": "seems",
                "explanation": "'Seem' là stative verb: seems."
            },
            {
                "id": 4,
                "type": "fill_in_the_blank",
                "prompt": "Some people are preferring chess, but I am not understanding that game. -> ______",
                "options": None,
                "correctAnswer": "prefer",
                "explanation": "'Prefer' là stative verb: prefer."
            },
            {
                "id": 5,
                "type": "fill_in_the_blank",
                "prompt": "Right now, I wait to have a game with my brother. -> ______",
                "options": None,
                "correctAnswer": "am waiting",
                "explanation": "Có 'Right now', hành động đang diễn ra: am waiting."
            },
            {
                "id": 6,
                "type": "fill_in_the_blank",
                "prompt": "He does his homework at the moment. -> ______",
                "options": None,
                "correctAnswer": "is doing",
                "explanation": "Hành động đang diễn ra lúc này: is doing."
            }
        ]
    }
]

# Apply to data
for u in data:
    u_id = u['id']
    # Link theory image
    u['theoryImage'] = f"/unit_assets/unit_{u_id}_theory.png"
    if u_id == 1:
        u['exercises'] = unit_1_full_exercises

with open('frontend/src/destination_b1_data.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print("Saved updated curriculum with full exercises and theory image links!")

