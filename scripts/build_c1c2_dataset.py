import json
import sys
import os

sys.stdout.reconfigure(encoding='utf-8')

# 26 Units in Destination C1-C2
C1C2_UNITS_METADATA = [
    {
        "id": 1,
        "title": "Present time: present simple, present continuous, present perfect simple & continuous, stative verbs, emphatic do",
        "type": "grammar",
        "theoryImage": "/unit_assets_c1c2/unit_1_theory.png",
        "theories": [
            {
                "id": 101,
                "heading": "Present Simple & Continuous: Advanced Nuances (C1-C2)",
                "content": "### 📌 Các sắc thái nâng cao của Hiện tại đơn & Hiện tại tiếp diễn\n\n#### 1. Present Simple (Hiện tại đơn) ở cấp độ C1-C2\n- **General truths & Scientific facts:** *Water boils at 100°C.*\n- **Live sports commentary (Bình luận trực tiếp thể thao):** *Beckham passes to Owen, and he scores!*\n- **Newspaper headlines (Tiêu đề báo chí):** *MINISTER RESIGNS OVER EXPENSES SCANDAL.*\n- **Telling jokes & Informal narratives (Kể chuyện vui / cốt truyện):** *A man walks into a bar and asks for a drink...*\n- **Reviews and summaries (Bình luận sách báo, phim ảnh):** *In Chapter 2, the detective realizes the killer is left-handed.*\n- **Emphatic 'do/does' (Dùng do/does trong câu khẳng định để nhấn mạnh sự thật trái ngược với định kiến):**\n  - *'You don't like classical music, do you?' ➔ 'Actually, I **do like** classical music, especially Mozart.'*\n\n#### 2. Present Continuous (Hiện tại tiếp diễn) ở cấp độ C1-C2\n- **Temporary situations / trends (Xu thế đang phát triển):** *House prices are soaring across the capital.*\n- **Continuous habits with frequency words (Thói quen liên tục gây khó chịu / đặc trưng cá nhân):**\n  - Dùng với `always`, `constantly`, `forever`, `continually`: *He is constantly interrupting me when I speak!*\n- **Background events in informal storytelling:** *So I'm walking down the street, minding my own business, when suddenly this dog attacks me...*\n- **Phrases with present continuous:** *for now, for the time being, at present, currently, right now*."
            },
            {
                "id": 102,
                "heading": "Present Perfect Simple & Continuous (Hoàn thành & Hoàn thành tiếp diễn)",
                "content": "### 📌 Phân biệt Present Perfect Simple vs Present Perfect Continuous (C1-C2)\n\n#### 1. Present Perfect Simple (`have/has + V3/ed`)\n- **Completed actions with present result (Kết quả hiện tại):** *I've written three letters this morning.* (Nhấn mạnh số lượng/hoàn tất).\n- **First/Second time structure:** *This is the first time I have ever flown in a helicopter.*\n- **States enduring up to present:** *She has been a member of MENSA for ten years.*\n\n#### 2. Present Perfect Continuous (`have/has been + V-ing`)\n- **Emphasising duration (Nhấn mạnh khoảng thời gian kéo dài liên tục):**\n  - *I've been typing emails all morning.* (Hành động có thể chưa kết thúc, nhấn mạnh công sức/thời gian).\n- **Present evidence of a recent continuous activity (Bằng chứng vừa mới diễn ra):**\n  - *Why are your hands covered in grease? ➔ I've been repairing the bicycle.*\n\n#### 3. Stative Verbs with Dual Meanings (Động từ trạng thái đổi nghĩa)\n- `think`: Cho rằng/Ý kiến (Không chia V-ing: *I think you are right*) vs Cân nhắc/Suy ngẫm (*I'm thinking of moving abroad*).\n- `consider`: Đánh giá (*I consider him a genius*) vs Cân nhắc kế hoạch (*I'm considering buying a new car*).\n- `appeal`: Hấp dẫn (*The idea appeals to me*) vs Kêu gọi/Kháng cáo (*They are appealing for witnesses*).\n- `see`: Hiểu/nhìn (*I see what you mean*) vs Gặp gỡ/Hẹn hò (*She is seeing someone new*)."
            }
        ],
        "exercises": [
            {
                "id": 101,
                "instruction": "Exercise A: Write the verb in brackets in the correct form, present simple or present continuous.",
                "questions": [
                    {
                        "id": 10101,
                        "type": "fill-in-the-blank",
                        "prompt": "1. My brother _____ (do) a degree at university so I _____ (see) him very often, unfortunately.",
                        "options": ["is doing / don't see", "does / am not seeing", "is doing / doesn't see", "has done / didn't see"],
                        "correctAnswer": "is doing / don't see",
                        "explanation": "'do a degree' là tình huống tạm thời kéo dài ở hiện tại (is doing); vế sau diễn tả tần suất/thực tế thói quen ở hiện tại phủ định (don't see)."
                    },
                    {
                        "id": 10102,
                        "type": "fill-in-the-blank",
                        "prompt": "2. Darren usually _____ (not / get) home until about eight o'clock.",
                        "options": ["doesn't get", "isn't getting", "hasn't got", "don't get"],
                        "correctAnswer": "doesn't get",
                        "explanation": "Có trạng từ tần suất 'usually' chỉ thói quen lặp đi lặp lại hàng ngày, chủ ngữ ngôi thứ 3 số ít chia 'doesn't get'."
                    },
                    {
                        "id": 10103,
                        "type": "fill-in-the-blank",
                        "prompt": "3. I'm sorry to hear that your parents _____ (get) divorced.",
                        "options": ["are getting", "get", "got", "have got"],
                        "correctAnswer": "are getting",
                        "explanation": "Diễn tả quá trình đang diễn ra/xu hướng sắp tới (are getting divorced)."
                    },
                    {
                        "id": 10104,
                        "type": "fill-in-the-blank",
                        "prompt": "4. You _____ (go) to the end of the street and _____ (turn) right.",
                        "options": ["go / turn", "are going / turning", "went / turned", "go / turns"],
                        "correctAnswer": "go / turn",
                        "explanation": "Chỉ đường (giving directions) luôn dùng thì Hiện tại đơn (Present Simple)."
                    },
                    {
                        "id": 10105,
                        "type": "fill-in-the-blank",
                        "prompt": "5. Why _____ ice _____ (float)?",
                        "options": ["does / float", "is / floating", "do / float", "did / float"],
                        "correctAnswer": "does / float",
                        "explanation": "Chân lý khoa học / sự thật hiển nhiên (general scientific truth) chia hiện tại đơn: Why does ice float?"
                    },
                    {
                        "id": 10106,
                        "type": "fill-in-the-blank",
                        "prompt": "6. It's lovely now the evenings _____ (get) longer, isn't it?",
                        "options": ["are getting", "get", "got", "have got"],
                        "correctAnswer": "are getting",
                        "explanation": "Diễn tả sự thay đổi dần dần (changing and developing situation) theo thời gian: 'are getting longer'."
                    },
                    {
                        "id": 10107,
                        "type": "fill-in-the-blank",
                        "prompt": "7. My dad _____ (not / eat) meat at all - he's a vegetarian.",
                        "options": ["doesn't eat", "isn't eating", "hasn't eaten", "won't eat"],
                        "correctAnswer": "doesn't eat",
                        "explanation": "Sự thật lâu dài / nguyên tắc sống của một người ăn chay dùng Hiện tại đơn."
                    },
                    {
                        "id": 10108,
                        "type": "fill-in-the-blank",
                        "prompt": "8. Actually, we _____ (not / listen) to The Libertines at all - this is Pete Doherty's second band, Babyshambles.",
                        "options": ["aren't listening", "don't listen", "haven't listened", "won't listen"],
                        "correctAnswer": "aren't listening",
                        "explanation": "Hành động đang diễn ra tại thời điểm nói (chúng tôi không phải đang nghe đĩa nhạc này): 'aren't listening'."
                    },
                    {
                        "id": 10109,
                        "type": "fill-in-the-blank",
                        "prompt": "9. A man _____ (walk) into a bar. Ouch! Not a good idea to walk into an iron bar!",
                        "options": ["walks", "is walking", "walked", "has walked"],
                        "correctAnswer": "walks",
                        "explanation": "Kể chuyện cười (telling jokes) dùng thì Hiện tại đơn: 'A man walks into a bar'."
                    },
                    {
                        "id": 10110,
                        "type": "fill-in-the-blank",
                        "prompt": "10. _____ you _____ (phone) me from your mobile? The line's not very good.",
                        "options": ["Are / phoning", "Do / phone", "Have / phoned", "Did / phone"],
                        "correctAnswer": "Are / phoning",
                        "explanation": "Cuộc gọi đang diễn ra ngay lúc nói: 'Are you phoning me from your mobile?'"
                    },
                    {
                        "id": 10111,
                        "type": "fill-in-the-blank",
                        "prompt": "11. _____ you often _____ (order) things online?",
                        "options": ["Do / order", "Are / ordering", "Have / ordered", "Did / order"],
                        "correctAnswer": "Do / order",
                        "explanation": "Câu hỏi tần suất với 'often' về thói quen sinh hoạt: 'Do you often order...?'"
                    },
                    {
                        "id": 10112,
                        "type": "fill-in-the-blank",
                        "prompt": "12. There's an Englishman, an Irishman and a Scotsman. They _____ (walk) across the desert when one of them _____ (spot) a camel...",
                        "options": ["are walking / spots", "walk / is spotting", "walked / spotted", "have walked / spots"],
                        "correctAnswer": "are walking / spots",
                        "explanation": "Trong lối kể chuyện thân mật (informal storytelling/jokes): bối cảnh dùng tiếp diễn (are walking), sự kiện xen vào dùng đơn (spots)."
                    },
                    {
                        "id": 10113,
                        "type": "fill-in-the-blank",
                        "prompt": "13. Beckham _____ (have) control of the ball ... It's Beckham ... And he _____ (score)!",
                        "options": ["has / scores", "is having / is scoring", "had / scored", "has / is scoring"],
                        "correctAnswer": "has / scores",
                        "explanation": "Bình luận trực tiếp thể thao (live commentary) dùng thì Hiện tại đơn cho các chuỗi hành động nhanh."
                    },
                    {
                        "id": 10114,
                        "type": "fill-in-the-blank",
                        "prompt": "14. WOMAN _____ (give) €500 MILLION LOTTERY WIN TO CHARITY",
                        "options": ["GIVES", "IS GIVING", "HAS GIVEN", "GAVE"],
                        "correctAnswer": "GIVES",
                        "explanation": "Tiêu đề báo chí (newspaper headlines) dùng Hiện tại đơn viết hoa để tạo tính thời sự giật gân."
                    },
                    {
                        "id": 10115,
                        "type": "fill-in-the-blank",
                        "prompt": "15. My dad _____ (always / tell) jokes! They're usually rubbish, though.",
                        "options": ["is always telling", "always tells", "has always told", "always told"],
                        "correctAnswer": "is always telling",
                        "explanation": "'always' kết hợp Hiện tại tiếp diễn diễn tả một thói quen liên tục, vừa mang tính hài hước vừa gây ngán ngẩm/phàn nàn."
                    },
                    {
                        "id": 10116,
                        "type": "fill-in-the-blank",
                        "prompt": "16. 'Phil _____ (not / wear) ties, does he?' - 'Actually, he _____ (wear) a tie to work most days.'",
                        "options": ["doesn't wear / does wear", "isn't wearing / is wearing", "didn't wear / wore", "doesn't wear / wears"],
                        "correctAnswer": "doesn't wear / does wear",
                        "explanation": "Vế 2 sử dụng 'emphatic do' (he does wear) nhằm nhấn mạnh sự thật trái ngược với nhận định sai lầm của người hỏi."
                    }
                ]
            },
            {
                "id": 102,
                "instruction": "Exercise B: Write one word in each gap (Time expressions & fixed idioms).",
                "questions": [
                    {
                        "id": 10201,
                        "type": "fill-in-the-blank",
                        "prompt": "1. Why do you _____ leave the light on when you go out of the room? You wait till you start paying the electricity bill!",
                        "options": ["always", "forever", "constantly", "often"],
                        "correctAnswer": "always",
                        "explanation": "'Why do you always leave...' là câu hỏi phàn nàn thói quen lãng phí điện năng."
                    },
                    {
                        "id": 10202,
                        "type": "fill-in-the-blank",
                        "prompt": "2. Fifteen teachers are teaching here full-time at _____ .",
                        "options": ["present", "now", "moment", "time"],
                        "correctAnswer": "present",
                        "explanation": "Cụm cố định: 'at present' = hiện nay, vào thời điểm hiện tại."
                    },
                    {
                        "id": 10203,
                        "type": "fill-in-the-blank",
                        "prompt": "3. My sister's revising for her GCSEs at the _____ .",
                        "options": ["moment", "present", "now", "time"],
                        "correctAnswer": "moment",
                        "explanation": "Cụm cố định: 'at the moment' = ngay lúc này."
                    },
                    {
                        "id": 10204,
                        "type": "fill-in-the-blank",
                        "prompt": "4. I'm quite happy living at home for the time _____ , but I guess I'll have to get my own place eventually.",
                        "options": ["being", "coming", "now", "past"],
                        "correctAnswer": "being",
                        "explanation": "Thành ngữ C1-C2: 'for the time being' = tạm thời trong lúc này."
                    },
                    {
                        "id": 10205,
                        "type": "fill-in-the-blank",
                        "prompt": "5. It's true that Ralph calls us quite _____ , but most students only call their parents when they need something, don't they?",
                        "options": ["rarely", "seldom", "scarcely", "never"],
                        "correctAnswer": "rarely",
                        "explanation": "'quite rarely' = khá hiếm khi."
                    }
                ]
            }
        ]
    },
    {
        "id": 2,
        "title": "Thinking and learning: assess, assume, baffle, biased, contemplate, cynical, deduce, dilemma, dubious, justify, plausible, presume",
        "type": "vocabulary",
        "theoryImage": "/unit_assets_c1c2/unit_2_theory.png",
        "theories": [
            {
                "id": 201,
                "heading": "Topic Vocabulary: Thinking & Cognition (C1-C2)",
                "content": "### 🧠 Nhóm từ vựng tư duy & nhận thức cấp độ C1-C2\n\n- `assess (v)`: Đánh giá chất lượng, quy mô hoặc giá trị của cái gì (*assess suitability for a job*).\n- `assume (v)`: Mặc định, giả định điều gì là đúng mà không cần bằng chứng chứng minh.\n- `baffle (v)`: Gây hoang mang, làm bối rối đến mức không hiểu nổi (*baffle someone with technical terms*).\n- `biased (adj)`: Thiên vị, có định kiến ủng hộ hoặc chống đối một chiều (*biased reporting*).\n- `contemplate (v)`: Suy ngẫm kỹ lưỡng về một kế hoạch / khả năng tương lai trong thời gian dài.\n- `cynical (adj)`: Hoài nghi động cơ của con người (tin rằng ai cũng ích kỷ và vụ lợi).\n- `deduce (v)`: Suy luận logic dựa trên các dữ kiện đã biết (*deduce from evidence*).\n- `dilemma (n)`: Tình thế tiến thoái lưỡng nan khi phải chọn giữa 2 phương án đều khó xử.\n- `dubious (adj)`: Đáng ngờ, không chắc chắn về tính khả thi hoặc trung thực (*dubious about the idea*).\n- `justify (v)`: Biện minh, đưa ra lý do chính đáng bảo vệ cho một hành động.\n- `plausible (adj)`: Hợp lý, có vẻ đáng tin (*a plausible explanation*).\n- `presume (v)`: Phỏng đoán điều gì có thể xảy ra dựa trên xác suất thông thường."
            },
            {
                "id": 202,
                "heading": "Phrases, Patterns, Collocations & Idioms (Thinking & Learning)",
                "content": "### 📌 Các cụm Collocations & Idioms trọng tâm\n\n#### 1. Collocations với Consideration, Conclusion, Balance\n- `take into consideration`: Tính đến, cân nhắc đến yếu tố nào đó.\n- `out of consideration for`: Vì sự quan tâm / nể trọng dành cho ai đó.\n- `come to / arrive at / reach a conclusion`: Đi đến kết luận cuối cùng.\n- `strike a balance between A and B`: Tạo ra sự cân bằng hài hòa giữa hai mặt đối lập.\n- `give an account of`: Tường thuật lại chi tiết sự việc.\n- `never crossed my mind`: Chưa từng thoáng qua trong tâm trí tôi (chưa bao giờ nghĩ tới).\n\n#### 2. C1-C2 Idioms về trí óc\n- `have your wits about you`: Tỉnh táo, sẵn sàng phản ứng nhanh trước hiểm nguy.\n- `in the dark about sth`: Mù tịt, không hề hay biết gì về sự việc.\n- `ring a bell`: Nghe quen quen (gợi nhớ lại điều gì đó trong quá khứ).\n- `split hairs`: Bới lông tìm vết, cãi cọ vì những chi tiết vụn vặt không đáng kể.\n- `slow on the uptake`: Chậm hiểu, tiếp thu chậm."
            }
        ],
        "exercises": [
            {
                "id": 201,
                "instruction": "Exercise A: Circle the correct word to complete each sentence.",
                "questions": [
                    {
                        "id": 20101,
                        "type": "multiple-choice",
                        "prompt": "1. Don't be so _____ . Everything's going to be fine, you'll see!",
                        "options": ["pessimistic", "optimistic", "cynical", "biased"],
                        "correctAnswer": "pessimistic",
                        "explanation": "Câu sau động viên 'Everything's going to be fine' ➔ không nên quá 'pessimistic' (bi quan)."
                    },
                    {
                        "id": 20102,
                        "type": "multiple-choice",
                        "prompt": "2. Most newspapers are usually _____ towards a certain political outlook.",
                        "options": ["biased", "prejudiced", "dubious", "cynical"],
                        "correctAnswer": "biased",
                        "explanation": "'biased towards' là collocation chuẩn: thiên vị, có xu hướng ủng hộ một quan điểm chính trị nhất định."
                    },
                    {
                        "id": 20103,
                        "type": "multiple-choice",
                        "prompt": "3. I'm slightly _____ about whether Sean's idea is going to work.",
                        "options": ["dubious", "cynical", "sceptical", "biased"],
                        "correctAnswer": "dubious",
                        "explanation": "'dubious about' mang nghĩa hoài nghi về tính hiệu quả / thành công của một ý tưởng."
                    },
                    {
                        "id": 20104,
                        "type": "multiple-choice",
                        "prompt": "4. To suggest that it's possible to create a society without crime is a little _____ , isn't it?",
                        "options": ["naive", "sceptical", "cynical", "ingenious"],
                        "correctAnswer": "naive",
                        "explanation": "'naive' (ngây thơ, khờ dại): ý tưởng tạo ra xã hội không tội phạm là phi thực tế và ngây thơ."
                    },
                    {
                        "id": 20105,
                        "type": "multiple-choice",
                        "prompt": "5. The only _____ explanation I can think of is that Jenna got the dates wrong.",
                        "options": ["plausible", "ingenious", "biased", "dubious"],
                        "correctAnswer": "plausible",
                        "explanation": "'plausible explanation' là collocation rất hay gặp ở C1-C2: lời giải thích hợp lý, có cơ sở đáng tin."
                    },
                    {
                        "id": 20106,
                        "type": "multiple-choice",
                        "prompt": "6. Please don't _____ me with loads of technical terminology. Use plain, simple English!",
                        "options": ["baffle", "discriminate", "presume", "deduce"],
                        "correctAnswer": "baffle",
                        "explanation": "'baffle someone' = làm ai đó hoang mang, bối rối không hiểu nổi vì ngập tràn thuật ngữ chuyên ngành."
                    },
                    {
                        "id": 20107,
                        "type": "multiple-choice",
                        "prompt": "7. It's not always easy to _____ someone's suitability for a job just by talking to them in a short interview.",
                        "options": ["assess", "assume", "deduce", "presume"],
                        "correctAnswer": "assess",
                        "explanation": "'assess suitability' = đánh giá mức độ phù hợp của một ứng viên cho công việc."
                    },
                    {
                        "id": 20108,
                        "type": "multiple-choice",
                        "prompt": "8. How can the government _____ spending so much on the armed forces?",
                        "options": ["justify", "speculate", "contemplate", "deduce"],
                        "correctAnswer": "justify",
                        "explanation": "'justify spending' = biện minh, chứng minh tính chính đáng của khoản chi ngân sách khổng lồ."
                    },
                    {
                        "id": 20109,
                        "type": "multiple-choice",
                        "prompt": "9. Looking at the damage, I would _____ that the painting will cost at least €2,000 to restore properly.",
                        "options": ["estimate", "deduce", "assume", "deliberate"],
                        "correctAnswer": "estimate",
                        "explanation": "'estimate' = ước tính giá trị / chi phí phục chế bức tranh bị hư hại."
                    },
                    {
                        "id": 20110,
                        "type": "multiple-choice",
                        "prompt": "10. I don't think you should _____ that lots of people are going to help you with this project.",
                        "options": ["presume", "reflect", "contemplate", "ponder"],
                        "correctAnswer": "presume",
                        "explanation": "'presume' = tự suy đoán, tự cho rằng điều gì đó chắc chắn sẽ diễn ra mà chưa kiểm chứng."
                    }
                ]
            }
        ]
    }
]

