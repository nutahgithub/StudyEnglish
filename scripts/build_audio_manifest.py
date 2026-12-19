import os
import re
import json
import asyncio
import hashlib
import edge_tts

VOICE_MAP = {
    'uk-female': 'en-GB-SoniaNeural',
    'uk-male': 'en-GB-RyanNeural',
    'us-female': 'en-US-JennyNeural',
    'us-male': 'en-US-GuyNeural',
}

TEST_SENTENCES = [
    "Welcome to Destination! In British English, we say 'at the weekend' and 'take a decision' with clear Cambridge pronunciation.",
    "Welcome to Destination! In American English, we say 'on the weekend' and 'make a decision' with natural American rhythm."
]

def clean_text_for_speech(text: str) -> str:
    t = re.sub(r'\*{1,3}', '', text)
    t = re.sub(r'_+', ' ... ', t)
    t = re.sub(r'\[\s*(.*?)\s*\]', r'\1', t)
    t = re.sub(r'`+', '', t)
    t = re.sub(r'[#>\-]', ' ', t)
    t = re.sub(r'\s+', ' ', t)
    return t.strip()

def normalize_key(text: str) -> str:
    return " ".join(clean_text_for_speech(text).lower().split())

def get_cache_hash(voice: str, rate_str: str, text: str) -> str:
    norm_key = f"{voice}_{rate_str}_{normalize_key(text)}"
    return hashlib.md5(norm_key.encode('utf-8')).hexdigest()

async def generate_if_missing(voice: str, rate_str: str, text: str, out_dir: str, sem: asyncio.Semaphore):
    h = get_cache_hash(voice, rate_str, text)
    out_file = os.path.join(out_dir, f"{h}.mp3")
    if os.path.exists(out_file) and os.path.getsize(out_file) > 500:
        return f"{h}.mp3"
    
    async with sem:
        try:
            communicate = edge_tts.Communicate(text, voice, rate=rate_str)
            await communicate.save(out_file)
            print(f"[OK] Generated {voice} -> {text[:35]}... ({os.path.getsize(out_file)} bytes)")
            return f"{h}.mp3"
        except Exception as e:
            print(f"[ERR] {voice} -> {text[:35]}...: {e}")
            return None

async def main():
    root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
    out_dir = os.path.join(root, 'frontend', 'public', 'audio_cache')
    manifest_path = os.path.join(root, 'frontend', 'public', 'audio_manifest.json')
    os.makedirs(out_dir, exist_ok=True)

    concept_files = [
        os.path.join(root, 'frontend', 'src', 'unitConceptData.ts'),
        os.path.join(root, 'frontend', 'src', 'unitConceptDataB2.ts'),
        os.path.join(root, 'frontend', 'src', 'unitConceptDataC1C2.ts')
    ]

    all_sentences = list(TEST_SENTENCES)
    for cfile in concept_files:
        if os.path.exists(cfile):
            with open(cfile, 'r', encoding='utf-8') as f:
                content = f.read()
            matches = re.findall(r'["\']?englishSentence["\']?\s*:\s*["\'](.*?)["\']', content)
            for m in matches:
                cleaned = clean_text_for_speech(m)
                if cleaned and cleaned not in all_sentences:
                    all_sentences.append(cleaned)

    print(f"Total unique sentences: {len(all_sentences)}")

    rate_str = "-5%"
    sem = asyncio.Semaphore(12)

    # Generate for all 4 voices
    tasks = []
    task_keys = []
    for text in all_sentences:
        for preset, voice_id in VOICE_MAP.items():
            tasks.append(generate_if_missing(voice_id, rate_str, text, out_dir, sem))
            task_keys.append((normalize_key(text), preset, voice_id))

    print(f"Total voice checks: {len(tasks)}")
    results = await asyncio.gather(*tasks)

    manifest = {}
    for (nkey, preset, voice_id), filename in zip(task_keys, results):
        if not filename:
            h = get_cache_hash(voice_id, rate_str, nkey)
            if os.path.exists(os.path.join(out_dir, f"{h}.mp3")):
                filename = f"{h}.mp3"
        
        if filename:
            if nkey not in manifest:
                manifest[nkey] = {}
            manifest[nkey][preset] = f"/audio_cache/{filename}"

    with open(manifest_path, 'w', encoding='utf-8') as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)

    print(f"Audio manifest created at {manifest_path} with {len(manifest)} mapped sentences!")

if __name__ == "__main__":
    asyncio.run(main())

