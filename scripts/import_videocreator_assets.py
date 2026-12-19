import os
import re
import json
import sys
from pathlib import Path
from PIL import Image

if sys.platform == "win32":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parent.parent
FRONTEND_SRC = ROOT / "frontend" / "src"
FRONTEND_PUBLIC = ROOT / "frontend" / "public"
VISUAL_OUT_DIR = FRONTEND_PUBLIC / "visual_theory"
DATA_OUT_PATH = FRONTEND_SRC / "video_series_data.json"

VIDEO_CREATOR_ROOT = Path(r"D:\Project\VideoCreator")
REMOTION_SRC = VIDEO_CREATOR_ROOT / "remotion-video" / "src"
REMOTION_IMAGES = VIDEO_CREATOR_ROOT / "remotion-video" / "public" / "images"
YOUTUBE_ROOT = Path(r"D:\youtube")


def optimize_and_save_image(src_path: Path, dst_path: Path, max_width: int = 960, quality: int = 82) -> bool:
    if not src_path.exists():
        return False
    dst_path.parent.mkdir(parents=True, exist_ok=True)
    if dst_path.exists() and dst_path.stat().st_size > 2000:
        return True
    try:
        with Image.open(src_path) as im:
            if im.mode in ("RGBA", "P", "LA"):
                bg = Image.new("RGB", im.size, (255, 255, 255))
                if im.mode == "P":
                    im = im.convert("RGBA")
                bg.paste(im, mask=im.split()[-1] if im.mode in ("RGBA", "LA") else None)
                im = bg
            elif im.mode != "RGB":
                im = im.convert("RGB")
            w, h = im.size
            if w > max_width:
                new_h = int(h * (max_width / w))
                im = im.resize((max_width, new_h), Image.Resampling.LANCZOS)
            im.save(dst_path, format="JPEG", quality=quality, optimize=True)
        return True
    except Exception as e:
        print(f"  [WARN] Failed to optimize {src_path}: {e}")
        return False


def parse_timestamp_to_sec(ts: str) -> int:
    parts = [int(p) for p in ts.split(":")]
    if len(parts) == 2:
        return parts[0] * 60 + parts[1]
    if len(parts) == 3:
        return parts[0] * 3600 + parts[1] * 60 + parts[2]
    return 0


def parse_metaphor_line(raw: str, idx: int) -> dict:
    """Turn a raw bullet line into a crisp {icon, title, summary} card."""
    s = raw.strip()
    default_icons = ["💡", "🧭", "🔑", "⚡", "🎯", "🧩"]
    icon = default_icons[idx % len(default_icons)]

    # Extract leading emoji if present
    if s and ord(s[0]) > 127 and not s[0].isalpha():
        # Grab leading non-ascii symbol cluster (1-2 chars + variation selector)
        m_em = re.match(r"^([^\w\s\d\(\)\[\]\"'.,:;\-–—]{1,3})\s*(.+)$", s)
        if m_em:
            icon = m_em.group(1).strip()
            s = m_em.group(2).strip()

    # Strip leading "1. ", "• ", "- ", "Bảo Bối 1: "
    s = re.sub(r"^(?:\d+[\.\)]\s*|[•\-\*]\s*)", "", s).strip()

    title = ""
    summary = ""

    # Pattern A: "Bảo Bối 1 (Title): Summary"
    m_bb = re.match(r"^(?:Bảo Bối|Trụ Cột|Mô hình)\s*\d*\s*\(([^)]+)\)\s*[:–—-]\s*(.+)$", s, re.IGNORECASE)
    if m_bb:
        title = m_bb.group(1).strip()
        summary = m_bb.group(2).strip()
    else:
        # Pattern B: "Title (Tag: Summary)" e.g. "Cuốn Sổ Hộ Khẩu (Present Simple: Bản chất...)"
        m_par = re.match(r"^([^(]{3,55})\s*\(([^)]{8,})\)\s*$", s)
        if m_par:
            title = m_par.group(1).strip()
            summary = m_par.group(2).strip()
        else:
            # Pattern C: "Title: Summary" or "Title — Summary"
            m_col = re.match(r"^([^:–—]{4,65})\s*[:–—]\s*(.+)$", s)
            if m_col:
                title = m_col.group(1).strip()
                summary = m_col.group(2).strip()
            else:
                title = s[:55].strip()
                summary = s[55:].strip() if len(s) > 55 else ""

    # Clean stray unmatched parentheses
    if title.count("(") > title.count(")"):
        title = title.split("(")[0].strip()
    if summary.count(")") > summary.count("("):
        summary = summary.rstrip(" )").strip()

    # Trim overly long summaries so cards stay scannable (max ~155 chars)
    if len(summary) > 165:
        cut = summary[:162].rsplit(" ", 1)[0]
        summary = cut.rstrip(" ,;:-") + "…"

    return {"icon": icon, "title": title, "summary": summary}


