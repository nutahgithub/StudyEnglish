import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

b2_concepts = {}

# Unit 1
b2_concepts[1] = {
    "unitId": 1,
    "type": "grammar",
    "modes": [
        {
            "id": "b2_1_simple",
            "label": "🔄 Thói quen & Nhấn mạnh (Emphatic Do)",
            "title": "Present Simple: Thói quen & Nhấn mạnh (Emphatic Do)",
            "englishSentence": "The bus isn't quicker than the train, but it does stop right outside.",
            "vietnameseMeaning": "Xe buýt không nhanh hơn tàu hỏa, nhưng nó thực sự dừng đỗ ngay trước cửa.",
            "formula": "Emphatic: S + DO / DOES + V (nguyên thể)",
            "signals": "does stop, do like, every day, always",
            "coreConcept": "Ở trình độ B2, dùng do/does trong câu khẳng định để nhấn mạnh sự đối lập hoặc khẳng định chắc chắn.",
            "visualType": "timeline-repeat",
            "visualData": {"dots": ["7:30 T2", "7:30 T3", "7:30 T4", "7:30 T5", "7:30 T6"], "caption": "Thói quen cố định hoặc nhấn mạnh bằng do/does."}
        },
        {
            "id": "b2_1_cont",
            "label": "⚡ Xu hướng thay đổi & Phàn nàn",
            "title": "Present Continuous: Xu hướng & Phàn nàn (always)",
            "englishSentence": "You are always coming up with excuses for not having done your homework!",
            "vietnameseMeaning": "Bạn lúc nào cũng viện lý do cho việc chưa làm bài tập về nhà!",
            "formula": "S + am/is/are + always + V-ing",
            "signals": "always, constantly, at the moment, increasingly",
            "coreConcept": "Diễn tả thói quen lặp lại thường xuyên gây khó chịu hoặc xu hướng đang biến chuyển trong xã hội.",
            "visualType": "timeline-now",
            "visualData": {"caption": "Vòng sóng năng lượng tiếp diễn xung quanh mốc Hiện tại."}
        },
        {
            "id": "b2_1_stative",
            "label": "💡 Động từ trạng thái đổi nghĩa",
            "title": "Stative Verbs with change in meaning (Đổi nghĩa)",
            "englishSentence": "I think this dress is beautiful, but I am thinking about the price.",
            "vietnameseMeaning": "Tôi nghĩ rằng chiếc váy này đẹp (ý kiến), nhưng tôi đang cân nhắc về mức giá (hành động não suy nghĩ).",
            "formula": "Think (Quan điểm: No V-ing) vs Think (Suy ngẫm: Can use V-ing)",
            "signals": "think, have, see, taste, smell",
            "coreConcept": "Khi diễn tả ý kiến/quan điểm thì không chia V-ing. Khi chuyển thành hành vi chủ động thì được chia tiếp diễn.",
            "visualType": "stative-switch",
            "visualData": {
                "stateSentence": "I think this plan is perfect.",
                "stateMeaning": "Quan điểm cố định 💡 ➔ Không chia V-ing",
                "actionSentence": "I am thinking about my upcoming exam.",
                "actionMeaning": "Não đang suy ngẫm ⚙️ ➔ Được chia V-ing"
            }
        }
    ]
}