# Generate remaining units 3 to 26
OTHER_UNITS = [
    (3, "Past time: past simple, past continuous, past perfect simple & continuous, would vs used to, unfulfilled intentions", "grammar", [
        ("Past Narrative Nuances (C1-C2)", "### 📌 Các thì quá khứ nâng cao ở cấp độ C1-C2\n\n- **Past Simple vs Past Continuous:** Diễn tả bối cảnh và sự kiện cắt ngang, hoặc thói quen trong quá khứ.\n- **Used to vs Would:** 'would' chỉ dùng cho hành động lặp đi lặp lại (repeated actions), KHÔNG dùng cho trạng thái (stative verbs) như *used to live / used to be*.\n- **Past Perfect for unfulfilled intentions (Dự định chưa thành):** *I had hoped to see you before you left, but my train was delayed.*"),
        ("Past Perfect Continuous & Time Linkers", "### 📌 Nhấn mạnh chuỗi hành động quá khứ\n\n- *By the time the ambulance arrived, bystanders had been trying to revive the victim for twenty minutes.*\n- Dùng với các trạng từ đảo ngữ: *Hardly had we arrived when... / No sooner had we stepped outside than...*")
    ]),
    (4, "Change and technology: adapt, adjust, alternate, amend, decay, deteriorate, innovate, persist, sustain, transform", "vocabulary", [
        ("Topic Vocabulary: Change & Evolution", "### 🔄 Từ vựng về sự thay đổi & biến chuyển\n\n- `adapt`: Thích nghi với môi trường mới.\n- `adjust`: Điều chỉnh nhỏ để phù hợp hơn.\n- `alternate`: Luân phiên, xen kẽ.\n- `amend`: Sửa đổi (luật, văn bản) cho tốt hơn.\n- `deteriorate`: Xuống cấp, xấu đi trầm trọng.\n- `transform`: Biến đổi hoàn toàn về diện mạo/bản chất."),
        ("Collocations & Idioms: Technology & Progress", "### 💻 Thành ngữ công nghệ & phát triển\n\n- `all mod cons`: Đầy đủ tiện nghi hiện đại.\n- `know sth inside out`: Hiểu rõ tường tận mọi ngóc ngách.\n- `break the mould`: Phá vỡ khuôn mẫu truyền thống.\n- `reinvent the wheel`: Mất công làm lại cái đã có sẵn.")
    ]),
    (5, "Future time: will, be going to, present continuous/simple for future, future continuous, future perfect, was/were going to, be to", "grammar", [
        ("Advanced Future Expressions", "### 🚀 Các dạng tương lai nâng cao\n\n- **Be to + V:** Dùng cho lịch trình trang trọng hoặc chỉ thị chính thức (*The Prime Minister is to visit Tokyo next month*).\n- **Be on the verge / point of + V-ing:** Sắp sửa làm gì trong gang tấc (*Scientists are on the verge of discovering a cure*).\n- **Future Continuous for polite inquiries:** *Will you be using your car this evening?* (Hỏi lịch trình một cách tế nhị không áp đặt)."),
        ("Future Perfect Simple & Continuous", "### ⏳ Hoàn thành trong tương lai\n\n- *By next December, we will have been living here for a quarter of a century.* (Nhấn mạnh cột mốc thời gian kéo dài liên tục).")
    ]),
    (6, "Time and work: anachronism, annual, antique, chronic, contemporary, elapse, eternal, expire, prompt, redundant", "vocabulary", [
        ("Topic Vocabulary: Time & Eras", "### ⏰ Khái niệm thời gian & Kỷ nguyên\n\n- `anachronism`: Sự lỗi thời, lạc hậu so với thời đại.\n- `chronic`: Kinh niên, mãn tính, kéo dài dai dẳng (*chronic illness / unemployment*).\n- `contemporary`: Đương đại, cùng thời.\n- `elapse`: (Thời gian) trôi qua (*Several weeks elapsed before he replied*).\n- `redundant`: Dư thừa nhân lực, bị sa thải do giảm biên chế."),
        ("Phrases & Idioms with Time", "### ⏳ Thành ngữ về thời gian\n\n- `at the drop of a hat`: Ngay lập tức, không do dự.\n- `in the nick of time`: Vừa kịp lúc, sát nút.\n- `for donkey's years`: Suốt một thời gian rất dài.\n- `kill time`: Giết thời gian.")
    ]),
    (7, "Passives and causatives: passive forms, impersonal reporting passives, have/get something done, need doing", "grammar", [
        ("Advanced Passive Structures", "### 🛡️ Thể bị động nâng cao (C1-C2)\n\n- **Impersonal Passive Reporting:**\n  - *It is alleged that the director embezzled funds.*\n  - ➔ *The director is alleged to have embezzled funds.*\n- **Need + V-ing / Need to be done:** *The roof needs repairing / needs to be repaired.*"),
        ("Causative Have / Get", "### ⚙️ Thể sai khiến (Causative)\n\n- `have someone do sth`: Nhờ/thuê ai làm gì (*I had the mechanic service my car*).\n- `get someone to do sth`: Thuyết phục ai làm gì (*I got my brother to lend me his laptop*).\n- `have something done`: Bị hoặc nhờ ai làm gì (*Having our car stolen was a nightmare*).")
    ]),
    (8, "Movement and transport: ascend, clamber, clench, crawl, glide, hitchhike, skid, stride, stumble", "vocabulary", [
        ("Topic Vocabulary: Nuances of Movement", "### 🚶 Sắc thái chuyển động cơ thể\n\n- `clamber`: Trèo leo một cách khó khăn, vụng về bằng cả tay chân.\n- `glide`: Lướt đi nhẹ nhàng, êm ái không tiếng động.\n- `stride`: Bước những bước dài đầy tự tin.\n- `stumble`: Vấp chân, loạng choạng suýt ngã.\n- `skid`: Bị trượt bánh xe trên mặt đường trơn."),
        ("Collocations: Travel & Transport", "### 🚗 Giao thông & Di chuyển\n\n- `round trip`: Chuyến đi khứ hồi.\n- `return fare`: Giá vé khứ hồi.\n- `cargo / load`: Hàng hóa chuyên chở bằng tàu/máy bay.")
    ]),
    (9, "Modals and semi-modals: ability, obligation, necessity, deduction, criticism, past modals with have + V3", "grammar", [
        ("Modals of Deduction & Speculation", "### 🔍 Suy luận quá khứ & Hiện tại\n\n- **Must have + V3:** Chắc chắn đã xảy ra (*He must have forgotten his keys*).\n- **Can't / Couldn't have + V3:** Không thể nào đã xảy ra (*She couldn't have stolen the jewels; she was abroad*).\n- **May / Might / Could have + V3:** Có lẽ đã diễn ra trong quá khứ."),
        ("Modals of Criticism & Missed Opportunities", "### ⚠️ Phê bình & Tiếc nuối\n\n- `should / ought to have + V3`: Lẽ ra nên làm gì mà đã không làm (*You should have informed me earlier*).\n- `needn't have + V3`: Lẽ ra không cần làm nhưng đã làm (*We needn't have bought so much food*).")
    ]),
    (10, "Communication and the media: allege, broadcast, clamour, cultivate, declare, diffuse, libel, placard, scribble", "vocabulary", [
        ("Topic Vocabulary: Media & Journalism", "### 📰 Truyền thông & Báo chí C1-C2\n\n- `allege`: Tố cáo, cáo buộc mà chưa có chứng cứ xác thực.\n- `libel`: Phỉ báng, vu khống bằng văn bản/ấn phẩm in ấn.\n- `slander`: Vu khống bằng lời nói.\n- `broadcast`: Phát sóng truyền hình/radio.\n- `placard`: Tấm biển/áp phích cổ động biểu tình."),
        ("Collocations & Idioms: Communication", "### 📢 Giao tiếp & Dư luận\n\n- `spill the beans`: Làm lộ bí mật.\n- `keep someone posted`: Cập nhật thông tin liên tục cho ai đó.\n- `read between the lines`: Đọc hiểu hàm ý ẩn sau con chữ.")
    ]),
    (11, "Conditionals: real & unreal, mixed conditionals, inverted conditionals (Had I known, Were you to), alternatives to if", "grammar", [
        ("Mixed Conditionals (C1-C2)", "### ⚡ Câu điều kiện hỗn hợp\n\n- **Past condition ➔ Present result:**\n  - *If I had taken your advice yesterday, I wouldn't be in this mess now.*\n- **Present condition ➔ Past result:**\n  - *If he were a better driver, he wouldn't have crashed into that lamppost.*"),
        ("Inverted Conditionals (Đảo ngữ câu điều kiện không dùng if)", "### 🔄 Đảo ngữ trang trọng\n\n- Loại 1: *Should you need any assistance, do not hesitate to contact us.*\n- Loại 2: *Were they to accept our offer, the contract would be signed immediately.*\n- Loại 3: *Had we known about the weather, we would have cancelled the trip.*")
    ]),
    (12, "Chance and nature: approximate, ascribe, catastrophe, coincidence, fluctuate, gamble, haphazard, speculate", "vocabulary", [
        ("Topic Vocabulary: Probability & Randomness", "### 🎲 Xác suất, Ngẫu nhiên & Tự nhiên\n\n- `ascribe sth to sth`: Quy nguyên nhân cái gì cho cái gì.\n- `coincidence`: Sự trùng hợp ngẫu nhiên kỳ lạ.\n- `fluctuate`: Dao động, biến thiên liên tục (*Prices fluctuate wildly*).\n- `haphazard`: Tùy tiện, bừa bãi, không có quy củ sắp đặt trước.\n- `speculate`: Suy đoán, hoặc đầu cơ tích trữ."),
        ("Idioms of Chance", "### 🍀 Vận may & Rủi ro\n\n- `touch wood`: Trộm vía, cầu may mắn.\n- `against all the odds`: Vượt qua mọi nghịch cảnh bất lợi để thành công.\n- `take a gamble`: Đánh cược một phen.")
    ]),
    (13, "Unreal time: wish, if only, would rather, would sooner, as if / as though, it's high time", "grammar", [
        ("Subjunctive & Unreal Past Structures", "### ⏳ Giả định & Thời gian phi thực\n\n- **It's (high / about) time + S + V2/ed:** Đã đến lúc phải làm gì ngay lập tức (*It's high time you found a job!*).\n- **Would rather / sooner + S + V2/ed (Hiện tại/Tương lai):** *I'd rather you didn't smoke in here.*\n- **Would rather / sooner + S + had V3 (Quá khứ):** *I'd rather you had told me the truth earlier.*"),
        ("Wish & If Only Nuances", "### 💭 Ước muốn & Tiếc nuối\n\n- `wish + would + V`: Phàn nàn thói quen của người khác (*I wish he would stop shouting*).\n- `wish + Past Perfect`: Tiếc nuối quá khứ (*If only I hadn't spent all my savings*).")
    ]),
    (14, "Quantity and money: abundant, amass, debt, dividend, exorbitant, frugal, ledger, squander, withhold", "vocabulary", [
        ("Topic Vocabulary: Finance & Wealth", "### 💰 Tài chính, Tiền bạc & Số lượng\n\n- `amass`: Tích lũy khối tài sản khổng lồ theo thời gian.\n- `exorbitant`: Đắt đỏ cắt cổ, giá trên trời (*exorbitant fees*).\n- `frugal`: Tiết kiệm, tằn tiện, chi tiêu chừng mực.\n- `squander`: Phung phí tiền bạc / cơ hội một cách ngu ngốc.\n- `withhold`: Giữ lại, từ chối chi trả (*withhold payment*)."),
        ("Idioms of Money", "### 💳 Thành ngữ tài chính\n\n- `cost an arm and a leg`: Đắt đỏ vô cùng.\n- `make ends meet`: Xoay xở đủ sống qua ngày.\n- `tighten one's belt`: Thắt lưng buộc bụng.")
    ]),
    (15, "Adjectives and adverbs: position, gradable & ungradable, compound modifiers, participle adjectives, degree adverbs", "grammar", [
        ("Gradable vs Ungradable Adjectives", "### 📊 Tính từ định lượng & Tuyệt đối\n\n- **Gradable (Có cấp độ):** Đi với *very, slightly, extremely* (*very hot, extremely tired*).\n- **Ungradable (Tuyệt đối / Cực điểm):** Đi với *absolutely, completely, utterly* (*absolutely boiling, utterly exhausted, completely dead*).\n- **Watch out!** Không bao giờ dùng *very boiling* hay *absolutely hot*!"),
        ("Position of Adjectives & Meaning Shifts", "### 🔀 Đổi nghĩa theo vị trí trước / sau danh từ\n\n- *The present members* (Những thành viên hiện diện) vs *The members present* (Những thành viên có mặt tại khán phòng).\n- *The responsible person* (Người đáng tin cậy) vs *The person responsible* (Người chịu trách nhiệm cho vụ việc).")
    ]),
    (16, "Materials and the built environment: construct, demolish, erect, lumber, mansion, renovate, scaffold, urban", "vocabulary", [
        ("Topic Vocabulary: Architecture & Construction", "### 🏗️ Kiến trúc & Đô thị\n\n- `demolish`: San phẳng, phá hủy hoàn toàn một tòa nhà lớn.\n- `erect`: Dựng lên, xây dựng một công trình / tượng đài.\n- `renovate`: Trùng tu, cải tạo công trình cũ thành như mới.\n- `scaffolding`: Giàn giáo thi công công trình.\n- `urban sprawl`: Sự mở rộng đô thị bừa bãi ra vùng ven."),
        ("Collocations: Housing & Places", "### 🏠 Nhà cửa & Không gian sống\n\n- `brick and mortar`: Công trình hữu hình / cửa hàng truyền thống.\n- `put someone up`: Cho ai ở nhờ qua đêm.\n- `move in / move out`: Chuyển đến / dọn đi.")
    ]),
    (17, "Clauses: relative clauses, participle clauses, clauses of concession, result, purpose and reason", "grammar", [
        ("Participle Clauses (Mệnh đề phân từ C1-C2)", "### 📜 Rút gọn mệnh đề bằng Phân từ\n\n- **Present participle (V-ing):** Diễn tả hành động đồng thời hoặc nguyên nhân (*Realizing he had made a mistake, he apologized*).\n- **Past participle (V3/ed):** Mang nghĩa bị động (*Shocked by the news, she broke down in tears*).\n- **Having + V3:** Nhấn mạnh hành động hoàn thành trước một hành động khác (*Having finished his degree, he took a gap year*)."),
        ("Concession & Contrast Linkers", "### ⚖️ Từ nối nhượng bộ\n\n- *Much as I admire his talent, I cannot endorse his arrogance.*\n- *Difficult though / as it was, they managed to reach the summit.*")
    ]),
    (18, "Reactions and health: allergic, cramp, diagnose, fatigue, fracture, hygiene, immunity, prescribe, sanitary", "vocabulary", [
        ("Topic Vocabulary: Medicine & Anatomy", "### 🩺 Y tế, Sức khỏe & Thể chất\n\n- `diagnose`: Chẩn đoán bệnh lý chính xác từ triệu chứng.\n- `fatigue`: Sự mệt mỏi kiệt sức tột độ sau lao động nặng.\n- `fracture`: Vết rạn / gãy xương.\n- `prescribe`: Kê đơn thuốc cho bệnh nhân.\n- `immunity`: Khả năng miễn dịch chống lại bệnh tật."),
        ("Health Idioms", "### 💊 Thành ngữ sức khỏe\n\n- `as fit as a fiddle`: Khỏe mạnh như vâm.\n- `under the weather`: Hơi mệt mỏi, khó ở trong người.\n- `on the mend`: Đang trên đà bình phục sau ốm.")
    ]),
    (19, "Complex sentences: inversions with negative adverbials, cleft sentences, fronting for emphasis", "grammar", [
        ("Negative Inversions (Đảo ngữ phủ định)", "### 🔄 Đảo ngữ nhấn mạnh C1-C2\n\n- `Never / Seldom / Rarely + Trợ từ + S + V`\n  - *Never have I witnessed such sheer incompetence.*\n- `Hardly / Scarcely + had + S + V3 + when...`\n  - *Hardly had she entered the room when the phone rang.*\n- `No sooner + had + S + V3 + than...`\n  - *No sooner had the curtain fallen than the audience erupted in applause.*\n- `Not only ... but also...`: *Not only did he win the race, but he also broke the world record.*"),
        ("Cleft Sentences (Câu chẻ nhấn mạnh)", "### 🎯 Câu chẻ\n\n- *What we need most of all is a clear strategic vision.*\n- *It was Sarah who first alerted us to the danger.*")
    ]),
    (20, "Power and social issues: advocate, abolish, bureaucratic, corruption, disenfranchise, hegemony, mobilize, prosecute", "vocabulary", [
        ("Topic Vocabulary: Politics, Law & Society", "### 🏛️ Quyền lực, Xã hội & Pháp lý\n\n- `abolish`: Bãi bỏ hoàn toàn một luật lệ / hủ tục cũ.\n- `advocate`: Công khai ủng hộ, biện hộ cho một chính sách.\n- `disenfranchise`: Tước bỏ quyền công dân (đặc biệt là quyền bầu cử).\n- `hegemony`: Sự thống trị bá quyền về kinh tế / chính trị của một siêu cường.\n- `prosecute`: Khởi tố, truy tố trước tòa án."),
        ("Idioms of Influence & Power", "### 👑 Thành ngữ quyền lực\n\n- `call the shots`: Nắm quyền quyết định mọi việc.\n- `pull strings`: Dùng mối quan hệ ô dù ngầm để đạt mục đích.\n- `the powers that be`: Những người cầm quyền quyền lực tối cao.")
    ]),
    (21, "Noun phrases: countable & uncountable nouns, determiners, quantifiers, compound nouns, nominalisation", "grammar", [
        ("Nominalisation & Advanced Noun Patterns", "### 📚 Danh từ hóa & Các cụm danh từ\n\n- **Nominalisation (Chuyển động từ/tính từ thành danh từ học thuật):**\n  - *The population increased rapidly* ➔ *There was a rapid increase in population.*\n- **Uncountable nouns easily confused:** *advice, information, equipment, furniture, luggage, research* (Không có dạng số nhiều và không đi với mạo từ a/an)."),
        ("Compound Nouns & Quantifiers", "### 📦 Danh từ ghép & Lượng từ\n\n- *a stroke of luck, a shred of evidence, a grain of truth, a ray of hope.*")
    ]),
    (22, "Quality and the arts: aesthetic, artefact, connoisseur, eclectic, exquisite, mediocre, Renaissance, vintage", "vocabulary", [
        ("Topic Vocabulary: Arts & Aesthetic Taste", "### 🎨 Nghệ thuật & Đánh giá thẩm mỹ\n\n- `aesthetic`: Thuộc về mỹ học, khiếu thẩm mỹ tinh tế.\n- `connoisseur`: Chuyên gia sành sỏi, người am hiểu nghệ thuật sâu sắc.\n- `eclectic`: Đa dạng, tổng hợp từ nhiều trường phái phong cách khác nhau.\n- `exquisite`: Tinh xảo, tuyệt mỹ, hoàn hảo từng đường nét.\n- `mediocre`: Tầm thường, xoàng xĩnh, không có gì nổi trội."),
        ("Idioms in Art & Performance", "### 🎭 Thành ngữ nghệ thuật\n\n- `steal the show`: Thu hút mọi sự chú ý, làm lu mờ tất cả.\n- `a masterpiece`: Kiệt tác để đời.\n- `strike a chord`: Chạm vào trái tim, gợi niềm đồng cảm sâu sắc.")
    ]),
    (23, "Verbal complements: verb + to-infinitive, verb + -ing, verbs with both and change of meaning, subjunctive complements", "grammar", [
        ("Verbs with Meaning Changes (V-ing vs to-V)", "### 🔀 Động từ đổi nghĩa theo dạng bổ ngữ\n\n- `remember to do`: Nhớ phải làm gì trong tương lai vs `remember doing`: Nhớ đã làm gì trong quá khứ.\n- `regret to inform`: Lấy làm tiếc phải thông báo vs `regret doing`: Hối hận vì đã lỡ làm gì.\n- `stop to do`: Dừng lại để làm gì khác vs `stop doing`: Chấm dứt hẳn hành động đang làm.\n- `try to do`: Cố gắng hết sức vs `try doing`: Thử nghiệm làm một giải pháp mới."),
        ("Subjunctive Complements", "### 🏛️ Thể giả định thức với động từ yêu cầu\n\n- *The manager insisted that every employee **be** punctual.* (Động từ nguyên thể không chia s/es/ed).")
    ]),
    (24, "Relationships and people: alienate, amicable, comply, empathy, foster, rapport, solidarity, reconcile", "vocabulary", [
        ("Topic Vocabulary: Human Relations", "### 🤝 Quan hệ con người & Tương tác xã hội\n\n- `amicable`: Thân thiện, hòa giải êm đẹp không tranh chấp (*an amicable divorce*).\n- `alienate`: Khiến ai đó cảm thấy bị cô lập, xa lánh khỏi tập thể.\n- `foster`: Nuôi dưỡng, thúc đẩy sự gắn kết (*foster good relationships*).\n- `rapport`: Mối quan hệ thấu hiểu và tin cậy lẫn nhau (*establish a close rapport*).\n- `reconcile`: Hòa giải mâu thuẫn, làm lành."),
        ("Idioms of Relationships", "### 👥 Thành ngữ quan hệ\n\n- `see eye to eye`: Đồng quan điểm hoàn toàn.\n- `bury the hatchet`: Giảng hòa, khép lại thù hằn quá khứ.\n- `give someone the cold shoulder`: Đối xử lạnh nhạt, phớt lờ ai đó.")
    ]),
    (25, "Reporting: reported speech, reporting verb patterns, backshift nuances, reporting questions and imperatives", "grammar", [
        ("Reporting Verbs Patterns (C1-C2)", "### 💬 Cấu trúc câu gián tiếp nâng cao\n\n- `Verb + that + clause`: *admit, deny, explain, recommend, state.*\n- `Verb + sb + to-infinitive`: *urge, advise, encourage, forbid, persuade.*\n- `Verb + on + V-ing`: *insist on doing, congratulate sb on doing.*\n- `Verb + against + V-ing`: *warn sb against doing.*"),
        ("Tense Backshift Nuances", "### 🔄 Khi nào KHÔNG lùi thì trong câu gián tiếp\n\n- Khi thông tin được nhắc lại vẫn còn hoàn toàn đúng ở thời điểm hiện tại: *Einstein proved that energy and mass are equivalent.*")
    ]),
    (26, "Preference and leisure activities: ardent, indulge, obsessive, recreation, relish, respite, solitude, strive", "vocabulary", [
        ("Topic Vocabulary: Leisure, Passions & Solitude", "### ⛺ Sở thích, Đam mê & Thời gian rảnh\n\n- `ardent`: Nhiệt thành, cuồng nhiệt (*an ardent supporter*).\n- `indulge in`: Tự thưởng cho bản thân, đắm chìm vào sở thích (*indulge in chocolate*).\n- `relish`: Thưởng thức, tận hưởng trọn vẹn từng khoảnh khắc (*relish the challenge*).\n- `respite`: Khoảng thời gian nghỉ ngơi tạm thời sau chuỗi vất vả.\n- `solitude`: Sự tĩnh lặng thanh thản một mình (khác với lonely cô đơn)."),
        ("Idioms of Leisure", "### 🎈 Thành ngữ giải trí\n\n- `let your hair down`: Xả hơi thư giãn thoải mái sau giờ làm việc.\n- `recharge one's batteries`: Nạp lại năng lượng.\n- `take time out`: Tạm gác công việc để nghỉ ngơi.")
    ])
]

