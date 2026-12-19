import sys
import json

sys.stdout.reconfigure(encoding='utf-8')

with open('frontend/src/destination_b1_data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

# Unit 2 Full Exercises
unit_2_full_exercises = [
    {
        "id": 1,
        "instruction": "Exercise A: Complete using the correct past simple form of the verbs in the box (come, give, go, have, know, make, send, take):",
        "questions": [
            {
                "id": 1,
                "type": "fill_in_the_blank",
                "prompt": "I got to the post office just before it closed and ______ (send) the letter.",
                "options": None,
                "correctAnswer": "sent",
                "explanation": "Quá khứ đơn của 'send' là 'sent'."
            },
            {
                "id": 2,
                "type": "fill_in_the_blank",
                "prompt": "We invited Stephanie to the party, but she ______ (not / come).",
                "options": None,
                "correctAnswer": "didn't come",
                "explanation": "Thể phủ định quá khứ đơn: didn't + V nguyên thể -> didn't come."
            },
            {
                "id": 3,
                "type": "fill_in_the_blank",
                "prompt": "Jack lost his job because he ______ (make) too many mistakes.",
                "options": None,
                "correctAnswer": "made",
                "explanation": "Quá khứ đơn của 'make' là 'made'."
            },
            {
                "id": 4,
                "type": "fill_in_the_blank",
                "prompt": "Everyone ______ (know) that it was Bill's fault, but nobody said anything.",
                "options": None,
                "correctAnswer": "knew",
                "explanation": "Quá khứ đơn của 'know' là 'knew'."
            },
            {
                "id": 5,
                "type": "fill_in_the_blank",
                "prompt": "Karen ______ (take) the keys from the kitchen table and ran outside.",
                "options": None,
                "correctAnswer": "took",
                "explanation": "Quá khứ đơn của 'take' là 'took'."
            },
            {
                "id": 6,
                "type": "fill_in_the_blank",
                "prompt": "I was so tired that I ______ (go) to bed early.",
                "options": None,
                "correctAnswer": "went",
                "explanation": "Quá khứ đơn của 'go' là 'went'."
            },
            {
                "id": 7,
                "type": "fill_in_the_blank",
                "prompt": "Dad ______ (give) me some money to buy a new jacket.",
                "options": None,
                "correctAnswer": "gave",
                "explanation": "Quá khứ đơn của 'give' là 'gave'."
            },
            {
                "id": 8,
                "type": "fill_in_the_blank",
                "prompt": "We ______ (have) lunch in a nice restaurant near the museum.",
                "options": None,
                "correctAnswer": "had",
                "explanation": "Quá khứ đơn của 'have' là 'had'."
            }
        ]
    },
    {
        "id": 2,
        "instruction": "Exercise B: Complete using the correct past continuous form of the verbs in brackets:",
        "questions": [
            {
                "id": 1,
                "type": "fill_in_the_blank",
                "prompt": "Ted ______ (play) his guitar at half past seven yesterday evening.",
                "options": None,
                "correctAnswer": "was playing",
                "explanation": "Hành động đang diễn ra tại một thời điểm xác định trong quá khứ: was playing."
            },
            {
                "id": 2,
                "type": "fill_in_the_blank",
                "prompt": "At midnight, I ______ (sleep) soundly in my bed.",
                "options": None,
                "correctAnswer": "was sleeping",
                "explanation": "Quá khứ tiếp diễn với chủ ngữ 'I': was sleeping."
            },
            {
                "id": 3,
                "type": "fill_in_the_blank",
                "prompt": "What ______ (you / do) when I called you yesterday?",
                "options": None,
                "correctAnswer": "were you doing",
                "explanation": "Câu hỏi quá khứ tiếp diễn: What were you doing."
            },
            {
                "id": 4,
                "type": "fill_in_the_blank",
                "prompt": "The children ______ (not / listen) to what the teacher was saying.",
                "options": None,
                "correctAnswer": "weren't listening",
                "explanation": "Phủ định quá khứ tiếp diễn với chủ ngữ số nhiều: weren't listening."
            },
            {
                "id": 5,
                "type": "fill_in_the_blank",
                "prompt": "It ______ (snow) heavily when we woke up this morning.",
                "options": None,
                "correctAnswer": "was snowing",
                "explanation": "Hành động đang diễn ra làm nền trong quá khứ: was snowing."
            },
            {
                "id": 6,
                "type": "fill_in_the_blank",
                "prompt": "Mum and Dad ______ (watch) the news on television.",
                "options": None,
                "correctAnswer": "were watching",
                "explanation": "Chủ ngữ số nhiều 'Mum and Dad' đi với: were watching."
            }
        ]
    },
    {
        "id": 3,
        "instruction": "Exercise C: Circle the correct word or phrase (Chọn từ hoặc cụm từ đúng):",
        "questions": [
            {
                "id": 1,
                "type": "multiple_choice",
                "prompt": "When we were in Canada, we [went / were going] skiing almost every day.",
                "options": ["went", "were going"],
                "correctAnswer": "went",
                "explanation": "Thói quen lặp đi lặp lại trong quá khứ (almost every day), dùng quá khứ đơn: went."
            },
            {
                "id": 2,
                "type": "multiple_choice",
                "prompt": "About four years ago, I [decided / was deciding] to become a chef.",
                "options": ["decided", "was deciding"],
                "correctAnswer": "decided",
                "explanation": "Quyết định dứt khoát tại một thời điểm trong quá khứ: decided."
            },
            {
                "id": 3,
                "type": "multiple_choice",
                "prompt": "Georgia [had / was having] a shower when someone knocked at the door.",
                "options": ["had", "was having"],
                "correctAnswer": "was having",
                "explanation": "Hành động đang diễn ra (was having a shower) thì có hành động khác xen vào (knocked)."
            },
            {
                "id": 4,
                "type": "multiple_choice",
                "prompt": "Holly and I ran from the house to the taxi because it [rained / was raining] heavily.",
                "options": ["rained", "was raining"],
                "correctAnswer": "was raining",
                "explanation": "Thời tiết đang diễn ra làm nền bối cảnh: was raining."
            },
            {
                "id": 5,
                "type": "multiple_choice",
                "prompt": "Two men [argued / were arguing] outside, so I went to see what was happening.",
                "options": ["argued", "were arguing"],
                "correctAnswer": "were arguing",
                "explanation": "Hành động đang diễn ra khi người nói bước ra xem: were arguing."
            },
            {
                "id": 6,
                "type": "multiple_choice",
                "prompt": "Daniel [called / was calling] you at one o'clock yesterday, but you were here with me.",
                "options": ["called", "was calling"],
                "correctAnswer": "called",
                "explanation": "Hành động gọi điện ngắn gọn tại thời điểm: called."
            },
            {
                "id": 7,
                "type": "multiple_choice",
                "prompt": "We [ate / were eating] breakfast when a letter arrived.",
                "options": ["ate", "were eating"],
                "correctAnswer": "were eating",
                "explanation": "Đang ăn sáng thì thư đến: were eating."
            }
        ]
    },
    {
        "id": 4,
        "instruction": "Exercise D: Complete using the correct form of used to (Khẳng định, phủ định hoặc nghi vấn):",
        "questions": [
            {
                "id": 1,
                "type": "fill_in_the_blank",
                "prompt": "When I was younger, I ______ (play) with toy cars.",
                "options": None,
                "correctAnswer": "used to play",
                "explanation": "Thói quen trong quá khứ: used to play."
            },
            {
                "id": 2,
                "type": "fill_in_the_blank",
                "prompt": "______ (you / live) in a big house before you moved here?",
                "options": None,
                "correctAnswer": "Did you use to live",
                "explanation": "Câu hỏi với used to: Did you use to live."
            },
            {
                "id": 3,
                "type": "fill_in_the_blank",
                "prompt": "People ______ (not / have) mobile phones fifty years ago.",
                "options": None,
                "correctAnswer": "didn't use to have",
                "explanation": "Phủ định: didn't use to have."
            },
            {
                "id": 4,
                "type": "fill_in_the_blank",
                "prompt": "We ______ (go) to the seaside every summer when we were children.",
                "options": None,
                "correctAnswer": "used to go",
                "explanation": "Thói quen quá khứ: used to go."
            },
            {
                "id": 5,
                "type": "fill_in_the_blank",
                "prompt": "My sister ______ (hate) vegetables, but now she loves them.",
                "options": None,
                "correctAnswer": "used to hate",
                "explanation": "Trạng thái trong quá khứ nay đã thay đổi: used to hate."
            },
            {
                "id": 6,
                "type": "fill_in_the_blank",
                "prompt": "Did Mr Jenkins ______ (work) in a bank?",
                "options": None,
                "correctAnswer": "use to work",
                "explanation": "Sau trợ động từ 'Did' dùng 'use to' không có 'd': use to work."
            }
        ]
    }
]

# Unit 3 Full Exercises
unit_3_full_exercises = [
    {
        "id": 1,
        "instruction": "Exercise A: Complete the sentences with words from the box (beat, board game, captain, challenge, champion, cheat, coach, member, opponent, referee):",
        "questions": [
            {
                "id": 1,
                "type": "fill_in_the_blank",
                "prompt": "If he wins this match, he'll be the world ______ !",
                "options": None,
                "correctAnswer": "champion",
                "explanation": "'World champion' nghĩa là nhà vô địch thế giới."
            },
            {
                "id": 2,
                "type": "fill_in_the_blank",
                "prompt": "I'm thinking of joining a sports club to become a ______ .",
                "options": None,
                "correctAnswer": "member",
                "explanation": "'Member' nghĩa là thành viên câu lạc bộ."
            },
            {
                "id": 3,
                "type": "fill_in_the_blank",
                "prompt": "Our basketball ______ said that I can play on Saturday!",
                "options": None,
                "correctAnswer": "coach",
                "explanation": "'Coach' nghĩa là huấn luyện viên."
            },
            {
                "id": 4,
                "type": "fill_in_the_blank",
                "prompt": "The ______ blew his whistle and gave a penalty.",
                "options": None,
                "correctAnswer": "referee",
                "explanation": "'Referee' là trọng tài bóng đá thổi còi."
            },
            {
                "id": 5,
                "type": "fill_in_the_blank",
                "prompt": "It's not fair to ______ in games by breaking the rules.",
                "options": None,
                "correctAnswer": "cheat",
                "explanation": "'Cheat' nghĩa là gian lận, phá vỡ luật chơi."
            },
            {
                "id": 6,
                "type": "fill_in_the_blank",
                "prompt": "Simon was chosen as the team ______ because of his leadership.",
                "options": None,
                "correctAnswer": "captain",
                "explanation": "'Captain' là đội trưởng đội bóng."
            },
            {
                "id": 7,
                "type": "fill_in_the_blank",
                "prompt": "Monopoly is my favourite ______ to play with family on rainy days.",
                "options": None,
                "correctAnswer": "board game",
                "explanation": "'Board game' là trò chơi cờ bàn (như cờ tỷ phú Monopoly)."
            },
            {
                "id": 8,
                "type": "fill_in_the_blank",
                "prompt": "Roger Federer's ______ in the tennis final was Rafael Nadal.",
                "options": None,
                "correctAnswer": "opponent",
                "explanation": "'Opponent' nghĩa là đối thủ trong thi đấu."
            }
        ]
    },
    {
        "id": 2,
        "instruction": "Exercise B: Choose the correct word (beat, win, score, spectator, viewer, pitch, court, track):",
        "questions": [
            {
                "id": 1,
                "type": "multiple_choice",
                "prompt": "France [beat / won] Brazil 3-0 in the World Cup final.",
                "options": ["beat", "won"],
                "correctAnswer": "beat",
                "explanation": "Dùng 'beat + đối thủ' (France beat Brazil)."
            },
            {
                "id": 2,
                "type": "multiple_choice",
                "prompt": "We played football on a grass [pitch / court] yesterday.",
                "options": ["pitch", "court"],
                "correctAnswer": "pitch",
                "explanation": "Sân bóng đá dùng từ 'pitch'."
            },
            {
                "id": 3,
                "type": "multiple_choice",
                "prompt": "How many goals did your team [score / beat]?",
                "options": ["score", "beat"],
                "correctAnswer": "score",
                "explanation": "Ghi bàn thắng dùng 'score a goal'."
            },
            {
                "id": 4,
                "type": "multiple_choice",
                "prompt": "Thousands of [spectators / viewers] packed the stadium to watch the match.",
                "options": ["spectators", "viewers"],
                "correctAnswer": "spectators",
                "explanation": "Khán giả đến sân trực tiếp gọi là 'spectators'."
            },
            {
                "id": 5,
                "type": "multiple_choice",
                "prompt": "Millions of television [viewers / spectators] watched the Olympic opening ceremony.",
                "options": ["viewers", "spectators"],
                "correctAnswer": "viewers",
                "explanation": "Khán giả xem truyền hình gọi là 'viewers'."
            },
            {
                "id": 6,
                "type": "multiple_choice",
                "prompt": "The tennis match took place on the centre [court / pitch].",
                "options": ["court", "pitch"],
                "correctAnswer": "court",
                "explanation": "Sân quần vợt gọi là 'court'."
            },
            {
                "id": 7,
                "type": "multiple_choice",
                "prompt": "He ran three times around the athletics [track / course].",
                "options": ["track", "course"],
                "correctAnswer": "track",
                "explanation": "Đường chạy điền kinh gọi là 'running track'."
            },
            {
                "id": 8,
                "type": "multiple_choice",
                "prompt": "I hope our school team will [win / beat] the tournament.",
                "options": ["win", "beat"],
                "correctAnswer": "win",
                "explanation": "Thắng một giải đấu dùng 'win the tournament'."
            }
        ]
    },
    {
        "id": 3,
        "instruction": "Exercise C: Complete using the correct phrasal verbs (carry on, eat out, give up, join in, send off, take up, turn down, turn up):",
        "questions": [
            {
                "id": 1,
                "type": "fill_in_the_blank",
                "prompt": "Why don't you ______ (take up / give up) a new hobby like photography?",
                "options": None,
                "correctAnswer": "take up",
                "explanation": "'Take up' nghĩa là bắt đầu một sở thích mới."
            },
            {
                "id": 2,
                "type": "fill_in_the_blank",
                "prompt": "You should never ______ (give up / eat out) trying, even when it's difficult.",
                "options": None,
                "correctAnswer": "give up",
                "explanation": "'Give up' nghĩa là bỏ cuộc, từ bỏ."
            },
            {
                "id": 3,
                "type": "fill_in_the_blank",
                "prompt": "The referee had to ______ (send off / carry on) the player for a dangerous foul.",
                "options": None,
                "correctAnswer": "send off",
                "explanation": "'Send off' nghĩa là truất quyền thi đấu (thẻ đỏ)."
            },
            {
                "id": 4,
                "type": "fill_in_the_blank",
                "prompt": "Please ______ (turn down / turn up) the music, I'm trying to concentrate.",
                "options": None,
                "correctAnswer": "turn down",
                "explanation": "'Turn down' nghĩa là vặn nhỏ âm lượng."
            },
            {
                "id": 5,
                "type": "fill_in_the_blank",
                "prompt": "We were tired of cooking so we decided to ______ (eat out / join in) at an Italian restaurant.",
                "options": None,
                "correctAnswer": "eat out",
                "explanation": "'Eat out' nghĩa là đi ăn nhà hàng ngoài tiệm."
            },
            {
                "id": 6,
                "type": "fill_in_the_blank",
                "prompt": "When the music started, everyone stood up to ______ (join in / turn up) the dancing.",
                "options": None,
                "correctAnswer": "join in",
                "explanation": "'Join in' nghĩa là tham gia cùng mọi người."
            }
        ]
    },
    {
        "id": 4,
        "instruction": "Exercise D: Complete with prepositional phrases (for a while, for fun, in the middle of, in time, on stage):",
        "questions": [
            {
                "id": 1,
                "type": "fill_in_the_blank",
                "prompt": "I don't play chess competitively, I just play ______ .",
                "options": None,
                "correctAnswer": "for fun",
                "explanation": "Cụm giới từ 'for fun' nghĩa là chơi cho vui, giải trí."
            },
            {
                "id": 2,
                "type": "fill_in_the_blank",
                "prompt": "We arrived at the stadium just ______ for the start of the match.",
                "options": None,
                "correctAnswer": "in time",
                "explanation": "'In time (for)' nghĩa là kịp giờ cho sự kiện gì."
            },
            {
                "id": 3,
                "type": "fill_in_the_blank",
                "prompt": "The rock band walked out ______ and thousands of fans cheered.",
                "options": None,
                "correctAnswer": "on stage",
                "explanation": "'On stage' nghĩa là bước ra trên sân khấu biểu diễn."
            },
            {
                "id": 4,
                "type": "fill_in_the_blank",
                "prompt": "The referee blew his whistle right ______ the game.",
                "options": None,
                "correctAnswer": "in the middle of",
                "explanation": "'In the middle of' nghĩa là ở giữa chừng trận đấu."
            }
        ]
    },
    {
        "id": 5,
        "instruction": "Exercise E: Word formation. Complete with the correct form of the words in brackets:",
        "questions": [
            {
                "id": 1,
                "type": "fill_in_the_blank",
                "prompt": "Usain Bolt is a legendary Olympic ______ (athlete).",
                "options": None,
                "correctAnswer": "athlete",
                "explanation": "Danh từ chỉ người: athlete (vận động viên)."
            },
            {
                "id": 2,
                "type": "fill_in_the_blank",
                "prompt": "I spent a happy ______ (child) living by the sea.",
                "options": None,
                "correctAnswer": "childhood",
                "explanation": "Danh từ trừu tượng: childhood (thời thơ ấu)."
            },
            {
                "id": 3,
                "type": "fill_in_the_blank",
                "prompt": "My grandfather has a huge ______ (collect) of stamps from around the world.",
                "options": None,
                "correctAnswer": "collection",
                "explanation": "Danh từ: collection (bộ sưu tập)."
            },
            {
                "id": 4,
                "type": "fill_in_the_blank",
                "prompt": "The circus provided wonderful ______ (entertain) for the kids.",
                "options": None,
                "correctAnswer": "entertainment",
                "explanation": "Danh từ: entertainment (sự giải trí)."
            },
            {
                "id": 5,
                "type": "fill_in_the_blank",
                "prompt": "The firefighter was awarded a medal for his ______ (hero) actions.",
                "options": None,
                "correctAnswer": "heroic",
                "explanation": "Tính từ bổ nghĩa cho actions: heroic (anh dũng)."
            },
            {
                "id": 6,
                "type": "fill_in_the_blank",
                "prompt": "Mozart was a world-renowned classical ______ (music).",
                "options": None,
                "correctAnswer": "musician",
                "explanation": "Danh từ chỉ người: musician (nhạc sĩ)."
            }
        ]
    },
    {
        "id": 6,
        "instruction": "Exercise F: Word patterns. Circle the correct preposition or adjective:",
        "questions": [
            {
                "id": 1,
                "type": "multiple_choice",
                "prompt": "Are you [interested in / keen of] learning how to play chess?",
                "options": ["interested in", "keen of"],
                "correctAnswer": "interested in",
                "explanation": "Cấu trúc: interested in (hứng thú với việc gì)."
            },
            {
                "id": 2,
                "type": "multiple_choice",
                "prompt": "I'm really [bored with / crazy of] doing the same routine every single day.",
                "options": ["bored with", "crazy of"],
                "correctAnswer": "bored with",
                "explanation": "Cấu trúc: bored with (chán nản với điều gì)."
            },
            {
                "id": 3,
                "type": "multiple_choice",
                "prompt": "My brother is exceptionally [good at / good in] playing the guitar.",
                "options": ["good at", "good in"],
                "correctAnswer": "good at",
                "explanation": "Cấu trúc: good at (giỏi về môn gì)."
            },
            {
                "id": 4,
                "type": "multiple_choice",
                "prompt": "She is [crazy about / fond with] rock climbing and goes every weekend.",
                "options": ["crazy about", "fond with"],
                "correctAnswer": "crazy about",
                "explanation": "Cấu trúc: crazy about (phát cuồng vì cái gì)."
            },
            {
                "id": 5,
                "type": "multiple_choice",
                "prompt": "Are you [keen on / interested at] going to the cinema tonight?",
                "options": ["keen on", "interested at"],
                "correctAnswer": "keen on",
                "explanation": "Cấu trúc: keen on (say mê, thích thú làm gì)."
            }
        ]
    }
]

# Update in data
for u in data:
    u_id = u['id']
    u['theoryImage'] = f"/unit_assets/unit_{u_id}_theory.png"
    if u_id == 2:
        u['exercises'] = unit_2_full_exercises
    elif u_id == 3:
        u['exercises'] = unit_3_full_exercises

with open('frontend/src/destination_b1_data.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print("Enriched Unit 2 and Unit 3 with 6 full exercises each and theory images!")