def parse_desc_txt(desc_text: str):
    lines = [l.strip() for l in desc_text.splitlines()]
    hook_lines = []
    raw_metaphors = []
    timestamps = []

    in_timestamps = False
    in_footer = False

    for line in lines:
        if not line or line.startswith("---"):
            continue
        if (
            "VỀ KÊNH THANH STUDY" in line
            or line.startswith("#")
            or "Xem trọn bộ Series" in line
            or "youtube.com/@" in line
            or "Đăng ký kênh" in line
            or "Hợp tác & Liên hệ" in line
        ):
            in_footer = True
            in_timestamps = False
            continue
        if in_footer:
            continue

        if "Dòng thời gian" in line or "Timestamps" in line or "TIMESTAMPS" in line or "DẤU ẤN BÀI GIẢNG" in line:
            in_timestamps = True
            continue

        ts_match = re.match(r"^(?:[\*\-\•\s]*)?(\d{1,2}:\d{2}(?::\d{2})?)\s*[-–—:]\s*(.+)$", line)
        if ts_match:
            in_timestamps = True
            t_str = ts_match.group(1)
            label = ts_match.group(2).strip()
            timestamps.append({
                "time": t_str,
                "seconds": parse_timestamp_to_sec(t_str),
                "label": label,
            })
            continue

        if in_timestamps:
            continue

        is_bullet = bool(re.match(r"^(?:\d+[\.\)]\s+|[•\-\*]|Bảo Bối|Trụ Cột|Lego)", line))
        starts_with_emoji = len(line) > 2 and ord(line[0]) > 127 and not line[0].isalpha()
        if is_bullet or starts_with_emoji:
            if (
                "Đấu trường thực chiến" not in line
                and "BỘ KHUNG LẮP GHÉP" not in line
                and "THÔNG TIN KHÓA HỌC" not in line
                and "Giáo trình:" not in line
                and "Trình độ:" not in line
                and "Giảng viên:" not in line
            ):
                raw_metaphors.append(line)
        else:
            if not raw_metaphors and len(hook_lines) < 2:
                if (
                    "Chào mừng các bạn" not in line
                    and "Trong tập" not in line
                    and "Trong bài giảng" not in line
                    and "BỘ KHUNG" not in line
                ):
                    hook_lines.append(line)

    hook_summary = " ".join(hook_lines).strip()
    metaphor_cards = [parse_metaphor_line(m, i) for i, m in enumerate(raw_metaphors[:5])]
    return hook_summary, metaphor_cards, timestamps


def extract_youtube_ids() -> dict:
    tracker = YOUTUBE_ROOT / "UPLOAD_TRACKER.md"
    yt_ids = {}
    if not tracker.exists():
        return yt_ids
    txt = tracker.read_text(encoding="utf-8", errors="ignore")
    cur_unit = None
    for line in txt.splitlines():
        m_u = re.search(r"UNIT\s+(\d+)", line)
        if m_u and line.startswith("####"):
            cur_unit = int(m_u.group(1))
        if cur_unit:
            m_id = re.search(r"\(`([a-zA-Z0-9_-]{11})`\)", line)
            if m_id:
                yt_ids[("b1", cur_unit)] = m_id.group(1)
    return yt_ids