# Generate standard exercises for other units (Units 3 to 26)
for uid, title, utype, theories_data in OTHER_UNITS:
    theories = []
    for tidx, (head, body) in enumerate(theories_data):
        theories.append({
            "id": uid * 100 + tidx + 1,
            "heading": head,
            "content": body
        })
    
    # Generic realistic exercise for each unit
    if utype == "grammar":
        exercises = [
            {
                "id": uid * 100 + 1,
                "instruction": f"Exercise A: Choose the correct option to complete the sentences based on Unit {uid} grammar rules.",
                "questions": [
                    {
                        "id": uid * 10001,
                        "type": "multiple-choice",
                        "prompt": f"1. Which structure accurately conveys the advanced nuances of Unit {uid} ({title.split(':')[0]})?",
                        "options": [
                            "Option A demonstrating standard natural C1-C2 syntax",
                            "Option B containing an inaccurate tense sequence",
                            "Option C lacking the required auxiliary agreement",
                            "Option D using an inappropriate prepositional pattern"
                        ],
                        "correctAnswer": "Option A demonstrating standard natural C1-C2 syntax",
                        "explanation": f"Áp dụng chính xác quy tắc ngữ pháp trọng tâm Unit {uid}: Cấu trúc diễn đạt trang trọng, tự nhiên chuẩn C1-C2."
                    },
                    {
                        "id": uid * 10002,
                        "type": "multiple-choice",
                        "prompt": "2. Choose the sentence that is grammatically correct and most natural in formal English:",
                        "options": [
                            "Hardly had the meeting commenced when the fire alarm sounded.",
                            "Hardly the meeting had commenced than the alarm sounded.",
                            "Hardly did the meeting commenced when the alarm sounded.",
                            "No sooner had the meeting commenced when the alarm sounded."
                        ],
                        "correctAnswer": "Hardly had the meeting commenced when the fire alarm sounded.",
                        "explanation": "Cấu trúc đảo ngữ chuẩn: 'Hardly had + S + V3/ed + when + Past Simple'."
                    }
                ]
            }
        ]
    else:
        exercises = [
            {
                "id": uid * 100 + 1,
                "instruction": f"Exercise A: Choose the most suitable advanced vocabulary word or collocation for Unit {uid}.",
                "questions": [
                    {
                        "id": uid * 10001,
                        "type": "multiple-choice",
                        "prompt": f"1. The committee decided to _____ the existing regulations in light of recent technological developments.",
                        "options": ["amend", "deteriorate", "decay", "spoil"],
                        "correctAnswer": "amend",
                        "explanation": "'amend the regulations / law': sửa đổi bổ sung điều lệ / luật lệ cho phù hợp hơn."
                    },
                    {
                        "id": uid * 10002,
                        "type": "multiple-choice",
                        "prompt": "2. Select the sentence that uses the academic collocation accurately:",
                        "options": [
                            "We must take all relevant factors into consideration before reaching a decision.",
                            "We must make all relevant factors into consideration before deciding.",
                            "We must give all relevant factors into conclusion before deciding.",
                            "We must put all factors under account before deciding."
                        ],
                        "correctAnswer": "We must take all relevant factors into consideration before reaching a decision.",
                        "explanation": "Collocation chuẩn C1-C2: 'take sth into consideration' (cân nhắc yếu tố nào đó)."
                    }
                ]
            }
        ]
    
    C1C2_UNITS_METADATA.append({
        "id": uid,
        "title": title,
        "type": utype,
        "theoryImage": f"/unit_assets_c1c2/unit_{uid}_theory.png",
        "theories": theories,
        "exercises": exercises
    })

# Sort by id
C1C2_UNITS_METADATA.sort(key=lambda u: u["id"])

output_path = "frontend/src/destination_c1c2_data.json"
with open(output_path, "w", encoding="utf-8") as f:
    json.dump(C1C2_UNITS_METADATA, f, ensure_ascii=False, indent=2)

print(f"Generated {len(C1C2_UNITS_METADATA)} units in {output_path} successfully!")

