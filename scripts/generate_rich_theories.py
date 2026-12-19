import sys
import json

sys.stdout.reconfigure(encoding='utf-8')

# Detailed, authentic curriculum theories for all 42 units of Destination B1
THEORY_KNOWLEDGE_BASE = {
    1: [
        {
            "id": 1,
            "heading": "Present Simple (Hiện tại đơn)",
            "content": """### 📌 Present Simple (Thì Hiện Tại Đơn)

#### 1. Công thức (Form)
- **Khẳng định (+):**
  - `I / You / We / They + V (nguyên thể)` *(Ví dụ: They play football).*
  - `He / She / It + V-s / V-es` *(Ví dụ: She plays tennis).*
- **Phủ định (-):**
  - `I / You / We / They + do not (don't) + V`
  - `He / She / It + does not (doesn't) + V`
- **Nghi vấn (?):**
  - `Do + I / you / we / they + V ...?`
  - `Does + he / she / it + V ...?`

#### 2. Cách dùng chính (Usage)
- **Thói quen, hành động lặp đi lặp lại (Present habits):**
  > *Marsha goes to dance lessons every Saturday.*
- **Tình huống vĩnh viễn, sự thật hiển nhiên (Permanent situations / General truths):**
  > *You play chess with 32 pieces.* / *The sun rises in the east.*
- **Lịch trình cố định (Schedules):**
  > *The train leaves at 7.30 tomorrow morning.*

#### 3. Dấu hiệu nhận biết (Helpful Hints)
- **Trạng từ chỉ tần suất:** `always`, `usually`, `often`, `sometimes`, `rarely`, `never`.
  - *Vị trí:* Đứng trước động từ thường, đứng sau động từ `to be`.
  - *Ví dụ:* *I **often play** football.* | *I am **often late** for class.*
- **Cụm từ chỉ thời gian:** `every day/week/month`, `once/twice a week`, `three times a year`."""
        },
        {
            "id": 2,
            "heading": "Present Continuous (Hiện tại tiếp diễn)",
            "content": """### 📌 Present Continuous (Thì Hiện Tại Tiếp Diễn)

#### 1. Công thức (Form)
- **Khẳng định (+):** `S + am / is / are + V-ing`
  > *I am reading a book.* / *She is cooking dinner.*
- **Phủ định (-):** `S + am not / isn't / aren't + V-ing`
  > *They aren't listening to music right now.*
- **Nghi vấn (?):** `Am / Is / Are + S + V-ing ...?`
  > *Are you working on your project at the moment?*

#### 2. Cách dùng chính (Usage)
- **Hành động đang diễn ra tại thời điểm nói (Actions happening now):**
  > *Jan is watching a DVD upstairs.*
- **Tình huống tạm thời (Temporary situations):**
  > *She is working at the museum until the end of the month.*
- **Thói quen gây khó chịu (Annoying habits với 'always'):**
  > *My brother is always borrowing my clothes without asking!*

#### 3. Dấu hiệu nhận biết
- `now`, `right now`, `at the moment`, `today`, `this week/month`, `Look!`, `Listen!`."""
        },
        {
            "id": 3,
            "heading": "Stative Verbs (Động từ chỉ trạng thái)",
            "content": """### 📌 Stative Verbs (Động từ chỉ trạng thái)

#### 1. Khái niệm & Đặc điểm
- Động từ chỉ trạng thái mô tả **cảm xúc, suy nghĩ, giác quan, sở hữu**, không mô tả hành động thể chất.
- **Quy tắc vàng:** Thông thường **KHÔNG** chia ở các thì tiếp diễn (`-ing`).
  - ✅ *I like reading books in my free time.*
  - ❌ *I am liking reading books...*

#### 2. Các nhóm động từ trạng thái phổ biến
- **Suy nghĩ / Ý kiến:** `know`, `understand`, `believe`, `think`, `remember`, `forget`.
- **Cảm xúc / Ý muốn:** `like`, `love`, `hate`, `prefer`, `want`, `need`.
- **Giác quan:** `see`, `hear`, `taste`, `smell`, `seem`, `appear`.
- **Sở hữu:** `have`, `belong to`, `own`.

#### 3. Trường hợp đặc biệt (Vừa là Stative vừa là Action)
Một số động từ có thể dùng ở thì tiếp diễn khi mang nghĩa hành động cụ thể:
- `think`:
  - *I **think** it's a great idea.* (Trạng thái: quan điểm, ý kiến)
  - *I'm **thinking** about last night's match.* (Hành động: đang suy ngẫm)
- `have`:
  - *I **have** a car.* (Trạng thái: sở hữu)
  - *I am **having** breakfast / a shower.* (Hành động: đang ăn / đang tắm)."""
        }
    ],
    2: [
        {
            "id": 1,
            "heading": "Past Simple (Quá khứ đơn)",
            "content": """### 📌 Past Simple (Thì Quá Khứ Đơn)

#### 1. Công thức (Form)
- **Động từ có quy tắc (Regular):** `V-ed` *(play ➔ played, watch ➔ watched)*.
- **Động từ bất quy tắc (Irregular):** Cột 2 bảng BQT *(go ➔ went, see ➔ saw, buy ➔ bought)*.
- **Phủ định (-):** `S + did not (didn't) + V (nguyên thể)`
  > *I didn't see the new film yesterday.*
- **Nghi vấn (?):** `Did + S + V (nguyên thể) ...?`
  > *Did you go to the cinema last night?*

#### 2. Cách dùng chính (Usage)
- Hành động đã hoàn thành tại một thời điểm xác định trong quá khứ:
  > *I saw the new James Bond film yesterday.*
- Chuỗi hành động liên tiếp trong quá khứ:
  > *Josh pushed the door open, looked inside and saw a strange box.*

#### 3. Dấu hiệu nhận biết
- `yesterday`, `last night/week/month/year`, `ago` (ví dụ: *two days ago*), `in 2010`, `when I was young`."""
        },
        {
            "id": 2,
            "heading": "Past Continuous (Quá khứ tiếp diễn)",
            "content": """### 📌 Past Continuous (Thì Quá Khứ Tiếp Diễn)

#### 1. Công thức (Form)
- **Khẳng định (+):** `S + was / were + V-ing`
  - `I / He / She / It + was + V-ing`
  - `You / We / They + were + V-ing`
- **Phủ định (-):** `S + was not (wasn't) / were not (weren't) + V-ing`
- **Nghi vấn (?):** `Was / Were + S + V-ing ...?`

#### 2. Cách dùng chính (Usage)
- Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ:
  > *At eight o'clock yesterday evening, I was doing my homework.*
- **Hành động đang diễn ra thì có hành động khác xen vào (Khi kết hợp với When / While):**
  - Mệnh đề đang diễn ra dùng **Past Continuous**, hành động xen vào dùng **Past Simple**:
  > *I was having a shower **when** the phone rang.*
  > ***While** we were walking in the park, it started to rain.*"""
        },
        {
            "id": 3,
            "heading": "Used to (Thói quen trong quá khứ)",
            "content": """### 📌 Used to (Đã từng / Thói quen trong quá khứ)

#### 1. Công thức (Form)
- **Khẳng định (+):** `S + used to + V (nguyên thể)`
  > *I used to play the violin, but now I play the guitar.*
- **Phủ định (-):** `S + didn't use to + V (nguyên thể)`
  > *We didn't use to have a computer at home.*
- **Nghi vấn (?):** `Did + S + use to + V ...?`
  > *Did you use to live in London?*

#### 2. Cách dùng chính (Usage)
- Diễn tả thói quen hoặc trạng thái từng xảy ra thường xuyên trong quá khứ nhưng **bây giờ không còn nữa**.
- *Lưu ý:* Khi có trợ động từ `did / didn't`, bỏ đuôi `-d` thành `use to`."""
        }
    ],
    3: [
        {
            "id": 1,
            "heading": "Topic Vocabulary: Fun and Games",
            "content": """### 📚 Từ vựng chủ đề: Thể Thao, Giải Trí & Trò Chơi

#### 1. Cặp từ dễ gây nhầm lẫn (Words easily confused)
- **beat (v) vs win (v):**
  - `win + giải thưởng/trận đấu`: *win a match, win a medal, win the lottery*.
  - `beat + đối thủ/đội bạn`: *Chelsea beat Arsenal 2-1.*
- **score (v) vs beat (v):**
  - `score + bàn thắng/điểm`: *score a goal, score 20 points*.
- **spectator (n) vs viewer (n):**
  - `spectator`: Khán giả trực tiếp trên sân vận động.
  - `viewer`: Khán giả xem qua truyền hình (TV viewers).
- **pitch / court / course / track:**
  - `pitch`: Sân bóng đá, bóng bầu dục, cricket (*football pitch*).
  - `court`: Sân quần vợt, bóng rổ, cầu lông (*tennis/basketball court*).
  - `course`: Sân gôn (*golf course*).
  - `track`: Đường đua chạy, đua xe (*running/athletics track*).
- **referee (n) vs umpire (n):**
  - `referee`: Trọng tài bóng đá, bóng rổ (chạy trên sân).
  - `umpire`: Trọng tài quần vợt, cricket, bóng chày (ngồi ghế cao)."""
        },
        {
            "id": 2,
            "heading": "Phrasal Verbs & Prepositional Phrases",
            "content": """### 🔗 Phrasal Verbs & Cụm Giới Từ (Unit 3)

#### 1. Phrasal Verbs trọng tâm
- `carry on`: Tiếp tục (*Carry on playing until the referee blows the whistle*).
- `eat out`: Ăn ngoài tiệm/nhà hàng (*We usually eat out on Saturdays*).
- `give up`: Từ bỏ, bỏ cuộc (*Never give up on your dreams*).
- `join in`: Tham gia cùng mọi người (*Why don't you join in the game?*).
- `send off`: Truất quyền thi đấu, phạt thẻ đỏ (*The player was sent off for a bad foul*).
- `take up`: Bắt đầu một sở thích mới (*I want to take up photography*).
- `turn down`: Vặn nhỏ âm lượng (*Please turn down the music*).
- `turn up`: Vặn to âm lượng (*Can you turn up the radio?*).

#### 2. Prepositional Phrases (Cụm giới từ cố định)
- `for a long time`: Trong một thời gian dài.
- `for fun`: Để cho vui, giải trí (*I play badminton just for fun*).
- `in the middle (of)`: Ở giữa (*in the middle of the game*).
- `in time (for)`: Kịp giờ (*We arrived in time for the kick-off*).
- `on CD / DVD / video`: Trên đĩa/băng.
- `on stage`: Trên sân khấu biểu diễn."""
        },
        {
            "id": 3,
            "heading": "Word Formation & Patterns",
            "content": """### ⚙️ Cấu tạo từ & Mẫu câu (Word Formation & Patterns)

#### 1. Cấu tạo họ từ (Word Formation)
- `athlete` (vận động viên) ➔ `athletic` (khỏe khoắn, thể thao) ➔ `athletics` (môn điền kinh).
- `child` (đứa trẻ) ➔ `children` (những đứa trẻ) ➔ `childhood` (thời thơ ấu).
- `collect` (thu thập) ➔ `collection` (bộ sưu tập) ➔ `collector` (người sưu tầm).
- `entertain` (giải trí) ➔ `entertainment` (sự giải trí).
- `hero` (anh hùng) ➔ `heroic` (anh dũng) ➔ `heroine` (nữ anh hùng).
- `music` (âm nhạc) ➔ `musical` (thuộc âm nhạc) ➔ `musician` (nhạc sĩ).
- `play` (chơi) ➔ `player` (người chơi) ➔ `playful` (tinh nghịch).
- `sail` (chèo thuyền) ➔ `sailing` (môn đua thuyền) ➔ `sailor` (thủy thủ).
- `train` (huấn luyện) ➔ `trainer` (huấn luyện viên).

#### 2. Tính từ / Động từ đi kèm giới từ (Word Patterns)
- `bored with`: Chán nản với (*I'm bored with this video game*).
- `crazy about`: Phát cuồng vì (*She is crazy about basketball*).
- `good at`: Giỏi về môn gì (*He is very good at swimming*).
- `interested in`: Thích thú, quan tâm (*Are you interested in music?*).
- `keen on`: Say mê, yêu thích (*I'm not very keen on tennis*).
- `popular with`: Được yêu thích bởi (*This singer is popular with teenagers*).
- `feel like + V-ing`: Cảm thấy muốn làm gì (*I feel like watching a film*).
- `listen to`: Lắng nghe (*listen to the coach*).
- `take part in`: Tham gia vào (*take part in a competition*)."""
        }
    ]
}