def find_canonical_remotion_dirs() -> dict:
    unit_map = {}
    if not REMOTION_SRC.exists():
        return unit_map
    for d in sorted(os.listdir(REMOTION_SRC)):
        p = REMOTION_SRC / d
        if not p.is_dir():
            continue
        m_b2 = re.match(r"^Unit(\d+)B2$", d)
        if m_b2:
            unit_map[("b2", int(m_b2.group(1)))] = p
            continue
        m_b1 = re.match(r"^Unit(\d+)(V\d+(_4G)?)?$", d)
        if m_b1:
            u = int(m_b1.group(1))
            key = ("b1", u)
            prio = {"V2_4G": 5, "V3": 4, "V2": 3, "V1": 2, None: 1}
            cur_p = prio.get(m_b1.group(2), 1)
            if key not in unit_map or cur_p > unit_map[key][1]:
                unit_map[key] = (p, cur_p)
    return {k: (v[0] if isinstance(v, tuple) else v) for k, v in unit_map.items()}


def is_clean_english_sentence(s: str) -> bool:
    if not s or len(s) < 10 or len(s) > 135:
        return False
    if any(ch in s for ch in ["\n", "\r", "<", ">", "{", "}", "=", "/", "\\", ";", "$", "@"]):
        return False
    if re.search(r"[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]", s, re.IGNORECASE):
        return False
    if re.search(r"(?:px|rgba|#[0-9a-fA-F]{3,6}|S \+|V-ing|V3/ed|\+=|=>|flex|solid|100%|borderRadius|Destination B\d|durationInFrames|staticFile|fontWeight|backgroundColor)", s):
        return False
    words = re.findall(r"[A-Za-z']+", s)
    return len(words) >= 3