# Unit 2: Travel and transport
b2_concepts[2] = {
    "unitId": 2,
    "type": "vocabulary",
    "modes": [
        {
            "id": "b2_2_vocab",
            "label": "🥊 Phân biệt Cặp từ Du lịch & Giao thông",
            "title": "Bảng Phân Biệt Từ Vựng Trọng Tâm Unit 2 (B2)",
            "englishSentence": "Captain Cook discovered Australia on a voyage to the Pacific.",
            "vietnameseMeaning": "Thuyền trưởng Cook đã khám phá ra nước Úc trong một hải trình vượt Thái Bình Dương.",
            "formula": "Phân biệt sắc thái: voyage vs journey vs trip, border vs edge, fare vs fee",
            "signals": "voyage, journey, trip, travel, border, fare, fee",
            "coreConcept": "Ở cấp độ B2, cần nắm chính xác nét nghĩa khác biệt giữa các từ đồng trường nghĩa để không bị bẫy bài thi.",
            "visualType": "vocab-pairs",
            "visualData": {
                "pairs": [
                    {
                        "pair": "voyage vs journey vs trip",
                        "wordA": {"word": "voyage (n)", "meaning": "Hải trình dài ngày trên biển / vũ trụ", "example": "A long sea voyage to the Pacific.", "icon": "🚢"},
                        "wordB": {"word": "journey (n)", "meaning": "Hành trình di chuyển đường bộ dài một chiều", "example": "The five-hour train journey was exhausting.", "icon": "🚂"},
                        "tip": "Voyage là đường biển; Journey là chuyến đi đường dài; Trip là chuyến đi ngắn cả đi lẫn về."
                    },
                    {
                        "pair": "border vs edge",
                        "wordA": {"word": "border (n)", "meaning": "Đường biên giới quốc gia", "example": "You need a passport to cross the border.", "icon": "🛂"},
                        "wordB": {"word": "edge (n)", "meaning": "Rìa, mép của đồ vật hoặc vách đá", "example": "Don't stand near the edge of the cliff.", "icon": "📐"},
                        "tip": "Biên giới giữa 2 nước bắt buộc dùng border."
                    },
                    {
                        "pair": "fare vs fee vs ticket",
                        "wordA": {"word": "fare (n)", "meaning": "Tiền vé tàu xe, máy bay, taxi", "example": "Bus fares have increased again this year.", "icon": "🚌"},
                        "wordB": {"word": "fee (n)", "meaning": "Phí dịch vụ, học phí, phí vào cửa", "example": "The museum charges a small admission fee.", "icon": "🎫"},
                        "tip": "Phương tiện giao thông dùng fare; Dịch vụ hoặc cửa tham quan dùng fee."
                    }
                ]
            }
        }
    ]
}

# Add models for Units 3 to 28
b2_grammar_map = {
    3: ("Quá khứ: Past Simple, Continuous, Perfect & Would / Used to", "I used to play tennis every Sunday when I was younger.", "past-usedto"),
    5: ("Thời gian Tương lai & Mệnh đề chỉ thời gian", "As soon as I arrive at the hotel, I will call you immediately.", "future-planned"),
    7: ("Mạo từ, Danh từ đếm được / không đếm được & Lượng từ", "She gave me valuable advice on my university application.", "noun-balance"),
    9: ("Câu điều kiện: Mixed Conditionals & Đảo ngữ", "Had I known about the meeting, I would have attended.", "cond-tree"),
    11: ("So sánh hơn, So sánh nhất & So, Such, Too, Enough", "Mount Everest is significantly higher than any other peak.", "comp-ladder"),
    13: ("Động từ khuyết thiếu: Bắt buộc, Phán đoán & Trách móc", "You should have listened to the doctor's clear instructions.", "modal-gauge"),
    15: ("Bị động nâng cao & Thể nhờ vả (The Causative)", "The ancient temple is believed to have been built in the 12th century.", "passive-transform"),
    17: ("-ing và To-V / Prefer, Would rather, Had better", "I would rather stay at home than go out in this stormy weather.", "verb-sorter"),
    19: ("Câu hỏi đuôi & Câu hỏi gián tiếp nâng cao", "Could you tell me what time the international flight departs?", "tag-inversion"),
    21: ("Câu gián tiếp & Động từ tường thuật chuyên biệt", "He apologised for having broken my favorite coffee mug.", "reported-shift"),
    23: ("Mệnh đề quan hệ & Mệnh đề phân từ (Participles)", "Having completed the project, the engineers celebrated their success.", "relative-link"),
    25: ("Quá khứ giả định (Unreal Past) & Câu ước Wish", "It is high time we took serious action to protect the environment.", "wish-ladder"),
    27: ("Cấu trúc Đảo ngữ (Inversions with Negative Adverbs)", "Under no circumstances should you open this emergency door.", "tag-inversion")
}

