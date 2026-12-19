import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

c1c2_concepts = {
    1: {
        "unitId": 1,
        "type": "grammar",
        "modes": [
            {
                "id": "c1_1_emphatic",
                "label": "⚡ Nhấn mạnh với Emphatic Do",
                "title": "Present Simple: Nhấn mạnh khẳng định (Emphatic Do)",
                "englishSentence": "Actually, I do enjoy classical music, especially Mozart.",
                "vietnameseMeaning": "Thực ra tôi thực sự rất thích nhạc cổ điển, đặc biệt là Mozart.",
                "formula": "S + DO / DOES + V (bare infinitive)",
                "signals": "Actually, Indeed, Truly, In fact",
                "coreConcept": "Ở C1-C2, dùng 'do/does' trước động từ nguyên mẫu trong câu khẳng định để nhấn mạnh sự thật trái ngược với định kiến của người đối thoại.",
                "visualType": "timeline-repeat",
                "visualData": {"dots": ["Quan điểm sai", "Thực tế khẳng định", "Nhấn mạnh do/does"], "caption": "Khẳng định sự thật trái ngược bằng do/does"}
            },
            {
                "id": "c1_1_stative",
                "label": "🔄 Động từ trạng thái đổi nghĩa",
                "title": "Stative vs Dynamic: Đổi nghĩa theo dạng tiếp diễn",
                "englishSentence": "I consider him a genius, but currently I am considering his proposal.",
                "vietnameseMeaning": "Tôi coi anh ấy là thiên tài, nhưng hiện tại tôi đang cân nhắc đề xuất của anh ấy.",
                "formula": "State: S + V (đơn) vs Activity: S + be + V-ing",
                "signals": "consider, think, appeal, have, see",
                "coreConcept": "Nhiều động từ trạng thái ở C1-C2 khi chia tiếp diễn chuyển từ ý kiến/nhận định sang hành động suy ngẫm/kế hoạch cụ thể.",
                "visualType": "stative-switch",
                "visualData": {
                    "stativeEx": "I think you are right. (Ý kiến cố định)",
                    "dynamicEx": "I am thinking of relocating. (Đang suy ngẫm, cân nhắc)"
                }
            }
        ]
    },
    2: {
        "unitId": 2,
        "type": "vocabulary",
        "modes": [
            {
                "id": "c1_2_thinking",
                "label": "🧠 Nhận thức & Đánh giá (Thinking)",
                "title": "Topic Vocabulary: Suy ngẫm & Đánh giá logic",
                "englishSentence": "It is not easy to assess a candidate's suitability during a brief interview.",
                "vietnameseMeaning": "Không dễ để đánh giá mức độ phù hợp của ứng viên trong một buổi phỏng vấn ngắn.",
                "formula": "assess (đánh giá) • deduce (suy luận) • contemplate (suy ngẫm)",
                "signals": "suitability, evidence, plausible explanation",
                "coreConcept": "Bộ từ vựng tư duy bậc cao C1-C2: phân biệt rạch ròi giữa 'assess' (đo lường, định giá), 'presume' (cho là), 'deduce' (suy luận logic) và 'baffle' (làm bối rối).",
                "visualType": "comparative-scale",
                "visualData": {
                    "leftLabel": "Logic suy luận (Deduce)",
                    "rightLabel": "Trực giác võ đoán (Presume)",
                    "balancePoint": "Bằng chứng khách quan"
                }
            },
            {
                "id": "c1_2_idioms",
                "label": "💡 Thành ngữ về trí óc (Mind & Intellect)",
                "title": "Idioms: Sự nhạy bén & Khôn ngoan",
                "englishSentence": "You need to have your wits about you when driving through heavy traffic.",
                "vietnameseMeaning": "Bạn cần phải hết sức tỉnh táo và nhanh nhạy khi lái xe qua dòng phương tiện đông đúc.",
                "formula": "have your wits about you • in the dark • ring a bell",
                "signals": "split hairs, slow on the uptake",
                "coreConcept": "Thành ngữ C1-C2 về khả năng ứng biến: 'have your wits about you' (luôn tỉnh táo, cảnh giác), 'in the dark' (hoàn toàn mù tịt).",
                "visualType": "timeline-continuous",
                "visualData": {"dots": ["Tỉnh táo", "Quan sát", "Phản xạ nhanh"], "caption": "Duy trì sự tập trung tối đa"}
            }
        ]
    },
    3: {
        "unitId": 3,
        "type": "grammar",
        "modes": [
            {
                "id": "c1_3_unfulfilled",
                "label": "⏳ Dự định chưa thành trong quá khứ",
                "title": "Past Perfect for Unfulfilled Intentions",
                "englishSentence": "I had hoped to see you before you departed, but my flight was delayed.",
                "vietnameseMeaning": "Tôi đã rất hy vọng được gặp bạn trước khi bạn khởi hành, nhưng chuyến bay của tôi đã bị hoãn.",
                "formula": "had hoped / meant / intended + to-V (dự định không thành)",
                "signals": "had hoped, had meant, had intended",
                "coreConcept": "Dùng thì Quá khứ hoàn thành với các động từ mong muốn (hope, expect, intend, mean) để diễn tả một dự định đã không thể thực hiện được.",
                "visualType": "timeline-past",
                "visualData": {"dots": ["Kế hoạch ấp ủ", "Biến cố chen ngang", "Không thành hiện thực"], "caption": "Dự định trong quá khứ không trọn vẹn"}
            },
            {
                "id": "c1_3_used_to_would",
                "label": "🔄 Thói quen quá khứ: Used to vs Would",
                "title": "Past Habit: Used to (State & Action) vs Would (Action Only)",
                "englishSentence": "My grandmother would tell us folklore stories by the fireplace every evening.",
                "vietnameseMeaning": "Bà tôi thường kể cho chúng tôi nghe những câu chuyện dân gian bên lò sưởi mỗi tối.",
                "formula": "Would + V: Chỉ hành động lặp lại • Used to + V: Cả trạng thái và hành động",
                "signals": "would always, used to be, used to live",
                "coreConcept": "'Would' mang sắc thái hồi tưởng hoài niệm về thói quen lặp đi lặp lại nhưng KHÔNG dùng cho trạng thái (không nói *I would live in London).",
                "visualType": "timeline-repeat",
                "visualData": {"dots": ["Tối T2", "Tối T3", "Tối T4", "Tối T5"], "caption": "Hành động lặp đi lặp lại trong quá khứ"}
            }
        ]
    },
    4: {
        "unitId": 4,
        "type": "vocabulary",
        "modes": [
            {
                "id": "c1_4_change",
                "label": "🔄 Biến chuyển & Thích nghi (Change)",
                "title": "Topic Vocabulary: Sắc thái của sự biến đổi",
                "englishSentence": "Living organisms must continually adapt to their ever-changing environment.",
                "vietnameseMeaning": "Các sinh vật sống phải liên tục thích nghi với môi trường luôn luôn biến đổi.",
                "formula": "adapt (thích nghi) • amend (sửa đổi luật) • deteriorate (xuống cấp)",
                "signals": "adjust, alternate, transform, persist",
                "coreConcept": "Phân biệt các cấp độ biến đổi: 'adapt' (thích nghi), 'amend' (chỉnh lý văn bản/luật), 'deteriorate' (suy giảm, xuống cấp tệ hại).",
                "visualType": "generic-flow",
                "visualData": {"steps": ["Trạng thái ban đầu", "Yếu tố tác động", "Biến đổi & Thích nghi"]}
            }
        ]
    },
    5: {
        "unitId": 5,
        "type": "grammar",
        "modes": [
            {
                "id": "c1_5_be_to",
                "label": "📜 Lịch trình chính thức: Be to + V",
                "title": "Formal Future: Be to + V & On the verge of",
                "englishSentence": "The delegates are to meet tomorrow to negotiate the peace accord.",
                "vietnameseMeaning": "Các đại biểu dự kiến sẽ gặp nhau vào ngày mai để đàm phán hiệp định hòa bình.",
                "formula": "S + be to + V (lịch trình trang trọng / nghĩa vụ)",
                "signals": "is to visit, are to meet, on the verge of",
                "coreConcept": "'Be to + V' dùng trong văn phong ngoại giao báo chí trang trọng diễn tả kế hoạch đã được ấn định chính thức.",
                "visualType": "timeline-continuous",
                "visualData": {"dots": ["Hiện tại chuẩn bị", "Lịch trình chính thức", "Thực thi"], "caption": "Kế hoạch đã ấn định chính thức"}
            }
        ]
    },
    6: {
        "unitId": 6,
        "type": "vocabulary",
        "modes": [
            {
                "id": "c1_6_time",
                "label": "⏰ Thời gian & Công việc (Time & Work)",
                "title": "Topic Vocabulary: Kỷ nguyên & Quãng thời gian",
                "englishSentence": "Several decades elapsed before the truth was finally revealed.",
                "vietnameseMeaning": "Nhiều thập kỷ đã trôi qua trước khi sự thật cuối cùng được phơi bày.",
                "formula": "elapse (thời gian trôi) • anachronism (lỗi thời) • redundant (dư thừa)",
                "signals": "chronic, contemporary, prompt, expire",
                "coreConcept": "Từ vựng C1-C2 về dòng thời gian: 'elapse' (thời gian trôi qua), 'chronic' (kinh niên, kéo dài), 'anachronism' (sự lỗi thời so với thời đại).",
                "visualType": "timeline-past",
                "visualData": {"dots": ["Quá khứ bắt đầu", "Nhiều năm trôi qua (Elapsed)", "Hiện tại kết luận"]}
            }
        ]
    },
    7: {
        "unitId": 7,
        "type": "grammar",
        "modes": [
            {
                "id": "c1_7_impersonal",
                "label": "🏛️ Bị động tường thuật khách quan",
                "title": "Impersonal Passive: It is alleged / S is said to have V3",
                "englishSentence": "The former executive is alleged to have embezzled public funds.",
                "vietnameseMeaning": "Cựu giám đốc điều hành bị cáo buộc là đã biển thủ các quỹ công.",
                "formula": "S + be + alleged / believed / reported + to have + V3",
                "signals": "is said to, is alleged to, is believed to",
                "coreConcept": "Cấu trúc bị động tường thuật trang trọng: chuyển từ 'It is said that...' sang 'S is said to have + V3' để nâng cao tính học thuật.",
                "visualType": "passive-exchange",
                "visualData": {
                    "active": "People allege that he embezzled public funds.",
                    "passive": "He is alleged to have embezzled public funds."
                }
            }
        ]
    },
    8: {
        "unitId": 8,
        "type": "vocabulary",
        "modes": [
            {
                "id": "c1_8_movement",
                "label": "🚶 Sắc thái chuyển động (Movement)",
                "title": "Nuances of Physical Movement",
                "englishSentence": "The hikers clambered up the steep cliff with great difficulty.",
                "vietnameseMeaning": "Những người đi bộ leo núi đã vất vả trèo lên vách đá dốc đứng bằng cả tay lẫn chân.",
                "formula": "clamber (trèo nhọc nhằn) • glide (lướt êm) • stride (sải bước tự tin)",
                "signals": "stumble, skid, ascend, crawl",
                "coreConcept": "Miêu tả tinh tế chuyển động: 'clamber' (trèo vụng về khó nhọc), 'glide' (lướt nhẹ không tiếng động), 'stride' (bước đi dứt khoát).",
                "visualType": "generic-flow",
                "visualData": {"steps": ["Vách đá gập ghềnh", "Dùng cả tay chân (Clamber)", "Lên tới đỉnh"]}
            }
        ]
    },
    9: {
        "unitId": 9,
        "type": "grammar",
        "modes": [
            {
                "id": "c1_9_past_deduction",
                "label": "🔍 Suy đoán quá khứ: Must have / Can't have",
                "title": "Modal Deductions in the Past",
                "englishSentence": "She couldn't have stolen the diamonds because she was abroad at that time.",
                "vietnameseMeaning": "Cô ấy không thể nào đã đánh cắp những viên kim cương vì cô ấy đang ở nước ngoài vào thời điểm đó.",
                "formula": "must have V3 (chắc chắn) • can't have V3 (không thể nào)",
                "signals": "certainly, impossible, evidence shows",
                "coreConcept": "Mức độ suy luận quá khứ: 'must have + V3' (99% chắc chắn xảy ra) đối lập với 'can't/couldn't have + V3' (chắc chắn 99% không xảy ra).",
                "visualType": "modals-ladder",
                "visualData": {
                    "levels": [
                        "Must have + V3 (Chắc chắn 99%)",
                        "May / Might have + V3 (Có lẽ 50%)",
                        "Can't have + V3 (Không thể nào 1%)"
                    ]
                }
            }
        ]
    },
    10: {
        "unitId": 10,
        "type": "vocabulary",
        "modes": [
            {
                "id": "c1_10_media",
                "label": "📰 Truyền thông & Báo chí (Media)",
                "title": "Topic Vocabulary: Pháp lý truyền thông & Phát thanh",
                "englishSentence": "The politician threatened to sue the tabloid newspaper for libel.",
                "vietnameseMeaning": "Chính trị gia đã đe dọa kiện tờ báo lá cải vì tội phỉ báng bằng văn bản in ấn.",
                "formula": "libel (phỉ báng trên báo in) • slander (vu khống bằng lời nói)",
                "signals": "allege, broadcast, clamour, placard",
                "coreConcept": "Phân biệt pháp lý truyền thông: 'libel' là bôi nhọ, phỉ báng dạng chữ viết / hình ảnh xuất bản; 'slander' là bôi nhọ bằng lời nói.",
                "visualType": "comparative-scale",
                "visualData": {
                    "leftLabel": "Báo in / Văn bản (Libel)",
                    "rightLabel": "Lời nói / Phát biểu (Slander)",
                    "balancePoint": "Tội phỉ báng bôi nhọ danh dự"
                }
            }
        ]
    },
    11: {
        "unitId": 11,
        "type": "grammar",
        "modes": [
            {
                "id": "c1_11_inversion_cond",
                "label": "🔄 Đảo ngữ câu điều kiện không dùng If",
                "title": "Inverted Conditionals: Had I known, Were you to, Should you need",
                "englishSentence": "Had we received the notification earlier, we would have adjusted our schedule.",
                "vietnameseMeaning": "Nếu chúng tôi nhận được thông báo sớm hơn, chúng tôi đã điều chỉnh lịch trình của mình rồi.",
                "formula": "Had + S + V3/ed (Loại 3) • Were + S + to-V (Loại 2) • Should + S + V (Loại 1)",
                "signals": "Had I, Were we, Should you",
                "coreConcept": "Đảo ngữ trang trọng bỏ 'If': đảo trợ động từ (Had / Were / Should) lên trước chủ ngữ để câu văn mang phong thái học thuật cao cấp.",
                "visualType": "conditionals-tree",
                "visualData": {
                    "type1": "Should you require assistance (Loại 1)",
                    "type2": "Were they to accept the deal (Loại 2)",
                    "type3": "Had we been informed earlier (Loại 3)"
                }
            }
        ]
    },
    12: {
        "unitId": 12,
        "type": "vocabulary",
        "modes": [
            {
                "id": "c1_12_chance",
                "label": "🎲 Xác suất & Ngẫu nhiên (Chance)",
                "title": "Topic Vocabulary: Biến thiên & Ngẫu nhiên",
                "englishSentence": "Foreign exchange rates fluctuate widely depending on economic indicators.",
                "vietnameseMeaning": "Tỷ giá hối đoái biến thiên dao động mạnh tùy thuộc vào các chỉ số kinh tế.",
                "formula": "fluctuate (dao động) • coincidence (trùng hợp) • ascribe (quy nguyên nhân)",
                "signals": "speculate, haphazard, approximate",
                "coreConcept": "'Fluctuate' diễn tả sự trồi sụt, dao động bất định liên tục; 'coincidence' là sự trùng hợp ngẫu nhiên khó tin.",
                "visualType": "timeline-repeat",
                "visualData": {"dots": ["Tăng nhẹ", "Giảm mạnh", "Tăng đột biến", "Dao động (Fluctuating)"]}
            }
        ]
    },
    13: {
        "unitId": 13,
        "type": "grammar",
        "modes": [
            {
                "id": "c1_13_unreal_past",
                "label": "⏳ Giả định quá khứ: Would rather + S + had V3",
                "title": "Unreal Time: Would rather / Would sooner / It's high time",
                "englishSentence": "I would rather you had consulted me before signing that agreement.",
                "vietnameseMeaning": "Tôi thà rằng bạn đã hỏi ý kiến tôi trước khi đặt bút ký vào thỏa thuận đó.",
                "formula": "would rather + S + had V3 (tiếc nuối quá khứ) • S + V2/ed (hiện tại)",
                "signals": "would rather you had, would sooner you didn't, it's high time you found",
                "coreConcept": "Khi chủ ngữ sau 'would rather' khác chủ ngữ trước: lùi thì một bậc. Nếu hành động thuộc quá khứ ➔ dùng Quá khứ hoàn thành (had V3).",
                "visualType": "timeline-past",
                "visualData": {"dots": ["Ký kết đơn phương", "Không hỏi ý kiến", "Tiếc nuối (Would rather had consulted)"]}
            }
        ]
    },
    14: {
        "unitId": 14,
        "type": "vocabulary",
        "modes": [
            {
                "id": "c1_14_money",
                "label": "💰 Tài chính & Tiền tệ (Money & Quantity)",
                "title": "Topic Vocabulary: Tích lũy & Lãng phí tài chính",
                "englishSentence": "He squandered a vast inheritance on reckless investments.",
                "vietnameseMeaning": "Anh ta đã phung phí một khối gia tài thừa kế khổng lồ vào những khoản đầu tư liều lĩnh.",
                "formula": "squander (phung phí) • amass (tích lũy) • exorbitant (đắt đỏ)",
                "signals": "frugal, dividend, debt, withhold",
                "coreConcept": "Đối lập giữa 'amass' (tích lũy tài sản to lớn theo năm tháng) và 'squander' (ném tiền qua cửa sổ, phung phí cơ hội).",
                "visualType": "comparative-scale",
                "visualData": {
                    "leftLabel": "Tích lũy bền vững (Amass)",
                    "rightLabel": "Phung phí nông nổi (Squander)",
                    "balancePoint": "Quản lý tài chính"
                }
            }
        ]
    },
    15: {
        "unitId": 15,
        "type": "grammar",
        "modes": [
            {
                "id": "c1_15_adj_position",
                "label": "🔀 Đổi nghĩa theo vị trí tính từ",
                "title": "Adjective Position: Attributive vs Postpositive",
                "englishSentence": "The officer concerned will interview every person present at the scene.",
                "vietnameseMeaning": "Viên sĩ quan có liên quan sẽ thẩm vấn mọi người có mặt tại hiện trường.",
                "formula": "concerned officer (lo lắng) vs officer concerned (có thẩm quyền liên quan)",
                "signals": "concerned, present, involved, responsible",
                "coreConcept": "Một số tính từ đổi hẳn ngữ nghĩa khi đứng sau danh từ: 'present members' (những người hiện tại) vs 'members present' (những người có mặt).",
                "visualType": "stative-switch",
                "visualData": {
                    "stativeEx": "The present situation (Tình hình hiện tại)",
                    "dynamicEx": "The people present (Những người có mặt)"
                }
            }
        ]
    },
    16: {
        "unitId": 16,
        "type": "vocabulary",
        "modes": [
            {
                "id": "c1_16_construction",
                "label": "🏗️ Kiến trúc & Đô thị (Built Environment)",
                "title": "Topic Vocabulary: Xây dựng & Tái thiết",
                "englishSentence": "The historic cathedral was thoroughly renovated following the fire.",
                "vietnameseMeaning": "Nhà thờ lịch sử đã được trùng tu toàn diện sau vụ hỏa hoạn.",
                "formula": "renovate (trùng tu) • erect (dựng tượng/tòa nhà) • demolish (san phẳng)",
                "signals": "scaffolding, urban sprawl, mansion",
                "coreConcept": "Các công đoạn kiến trúc đô thị: 'demolish' (phá dỡ hoàn toàn) ➔ 'erect' (dựng lên khung mới) ➔ 'renovate' (trùng tu phục hồi).",
                "visualType": "generic-flow",
                "visualData": {"steps": ["Công trình xuống cấp", "Bảo tồn & Giàn giáo", "Trùng tu hoàn hảo (Renovate)"]}
            }
        ]
    },
    17: {
        "unitId": 17,
        "type": "grammar",
        "modes": [
            {
                "id": "c1_17_participle",
                "label": "📜 Mệnh đề phân từ rút gọn (Participle Clauses)",
                "title": "Participle Clauses: Having finished / Shocked by the news",
                "englishSentence": "Having completed the laboratory experiment, the scientists compiled their results.",
                "vietnameseMeaning": "Sau khi đã hoàn thành xong thí nghiệm trong phòng lab, các nhà khoa học đã tổng hợp kết quả của họ.",
                "formula": "Having + V3 (hành động trước) • V-ing (đồng thời/nguyên nhân)",
                "signals": "Having completed, Shocked by, Realizing that",
                "coreConcept": "Mệnh đề phân từ hoàn thành 'Having + V3' nhấn mạnh việc hành động một đã kết thúc trọn vẹn trước khi hành động hai bắt đầu.",
                "visualType": "timeline-past",
                "visualData": {"dots": ["Thí nghiệm hoàn tất (Having completed)", "Tổng hợp dữ liệu"]}
            }
        ]
    },
    18: {
        "unitId": 18,
        "type": "vocabulary",
        "modes": [
            {
                "id": "c1_18_health",
                "label": "🩺 Y học & Sức khỏe (Health & Reactions)",
                "title": "Topic Vocabulary: Chẩn đoán & Miễn dịch",
                "englishSentence": "The physician managed to diagnose the rare condition at an early stage.",
                "vietnameseMeaning": "Vị bác sĩ đã chẩn đoán được căn bệnh hiếm gặp ngay từ giai đoạn đầu.",
                "formula": "diagnose (chẩn đoán) • fatigue (kiệt sức) • immunity (miễn dịch)",
                "signals": "prescribe, fracture, sanitary, allergic",
                "coreConcept": "Thuật ngữ y khoa học thuật: 'diagnose' (chẩn đoán phân biệt triệu chứng), 'fatigue' (kiệt sức thể chất), 'immunity' (hệ miễn dịch bền vững).",
                "visualType": "generic-flow",
                "visualData": {"steps": ["Quan sát triệu chứng", "Chẩn đoán (Diagnose)", "Kê đơn & Bình phục"]}
            }
        ]
    },
    19: {
        "unitId": 19,
        "type": "grammar",
        "modes": [
            {
                "id": "c1_19_inversion",
                "label": "🔄 Đảo ngữ phủ định: Hardly... when / No sooner... than",
                "title": "Negative Inversions for Dramatic Emphasis",
                "englishSentence": "No sooner had the keynote speaker stepped onto the stage than the crowd erupted.",
                "vietnameseMeaning": "Ngay khi diễn giả chính vừa bước lên sân khấu thì đám đông đã vỡ òa reo hò.",
                "formula": "No sooner + had + S + V3 + THAN • Hardly + had + S + V3 + WHEN",
                "signals": "No sooner... than, Hardly... when, Scarcely... when",
                "coreConcept": "Cực kỳ lưu ý cặp liên từ chuẩn: 'No sooner' luôn đi với 'THAN', trong khi 'Hardly/Scarcely' luôn đi với 'WHEN'.",
                "visualType": "timeline-continuous",
                "visualData": {"dots": ["Bước lên sân khấu", "Ngay lập tức (Than)", "Tiếng vỗ tay vang dội"]}
            }
        ]
    },
    20: {
        "unitId": 20,
        "type": "vocabulary",
        "modes": [
            {
                "id": "c1_20_power",
                "label": "🏛️ Quyền lực & Thể chế (Power & Politics)",
                "title": "Topic Vocabulary: Chính trị & Xã hội",
                "englishSentence": "Human rights organizations continue to advocate for legislative reform.",
                "vietnameseMeaning": "Các tổ chức nhân quyền tiếp tục công khai biện hộ và ủng hộ cho cuộc cải cách lập pháp.",
                "formula": "advocate (ủng hộ) • abolish (bãi bỏ luật) • disenfranchise (tước quyền)",
                "signals": "hegemony, prosecute, bureaucratic, corruption",
                "coreConcept": "Thuật ngữ chính trị C1-C2: 'advocate' (công khai ủng hộ chính sách), 'abolish' (xóa bỏ triệt để một chế độ/luật lỗi thời).",
                "visualType": "comparative-scale",
                "visualData": {
                    "leftLabel": "Vận động chính sách (Advocate)",
                    "rightLabel": "Bãi bỏ điều luật cũ (Abolish)",
                    "balancePoint": "Cải cách lập pháp"
                }
            }
        ]
    },
    21: {
        "unitId": 21,
        "type": "grammar",
        "modes": [
            {
                "id": "c1_21_nominalisation",
                "label": "📚 Danh từ hóa học thuật (Nominalisation)",
                "title": "Academic Style: Noun Phrases & Nominalisation",
                "englishSentence": "There has been a substantial increase in public expenditure on education.",
                "vietnameseMeaning": "Đã có một sự gia tăng đáng kể trong chi tiêu công dành cho giáo dục.",
                "formula": "Verb/Adjective ➔ Noun Phrase (a substantial increase in expenditure)",
                "signals": "expenditure, increase in, a stroke of, a shred of",
                "coreConcept": "Danh từ hóa (Nominalisation) là đặc trưng số 1 của văn phong C1-C2: chuyển động từ 'expended public funds' thành cụm danh từ trang trọng 'public expenditure'.",
                "visualType": "passive-exchange",
                "visualData": {
                    "active": "The government spent more money on schools.",
                    "passive": "There was an increase in government expenditure on education."
                }
            }
        ]
    },
    22: {
        "unitId": 22,
        "type": "vocabulary",
        "modes": [
            {
                "id": "c1_22_arts",
                "label": "🎨 Nghệ thuật & Thẩm mỹ (Arts & Quality)",
                "title": "Topic Vocabulary: Thẩm mỹ tinh hoa & Sành sỏi",
                "englishSentence": "The museum exhibits an exquisite collection of Renaissance artefacts.",
                "vietnameseMeaning": "Bảo tàng trưng bày một bộ sưu tập tuyệt mỹ gồm các cổ vật thời Phục hưng.",
                "formula": "exquisite (tuyệt mỹ) • connoisseur (chuyên gia sành sỏi) • aesthetic (thẩm mỹ)",
                "signals": "artefact, eclectic, Renaissance, mediocre",
                "coreConcept": "'Exquisite' miêu tả vẻ đẹp tinh tế sắc sảo đến từng chi tiết; 'connoisseur' là người có trình độ thẩm mỹ chuyên sâu đánh giá nghệ thuật.",
                "visualType": "comparative-scale",
                "visualData": {
                    "leftLabel": "Đỉnh cao tuyệt mỹ (Exquisite)",
                    "rightLabel": "Tầm thường xoàng xĩnh (Mediocre)",
                    "balancePoint": "Chuẩn mực thẩm mỹ"
                }
            }
        ]
    },
    23: {
        "unitId": 23,
        "type": "grammar",
        "modes": [
            {
                "id": "c1_23_subjunctive",
                "label": "🏛️ Thể giả định thức (Subjunctive Complements)",
                "title": "Mandative Subjunctive: Insist that S + bare infinitive",
                "englishSentence": "The committee recommended that every participant submit an annual report.",
                "vietnameseMeaning": "Ủy ban đã khuyến nghị rằng mọi người tham gia phải nộp một bản báo cáo thường niên.",
                "formula": "recommend / demand / insist + that + S + V (nguyên thể không chia)",
                "signals": "recommend that, insist that he be, demand that she submit",
                "coreConcept": "Thể giả định thức (Mandative Subjunctive) giữ động từ ở dạng nguyên mẫu không chia (bare infinitive) bất kể thì của mệnh đề chính hay ngôi của chủ ngữ.",
                "visualType": "timeline-continuous",
                "visualData": {"dots": ["Nghị quyết ủy ban", "Yêu cầu chính thức", "Động từ nguyên thể (Submit)"]}
            }
        ]
    },
    24: {
        "unitId": 24,
        "type": "vocabulary",
        "modes": [
            {
                "id": "c1_24_relations",
                "label": "🤝 Quan hệ & Gắn kết (Relationships)",
                "title": "Topic Vocabulary: Hòa giải & Thiết lập mối quan hệ",
                "englishSentence": "The mentor worked tirelessly to foster a close rapport among team members.",
                "vietnameseMeaning": "Người hướng dẫn đã làm việc không biết mệt mỏi để nuôi dưỡng mối quan hệ gắn bó thân thiết giữa các thành viên trong nhóm.",
                "formula": "foster rapport (xây dựng mối quan hệ tin cậy) • reconcile (hòa giải)",
                "signals": "amicable, alienate, solidarity, comply",
                "coreConcept": "'Foster rapport' là cụm collocation đắt giá chỉ sự nuôi dưỡng lòng tin và sự thấu hiểu; đối lập với 'alienate' (làm cho bị cô lập).",
                "visualType": "generic-flow",
                "visualData": {"steps": ["Bỡ ngỡ ban đầu", "Thấu hiểu & Tôn trọng", "Gắn bó khăng khít (Foster Rapport)"]}
            }
        ]
    },
    25: {
        "unitId": 25,
        "type": "grammar",
        "modes": [
            {
                "id": "c1_25_reporting_verbs",
                "label": "💬 Mẫu câu tường thuật chuyên sâu",
                "title": "Advanced Reporting Patterns: Urge, Warn, Congratulate",
                "englishSentence": "The doctor urged him to cut down on sodium and sugar intake.",
                "vietnameseMeaning": "Bác sĩ đã khẩn thiết thúc giục ông ấy phải cắt giảm lượng muối và đường tiêu thụ.",
                "formula": "urge sb to do • warn against doing • congratulate on doing",
                "signals": "urged, denied having done, congratulated on",
                "coreConcept": "Ở C1-C2, tránh lặp lại 'said that': sử dụng các động từ tường thuật diễn tả thái độ chính xác (urge, warn against, congratulate on).",
                "visualType": "generic-flow",
                "visualData": {"steps": ["Lời khuyên y khoa", "Động từ thúc giục (Urged)", "Hành động điều chỉnh"]}
            }
        ]
    },
    26: {
        "unitId": 26,
        "type": "vocabulary",
        "modes": [
            {
                "id": "c1_26_leisure",
                "label": "⛺ Đam mê & Tận hưởng (Leisure & Solitude)",
                "title": "Topic Vocabulary: Tận hưởng & Nuông chiều sở thích",
                "englishSentence": "He occasionally retreats to the mountains to enjoy peaceful solitude.",
                "vietnameseMeaning": "Anh ấy thỉnh thoảng rút lui về miền núi non để tận hưởng sự thanh tịnh an yên một mình.",
                "formula": "solitude (sự thanh thản một mình) • relish (thưởng thức trọn vẹn) • indulge (nuông chiều)",
                "signals": "ardent, respite, recreation, strive",
                "coreConcept": "Phân biệt tinh tế: 'solitude' là sự tĩnh lặng thanh tịnh một mình một cách thư thái (tích cực), khác với 'loneliness' (cô đơn buồn bã).",
                "visualType": "timeline-continuous",
                "visualData": {"dots": ["Công việc bộn bề", "Rút lui về núi", "Thanh thản tĩnh lặng (Solitude)"]}
            }
        ]
    }
}

ts_code = f"""// Structured Interactive Concept Models for Destination C1-C2
// Guaranteed: englishSentence contains ONLY authentic English for pure speech synthesis!
import type {{ UnitConceptModel }} from './unitConceptData';

export const UNIT_CONCEPTS_MAP_C1C2: Record<number, UnitConceptModel> = {json.dumps(c1c2_concepts, ensure_ascii=False, indent=2)};
"""

with open("frontend/src/unitConceptDataC1C2.ts", "w", encoding="utf-8") as f:
    f.write(ts_code)

print(f"Generated unitConceptDataC1C2.ts successfully with {len(c1c2_concepts)} units mapped!")

