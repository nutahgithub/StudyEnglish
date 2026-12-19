// Structured Interactive Concept Models for ALL 42 Units of Destination B1
// Guaranteed: englishSentence contains ONLY authentic English for pure speech synthesis!

export interface ConceptMode {
  id: string;
  label: string;
  title: string;
  englishSentence: string;
  vietnameseMeaning: string;
  formula: string;
  signals: string;
  coreConcept: string;
  visualType: string;
  visualData?: any;
}

export interface UnitConceptModel {
  unitId: number;
  type: 'grammar' | 'vocabulary';
  modes: ConceptMode[];
}

export const UNIT_CONCEPTS_MAP: Record<number, UnitConceptModel> = {
  "1": {
    "unitId": 1,
    "type": "grammar",
    "modes": [
      {
        "id": "1_habit",
        "label": "🔄 Thói quen (Present Simple)",
        "title": "Hiện tại đơn: Thói quen & Quy luật tự nhiên",
        "englishSentence": "Helen gets up at half past seven every day.",
        "vietnameseMeaning": "Helen thức dậy lúc bảy giờ rưỡi mỗi ngày.",
        "formula": "S + V (s/es) | S + do/does not + V",
        "signals": "every day, usually, always, often, sometimes",
        "coreConcept": "Hành động lặp đi lặp lại tạo thành thói quen hoặc chân lý không thay đổi.",
        "visualType": "timeline-repeat",
        "visualData": {
          "dots": [
            "7:30 T2",
            "7:30 T3",
            "7:30 T4",
            "7:30 T5",
            "7:30 T6"
          ],
          "caption": "Các mốc thời gian diễn ra đều đặn chu kỳ mỗi ngày."
        }
      },
      {
        "id": "1_continuous",
        "label": "⚡ Đang diễn ra (Present Continuous)",
        "title": "Hiện tại tiếp diễn: Đang xảy ra tại lúc nói",
        "englishSentence": "Gordon is writing an important letter at the moment.",
        "vietnameseMeaning": "Gordon đang viết một lá thư quan trọng vào lúc này.",
        "formula": "S + am/is/are + V-ing",
        "signals": "now, at the moment, right now, Look!, Listen!",
        "coreConcept": "Hành động đang tiếp diễn xung quanh mốc Hiện tại (NOW) và mang tính tạm thời.",
        "visualType": "timeline-now",
        "visualData": {
          "caption": "Vệt sóng phát sáng đang chuyển động tại điểm NOW."
        }
      },
      {
        "id": "1_stative",
        "label": "💡 Động từ trạng thái (Stative Verbs)",
        "title": "Động từ trạng thái (Không dùng V-ing) vs Hành động",
        "englishSentence": "I think this book is wonderful.",
        "vietnameseMeaning": "Tôi nghĩ rằng cuốn sách này rất tuyệt vời. (Quan điểm - Không chia V-ing)",
        "formula": "State (Ý kiến, sở hữu, cảm giác) = No V-ing",
        "signals": "think, have, see, know, understand, like, want",
        "coreConcept": "Khi diễn đạt quan điểm, cảm giác hoặc sự sở hữu thì KHÔNG dùng thì tiếp diễn.",
        "visualType": "stative-switch",
        "visualData": {
          "stateSentence": "I think this film is great.",
          "stateMeaning": "Quan điểm cố định 💡 ➔ KHÔNG chia V-ing",
          "actionSentence": "I am thinking about my upcoming exam.",
          "actionMeaning": "Não đang suy ngẫm tính toán ⚙️ ➔ ĐƯỢC chia V-ing"
        }
      }
    ]
  },
  "2": {
    "unitId": 2,
    "type": "grammar",
    "modes": [
      {
        "id": "2_past_simple",
        "label": "📌 Đã kết thúc (Past Simple)",
        "title": "Quá khứ đơn: Hành động đã hoàn tất",
        "englishSentence": "I sent the letter yesterday before the post office closed.",
        "vietnameseMeaning": "Tôi đã gửi bức thư ngày hôm qua trước khi bưu điện đóng cửa.",
        "formula": "S + V2/ed | S + did not + V",
        "signals": "yesterday, last night, two days ago, in 2010",
        "coreConcept": "Hành động đã bắt đầu và kết thúc trọn vẹn tại một thời điểm xác định trong quá khứ.",
        "visualType": "past-completed",
        "visualData": {
          "caption": "Mốc thời gian trong quá khứ đã được đóng dấu hoàn thành trước mốc Hiện tại."
        }
      },
      {
        "id": "2_past_cont",
        "label": "🌊 Đang xảy ra lúc đó (Past Continuous)",
        "title": "Quá khứ tiếp diễn: Đang xảy ra ở thời điểm quá khứ",
        "englishSentence": "Ted was playing his guitar at half past seven yesterday evening.",
        "vietnameseMeaning": "Ted đang chơi đàn guitar vào lúc 7:30 tối hôm qua.",
        "formula": "S + was/were + V-ing",
        "signals": "at 7:30 yesterday, at that exact time",
        "coreConcept": "Nhấn mạnh quá trình đang diễn tiến tại một mốc giờ cụ thể trong quá khứ.",
        "visualType": "past-ongoing",
        "visualData": {
          "caption": "Hành động kéo dài liên tục xung quanh mốc 7:30 PM."
        }
      },
      {
        "id": "2_interrupted",
        "label": "⚡ Hành động cắt ngang (Interrupted Action)",
        "title": "Đang diễn ra (was/were V-ing) thì bị cắt ngang (V2/ed)",
        "englishSentence": "I was having a warm shower when the doorbell suddenly rang.",
        "vietnameseMeaning": "Tôi đang tắm nước ấm thì bất ngờ chuông cửa reo.",
        "formula": "S + was/were V-ing + WHEN + S + V2/ed",
        "signals": "when, while, as",
        "coreConcept": "Hành động dài làm nền (Past Continuous), hành động ngắn bất ngờ xen vào (Past Simple).",
        "visualType": "past-interrupted",
        "visualData": {
          "bg": "was having a shower (đang tắm)",
          "clash": "doorbell rang! (chuông reo)"
        }
      },
      {
        "id": "2_usedto",
        "label": "⏳ Thói quen cũ (Used to)",
        "title": "Used to: Từng làm trong quá khứ, nay không còn",
        "englishSentence": "People used to travel by horse before cars were invented.",
        "vietnameseMeaning": "Mọi người từng di chuyển bằng ngựa trước khi ô tô được phát minh.",
        "formula": "S + used to + V (bare)",
        "signals": "used to, did not use to",
        "coreConcept": "Thói quen hoặc tình trạng kéo dài trong quá khứ nhưng nay đã chấm dứt hoàn toàn.",
        "visualType": "past-usedto",
        "visualData": {
          "caption": "Bức tường ngăn cách: Thói quen quá khứ đã dừng hẳn ở hiện tại."
        }
      }
    ]
  },
  "4": {
    "unitId": 4,
    "type": "grammar",
    "modes": [
      {
        "id": "4_result",
        "label": "🔗 Quá khứ nối Hiện tại (Present Perfect)",
        "title": "Hiện tại hoàn thành: Kết quả ở Hiện tại",
        "englishSentence": "I have already visited London twice in my life.",
        "vietnameseMeaning": "Tôi đã từng đến thăm Luân Đôn hai lần trong đời.",
        "formula": "S + have/has + V3/ed",
        "signals": "already, just, yet, ever, never, so far",
        "coreConcept": "Hành động xảy ra trong quá khứ nhưng kết quả hoặc trải nghiệm còn liên quan tới Hiện tại.",
        "visualType": "timeline-bridge",
        "visualData": {
          "caption": "Cầu nối thời gian: Quá khứ kéo dài hoặc để lại kết quả tới Hiện tại (NOW)."
        }
      },
      {
        "id": "4_continuous",
        "label": "⏳ Quá trình liên tục (Present Perfect Cont)",
        "title": "Hiện tại hoàn thành tiếp diễn: Nhấn mạnh thời gian",
        "englishSentence": "It has been raining continuously for three hours.",
        "vietnameseMeaning": "Trời đã mưa liên tục suốt ba tiếng đồng hồ nay rồi.",
        "formula": "S + have/has been + V-ing",
        "signals": "for 3 hours, since morning, all day",
        "coreConcept": "Nhấn mạnh khoảng thời gian kéo dài liên tục không ngừng từ quá khứ đến hiện tại.",
        "visualType": "timeline-ongoing-bridge",
        "visualData": {
          "caption": "Vệt mưa kéo dài 3 giờ đồng hồ và hiện tại vẫn đang tiếp tục mưa."
        }
      }
    ]
  },
  "5": {
    "unitId": 5,
    "type": "grammar",
    "modes": [
      {
        "id": "5_past_perfect",
        "label": "⏪ Xảy ra trước (Past Perfect)",
        "title": "Quá khứ hoàn thành: Hành động trước một hành động quá khứ khác",
        "englishSentence": "The train had already left before we arrived at the station.",
        "vietnameseMeaning": "Tàu đã rời ga trước khi chúng tôi đến nơi.",
        "formula": "S + had + V3/ed (trước) ➔ S + V2/ed (sau)",
        "signals": "before, after, by the time, already",
        "coreConcept": "Khi có 2 hành động trong quá khứ: Cái nào xảy ra TRƯỚC dùng had + V3/ed, cái nào xảy ra SAU dùng V2/ed.",
        "visualType": "timeline-stepback",
        "visualData": {
          "step1": "1. Tàu chạy mất (had left)",
          "step2": "2. Chúng tôi đến ga (arrived)",
          "now": "HIỆN TẠI (Now)"
        }
      }
    ]
  },
  "7": {
    "unitId": 7,
    "type": "grammar",
    "modes": [
      {
        "id": "7_will",
        "label": "💡 Quyết định tức thì (Will)",
        "title": "Will: Quyết định ngay tại thời điểm nói hoặc Lời hứa",
        "englishSentence": "The phone is ringing. I will answer it for you.",
        "vietnameseMeaning": "Chuông điện thoại đang reo kìa. Tôi sẽ nghe máy giúp bạn nhé.",
        "formula": "S + will + V (bare)",
        "signals": "I think, probably, I promise, suddenly",
        "coreConcept": "Quyết định bột phát ngay lúc nói, không có kế hoạch từ trước.",
        "visualType": "future-instant",
        "visualData": {
          "badge": "⚡ Quyết định tức thì"
        }
      },
      {
        "id": "7_goingto",
        "label": "📋 Dự định & Bằng chứng (Be going to)",
        "title": "Be going to: Kế hoạch định trước hoặc Có bằng chứng rõ ràng",
        "englishSentence": "Look at those dark clouds; it is going to rain soon.",
        "vietnameseMeaning": "Hãy nhìn những đám mây đen kịt kìa; trời sắp sửa mưa rồi đấy.",
        "formula": "S + am/is/are going to + V",
        "signals": "look at..., plan to, intend to",
        "coreConcept": "Dự đoán có bằng chứng thấy tận mắt hoặc dự định đã chuẩn bị từ trước.",
        "visualType": "future-planned",
        "visualData": {
          "badge": "👁️ Có bằng chứng rõ ràng"
        }
      }
    ]
  },
  "8": {
    "unitId": 8,
    "type": "grammar",
    "modes": [
      {
        "id": "8_pyramid",
        "label": "🔺 Kim tự tháp Giới từ (In - On - At)",
        "title": "Quy tắc Kim tự tháp thời gian và địa điểm",
        "englishSentence": "We met at seven o'clock on Monday in July.",
        "vietnameseMeaning": "Chúng tôi đã gặp nhau lúc 7 giờ vào thứ Hai trong tháng Bảy.",
        "formula": "IN (Rộng: Năm, Tháng) ➔ ON (Hẹp hơn: Ngày, Thứ) ➔ AT (Chính xác: Giờ, Điểm)",
        "signals": "at 7:00, on Monday, in 2024, at school, on the wall, in London",
        "coreConcept": "IN bao quát rộng nhất (thế kỷ, năm, mùa, tháng, đất nước) ➔ ON hẹp hơn (ngày, thứ, mặt phẳng) ➔ AT điểm cụ thể nhất (giờ giấc, địa chỉ).",
        "visualType": "pyramid-in-on-at",
        "visualData": {
          "inTier": "IN: Thế kỷ, Năm, Tháng, Thành phố (in 2024, in May, in Paris)",
          "onTier": "ON: Thứ, Ngày cụ thể, Đường phố (on Monday, on 5th May, on Oxford Street)",
          "atTier": "AT: Giờ chính xác, Địa chỉ nhà (at 8:30 AM, at 10 Downing Street)"
        }
      }
    ]
  },
  "10": {
    "unitId": 10,
    "type": "grammar",
    "modes": [
      {
        "id": "10_passive",
        "label": "🔄 Đảo Chủ ngữ (Active ➔ Passive)",
        "title": "Câu bị động: Trọng tâm hướng vào Tân ngữ",
        "englishSentence": "The famous bridge was built by skilled workers in 1995.",
        "vietnameseMeaning": "Cây cầu nổi tiếng đã được xây dựng bởi các công nhân lành nghề vào năm 1995.",
        "formula": "Chủ động: S + V + O ➔ Bị động: O + be + V3/ed + (by S)",
        "signals": "by, was/were done, is/are done, has been done",
        "coreConcept": "Khi người hoặc vật chịu tác động quan trọng hơn người thực hiện hành động.",
        "visualType": "passive-transform",
        "visualData": {
          "active": "Workers (S) + built (V) + the bridge (O)",
          "passive": "The bridge (O) + was built (be+V3) + by workers (by S)"
        }
      }
    ]
  },
  "11": {
    "unitId": 11,
    "type": "grammar",
    "modes": [
      {
        "id": "11_passive",
        "label": "🔄 Đảo Chủ ngữ (Active ➔ Passive)",
        "title": "Câu bị động: Trọng tâm hướng vào Tân ngữ",
        "englishSentence": "The famous bridge was built by skilled workers in 1995.",
        "vietnameseMeaning": "Cây cầu nổi tiếng đã được xây dựng bởi các công nhân lành nghề vào năm 1995.",
        "formula": "Chủ động: S + V + O ➔ Bị động: O + be + V3/ed + (by S)",
        "signals": "by, was/were done, is/are done, has been done",
        "coreConcept": "Khi người hoặc vật chịu tác động quan trọng hơn người thực hiện hành động.",
        "visualType": "passive-transform",
        "visualData": {
          "active": "Workers (S) + built (V) + the bridge (O)",
          "passive": "The bridge (O) + was built (be+V3) + by workers (by S)"
        }
      }
    ]
  },
  "13": {
    "unitId": 13,
    "type": "grammar",
    "modes": [
      {
        "id": "13_nouns",
        "label": "⚖️ Đếm được vs Không đếm được",
        "title": "Countable vs Uncountable Nouns",
        "englishSentence": "She gave me some useful advice and many interesting books.",
        "vietnameseMeaning": "Cô ấy cho tôi một vài lời khuyên hữu ích và nhiều cuốn sách hay.",
        "formula": "Countable: many, few, a few | Uncountable: much, little, a little, advice, information",
        "signals": "many books, much water, few apples, little time",
        "coreConcept": "Danh từ đếm được có dạng số nhiều (-s). Danh từ không đếm được (information, advice, furniture) luôn ở dạng số ít và không đi với a/an.",
        "visualType": "noun-balance",
        "visualData": {
          "countable": "📚 Books, apples, cars (many / a few / số nhiều)",
          "uncountable": "💧 Water, advice, money, information (much / a little / không có -s)"
        }
      }
    ]
  },
  "14": {
    "unitId": 14,
    "type": "grammar",
    "modes": [
      {
        "id": "14_articles",
        "label": "🎯 Quy tắc Mạo từ (a/an vs the)",
        "title": "Articles: Nhắc lần đầu (a/an) vs Đã xác định (the)",
        "englishSentence": "I saw a dog in the park. The dog was playing with a ball.",
        "vietnameseMeaning": "Tôi nhìn thấy một chú chó trong công viên. Chú chó đó đang chơi với quả bóng.",
        "formula": "Lần đầu nhắc đến = a/an | Nhắc lại hoặc ai cũng biết = the | Nói chung chung = Không dùng mạo từ",
        "signals": "a car, the sun, the moon, playing tennis (zero article)",
        "coreConcept": "Dùng a/an khi người nghe chưa biết vật nào. Dùng the khi cả người nói và nghe đều biết rõ đối tượng đang nói đến.",
        "visualType": "article-rules",
        "visualData": {
          "firstMention": "Nhắc lần 1: 'a dog' (chưa xác định)",
          "secondMention": "Nhắc lần 2: 'the dog' (chú chó mà tôi vừa thấy)"
        }
      }
    ]
  },
  "16": {
    "unitId": 16,
    "type": "grammar",
    "modes": [
      {
        "id": "16_pronouns",
        "label": "👥 Đại từ & Tính từ sở hữu",
        "title": "Pronouns & Possessive Determiners",
        "englishSentence": "This is my jacket, and that one on the chair is yours.",
        "vietnameseMeaning": "Đây là áo khoác của tôi, còn chiếc ở trên ghế là của bạn.",
        "formula": "Tính từ sở hữu: my/your/his + Noun | Đại từ sở hữu: mine/yours/his (Đứng một mình)",
        "signals": "my book = mine, your car = yours, their house = theirs",
        "coreConcept": "Tính từ sở hữu phải đi kèm danh từ đằng sau (my car). Đại từ sở hữu thay thế cả cụm và đứng độc lập (It is mine).",
        "visualType": "pronoun-matrix",
        "visualData": {}
      }
    ]
  },
  "17": {
    "unitId": 17,
    "type": "grammar",
    "modes": [
      {
        "id": "17_relative",
        "label": "🔗 Mệnh đề quan hệ (who, which, whose)",
        "title": "Relative Clauses: Ghép 2 câu thành 1 câu mượt mà",
        "englishSentence": "The teacher who helped me yesterday is very kind.",
        "vietnameseMeaning": "Người thầy giáo mà đã giúp đỡ tôi hôm qua rất tốt bụng.",
        "formula": "Người ➔ WHO | Vật ➔ WHICH | Người & Vật ➔ THAT | Sở hữu ➔ WHOSE | Nơi chốn ➔ WHERE",
        "signals": "the man who..., the car which..., the boy whose bike was stolen",
        "coreConcept": "Dùng đại từ quan hệ để bổ nghĩa trực tiếp cho danh từ đứng ngay trước nó.",
        "visualType": "relative-link",
        "visualData": {
          "who": "👤 Người = who",
          "which": "📦 Vật = which",
          "whose": "🔑 Sở hữu = whose"
        }
      }
    ]
  },
  "19": {
    "unitId": 19,
    "type": "grammar",
    "modes": [
      {
        "id": "19_modal",
        "label": "🎚️ Thước đo Mức độ (Modal Verbs)",
        "title": "Modals 1: Khả năng & Lời khuyên",
        "englishSentence": "You should take an umbrella because it might rain later.",
        "vietnameseMeaning": "Ví dụ chuẩn ứng dụng động từ khuyết thiếu trong giao tiếp và kỳ thi.",
        "formula": "Modal + V (nguyên thể)  |  Modal Perfect: Modal + have + V3/ed",
        "signals": "can, could, must, should, have to, might have done",
        "coreConcept": "Động từ khuyết thiếu thể hiện thái độ, mức độ chắc chắn hoặc tính bắt buộc của người nói.",
        "visualType": "modal-gauge",
        "visualData": {
          "must": "100% Bắt buộc / Chắc chắn: MUST",
          "should": "70% Lời khuyên nên làm: SHOULD",
          "might": "30-50% Có khả năng xảy ra: MAY / MIGHT"
        }
      }
    ]
  },
  "20": {
    "unitId": 20,
    "type": "grammar",
    "modes": [
      {
        "id": "20_modal",
        "label": "🎚️ Thước đo Mức độ (Modal Verbs)",
        "title": "Modals 2: Bắt buộc & Chắc chắn",
        "englishSentence": "You must wear a helmet when riding a motorbike.",
        "vietnameseMeaning": "Ví dụ chuẩn ứng dụng động từ khuyết thiếu trong giao tiếp và kỳ thi.",
        "formula": "Modal + V (nguyên thể)  |  Modal Perfect: Modal + have + V3/ed",
        "signals": "can, could, must, should, have to, might have done",
        "coreConcept": "Động từ khuyết thiếu thể hiện thái độ, mức độ chắc chắn hoặc tính bắt buộc của người nói.",
        "visualType": "modal-gauge",
        "visualData": {
          "must": "100% Bắt buộc / Chắc chắn: MUST",
          "should": "70% Lời khuyên nên làm: SHOULD",
          "might": "30-50% Có khả năng xảy ra: MAY / MIGHT"
        }
      }
    ]
  },
  "22": {
    "unitId": 22,
    "type": "grammar",
    "modes": [
      {
        "id": "22_modal",
        "label": "🎚️ Thước đo Mức độ (Modal Verbs)",
        "title": "Modals 3: Phán đoán Quá khứ",
        "englishSentence": "She must have arrived home because her car is outside.",
        "vietnameseMeaning": "Ví dụ chuẩn ứng dụng động từ khuyết thiếu trong giao tiếp và kỳ thi.",
        "formula": "Modal + V (nguyên thể)  |  Modal Perfect: Modal + have + V3/ed",
        "signals": "can, could, must, should, have to, might have done",
        "coreConcept": "Động từ khuyết thiếu thể hiện thái độ, mức độ chắc chắn hoặc tính bắt buộc của người nói.",
        "visualType": "modal-gauge",
        "visualData": {
          "must": "100% Bắt buộc / Chắc chắn: MUST",
          "should": "70% Lời khuyên nên làm: SHOULD",
          "might": "30-50% Có khả năng xảy ra: MAY / MIGHT"
        }
      }
    ]
  },
  "23": {
    "unitId": 23,
    "type": "grammar",
    "modes": [
      {
        "id": "23_tags",
        "label": "❓ Câu hỏi đuôi & Câu hỏi gián tiếp",
        "title": "Question Tags: Trước khẳng định, sau phủ định",
        "englishSentence": "You are learning English right now, aren't you?",
        "vietnameseMeaning": "Bạn đang học tiếng Anh ngay lúc này, có phải không nào?",
        "formula": "Mệnh đề (+) ➔ Đuôi (-)  |  Mệnh đề (-) ➔ Đuôi (+)",
        "signals": "isn't he?, don't you?, can they?, Could you tell me where... is?",
        "coreConcept": "Câu hỏi đuôi luôn ngược dấu với vế trước. Câu hỏi gián tiếp không đảo trợ động từ.",
        "visualType": "tag-inversion",
        "visualData": {
          "positive": "You ARE coming (+)",
          "negative": "AREN'T you? (-)"
        }
      }
    ]
  },
  "25": {
    "unitId": 25,
    "type": "grammar",
    "modes": [
      {
        "id": "25_so_such",
        "label": "💥 So, Such, Too, Enough",
        "title": "So vs Such / Too vs Enough",
        "englishSentence": "It was such a wonderful day that we stayed outside until night.",
        "vietnameseMeaning": "Đó quả là một ngày tuyệt vời đến nỗi chúng tôi ở ngoài trời tới tận đêm.",
        "formula": "SO + Adj + that  |  SUCH + (a/an) + Adj + Noun + that  |  TOO + Adj + to V  |  Adj + ENOUGH",
        "signals": "so hot, such a hot day, too heavy to lift, old enough to drive",
        "coreConcept": "SO đi với tính từ đơn lẻ. SUCH đi với cụm danh từ. ENOUGH đứng SAU tính từ.",
        "visualType": "so-such-scale",
        "visualData": {}
      }
    ]
  },
  "26": {
    "unitId": 26,
    "type": "grammar",
    "modes": [
      {
        "id": "26_comp",
        "label": "📊 So sánh hơn & So sánh nhất",
        "title": "Comparatives & Superlatives",
        "englishSentence": "Mount Everest is the highest mountain in the entire world.",
        "vietnameseMeaning": "Đỉnh Everest là ngọn núi cao nhất trên toàn thế giới.",
        "formula": "Ngắn: Adj-er than / the Adj-est  |  Dài: more Adj than / the most Adj",
        "signals": "taller than, more beautiful than, the highest, the most expensive",
        "coreConcept": "So sánh 2 đối tượng dùng than (-er / more). So sánh từ 3 đối tượng trở lên dùng the (-est / most).",
        "visualType": "comp-ladder",
        "visualData": {}
      }
    ]
  },
  "28": {
    "unitId": 28,
    "type": "grammar",
    "modes": [
      {
        "id": "28_cond",
        "label": "🌱 Câu điều kiện Loại 1 & Loại 2",
        "title": "Conditionals 1 & 2: Có thể xảy ra vs Giả định hiện tại",
        "englishSentence": "If it rains tomorrow, we will stay at home and watch movies.",
        "vietnameseMeaning": "Nếu ngày mai trời mưa, chúng tôi sẽ ở nhà và xem phim. (Loại 1: Có thể xảy ra)",
        "formula": "Loại 1: If + V(hiện tại), S + will + V  |  Loại 2: If + V2/ed, S + would + V",
        "signals": "If it rains, will go, If I were you, I would...",
        "coreConcept": "Loại 1: Tương lai có thật. Loại 2: Giả định trái ngược với thực tế ở hiện tại (If I were rich, I would buy a boat).",
        "visualType": "cond-tree",
        "visualData": {
          "type1": "Loại 1: 50% Có thể xảy ra ở tương lai",
          "type2": "Loại 2: 0% Trái thực tế hiện tại (Ước)"
        }
      }
    ]
  },
  "29": {
    "unitId": 29,
    "type": "grammar",
    "modes": [
      {
        "id": "29_cond3",
        "label": "⏳ Điều kiện Loại 3 (Tiếc nuối quá khứ)",
        "title": "Conditionals 3: Trái ngược với quá khứ",
        "englishSentence": "If I had studied harder, I would have passed the exam easily.",
        "vietnameseMeaning": "Nếu tôi đã học chăm hơn, tôi đã vượt qua kỳ thi một cách dễ dàng rồi. (Thực tế: Quá khứ không học chăm)",
        "formula": "If + had + V3/ed, S + would have + V3/ed",
        "signals": "had known, would have told, If I had seen you",
        "coreConcept": "Diễn tả sự tiếc nuối hoặc giả định về một việc ĐÃ XẢY RA KHÁC ĐI trong quá khứ.",
        "visualType": "cond-regret",
        "visualData": {}
      }
    ]
  },
  "31": {
    "unitId": 31,
    "type": "grammar",
    "modes": [
      {
        "id": "31_reported",
        "label": "⏪ Quy tắc Lùi thì (Backshift)",
        "title": "Reported Speech: Câu gián tiếp tường thuật",
        "englishSentence": "She said that she was living in London at that time.",
        "vietnameseMeaning": "Ví dụ chuyển từ câu trực tiếp sang gián tiếp có lùi một thì về quá khứ.",
        "formula": "Present Simple ➔ Past Simple | Past Simple ➔ Past Perfect | will ➔ would",
        "signals": "said that, told me that, asked if/whether, ordered to do",
        "coreConcept": "Khi tường thuật lời nói trong quá khứ, động từ chính phải lùi về một bước thời gian.",
        "visualType": "reported-shift",
        "visualData": {
          "direct": "Trực tiếp: 'I AM living here'",
          "indirect": "Gián tiếp: He said he WAS living there"
        }
      }
    ]
  },
  "32": {
    "unitId": 32,
    "type": "grammar",
    "modes": [
      {
        "id": "32_reported",
        "label": "⏪ Quy tắc Lùi thì (Backshift)",
        "title": "Reported Questions & Orders",
        "englishSentence": "He asked me if I could help him with the luggage.",
        "vietnameseMeaning": "Ví dụ chuyển từ câu trực tiếp sang gián tiếp có lùi một thì về quá khứ.",
        "formula": "Present Simple ➔ Past Simple | Past Simple ➔ Past Perfect | will ➔ would",
        "signals": "said that, told me that, asked if/whether, ordered to do",
        "coreConcept": "Khi tường thuật lời nói trong quá khứ, động từ chính phải lùi về một bước thời gian.",
        "visualType": "reported-shift",
        "visualData": {
          "direct": "Trực tiếp: 'I AM living here'",
          "indirect": "Gián tiếp: He said he WAS living there"
        }
      }
    ]
  },
  "34": {
    "unitId": 34,
    "type": "grammar",
    "modes": [
      {
        "id": "34_objects",
        "label": "🎁 Tân ngữ Trực tiếp & Gián tiếp",
        "title": "Direct & Indirect Objects",
        "englishSentence": "My father gave me a new watch for my birthday.",
        "vietnameseMeaning": "Bố tôi đã tặng cho tôi một chiếc đồng hồ mới nhân dịp sinh nhật.",
        "formula": "S + V + Người (Indirect) + Vật (Direct)  HOẶC  S + V + Vật + TO/FOR + Người",
        "signals": "give someone something = give something TO someone",
        "coreConcept": "Vật là tân ngữ trực tiếp chịu tác động, người nhận là tân ngữ gián tiếp.",
        "visualType": "object-swap",
        "visualData": {}
      }
    ]
  },
  "35": {
    "unitId": 35,
    "type": "grammar",
    "modes": [
      {
        "id": "35_wish",
        "label": "🌟 Câu ước với Wish",
        "title": "Wish: Ước ở Hiện tại vs Ước ở Quá khứ",
        "englishSentence": "I wish I had more free time to travel around the world.",
        "vietnameseMeaning": "Tôi ước gì mình có nhiều thời gian rảnh rỗi hơn để đi du lịch vòng quanh thế giới.",
        "formula": "Ước hiện tại: S + wish + V2/ed  |  Ước quá khứ: S + wish + had + V3/ed",
        "signals": "I wish I were, I wish I had known, If only",
        "coreConcept": "Luôn lùi một thì sau wish. Ước điều không có thật ở hiện tại lùi về Quá khứ đơn.",
        "visualType": "wish-ladder",
        "visualData": {}
      }
    ]
  },
  "37": {
    "unitId": 37,
    "type": "grammar",
    "modes": [
      {
        "id": "37_gerund",
        "label": "🔄 V-ing hay To-V?",
        "title": "-ing and Infinitive: Chọn V-ing hay To-V",
        "englishSentence": "I enjoy listening to music, but I decided to study English now.",
        "vietnameseMeaning": "Tôi thích nghe nhạc, nhưng tôi đã quyết định học tiếng Anh lúc này.",
        "formula": "V-ing sau: enjoy, avoid, mind, consider | To-V sau: decide, hope, want, plan, agree",
        "signals": "enjoy reading, want to go, stop doing (bỏ hẳn) vs stop to do (dừng để làm)",
        "coreConcept": "V-ing thường chỉ hoạt động đã trải nghiệm hoặc sở thích. To-V thường chỉ mục đích, kế hoạch hướng tới tương lai.",
        "visualType": "verb-sorter",
        "visualData": {
          "ving": "🎵 V-ing: enjoy, admit, avoid, fancy, keep, suggest",
          "tov": "🎯 To-V: decide, hope, promise, refuse, manage, want"
        }
      }
    ]
  },
  "38": {
    "unitId": 38,
    "type": "grammar",
    "modes": [
      {
        "id": "38_both",
        "label": "⚖️ Both, Either, Neither",
        "title": "Both... and / Either... or / Neither... nor",
        "englishSentence": "Neither Peter nor his brother was able to attend the party.",
        "vietnameseMeaning": "Cả Peter lẫn anh trai của anh ấy đều không thể tham dự bữa tiệc.",
        "formula": "Both A and B (Cả 2) | Either A or B (1 trong 2) | Neither A nor B (Không ai trong 2)",
        "signals": "both... and, either... or, neither... nor, So do I, Neither do I",
        "coreConcept": "Both mang nghĩa khẳng định cả hai. Neither mang nghĩa phủ định cả hai (không cần thêm not).",
        "visualType": "logic-gate",
        "visualData": {}
      }
    ]
  },
  "40": {
    "unitId": 40,
    "type": "grammar",
    "modes": [
      {
        "id": "40_connectives",
        "label": "🌉 Từ nối liên kết (Although, Despite, However)",
        "title": "Connectives: Chỉ sự nhượng bộ và nguyên nhân",
        "englishSentence": "Although it was raining heavily, they decided to go for a walk.",
        "vietnameseMeaning": "Mặc dù trời mưa rất to, họ vẫn quyết định đi dạo.",
        "formula": "Although / Even though + Mệnh đề (S+V)  |  Despite / In spite of + Cụm danh từ / V-ing",
        "signals": "although, despite, however, because, in order to",
        "coreConcept": "Although đi với mệnh đề có chủ ngữ và động từ. Despite/In spite of đi với danh từ hoặc V-ing.",
        "visualType": "bridge-contrast",
        "visualData": {}
      }
    ]
  },
  "41": {
    "unitId": 41,
    "type": "grammar",
    "modes": [
      {
        "id": "41_causative",
        "label": "✂️ Nhờ ai đó làm gì (The Causative)",
        "title": "Have / Get something done: Thuê dịch vụ",
        "englishSentence": "I had my hair cut at the new salon yesterday afternoon.",
        "vietnameseMeaning": "Tôi đã đi cắt tóc ở tiệm cắt tóc mới chiều hôm qua. (Thợ cắt tóc làm, không phải tôi tự cắt)",
        "formula": "S + have/get + Vật (Object) + V3/ed (done)",
        "signals": "have my car repaired, get the house painted, had my hair cut",
        "coreConcept": "Dùng cấu trúc Causative khi mình trả tiền hoặc nhờ người khác làm dịch vụ cho mình.",
        "visualType": "service-triangle",
        "visualData": {
          "you": "Bạn (Người thuê)",
          "action": "Dịch vụ: had my hair cut",
          "professional": "Thợ chuyên nghiệp thực hiện"
        }
      }
    ]
  },
  "3": {
    "unitId": 3,
    "type": "vocabulary",
    "modes": [
      {
        "id": "3_vocab_pairs",
        "label": "🥊 Phân biệt Cặp từ Dễ nhầm lẫn",
        "title": "Bảng Phân Biệt Từ Vựng Trọng Tâm Unit 3",
        "englishSentence": "France beat Brazil 3-0 in the final.",
        "vietnameseMeaning": "Đánh bại đối thủ/đội bạn",
        "formula": "Phân biệt bản chất nghĩa và ngữ cảnh sử dụng chuẩn Destination B1",
        "signals": "beat vs win, spectator vs viewer, captain vs coach",
        "coreConcept": "Tránh các lỗi sai phổ biến trong bài thi khi gặp các từ có nét nghĩa tương đồng.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "beat vs win",
              "wordA": {
                "word": "beat (v)",
                "meaning": "Đánh bại đối thủ/đội bạn",
                "example": "France beat Brazil 3-0 in the final.",
                "icon": "🥊"
              },
              "wordB": {
                "word": "win (v)",
                "meaning": "Chiến thắng giải thưởng/trận đấu",
                "example": "France won the World Cup.",
                "icon": "🏆"
              },
              "tip": "Bạn 'beat' một con người/đội, nhưng bạn 'win' một cúp/giải thưởng."
            },
            {
              "pair": "spectator vs viewer",
              "wordA": {
                "word": "spectator (n)",
                "meaning": "Khán giả xem trực tiếp tại sân vận động",
                "example": "Thousands of spectators filled the stadium.",
                "icon": "🏟️"
              },
              "wordB": {
                "word": "viewer (n)",
                "meaning": "Khán giả xem qua truyền hình",
                "example": "Millions of TV viewers watched the game at home.",
                "icon": "📺"
              },
              "tip": "Có mặt tại sân = spectator. Xem qua màn hình = viewer."
            },
            {
              "pair": "captain vs coach",
              "wordA": {
                "word": "captain (n)",
                "meaning": "Đội trưởng thi đấu trên sân",
                "example": "The captain led the team onto the pitch.",
                "icon": "⚽"
              },
              "wordB": {
                "word": "coach (n)",
                "meaning": "Huấn luyện viên chỉ đạo chiến thuật",
                "example": "The coach gave instructions before the game.",
                "icon": "📋"
              },
              "tip": "Captain chạy trên sân; Coach đứng ngoài đường biên chỉ đạo."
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
        "id": "6_vocab_pairs",
        "label": "🥊 Phân biệt Cặp từ Dễ nhầm lẫn",
        "title": "Bảng Phân Biệt Từ Vựng Trọng Tâm Unit 6",
        "englishSentence": "I took the English exam yesterday.",
        "vietnameseMeaning": "Đi thi (tham gia kỳ thi)",
        "formula": "Phân biệt bản chất nghĩa và ngữ cảnh sử dụng chuẩn Destination B1",
        "signals": "take an exam vs pass an exam, read vs study, lesson vs subject",
        "coreConcept": "Tránh các lỗi sai phổ biến trong bài thi khi gặp các từ có nét nghĩa tương đồng.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "take an exam vs pass an exam",
              "wordA": {
                "word": "take an exam",
                "meaning": "Đi thi (tham gia kỳ thi)",
                "example": "I took the English exam yesterday.",
                "icon": "📝"
              },
              "wordB": {
                "word": "pass an exam",
                "meaning": "Thi đỗ (đạt điểm qua)",
                "example": "I worked hard and passed the exam with an A.",
                "icon": "🎓"
              },
              "tip": "Take an exam chỉ là đi thi, chưa biết đậu hay rớt. Pass an exam là đã đỗ."
            },
            {
              "pair": "read vs study",
              "wordA": {
                "word": "read (v)",
                "meaning": "Đọc sách báo thư giãn",
                "example": "She reads a novel before going to sleep.",
                "icon": "📖"
              },
              "wordB": {
                "word": "study (v)",
                "meaning": "Học tập nghiên cứu nghiêm túc",
                "example": "He is studying medicine at university.",
                "icon": "🔬"
              },
              "tip": "Read là đọc chữ; Study là học sâu để nắm kiến thức."
            },
            {
              "pair": "lesson vs subject",
              "wordA": {
                "word": "lesson (n)",
                "meaning": "Một tiết học cụ thể",
                "example": "We have a history lesson at ten o'clock.",
                "icon": "⏰"
              },
              "wordB": {
                "word": "subject (n)",
                "meaning": "Một môn học trong chương trình",
                "example": "Maths is my favorite subject at school.",
                "icon": "📚"
              },
              "tip": "Subject là môn học (Toán, Lý, Hóa); Lesson là một tiết học 45 phút."
            }
          ]
        }
      }
    ]
  },
  "9": {
    "unitId": 9,
    "type": "vocabulary",
    "modes": [
      {
        "id": "9_vocab_pairs",
        "label": "🥊 Phân biệt Cặp từ Dễ nhầm lẫn",
        "title": "Bảng Phân Biệt Từ Vựng Trọng Tâm Unit 9",
        "englishSentence": "We took a weekend trip to the mountains.",
        "vietnameseMeaning": "Chuyến đi ngắn cả đi lẫn về",
        "formula": "Phân biệt bản chất nghĩa và ngữ cảnh sử dụng chuẩn Destination B1",
        "signals": "trip vs journey vs voyage, arrive in vs arrive at, catch vs miss",
        "coreConcept": "Tránh các lỗi sai phổ biến trong bài thi khi gặp các từ có nét nghĩa tương đồng.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "trip vs journey vs voyage",
              "wordA": {
                "word": "trip (n)",
                "meaning": "Chuyến đi ngắn cả đi lẫn về",
                "example": "We took a weekend trip to the mountains.",
                "icon": "🎒"
              },
              "wordB": {
                "word": "journey (n)",
                "meaning": "Hành trình di chuyển dài từ A đến B",
                "example": "The train journey took more than five hours.",
                "icon": "🚂"
              },
              "tip": "Trip là đi rồi về; Journey nhấn mạnh vào quãng đường di chuyển dài."
            },
            {
              "pair": "arrive in vs arrive at",
              "wordA": {
                "word": "arrive in",
                "meaning": "Đến một thành phố/quốc gia",
                "example": "The plane arrived in London on time.",
                "icon": "🏙️"
              },
              "wordB": {
                "word": "arrive at",
                "meaning": "Đến một địa điểm nhỏ (sân bay, ga tàu)",
                "example": "We arrived at the airport early in the morning.",
                "icon": "🛫"
              },
              "tip": "Thành phố/nước lớn dùng IN; Địa điểm cụ thể (nhà ga, khách sạn) dùng AT."
            },
            {
              "pair": "catch vs miss",
              "wordA": {
                "word": "catch (v)",
                "meaning": "Bắt kịp xe buýt/tàu",
                "example": "Hurry up or we won't catch the bus!",
                "icon": "🚌"
              },
              "wordB": {
                "word": "miss (v)",
                "meaning": "Bị lỡ chuyến xe buýt/tàu",
                "example": "I woke up late and missed my train.",
                "icon": "🏃"
              },
              "tip": "Catch = lên được xe; Miss = bị lỡ xe do đến trễ."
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
        "id": "12_vocab_pairs",
        "label": "🥊 Phân biệt Cặp từ Dễ nhầm lẫn",
        "title": "Bảng Phân Biệt Từ Vựng Trọng Tâm Unit 12",
        "englishSentence": "All my relatives came to the wedding.",
        "vietnameseMeaning": "Người bà con, họ hàng ruột thịt",
        "formula": "Phân biệt bản chất nghĩa và ngữ cảnh sử dụng chuẩn Destination B1",
        "signals": "relative vs relation, bring up vs grow up",
        "coreConcept": "Tránh các lỗi sai phổ biến trong bài thi khi gặp các từ có nét nghĩa tương đồng.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "relative vs relation",
              "wordA": {
                "word": "relative (n)",
                "meaning": "Người bà con, họ hàng ruột thịt",
                "example": "All my relatives came to the wedding.",
                "icon": "👨‍👩‍👧‍👦"
              },
              "wordB": {
                "word": "relationship (n)",
                "meaning": "Mối quan hệ qua lại giữa hai người",
                "example": "They have a wonderful friendship relationship.",
                "icon": "🤝"
              },
              "tip": "Relative là con người (cô, dì, chú, bác). Relationship là mối quan hệ."
            },
            {
              "pair": "bring up vs grow up",
              "wordA": {
                "word": "bring up (v)",
                "meaning": "Nuôi nấng, dạy dỗ (cha mẹ làm)",
                "example": "Her grandparents brought her up in the countryside.",
                "icon": "🍼"
              },
              "wordB": {
                "word": "grow up (v)",
                "meaning": "Tự lớn lên, trưởng thành",
                "example": "He grew up in a small peaceful village.",
                "icon": "🌱"
              },
              "tip": "Bring up là cha mẹ nuôi con; Grow up là đứa trẻ tự lớn lên."
            }
          ]
        }
      }
    ]
  },
  "15": {
    "unitId": 15,
    "type": "vocabulary",
    "modes": [
      {
        "id": "15_vocab_pairs",
        "label": "🥊 Phân biệt Cặp từ Dễ nhầm lẫn",
        "title": "Bảng Phân Biệt Từ Vựng Trọng Tâm Unit 15",
        "englishSentence": "Can I borrow your pen for a moment?",
        "vietnameseMeaning": "Mượn của ai đó (nhận vào)",
        "formula": "Phân biệt bản chất nghĩa và ngữ cảnh sử dụng chuẩn Destination B1",
        "signals": "borrow vs lend, cost vs charge",
        "coreConcept": "Tránh các lỗi sai phổ biến trong bài thi khi gặp các từ có nét nghĩa tương đồng.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "borrow vs lend",
              "wordA": {
                "word": "borrow (v)",
                "meaning": "Mượn của ai đó (nhận vào)",
                "example": "Can I borrow your pen for a moment?",
                "icon": "📥"
              },
              "wordB": {
                "word": "lend (v)",
                "meaning": "Cho ai đó mượn (đưa ra)",
                "example": "I can lend you some money if you need it.",
                "icon": "📤"
              },
              "tip": "Borrow = mượn VÀO (từ ai); Lend = cho mượn RA (cho ai)."
            },
            {
              "pair": "cost vs charge",
              "wordA": {
                "word": "cost (v)",
                "meaning": "Có giá bao nhiêu tiền",
                "example": "This leather jacket costs eighty pounds.",
                "icon": "🏷️"
              },
              "wordB": {
                "word": "charge (v)",
                "meaning": "Tính phí dịch vụ",
                "example": "The mechanic charged me fifty dollars for repairs.",
                "icon": "💳"
              },
              "tip": "Món đồ cost ngần này tiền; Người bán charge bạn tiền phí."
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
        "id": "18_vocab_pairs",
        "label": "🥊 Phân biệt Cặp từ Dễ nhầm lẫn",
        "title": "Bảng Phân Biệt Từ Vựng Trọng Tâm Unit 18",
        "englishSentence": "Alexander Graham Bell invented the telephone.",
        "vietnameseMeaning": "Phát minh (tạo ra thứ chưa từng có)",
        "formula": "Phân biệt bản chất nghĩa và ngữ cảnh sử dụng chuẩn Destination B1",
        "signals": "invent vs discover, engine vs machine",
        "coreConcept": "Tránh các lỗi sai phổ biến trong bài thi khi gặp các từ có nét nghĩa tương đồng.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "invent vs discover",
              "wordA": {
                "word": "invent (v)",
                "meaning": "Phát minh (tạo ra thứ chưa từng có)",
                "example": "Alexander Graham Bell invented the telephone.",
                "icon": "💡"
              },
              "wordB": {
                "word": "discover (v)",
                "meaning": "Khám phá (tìm ra thứ đã có sẵn trong tự nhiên)",
                "example": "Scientists discovered a new species in the ocean.",
                "icon": "🔭"
              },
              "tip": "Invent là chế tạo ra cái mới; Discover là tìm ra cái đã tồn tại sẵn."
            },
            {
              "pair": "engine vs machine",
              "wordA": {
                "word": "engine (n)",
                "meaning": "Động cơ sinh ra lực chuyển động",
                "example": "The aircraft engine roared loudly.",
                "icon": "⚙️"
              },
              "wordB": {
                "word": "machine (n)",
                "meaning": "Cỗ máy hoàn chỉnh có nhiều bộ phận",
                "example": "A washing machine makes laundry easy.",
                "icon": "🖨️"
              },
              "tip": "Engine là động cơ bên trong; Machine là cả cỗ máy hoàn chỉnh."
            }
          ]
        }
      }
    ]
  },
  "21": {
    "unitId": 21,
    "type": "vocabulary",
    "modes": [
      {
        "id": "21_vocab_pairs",
        "label": "🥊 Phân biệt Cặp từ Dễ nhầm lẫn",
        "title": "Bảng Phân Biệt Từ Vựng Trọng Tâm Unit 21",
        "englishSentence": "I sent an email to my manager.",
        "vietnameseMeaning": "Gửi đi",
        "formula": "Phân biệt bản chất nghĩa và ngữ cảnh sử dụng chuẩn Destination B1",
        "signals": "send vs receive, reply vs response",
        "coreConcept": "Tránh các lỗi sai phổ biến trong bài thi khi gặp các từ có nét nghĩa tương đồng.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "send vs receive",
              "wordA": {
                "word": "send (v)",
                "meaning": "Gửi đi",
                "example": "I sent an email to my manager.",
                "icon": "✉️"
              },
              "wordB": {
                "word": "receive (v)",
                "meaning": "Nhận được",
                "example": "She received a parcel from abroad.",
                "icon": "📦"
              },
              "tip": "Send = chuyển đi; Receive = nhận về."
            },
            {
              "pair": "reply vs response",
              "wordA": {
                "word": "reply (v/n)",
                "meaning": "Hồi âm, trả lời thư từ",
                "example": "Please reply to my invitation soon.",
                "icon": "💬"
              },
              "wordB": {
                "word": "respond (v)",
                "meaning": "Phản ứng, đáp lại kích thích/tình huống",
                "example": "The patient responded well to the treatment.",
                "icon": "🩺"
              },
              "tip": "Reply thiên về trả lời tin nhắn/thư; Respond thiên về phản ứng trước hành động."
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
        "id": "24_vocab_pairs",
        "label": "🥊 Phân biệt Cặp từ Dễ nhầm lẫn",
        "title": "Bảng Phân Biệt Từ Vựng Trọng Tâm Unit 24",
        "englishSentence": "A large crowd gathered in the main square.",
        "vietnameseMeaning": "Đám đông người tụ tập nơi công cộng",
        "formula": "Phân biệt bản chất nghĩa và ngữ cảnh sử dụng chuẩn Destination B1",
        "signals": "crowd vs audience",
        "coreConcept": "Tránh các lỗi sai phổ biến trong bài thi khi gặp các từ có nét nghĩa tương đồng.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "crowd vs audience",
              "wordA": {
                "word": "crowd (n)",
                "meaning": "Đám đông người tụ tập nơi công cộng",
                "example": "A large crowd gathered in the main square.",
                "icon": "👥"
              },
              "wordB": {
                "word": "audience (n)",
                "meaning": "Khán thính giả xem biểu diễn/nghe giảng",
                "example": "The audience applauded the pianist enthusiastically.",
                "icon": "🎭"
              },
              "tip": "Đám đông ngẫu nhiên ngoài đường = crowd; Khán giả xem kịch/hòa nhạc = audience."
            }
          ]
        }
      }
    ]
  },
  "27": {
    "unitId": 27,
    "type": "vocabulary",
    "modes": [
      {
        "id": "27_vocab_pairs",
        "label": "🥊 Phân biệt Cặp từ Dễ nhầm lẫn",
        "title": "Bảng Phân Biệt Từ Vựng Trọng Tâm Unit 27",
        "englishSentence": "She applied for a new job in marketing.",
        "vietnameseMeaning": "Một công việc cụ thể (đếm được)",
        "formula": "Phân biệt bản chất nghĩa và ngữ cảnh sử dụng chuẩn Destination B1",
        "signals": "job vs work, salary vs wage",
        "coreConcept": "Tránh các lỗi sai phổ biến trong bài thi khi gặp các từ có nét nghĩa tương đồng.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "job vs work",
              "wordA": {
                "word": "job (n)",
                "meaning": "Một công việc cụ thể (đếm được)",
                "example": "She applied for a new job in marketing.",
                "icon": "💼"
              },
              "wordB": {
                "word": "work (n)",
                "meaning": "Công việc, chỗ làm nói chung (không đếm được)",
                "example": "I have a lot of work to complete today.",
                "icon": "🏢"
              },
              "tip": "Job là danh từ đếm được (a job, two jobs); Work không đếm được (không dùng a work)."
            },
            {
              "pair": "salary vs wage",
              "wordA": {
                "word": "salary (n)",
                "meaning": "Lương tháng cố định (nhân viên văn phòng)",
                "example": "His monthly salary is paid into his bank account.",
                "icon": "💰"
              },
              "wordB": {
                "word": "wage (n)",
                "meaning": "Tiền công trả theo giờ hoặc theo tuần",
                "example": "Workers receive an hourly wage of fifteen dollars.",
                "icon": "💵"
              },
              "tip": "Salary trả theo tháng; Wage trả theo giờ/ngày công lao động."
            }
          ]
        }
      }
    ]
  },
  "30": {
    "unitId": 30,
    "type": "vocabulary",
    "modes": [
      {
        "id": "30_vocab_pairs",
        "label": "🥊 Phân biệt Cặp từ Dễ nhầm lẫn",
        "title": "Bảng Phân Biệt Từ Vựng Trọng Tâm Unit 30",
        "englishSentence": "Antibiotics can cure bacterial infections.",
        "vietnameseMeaning": "Chữa khỏi hoàn toàn một căn bệnh",
        "formula": "Phân biệt bản chất nghĩa và ngữ cảnh sử dụng chuẩn Destination B1",
        "signals": "cure vs heal vs treat",
        "coreConcept": "Tránh các lỗi sai phổ biến trong bài thi khi gặp các từ có nét nghĩa tương đồng.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "cure vs heal vs treat",
              "wordA": {
                "word": "cure (v)",
                "meaning": "Chữa khỏi hoàn toàn một căn bệnh",
                "example": "Antibiotics can cure bacterial infections.",
                "icon": "💊"
              },
              "wordB": {
                "word": "heal (v)",
                "meaning": "Vết thương da thịt tự lành lại",
                "example": "The cut on his hand healed in two weeks.",
                "icon": "🩹"
              },
              "tip": "Cure là khỏi bệnh tật; Heal là vết thương, vết bỏng tự liền lại."
            }
          ]
        }
      }
    ]
  },
  "33": {
    "unitId": 33,
    "type": "vocabulary",
    "modes": [
      {
        "id": "33_vocab_pairs",
        "label": "🥊 Phân biệt Cặp từ Dễ nhầm lẫn",
        "title": "Bảng Phân Biệt Từ Vựng Trọng Tâm Unit 33",
        "englishSentence": "The artist created a magnificent oil painting.",
        "vietnameseMeaning": "Sáng tạo tác phẩm nghệ thuật, nội dung",
        "formula": "Phân biệt bản chất nghĩa và ngữ cảnh sử dụng chuẩn Destination B1",
        "signals": "create vs invent",
        "coreConcept": "Tránh các lỗi sai phổ biến trong bài thi khi gặp các từ có nét nghĩa tương đồng.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "create vs invent",
              "wordA": {
                "word": "create (v)",
                "meaning": "Sáng tạo tác phẩm nghệ thuật, nội dung",
                "example": "The artist created a magnificent oil painting.",
                "icon": "🎨"
              },
              "wordB": {
                "word": "invent (v)",
                "meaning": "Phát minh thiết bị kỹ thuật mới",
                "example": "Engineers invented a solar-powered vehicle.",
                "icon": "⚙️"
              },
              "tip": "Create thiên về nghệ thuật, sáng tác; Invent thiên về khoa học kỹ thuật."
            }
          ]
        }
      }
    ]
  },
  "36": {
    "unitId": 36,
    "type": "vocabulary",
    "modes": [
      {
        "id": "36_vocab_pairs",
        "label": "🥊 Phân biệt Cặp từ Dễ nhầm lẫn",
        "title": "Bảng Phân Biệt Từ Vựng Trọng Tâm Unit 36",
        "englishSentence": "The weather today is sunny and pleasant.",
        "vietnameseMeaning": "Thời tiết trong ngày (nắng, mưa)",
        "formula": "Phân biệt bản chất nghĩa và ngữ cảnh sử dụng chuẩn Destination B1",
        "signals": "weather vs climate",
        "coreConcept": "Tránh các lỗi sai phổ biến trong bài thi khi gặp các từ có nét nghĩa tương đồng.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "weather vs climate",
              "wordA": {
                "word": "weather (n)",
                "meaning": "Thời tiết trong ngày (nắng, mưa)",
                "example": "The weather today is sunny and pleasant.",
                "icon": "☀️"
              },
              "wordB": {
                "word": "climate (n)",
                "meaning": "Khí hậu đặc trưng vùng miền qua nhiều năm",
                "example": "The Mediterranean region has a warm dry climate.",
                "icon": "🌍"
              },
              "tip": "Weather thay đổi theo ngày; Climate là khí hậu ổn định qua hàng thập kỷ."
            }
          ]
        }
      }
    ]
  },
  "39": {
    "unitId": 39,
    "type": "vocabulary",
    "modes": [
      {
        "id": "39_vocab_pairs",
        "label": "🥊 Phân biệt Cặp từ Dễ nhầm lẫn",
        "title": "Bảng Phân Biệt Từ Vựng Trọng Tâm Unit 39",
        "englishSentence": "Everyone laughed aloud at the comedian's funny joke.",
        "vietnameseMeaning": "Cười to thành tiếng",
        "formula": "Phân biệt bản chất nghĩa và ngữ cảnh sử dụng chuẩn Destination B1",
        "signals": "laugh vs smile",
        "coreConcept": "Tránh các lỗi sai phổ biến trong bài thi khi gặp các từ có nét nghĩa tương đồng.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "laugh vs smile",
              "wordA": {
                "word": "laugh (v)",
                "meaning": "Cười to thành tiếng",
                "example": "Everyone laughed aloud at the comedian's funny joke.",
                "icon": "😂"
              },
              "wordB": {
                "word": "smile (v)",
                "meaning": "Mỉm cười không phát ra tiếng",
                "example": "She smiled warmly when she welcomed the guests.",
                "icon": "😊"
              },
              "tip": "Laugh có âm thanh; Smile là nụ cười mỉm thân thiện trên môi."
            }
          ]
        }
      }
    ]
  },
  "42": {
    "unitId": 42,
    "type": "vocabulary",
    "modes": [
      {
        "id": "42_vocab_pairs",
        "label": "🥊 Phân biệt Cặp từ Dễ nhầm lẫn",
        "title": "Bảng Phân Biệt Từ Vựng Trọng Tâm Unit 42",
        "englishSentence": "We need to find a solution to this math problem.",
        "vietnameseMeaning": "Vấn đề cần tìm lời giải (đếm được)",
        "formula": "Phân biệt bản chất nghĩa và ngữ cảnh sử dụng chuẩn Destination B1",
        "signals": "problem vs trouble",
        "coreConcept": "Tránh các lỗi sai phổ biến trong bài thi khi gặp các từ có nét nghĩa tương đồng.",
        "visualType": "vocab-pairs",
        "visualData": {
          "pairs": [
            {
              "pair": "problem vs trouble",
              "wordA": {
                "word": "problem (n)",
                "meaning": "Vấn đề cần tìm lời giải (đếm được)",
                "example": "We need to find a solution to this math problem.",
                "icon": "🧩"
              },
              "wordB": {
                "word": "trouble (n)",
                "meaning": "Rắc rối, phiền toái (thường không đếm được)",
                "example": "He got into serious trouble with the police.",
                "icon": "⚠️"
              },
              "tip": "Problem đếm được (a problem, two problems); Trouble không đếm được."
            }
          ]
        }
      }
    ]
  }
};