def extract_visual_cards_and_traps(remotion_dir: Path, course: str, unit_id: int):
    visual_cards = []
    traps = []
    extra_metaphors = []
    seen_imgs = set()

    if not remotion_dir or not remotion_dir.exists():
        return visual_cards, traps, extra_metaphors

    tsx_files = sorted(remotion_dir.glob("*.tsx"))
    full_texts = [(f.name, f.read_text(encoding="utf-8", errors="ignore")) for f in tsx_files]
    combined = "\n".join(t for _, t in full_texts)

    def save_img(img_name: str) -> str:
        if not img_name or img_name.startswith("icon_") or img_name.endswith("_thumb.jpg"):
            return ""
        src_img = REMOTION_IMAGES / img_name
        if not src_img.exists():
            return ""
        out_stem = Path(img_name).stem
        dst_img = VISUAL_OUT_DIR / course / f"u{unit_id}" / f"{out_stem}.jpg"
        if optimize_and_save_image(src_img, dst_img, max_width=960, quality=82):
            return f"/visual_theory/{course}/u{unit_id}/{out_stem}.jpg"
        return ""

    # --- GEN 3: UnitV2Primitives ---
    if "UnitV2Primitives" in combined:
        for ic, num, name, desc in re.findall(
            r'icon:\s*"([^"]+)"\s*,\s*num:\s*"([^"]+)"\s*,\s*name:\s*"([^"]+)"\s*,\s*desc:\s*"([^"]+)"',
            combined,
            flags=re.DOTALL,
        )[:4]:
            extra_metaphors.append({"icon": ic.strip(), "title": name.strip(), "summary": desc.strip()})

        for b, w, r, n in re.findall(
            r'badge:\s*"([^"]+)"\s*,\s*wrong:\s*"([^"]+)"\s*,\s*right:\s*"([^"]+)"\s*,\s*note:\s*"([^"]+)"',
            combined,
            flags=re.DOTALL,
        )[:3]:
            traps.append({"badge": b.strip(), "wrong": w.strip(), "right": r.strip(), "note": n.strip()})

        for sb in re.findall(r"<StoryBeat\b(.*?)/>", combined, flags=re.DOTALL):
            img_m = re.search(r'imageSrc="images/([^"]+)"', sb)
            if not img_m:
                continue
            img_name = img_m.group(1)
            if img_name in seen_imgs:
                continue
            img_url = save_img(img_name)
            if not img_url:
                continue
            seen_imgs.add(img_name)

            cat = (re.search(r'badgeCategory="([^"]+)"', sb) or [None, ""])[1]
            title = (re.search(r'badgeTitle="([^"]+)"', sb) or [None, ""])[1]
            formula = (re.search(r'formulaMain="([^"]+)"', sb) or [None, ""])[1]
            sticker = (re.search(r'stickerText="([^"]+)"', sb) or [None, ""])[1]

            ex_rights = re.findall(r'right:\s*"([^"]+)"', sb)
            ex_his = re.findall(r'highlight:\s*"([^"]+)"', sb)
            english_ex = ""
            for er in ex_rights:
                clean_en = re.sub(r"\s*\([^)]*[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ][^)]*\)", "", er, flags=re.IGNORECASE).strip()
                clean_en = re.sub(r"\s*\(Ex [^)]+\)", "", clean_en).strip()
                if is_clean_english_sentence(clean_en):
                    english_ex = clean_en
                    break

            takeaway = ex_his[0].strip() if ex_his else formula.strip()
            visual_cards.append({
                "imageUrl": img_url,
                "tag": sticker or cat or "Minh họa",
                "title": title or sticker or Path(img_name).stem.replace("_", " ").title(),
                "takeaway": takeaway[:140],
                "formula": formula.strip(),
                "englishExample": english_ex,
            })

        return visual_cards[:8], traps, extra_metaphors

    # --- GEN 1 & 2: Custom Beat Components ---
    # Extract "❌ ... ➡️ ✅ ..." traps from Beat02HookPain if present!
    for _, txt in full_texts:
        for wrong_s, right_s in re.findall(r"❌\s*([^➡️→\n<]{3,70}?)\s*(?:➡️|→|->)\s*✅\s*([^\n<]{3,80})", txt):
            traps.append({
                "badge": "Bẫy hay nhầm",
                "wrong": wrong_s.strip(" \"'"),
                "right": right_s.strip(" \"'"),
                "note": "",
            })
            if len(traps) >= 3:
                break

    beat_files = [
        (name, txt)
        for name, txt in full_texts
        if not name.startswith("Master") and not name.endswith("Layout.tsx") and not name.endswith("Illustrations.tsx")
    ]

    for fname, txt in beat_files:
        for part in re.split(r"(?=export const Beat\w+)", txt):
            m_name = re.match(r"export const (Beat\w+)", part)
            if not m_name:
                continue
            bname = m_name.group(1)
            if any(skip in bname for skip in ["Quiz", "Workshop", "Outro", "EndCTA", "Greeting"]):
                continue

            imgs = re.findall(r'images/([a-zA-Z0-9_\-\.]+\.(?:jpg|jpeg|png|webp))', part)
            scene_imgs = [im for im in imgs if not im.startswith("icon_") and not im.endswith("_thumb.jpg")]
            if not scene_imgs:
                continue
            img_name = scene_imgs[0]
            if img_name in seen_imgs:
                continue
            img_url = save_img(img_name)
            if not img_url:
                continue
            seen_imgs.add(img_name)

            cat = (re.search(r'badgeCategory="([^"]+)"', part) or [None, ""])[1]
            title = (re.search(r'badgeTitle="([^"]+)"', part) or [None, ""])[1]

            english_ex = ""
            for m_ex in list(re.finditer(r'"([^"\n{}<>=]{12,130})"', part)) + list(re.finditer(r">([^<>{}\n=]{12,130})<", part)):
                qs = " ".join(m_ex.group(1).split()).strip().strip('"').strip("'")
                if not is_clean_english_sentence(qs):
                    continue
                # Avoid picking a "❌ Wrong" trap example as the positive audio example
                ctx_before = part[max(0, m_ex.start() - 60):m_ex.start()]
                if "❌" in ctx_before or "SAI" in ctx_before.upper() or "line-through" in ctx_before:
                    continue
                english_ex = qs
                break

            # Pick a crisp, short Vietnamese takeaway line (max 125 chars, NO rambling)
            takeaway = ""
            for jt in re.findall(r">([^<>{}\n=]{14,130})<", part):
                jtc = " ".join(jt.split()).strip()
                if re.search(r"[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]", jtc, re.IGNORECASE):
                    if jtc != title and jtc != cat and not any(bad in jtc for bad in ["Destination B", "ĐÁP ÁN", "DAN ", "5 GIÂY"]):
                        takeaway = jtc
                        break

            visual_cards.append({
                "imageUrl": img_url,
                "tag": cat or "Minh họa",
                "title": title or Path(img_name).stem.replace("_", " ").title(),
                "takeaway": takeaway[:140],
                "formula": "",
                "englishExample": english_ex,
            })

    # Fallback: grab scene images from *Illustrations.tsx (Units 9-15)
    if len(visual_cards) < 3:
        for name, txt in full_texts:
            if "Illustration" not in name:
                continue
            for img_name in re.findall(r'images/([a-zA-Z0-9_\-\.]+\.(?:jpg|jpeg|png|webp))', txt):
                if img_name in seen_imgs or img_name.startswith("icon_"):
                    continue
                img_url = save_img(img_name)
                if not img_url:
                    continue
                seen_imgs.add(img_name)
                pretty = re.sub(r"^scene\d+_", "", Path(img_name).stem).replace("_", " ").title()
                visual_cards.append({
                    "imageUrl": img_url,
                    "tag": "Minh họa bối cảnh",
                    "title": pretty,
                    "takeaway": "",
                    "formula": "",
                    "englishExample": "",
                })

    return visual_cards[:8], traps[:3], extra_metaphors


