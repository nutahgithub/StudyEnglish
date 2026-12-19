import os
import re
import asyncio
import hashlib
import edge_tts

VOICES = {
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

def get_cache_hash(voice: str, rate_str: str, text: str) -> str:
    norm_key = f"{voice}_{rate_str}_{text.lower().strip()}"
    norm_key = re.sub(r'\s+', ' ', norm_key)
    return hashlib.md5(norm_key.encode('utf-8')).hexdigest()

async def generate_single(voice: str, rate_str: str, text: str, out_dir: str, sem: asyncio.Semaphore):
    h = get_cache_hash(voice, rate_str, text)
    out_file = os.path.join(out_dir, f"{h}.mp3")
    if os.path.exists(out_file) and os.path.getsize(out_file) > 500:
        return
    
    async with sem:
        try:
            communicate = edge_tts.Communicate(text, voice, rate=rate_str)
            await communicate.save(out_file)
            print(f"[OK] {voice} -> {text[:40]}... ({os.path.getsize(out_file)} bytes)")
        except Exception as e:
            print(f"[ERR] {voice} -> {text[:40]}...: {e}")

async def main():
    root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
    out_dir = os.path.join(root, 'frontend', 'public', 'audio_cache')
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

    print(f"Total unique sentences to pregenerate: {len(all_sentences)}")

    # Rate: 0.95 -> -5%
    rate_str = "-5%"
    sem = asyncio.Semaphore(10) # 10 concurrent requests

    # Generate for the 2 primary defaults: Sonia (UK) and Jenny (US)
    primary_voices = ['en-GB-SoniaNeural', 'en-US-JennyNeural']
    
    tasks = []
    for text in all_sentences:
        for v in primary_voices:
            tasks.append(generate_single(v, rate_str, text, out_dir, sem))
    
    # Also generate the test phrases for all 4 voices so test button in modal is instant
    for text in TEST_SENTENCES:
        for v in VOICES.values():
            tasks.append(generate_single(v, rate_str, text, out_dir, sem))

    print(f"Total audio generation tasks: {len(tasks)}")
    await asyncio.gather(*tasks)
    print("Done pre-generating audio!")

if __name__ == "__main__":
    asyncio.run(main())