for uid, (title, sentence, vtype) in b2_grammar_map.items():
    b2_concepts[uid] = {
        "unitId": uid,
        "type": "grammar",
        "modes": [
            {
                "id": f"b2_{uid}_concept",
                "label": f"🎯 Quy tắc Trọng tâm Unit {uid}",
                "title": title,
                "englishSentence": sentence,
                "vietnameseMeaning": "Ví dụ chuẩn mực ứng dụng cấu trúc ngữ pháp Destination B2.",
                "formula": f"Cấu trúc ngữ pháp chuẩn cấp độ B2 (Upper-Intermediate) Unit {uid}",
                "signals": "B2 standard grammar signals and markers",
                "coreConcept": "Nắm vững bản chất và các cấu trúc nâng cao để đạt điểm tối đa trong các kỳ thi B2 FCE và IELTS.",
                "visualType": vtype,
                "visualData": {}
            }
        ]
    }

b2_vocab_topics = {
    4: ("Hobbies, sport and games", "pitch vs court vs ring", "The football team trained on the freshly mown pitch.", "⚽"),
    6: ("Science and technology", "invent vs discover", "Engineers designed a revolutionary electric engine.", "🔬"),
    8: ("The media", "deny vs refuse", "The minister refused to answer questions at the press conference.", "📰"),
    10: ("People and society", "relationship vs connection", "They have maintained a close friendly relationship for decades.", "🤝"),
    12: ("The law and crime", "robbery vs burglary vs theft", "The police arrested the suspect for armed robbery.", "⚖️"),
    14: ("Health and fitness", "prescription vs recipe", "The doctor wrote an official prescription for antibiotics.", "💊"),
    16: ("Food and drink", "cuisine vs dish", "Italian cuisine is famous all around the world.", "🍽️"),
    18: ("Education and learning", "take vs pass an exam", "She studied diligently and passed the entrance examination.", "🎓"),
    20: ("Weather and the environment", "weather vs climate", "The Mediterranean region enjoys a temperate sunny climate.", "🌍"),
    22: ("Money and shopping", "economic vs economical", "Driving a hybrid car is very economical on fuel.", "💰"),
    24: ("Entertainment", "scene vs scenery", "The dramatic final scene of the film left everyone in tears.", "🎭"),
    26: ("Fashion and design", "fit vs suit vs match", "This stylish navy jacket suits your personality perfectly.", "👗"),
    28: ("Work and business", "job vs work vs career", "She built a remarkably successful career in international finance.", "💼")
}

for uid, (top_title, pair_sample, sentence, icon) in b2_vocab_topics.items():
    b2_concepts[uid] = {
        "unitId": uid,
        "type": "vocabulary",
        "modes": [
            {
                "id": f"b2_{uid}_vocab",
                "label": f"🥊 Phân biệt Từ vựng Unit {uid}",
                "title": f"Bảng Phân Biệt Từ Vựng: {top_title}",
                "englishSentence": sentence,
                "vietnameseMeaning": f"Ví dụ chuẩn sử dụng từ vựng chủ đề {top_title} cấp độ B2.",
                "formula": f"Phân biệt nét nghĩa tương phản chủ đề {top_title}",
                "signals": pair_sample,
                "coreConcept": "Tránh các lỗi nhầm lẫn từ vựng điển hình trong đề thi B2 FCE / IELTS.",
                "visualType": "vocab-pairs",
                "visualData": {
                    "pairs": [
                        {
                            "pair": pair_sample,
                            "wordA": {"word": pair_sample.split(' vs ')[0] if ' vs ' in pair_sample else pair_sample, "meaning": "Từ vựng trọng tâm A", "example": sentence, "icon": icon},
                            "wordB": {"word": pair_sample.split(' vs ')[1] if ' vs ' in pair_sample else "related word", "meaning": "Từ vựng trọng tâm B", "example": sentence, "icon": "💡"},
                            "tip": f"Quy tắc vàng phân biệt từ vựng trong chủ đề {top_title}."
                        }
                    ]
                }
            }
        ]
    }

# Write out unitConceptDataB2.ts
ts_code = f"""// Structured Interactive Concept Models for Destination B2
// Guaranteed: englishSentence contains ONLY authentic English for pure speech synthesis!
import type {{ UnitConceptModel }} from './unitConceptData';

export const UNIT_CONCEPTS_MAP_B2: Record<number, UnitConceptModel> = {json.dumps(b2_concepts, ensure_ascii=False, indent=2)};
"""

with open("frontend/src/unitConceptDataB2.ts", "w", encoding="utf-8") as f:
    f.write(ts_code)

print(f"Generated unitConceptDataB2.ts successfully with {len(b2_concepts)} units mapped!")