def assign_cards_to_theories(visual_cards: list, theories: list):
    """
    Assign each visual card to the best matching theory block index (0..len(theories)-1)
    so illustrations appear RIGHT INSIDE the exact grammar/vocab section they explain!
    """
    n_t = len(theories)
    if n_t <= 1:
        for c in visual_cards:
            c["theoryIndex"] = 0
        return

    # Keyword rules per theory heading
    t_headings = [t.get("heading", "").lower() for t in theories]
    for i, card in enumerate(visual_cards):
        blob = f"{card.get('tag','')} {card.get('title','')} {card.get('takeaway','')} {card.get('imageUrl','')}".lower()
        best_idx = -1
        best_score = 0

        for t_idx, th in enumerate(t_headings):
            score = 0
            # Grammar / Vocab keyword matching
            kw_pairs = [
                ("simple", ["simple", "hiện tại đơn", "quá khứ đơn", "hộ khẩu", "cinema", "chess", "timetable", "thói quen", "elizabeth", "freeze"]),
                ("continuous", ["continuous", "tiếp diễn", "phòng trọ", "helen", "always", "ấm nước sôi", "máy quay", "running", "sweat", "quá trình"]),
                ("stative", ["stative", "trạng thái", "tượng đá", "tắc kè hoa", "think", "have", "dual"]),
                ("used to", ["used to", "đã từng", "thói quen cũ"]),
                ("perfect", ["perfect", "hoàn thành", "cây cầu", "hộ chiếu", "since", "for", "already", "yet", "octopus", "first time", "booked"]),
                ("will", ["will", "quyết định", "tức thì", "snap", "shall"]),
                ("going to", ["going to", "dự định", "bằng chứng", "dark clouds"]),
                ("phrasal", ["phrasal", "cụm động từ", "preposition", "giới từ", "nam châm", "take up", "send off", "give up", "cross", "rub", "pull in", "set off", "see off", "bring up", "grow up"]),
                ("word formation", ["word formation", "họ từ", "nhà máy", "patterns", "memory", "collocation"]),
                ("topic vocabulary", ["topic", "win", "beat", "referee", "coach", "degree", "qualification", "exam", "trip", "journey", "voyage", "friend", "family", "shop", "price", "cost"]),
            ]
            for h_kw, c_kws in kw_pairs:
                if h_kw in th:
                    for ck in c_kws:
                        if ck in blob:
                            score += 3
            # Direct word overlap
            for w in re.findall(r"[a-z]{4,}", th):
                if w in blob:
                    score += 1
            if score > best_score:
                best_score = score
                best_idx = t_idx

        if best_idx < 0:
            # Smooth proportional fallback across theories
            best_idx = min(n_t - 1, int(i * n_t / max(1, len(visual_cards))))
        card["theoryIndex"] = best_idx