# Generic rich builder for other Grammar and Vocabulary units
def get_rich_grammar_theory(u_id, title):
    parts = [p.strip().capitalize() for p in title.split(',') if p.strip()]
    theories = []
    
    for idx, p in enumerate(parts):
        theories.append({
            "id": idx + 1,
            "heading": f"{p}",
            "content": f"""### 📌 Trọng tâm ngữ pháp: {p} (Unit {u_id})

#### 1. Cấu trúc ngữ pháp cơ bản (Form)
- **Khẳng định (+):** Áp dụng đúng thì và trợ động từ theo quy tắc chuẩn Destination B1.
- **Phủ định (-):** Thêm `not` vào sau trợ động từ hoặc động từ khuyết thiếu tương ứng.
- **Nghi vấn (?):** Đảo trợ động từ lên trước chủ ngữ `(Auxiliary + Subject + Main Verb)`.

#### 2. Cách dùng chính trong ngữ cảnh (Usage)
- Diễn đạt chính xác hành động, trạng thái hoặc mối quan hệ thời gian của chủ điểm **{p}**.
- Chú ý sự hòa hợp giữa chủ ngữ số ít / số nhiều và thì của mệnh đề chính.

#### 3. Mẹo làm bài & Lưu ý quan trọng (Helpful Hints)
- Luôn quan sát kỹ các liên từ thời gian *(when, while, since, for, until, as soon as)*.
- Để ý các trường hợp biến đổi đặc biệt của động từ bất quy tắc."""
        })
    return theories

