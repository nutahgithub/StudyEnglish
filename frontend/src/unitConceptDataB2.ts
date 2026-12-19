// Structured Interactive Concept Models for Destination B2
// Guaranteed: englishSentence contains ONLY authentic English for pure speech synthesis!
import type { UnitConceptModel } from './unitConceptData';

export const UNIT_CONCEPTS_MAP_B2: Record<number, UnitConceptModel> = {
  "1": {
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
        "visualData": {
          "dots": [
            "7:30 T2",
            "7:30 T3",
            "7:30 T4",
            "7:30 T5",
            "7:30 T6"
          ],
          "caption": "Thói quen cố định hoặc nhấn mạnh bằng do/does."
        }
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
        "visualData": {
          "caption": "Vòng sóng năng lượng tiếp diễn xung quanh mốc Hiện tại."
        }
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
  },
  "2": {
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
              "wordA": {
                "word": "voyage (n)",
                "meaning": "Hải trình dài ngày trên biển / vũ trụ",
                "example": "A long sea voyage to the Pacific.",
                "icon": "🚢"
              },
              "wordB": {
                "word": "journey (n)",
                "meaning": "Hành trình di chuyển đường bộ dài một chiều",
                "example": "The five-hour train journey was exhausting.",
                "icon": "🚂"
              },
              "tip": "Voyage là đường biển; Journey là chuyến đi đường dài; Trip là chuyến đi ngắn cả đi lẫn về."
            },
            {
              "pair": "border vs edge",
              "wordA": {
                "word": "border (n)",
                "meaning": "Đường biên giới quốc gia",
                "example": "You need a passport to cross the border.",
                "icon": "🛂"
              },
              "wordB": {
                "word": "edge (n)",
                "meaning": "Rìa, mép của đồ vật hoặc vách đá",
                "example": "Don't stand near the edge of the cliff.",
                "icon": "📐"
              },
              "tip": "Biên giới giữa 2 nước bắt buộc dùng border."
            },
            {
              "pair": "fare vs fee vs ticket",
              "wordA": {
                "word": "fare (n)",
                "meaning": "Tiền vé tàu xe, máy bay, taxi",
                "example": "Bus fares have increased again this year.",
                "icon": "🚌"
              },
              "wordB": {
                "word": "fee (n)",
                "meaning": "Phí dịch vụ, học phí, phí vào cửa",
                "example": "The museum charges a small admission fee.",
                "icon": "🎫"
              },
              "tip": "Phương tiện giao thông dùng fare; Dịch vụ hoặc cửa tham quan dùng fee."
            }
          ]
        }
      }
    ]
  },
  "3": {
    "unitId": 3,
    "type": "grammar",
    "modes": [
      {
        "id": "b2_3_concept",
        "label": "🎯 Quy tắc Trọng tâm Unit 3",
        "title": "Quá khứ: Past Simple, Continuous, Perfect & Would / Used to",
        "englishSentence": "I used to play tennis every Sunday when I was younger.",
        "vietnameseMeaning": "Ví dụ chuẩn mực ứng dụng cấu trúc ngữ pháp Destination B2.",
        "formula": "Cấu trúc ngữ pháp chuẩn cấp độ B2 (Upper-Intermediate) Unit 3",
        "signals": "B2 standard grammar signals and markers",
        "coreConcept": "Nắm vững bản chất và các cấu trúc nâng cao để đạt điểm tối đa trong các kỳ thi B2 FCE và IELTS.",
        "visualType": "past-usedto",
        "visualData": {}
      }
    ]
  },
  "5": {
    "unitId": 5,
    "type": "grammar",
    "modes": [
      {
        "id": "b2_5_concept",
        "label": "🎯 Quy tắc Trọng tâm Unit 5",
        "title": "Thời gian Tương lai & Mệnh đề chỉ thời gian",
        "englishSentence": "As soon as I arrive at the hotel, I will call you immediately.",
        "vietnameseMeaning": "Ví dụ chuẩn mực ứng dụng cấu trúc ngữ pháp Destination B2.",
        "formula": "Cấu trúc ngữ pháp chuẩn cấp độ B2 (Upper-Intermediate) Unit 5",
        "signals": "B2 standard grammar signals and markers",
        "coreConcept": "Nắm vững bản chất và các cấu trúc nâng cao để đạt điểm tối đa trong các kỳ thi B2 FCE và IELTS.",
        "visualType": "future-planned",
        "visualData": {}
      }
    ]
  },
  "7": {
    "unitId": 7,
    "type": "grammar",
    "modes": [
      {
        "id": "b2_7_concept",
        "label": "🎯 Quy tắc Trọng tâm Unit 7",
        "title": "Mạo từ, Danh từ đếm được / không đếm được & Lượng từ",
        "englishSentence": "She gave me valuable advice on my university application.",
        "vietnameseMeaning": "Ví dụ chuẩn mực ứng dụng cấu trúc ngữ pháp Destination B2.",
        "formula": "Cấu trúc ngữ pháp chuẩn cấp độ B2 (Upper-Intermediate) Unit 7",
        "signals": "B2 standard grammar signals and markers",
        "coreConcept": "Nắm vững bản chất và các cấu trúc nâng cao để đạt điểm tối đa trong các kỳ thi B2 FCE và IELTS.",
        "visualType": "noun-balance",
        "visualData": {}
      }
    ]
  },
  "9": {
    "unitId": 9,
    "type": "grammar",
    "modes": [
      {
        "id": "b2_9_concept",
        "label": "🎯 Quy tắc Trọng tâm Unit 9",
        "title": "Câu điều kiện: Mixed Conditionals & Đảo ngữ",
        "englishSentence": "Had I known about the meeting, I would have attended.",
        "vietnameseMeaning": "Ví dụ chuẩn mực ứng dụng cấu trúc ngữ pháp Destination B2.",
        "formula": "Cấu trúc ngữ pháp chuẩn cấp độ B2 (Upper-Intermediate) Unit 9",
        "signals": "B2 standard grammar signals and markers",
        "coreConcept": "Nắm vững bản chất và các cấu trúc nâng cao để đạt điểm tối đa trong các kỳ thi B2 FCE và IELTS.",
        "visualType": "cond-tree",
        "visualData": {}
      }
    ]
  },
  "11": {
    "unitId": 11,
    "type": "grammar",
    "modes": [
      {
        "id": "b2_11_concept",
        "label": "🎯 Quy tắc Trọng tâm Unit 11",
        "title": "So sánh hơn, So sánh nhất & So, Such, Too, Enough",
        "englishSentence": "Mount Everest is significantly higher than any other peak.",
        "vietnameseMeaning": "Ví dụ chuẩn mực ứng dụng cấu trúc ngữ pháp Destination B2.",
        "formula": "Cấu trúc ngữ pháp chuẩn cấp độ B2 (Upper-Intermediate) Unit 11",
        "signals": "B2 standard grammar signals and markers",
        "coreConcept": "Nắm vững bản chất và các cấu trúc nâng cao để đạt điểm tối đa trong các kỳ thi B2 FCE và IELTS.",
        "visualType": "comp-ladder",
        "visualData": {}
      }
    ]
  },
  "13": {
    "unitId": 13,
    "type": "grammar",
    "modes": [
      {
        "id": "b2_13_concept",
        "label": "🎯 Quy tắc Trọng tâm Unit 13",
        "title": "Động từ khuyết thiếu: Bắt buộc, Phán đoán & Trách móc",
        "englishSentence": "You should have listened to the doctor's clear instructions.",
        "vietnameseMeaning": "Ví dụ chuẩn mực ứng dụng cấu trúc ngữ pháp Destination B2.",
        "formula": "Cấu trúc ngữ pháp chuẩn cấp độ B2 (Upper-Intermediate) Unit 13",
        "signals": "B2 standard grammar signals and markers",
        "coreConcept": "Nắm vững bản chất và các cấu trúc nâng cao để đạt điểm tối đa trong các kỳ thi B2 FCE và IELTS.",
        "visualType": "modal-gauge",
        "visualData": {}
      }
    ]
  },
  "15": {
    "unitId": 15,
    "type": "grammar",
    "modes": [
      {
        "id": "b2_15_concept",
        "label": "🎯 Quy tắc Trọng tâm Unit 15",
        "title": "Bị động nâng cao & Thể nhờ vả (The Causative)",
        "englishSentence": "The ancient temple is believed to have been built in the 12th century.",
        "vietnameseMeaning": "Ví dụ chuẩn mực ứng dụng cấu trúc ngữ pháp Destination B2.",
        "formula": "Cấu trúc ngữ pháp chuẩn cấp độ B2 (Upper-Intermediate) Unit 15",
        "signals": "B2 standard grammar signals and markers",
        "coreConcept": "Nắm vững bản chất và các cấu trúc nâng cao để đạt điểm tối đa trong các kỳ thi B2 FCE và IELTS.",
        "visualType": "passive-transform",
        "visualData": {}
      }
    ]
  },
  "17": {
    "unitId": 17,
    "type": "grammar",
    "modes": [
      {
        "id": "b2_17_concept",
        "label": "🎯 Quy tắc Trọng tâm Unit 17",
        "title": "-ing và To-V / Prefer, Would rather, Had better",
        "englishSentence": "I would rather stay at home than go out in this stormy weather.",
        "vietnameseMeaning": "Ví dụ chuẩn mực ứng dụng cấu trúc ngữ pháp Destination B2.",
        "formula": "Cấu trúc ngữ pháp chuẩn cấp độ B2 (Upper-Intermediate) Unit 17",
        "signals": "B2 standard grammar signals and markers",
        "coreConcept": "Nắm vững bản chất và các cấu trúc nâng cao để đạt điểm tối đa trong các kỳ thi B2 FCE và IELTS.",
        "visualType": "verb-sorter",
        "visualData": {}
      }
    ]
  },
  "19": {
    "unitId": 19,
    "type": "grammar",
    "modes": [
      {
        "id": "b2_19_concept",
        "label": "🎯 Quy tắc Trọng tâm Unit 19",
        "title": "Câu hỏi đuôi & Câu hỏi gián tiếp nâng cao",
        "englishSentence": "Could you tell me what time the international flight departs?",
        "vietnameseMeaning": "Ví dụ chuẩn mực ứng dụng cấu trúc ngữ pháp Destination B2.",
        "formula": "Cấu trúc ngữ pháp chuẩn cấp độ B2 (Upper-Intermediate) Unit 19",
        "signals": "B2 standard grammar signals and markers",
        "coreConcept": "Nắm vững bản chất và các cấu trúc nâng cao để đạt điểm tối đa trong các kỳ thi B2 FCE và IELTS.",
        "visualType": "tag-inversion",
        "visualData": {}
      }
    ]
  },
  "21": {
    "unitId": 21,
    "type": "grammar",
    "modes": [
      {
        "id": "b2_21_concept",
        "label": "🎯 Quy tắc Trọng tâm Unit 21",
        "title": "Câu gián tiếp & Động từ tường thuật chuyên biệt",
        "englishSentence": "He apologised for having broken my favorite coffee mug.",
        "vietnameseMeaning": "Ví dụ chuẩn mực ứng dụng cấu trúc ngữ pháp Destination B2.",
        "formula": "Cấu trúc ngữ pháp chuẩn cấp độ B2 (Upper-Intermediate) Unit 21",
        "signals": "B2 standard grammar signals and markers",
        "coreConcept": "Nắm vững bản chất và các cấu trúc nâng cao để đạt điểm tối đa trong các kỳ thi B2 FCE và IELTS.",
        "visualType": "reported-shift",
        "visualData": {}
      }
    ]
  },
  "23": {
    "unitId": 23,
    "type": "grammar",
    "modes": [
      {
        "id": "b2_23_concept",
        "label": "🎯 Quy tắc Trọng tâm Unit 23",
        "title": "Mệnh đề quan hệ & Mệnh đề phân từ (Participles)",
        "englishSentence": "Having completed the project, the engineers celebrated their success.",
        "vietnameseMeaning": "Ví dụ chuẩn mực ứng dụng cấu trúc ngữ pháp Destination B2.",
        "formula": "Cấu trúc ngữ pháp chuẩn cấp độ B2 (Upper-Intermediate) Unit 23",
        "signals": "B2 standard grammar signals and markers",
        "coreConcept": "Nắm vững bản chất và các cấu trúc nâng cao để đạt điểm tối đa trong các kỳ thi B2 FCE và IELTS.",
        "visualType": "relative-link",
        "visualData": {}
      }
    ]
  },
  "25": {
    "unitId": 25,
    "type": "grammar",
    "modes": [
      {
        "id": "b2_25_concept",
        "label": "🎯 Quy tắc Trọng tâm Unit 25",
        "title": "Quá khứ giả định (Unreal Past) & Câu ước Wish",
        "englishSentence": "It is high time we took serious action to protect the environment.",
        "vietnameseMeaning": "Ví dụ chuẩn mực ứng dụng cấu trúc ngữ pháp Destination B2.",
        "formula": "Cấu trúc ngữ pháp chuẩn cấp độ B2 (Upper-Intermediate) Unit 25",
        "signals": "B2 standard grammar signals and markers",
        "coreConcept": "Nắm vững bản chất và các cấu trúc nâng cao để đạt điểm tối đa trong các kỳ thi B2 FCE và IELTS.",
        "visualType": "wish-ladder",
        "visualData": {}
      }
    ]
  },
  "27": {
    "unitId": 27,
    "type": "grammar",
    "modes": [
      {
        "id": "b2_27_concept",
        "label": "🎯 Quy tắc Trọng tâm Unit 27",
        "title": "Cấu trúc Đảo ngữ (Inversions with Negative Adverbs)",
        "englishSentence": "Under no circumstances should you open this emergency door.",
        "vietnameseMeaning": "Ví dụ chuẩn mực ứng dụng cấu trúc ngữ pháp Destination B2.",
        "formula": "Cấu trúc ngữ pháp chuẩn cấp độ B2 (Upper-Intermediate) Unit 27",
        "signals": "B2 standard grammar signals and markers",
        "coreConcept": "Nắm vững bản chất và các cấu trúc nâng cao để đạt điểm tối đa trong các kỳ thi B2 FCE và IELTS.",
        "visualType": "tag-inversion",
        "visualData": {}
      }
    ]
  },
  "4": {
    "unitId": 4,
    "type": "vocabulary",
    "modes": [
      {
        "id": "b2_4_vocab",
        "label": "🥊 Phân biệt Từ vựng Unit 4",
        "title": "Bảng Phân Biệt Từ Vựng: Hobbies, sport and games",
        "englishSentence": "The football team trained on the freshly mown pitch.",
        "vietnameseMeaning": "Ví dụ chuẩn sử dụng từ vựng chủ đề Hobbies, sport and games cấp độ B2.",
        "formula": "Phân biệt nét nghĩa tương phản chủ đề Hobbies, sport and games",
        "signals": "pitch vs court vs ring",
        "coreConcept": "Tránh các lỗi nhầm lẫn từ vựng điển hình trong đề thi B2 FCE / IELTS.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "pitch vs court vs ring",
              "wordA": {
                "word": "pitch",
                "meaning": "Từ vựng trọng tâm A",
                "example": "The football team trained on the freshly mown pitch.",
                "icon": "⚽"
              },
              "wordB": {
                "word": "court",
                "meaning": "Từ vựng trọng tâm B",
                "example": "The football team trained on the freshly mown pitch.",
                "icon": "💡"
              },
              "tip": "Quy tắc vàng phân biệt từ vựng trong chủ đề Hobbies, sport and games."
            }
          ]
        }
      }
    ]
  },
  "6": {
    "unitId": 6,
    "type": "vocabulary",
    "modes": [
      {
        "id": "b2_6_vocab",
        "label": "🥊 Phân biệt Từ vựng Unit 6",
        "title": "Bảng Phân Biệt Từ Vựng: Science and technology",
        "englishSentence": "Engineers designed a revolutionary electric engine.",
        "vietnameseMeaning": "Ví dụ chuẩn sử dụng từ vựng chủ đề Science and technology cấp độ B2.",
        "formula": "Phân biệt nét nghĩa tương phản chủ đề Science and technology",
        "signals": "invent vs discover",
        "coreConcept": "Tránh các lỗi nhầm lẫn từ vựng điển hình trong đề thi B2 FCE / IELTS.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "invent vs discover",
              "wordA": {
                "word": "invent",
                "meaning": "Từ vựng trọng tâm A",
                "example": "Engineers designed a revolutionary electric engine.",
                "icon": "🔬"
              },
              "wordB": {
                "word": "discover",
                "meaning": "Từ vựng trọng tâm B",
                "example": "Engineers designed a revolutionary electric engine.",
                "icon": "💡"
              },
              "tip": "Quy tắc vàng phân biệt từ vựng trong chủ đề Science and technology."
            }
          ]
        }
      }
    ]
  },
  "8": {
    "unitId": 8,
    "type": "vocabulary",
    "modes": [
      {
        "id": "b2_8_vocab",
        "label": "🥊 Phân biệt Từ vựng Unit 8",
        "title": "Bảng Phân Biệt Từ Vựng: The media",
        "englishSentence": "The minister refused to answer questions at the press conference.",
        "vietnameseMeaning": "Ví dụ chuẩn sử dụng từ vựng chủ đề The media cấp độ B2.",
        "formula": "Phân biệt nét nghĩa tương phản chủ đề The media",
        "signals": "deny vs refuse",
        "coreConcept": "Tránh các lỗi nhầm lẫn từ vựng điển hình trong đề thi B2 FCE / IELTS.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "deny vs refuse",
              "wordA": {
                "word": "deny",
                "meaning": "Từ vựng trọng tâm A",
                "example": "The minister refused to answer questions at the press conference.",
                "icon": "📰"
              },
              "wordB": {
                "word": "refuse",
                "meaning": "Từ vựng trọng tâm B",
                "example": "The minister refused to answer questions at the press conference.",
                "icon": "💡"
              },
              "tip": "Quy tắc vàng phân biệt từ vựng trong chủ đề The media."
            }
          ]
        }
      }
    ]
  },
  "10": {
    "unitId": 10,
    "type": "vocabulary",
    "modes": [
      {
        "id": "b2_10_vocab",
        "label": "🥊 Phân biệt Từ vựng Unit 10",
        "title": "Bảng Phân Biệt Từ Vựng: People and society",
        "englishSentence": "They have maintained a close friendly relationship for decades.",
        "vietnameseMeaning": "Ví dụ chuẩn sử dụng từ vựng chủ đề People and society cấp độ B2.",
        "formula": "Phân biệt nét nghĩa tương phản chủ đề People and society",
        "signals": "relationship vs connection",
        "coreConcept": "Tránh các lỗi nhầm lẫn từ vựng điển hình trong đề thi B2 FCE / IELTS.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "relationship vs connection",
              "wordA": {
                "word": "relationship",
                "meaning": "Từ vựng trọng tâm A",
                "example": "They have maintained a close friendly relationship for decades.",
                "icon": "🤝"
              },
              "wordB": {
                "word": "connection",
                "meaning": "Từ vựng trọng tâm B",
                "example": "They have maintained a close friendly relationship for decades.",
                "icon": "💡"
              },
              "tip": "Quy tắc vàng phân biệt từ vựng trong chủ đề People and society."
            }
          ]
        }
      }
    ]
  },
  "12": {
    "unitId": 12,
    "type": "vocabulary",
    "modes": [
      {
        "id": "b2_12_vocab",
        "label": "🥊 Phân biệt Từ vựng Unit 12",
        "title": "Bảng Phân Biệt Từ Vựng: The law and crime",
        "englishSentence": "The police arrested the suspect for armed robbery.",
        "vietnameseMeaning": "Ví dụ chuẩn sử dụng từ vựng chủ đề The law and crime cấp độ B2.",
        "formula": "Phân biệt nét nghĩa tương phản chủ đề The law and crime",
        "signals": "robbery vs burglary vs theft",
        "coreConcept": "Tránh các lỗi nhầm lẫn từ vựng điển hình trong đề thi B2 FCE / IELTS.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "robbery vs burglary vs theft",
              "wordA": {
                "word": "robbery",
                "meaning": "Từ vựng trọng tâm A",
                "example": "The police arrested the suspect for armed robbery.",
                "icon": "⚖️"
              },
              "wordB": {
                "word": "burglary",
                "meaning": "Từ vựng trọng tâm B",
                "example": "The police arrested the suspect for armed robbery.",
                "icon": "💡"
              },
              "tip": "Quy tắc vàng phân biệt từ vựng trong chủ đề The law and crime."
            }
          ]
        }
      }
    ]
  },
  "14": {
    "unitId": 14,
    "type": "vocabulary",
    "modes": [
      {
        "id": "b2_14_vocab",
        "label": "🥊 Phân biệt Từ vựng Unit 14",
        "title": "Bảng Phân Biệt Từ Vựng: Health and fitness",
        "englishSentence": "The doctor wrote an official prescription for antibiotics.",
        "vietnameseMeaning": "Ví dụ chuẩn sử dụng từ vựng chủ đề Health and fitness cấp độ B2.",
        "formula": "Phân biệt nét nghĩa tương phản chủ đề Health and fitness",
        "signals": "prescription vs recipe",
        "coreConcept": "Tránh các lỗi nhầm lẫn từ vựng điển hình trong đề thi B2 FCE / IELTS.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "prescription vs recipe",
              "wordA": {
                "word": "prescription",
                "meaning": "Từ vựng trọng tâm A",
                "example": "The doctor wrote an official prescription for antibiotics.",
                "icon": "💊"
              },
              "wordB": {
                "word": "recipe",
                "meaning": "Từ vựng trọng tâm B",
                "example": "The doctor wrote an official prescription for antibiotics.",
                "icon": "💡"
              },
              "tip": "Quy tắc vàng phân biệt từ vựng trong chủ đề Health and fitness."
            }
          ]
        }
      }
    ]
  },
  "16": {
    "unitId": 16,
    "type": "vocabulary",
    "modes": [
      {
        "id": "b2_16_vocab",
        "label": "🥊 Phân biệt Từ vựng Unit 16",
        "title": "Bảng Phân Biệt Từ Vựng: Food and drink",
        "englishSentence": "Italian cuisine is famous all around the world.",
        "vietnameseMeaning": "Ví dụ chuẩn sử dụng từ vựng chủ đề Food and drink cấp độ B2.",
        "formula": "Phân biệt nét nghĩa tương phản chủ đề Food and drink",
        "signals": "cuisine vs dish",
        "coreConcept": "Tránh các lỗi nhầm lẫn từ vựng điển hình trong đề thi B2 FCE / IELTS.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "cuisine vs dish",
              "wordA": {
                "word": "cuisine",
                "meaning": "Từ vựng trọng tâm A",
                "example": "Italian cuisine is famous all around the world.",
                "icon": "🍽️"
              },
              "wordB": {
                "word": "dish",
                "meaning": "Từ vựng trọng tâm B",
                "example": "Italian cuisine is famous all around the world.",
                "icon": "💡"
              },
              "tip": "Quy tắc vàng phân biệt từ vựng trong chủ đề Food and drink."
            }
          ]
        }
      }
    ]
  },
  "18": {
    "unitId": 18,
    "type": "vocabulary",
    "modes": [
      {
        "id": "b2_18_vocab",
        "label": "🥊 Phân biệt Từ vựng Unit 18",
        "title": "Bảng Phân Biệt Từ Vựng: Education and learning",
        "englishSentence": "She studied diligently and passed the entrance examination.",
        "vietnameseMeaning": "Ví dụ chuẩn sử dụng từ vựng chủ đề Education and learning cấp độ B2.",
        "formula": "Phân biệt nét nghĩa tương phản chủ đề Education and learning",
        "signals": "take vs pass an exam",
        "coreConcept": "Tránh các lỗi nhầm lẫn từ vựng điển hình trong đề thi B2 FCE / IELTS.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "take vs pass an exam",
              "wordA": {
                "word": "take",
                "meaning": "Từ vựng trọng tâm A",
                "example": "She studied diligently and passed the entrance examination.",
                "icon": "🎓"
              },
              "wordB": {
                "word": "pass an exam",
                "meaning": "Từ vựng trọng tâm B",
                "example": "She studied diligently and passed the entrance examination.",
                "icon": "💡"
              },
              "tip": "Quy tắc vàng phân biệt từ vựng trong chủ đề Education and learning."
            }
          ]
        }
      }
    ]
  },
  "20": {
    "unitId": 20,
    "type": "vocabulary",
    "modes": [
      {
        "id": "b2_20_vocab",
        "label": "🥊 Phân biệt Từ vựng Unit 20",
        "title": "Bảng Phân Biệt Từ Vựng: Weather and the environment",
        "englishSentence": "The Mediterranean region enjoys a temperate sunny climate.",
        "vietnameseMeaning": "Ví dụ chuẩn sử dụng từ vựng chủ đề Weather and the environment cấp độ B2.",
        "formula": "Phân biệt nét nghĩa tương phản chủ đề Weather and the environment",
        "signals": "weather vs climate",
        "coreConcept": "Tránh các lỗi nhầm lẫn từ vựng điển hình trong đề thi B2 FCE / IELTS.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "weather vs climate",
              "wordA": {
                "word": "weather",
                "meaning": "Từ vựng trọng tâm A",
                "example": "The Mediterranean region enjoys a temperate sunny climate.",
                "icon": "🌍"
              },
              "wordB": {
                "word": "climate",
                "meaning": "Từ vựng trọng tâm B",
                "example": "The Mediterranean region enjoys a temperate sunny climate.",
                "icon": "💡"
              },
              "tip": "Quy tắc vàng phân biệt từ vựng trong chủ đề Weather and the environment."
            }
          ]
        }
      }
    ]
  },
  "22": {
    "unitId": 22,
    "type": "vocabulary",
    "modes": [
      {
        "id": "b2_22_vocab",
        "label": "🥊 Phân biệt Từ vựng Unit 22",
        "title": "Bảng Phân Biệt Từ Vựng: Money and shopping",
        "englishSentence": "Driving a hybrid car is very economical on fuel.",
        "vietnameseMeaning": "Ví dụ chuẩn sử dụng từ vựng chủ đề Money and shopping cấp độ B2.",
        "formula": "Phân biệt nét nghĩa tương phản chủ đề Money and shopping",
        "signals": "economic vs economical",
        "coreConcept": "Tránh các lỗi nhầm lẫn từ vựng điển hình trong đề thi B2 FCE / IELTS.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "economic vs economical",
              "wordA": {
                "word": "economic",
                "meaning": "Từ vựng trọng tâm A",
                "example": "Driving a hybrid car is very economical on fuel.",
                "icon": "💰"
              },
              "wordB": {
                "word": "economical",
                "meaning": "Từ vựng trọng tâm B",
                "example": "Driving a hybrid car is very economical on fuel.",
                "icon": "💡"
              },
              "tip": "Quy tắc vàng phân biệt từ vựng trong chủ đề Money and shopping."
            }
          ]
        }
      }
    ]
  },
  "24": {
    "unitId": 24,
    "type": "vocabulary",
    "modes": [
      {
        "id": "b2_24_vocab",
        "label": "🥊 Phân biệt Từ vựng Unit 24",
        "title": "Bảng Phân Biệt Từ Vựng: Entertainment",
        "englishSentence": "The dramatic final scene of the film left everyone in tears.",
        "vietnameseMeaning": "Ví dụ chuẩn sử dụng từ vựng chủ đề Entertainment cấp độ B2.",
        "formula": "Phân biệt nét nghĩa tương phản chủ đề Entertainment",
        "signals": "scene vs scenery",
        "coreConcept": "Tránh các lỗi nhầm lẫn từ vựng điển hình trong đề thi B2 FCE / IELTS.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "scene vs scenery",
              "wordA": {
                "word": "scene",
                "meaning": "Từ vựng trọng tâm A",
                "example": "The dramatic final scene of the film left everyone in tears.",
                "icon": "🎭"
              },
              "wordB": {
                "word": "scenery",
                "meaning": "Từ vựng trọng tâm B",
                "example": "The dramatic final scene of the film left everyone in tears.",
                "icon": "💡"
              },
              "tip": "Quy tắc vàng phân biệt từ vựng trong chủ đề Entertainment."
            }
          ]
        }
      }
    ]
  },
  "26": {
    "unitId": 26,
    "type": "vocabulary",
    "modes": [
      {
        "id": "b2_26_vocab",
        "label": "🥊 Phân biệt Từ vựng Unit 26",
        "title": "Bảng Phân Biệt Từ Vựng: Fashion and design",
        "englishSentence": "This stylish navy jacket suits your personality perfectly.",
        "vietnameseMeaning": "Ví dụ chuẩn sử dụng từ vựng chủ đề Fashion and design cấp độ B2.",
        "formula": "Phân biệt nét nghĩa tương phản chủ đề Fashion and design",
        "signals": "fit vs suit vs match",
        "coreConcept": "Tránh các lỗi nhầm lẫn từ vựng điển hình trong đề thi B2 FCE / IELTS.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "fit vs suit vs match",
              "wordA": {
                "word": "fit",
                "meaning": "Từ vựng trọng tâm A",
                "example": "This stylish navy jacket suits your personality perfectly.",
                "icon": "👗"
              },
              "wordB": {
                "word": "suit",
                "meaning": "Từ vựng trọng tâm B",
                "example": "This stylish navy jacket suits your personality perfectly.",
                "icon": "💡"
              },
              "tip": "Quy tắc vàng phân biệt từ vựng trong chủ đề Fashion and design."
            }
          ]
        }
      }
    ]
  },
  "28": {
    "unitId": 28,
    "type": "vocabulary",
    "modes": [
      {
        "id": "b2_28_vocab",
        "label": "🥊 Phân biệt Từ vựng Unit 28",
        "title": "Bảng Phân Biệt Từ Vựng: Work and business",
        "englishSentence": "She built a remarkably successful career in international finance.",
        "vietnameseMeaning": "Ví dụ chuẩn sử dụng từ vựng chủ đề Work and business cấp độ B2.",
        "formula": "Phân biệt nét nghĩa tương phản chủ đề Work and business",
        "signals": "job vs work vs career",
        "coreConcept": "Tránh các lỗi nhầm lẫn từ vựng điển hình trong đề thi B2 FCE / IELTS.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "job vs work vs career",
              "wordA": {
                "word": "job",
                "meaning": "Từ vựng trọng tâm A",
                "example": "She built a remarkably successful career in international finance.",
                "icon": "💼"
              },
              "wordB": {
                "word": "work",
                "meaning": "Từ vựng trọng tâm B",
                "example": "She built a remarkably successful career in international finance.",
                "icon": "💡"
              },
              "tip": "Quy tắc vàng phân biệt từ vựng trong chủ đề Work and business."
            }
          ]
        }
      }
    ]
  }
};