def main():
    print("🚀 Building Web-Native Visual Theory Enrichment Dataset...")
    VISUAL_OUT_DIR.mkdir(parents=True, exist_ok=True)

    b1_units = {u["id"]: u for u in json.loads((FRONTEND_SRC / "destination_b1_data.json").read_text(encoding="utf-8"))}
    b2_units = {u["id"]: u for u in json.loads((FRONTEND_SRC / "destination_b2_data.json").read_text(encoding="utf-8"))}
    course_theories = {"b1": b1_units, "b2": b2_units}

    yt_ids = extract_youtube_ids()
    remotion_dirs = find_canonical_remotion_dirs()
    dataset = {"b1": {}, "b2": {}, "c1c2": {}}

    course_sources = [
        ("b1", YOUTUBE_ROOT / "04_Videos"),
        ("b2", YOUTUBE_ROOT / "05_Videos_B2"),
    ]

    total_units = 0
    total_cards = 0
    total_metaphors = 0

    for course, base_dir in course_sources:
        if not base_dir.exists():
            continue
        unit_folders = sorted([d for d in base_dir.iterdir() if d.is_dir() and d.name.startswith("Unit_")])
        for ufolder in unit_folders:
            m_u = re.match(r"Unit_(\d+)_", ufolder.name)
            if not m_u:
                continue
            unit_id = int(m_u.group(1))

            title_file = ufolder / "title_utf8.txt"
            video_title = title_file.read_text(encoding="utf-8", errors="ignore").strip() if title_file.exists() else ufolder.name.replace("_", " ")

            desc_file = ufolder / "desc_utf8.txt"
            hook_summary, metaphor_cards, timestamps = ("", [], [])
            if desc_file.exists():
                hook_summary, metaphor_cards, timestamps = parse_desc_txt(desc_file.read_text(encoding="utf-8", errors="ignore"))

            thumb_candidates = [
                ufolder / "Thumbnail_V3_SEO.jpg",
                ufolder / "Thumbnail_V3.png",
                ufolder / "Thumbnail_V2.png",
                ufolder / "Thumbnail_V2.jpg",
                ufolder / "Thumbnail.png",
                ufolder / "Thumbnail.jpg",
            ]
            thumb_candidates.extend(sorted(ufolder.glob("*Thumb*.*")))
            thumb_url = ""
            for tc in thumb_candidates:
                if tc.exists() and tc.suffix.lower() in (".png", ".jpg", ".jpeg", ".webp"):
                    dst_thumb = VISUAL_OUT_DIR / course / f"u{unit_id}" / "thumb.jpg"
                    if optimize_and_save_image(tc, dst_thumb, max_width=800, quality=82):
                        thumb_url = f"/visual_theory/{course}/u{unit_id}/thumb.jpg"
                        break

            has_master = any("Master" in f.name and f.name.lower().endswith(".mp4") for f in ufolder.iterdir() if f.is_file())

            rem_dir = remotion_dirs.get((course, unit_id))
            visual_cards, traps, extra_metaphors = extract_visual_cards_and_traps(rem_dir, course, unit_id)
            if not metaphor_cards and extra_metaphors:
                metaphor_cards = extra_metaphors

            # Overlay 100% hand-curated textbook titles, takeaways, English examples & Vietnamese meanings
            try:
                from curated_visual_cards_part1 import CURATED_CARDS_PART1
                from curated_visual_cards_part2 import CURATED_CARDS_PART2
                curated_map = {**CURATED_CARDS_PART1, **CURATED_CARDS_PART2}
                for vc in visual_cards:
                    st = Path(vc["imageUrl"]).stem
                    if st in curated_map:
                        t_c, tk_c, en_c, vi_c = curated_map[st]
                        vc["title"] = t_c
                        vc["takeaway"] = tk_c
                        vc["englishExample"] = en_c
                        vc["vietnameseMeaning"] = vi_c
            except Exception as e:
                print(f"  [WARN] Could not apply curated overlay: {e}")

            unit_obj = course_theories.get(course, {}).get(unit_id, {})
            assign_cards_to_theories(visual_cards, unit_obj.get("theories", []))

            dataset[course][str(unit_id)] = {
                "course": course,
                "unitId": unit_id,
                "videoTitle": video_title,
                "hookSummary": hook_summary,
                "metaphorCards": metaphor_cards,
                "timestamps": timestamps,
                "thumbnailUrl": thumb_url,
                "hasLocalMaster": has_master,
                "youtubeId": yt_ids.get((course, unit_id), ""),
                "traps": traps,
                "visualCards": visual_cards,
            }

            total_units += 1
            total_cards += len(visual_cards)
            total_metaphors += len(metaphor_cards)

    with open(DATA_OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(dataset, f, ensure_ascii=False, indent=2)

    print(f"✅ BUILT WEB-NATIVE VISUAL THEORY DATA!")
    print(f"   Units: {total_units} | Metaphor Cards: {total_metaphors} | Matched 2D Visual Cards: {total_cards}")


if __name__ == "__main__":
    main()