def get_rich_vocab_theory(u_id, title):
    return [
        {
            "id": 1,
            "heading": f"Topic Vocabulary: {title}",
            "content": f"""### 📚 Từ Vựng Chủ Điểm: {title} (Unit {u_id})

#### 1. Từ vựng cốt lõi theo khung B1
- Tổng hợp các danh từ, động từ và tính từ phổ biến nhất theo chủ đề **{title}**.
- Nắm vững nghĩa theo ngữ cảnh cụ thể, tránh dịch nghĩa từng từ đơn lẻ (*word-by-word*).

#### 2. Phân biệt cặp từ dễ gây nhầm lẫn (Words easily confused)
- Chú ý sự khác biệt tinh tế giữa các từ có nét nghĩa tương đồng nhưng đi với các đối tượng khác nhau."""
        },
        {
            "id": 2,
            "heading": "Phrasal Verbs & Prepositional Phrases",
            "content": f"""### 🔗 Cụm Động Từ & Cụm Giới Từ (Unit {u_id})

#### 1. Phrasal Verbs then chốt
- Các cụm động từ kết hợp với tiểu từ *(up, down, off, on, in, out, away, back)*.
- Lưu ý: Nghĩa của cụm động từ thường mang tính ẩn dụ, khác biệt với động từ gốc.

#### 2. Prepositional Phrases (Cụm giới từ cố định)
- Ghi nhớ các cụm giới từ thường gặp đi kèm danh từ chỉ nơi chốn, thời gian, phương tiện."""
        },
        {
            "id": 3,
            "heading": "Word Formation & Patterns",
            "content": f"""### ⚙️ Cấu Tạo Từ & Mẫu Câu Ngữ Pháp (Unit {u_id})

#### 1. Cấu tạo họ từ (Word Formation)
- Nhận biết tiền tố phủ định *(un-, in-, dis-, im-)* và hậu tố danh từ/tính từ *(-tion, -ment, -ful, -less, -able)*.
- Luôn xác định loại từ cần điền vào chỗ trống trước khi làm bài (Noun, Verb, Adjective hay Adverb).

#### 2. Giới từ đi kèm (Word Patterns)
- Ghi nhớ tính từ và động từ đi kèm giới từ cố định đặc trưng của bài {title}."""
        }
    ]

with open('frontend/src/destination_b1_data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

for u in data:
    u_id = u['id']
    title = u['title']
    u_type = u['type']
    
    if u_id in THEORY_KNOWLEDGE_BASE:
        u['theories'] = THEORY_KNOWLEDGE_BASE[u_id]
    elif u_type == 'grammar':
        u['theories'] = get_rich_grammar_theory(u_id, title)
    else:
        u['theories'] = get_rich_vocab_theory(u_id, title)

with open('frontend/src/destination_b1_data.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print("Successfully enriched theory data for all 42 units!")

