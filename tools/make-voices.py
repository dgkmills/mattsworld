"""Records every line in js/lines.js with the free Microsoft Edge voices, into audio/<name>.mp3.
Run again after changing a line:   python tools/make-voices.py            (only new or changed lines)
                                   python tools/make-voices.py joke1 hi2  (these ones again)"""
import asyncio, json, os, re, subprocess, sys, hashlib, edge_tts
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.join(BASE, 'audio'); os.makedirs(OUT, exist_ok=True)
VOICE = {'b': ('en-US-AndrewNeural', '+9%', '+28Hz'), 's': ('en-GB-OliverNeural', '+4%', '+6Hz'), 'r': ('en-IE-ConnorNeural', '+10%', '+22Hz'), 'x': ('en-US-GuyNeural', '-6%', '-22Hz')}
SAY = {'T N T': 'T. N. T.', 'Croc-tion': 'Crock-tion', 'investi-gator': 'investi, gator'}   # spellings that sound better
src = open(os.path.join(BASE, 'js', 'lines.js'), encoding='utf8').read(); LINES = json.loads(src[src.index('{', src.index('const LINES')):src.rindex('}') + 1])
DONE = os.path.join(BASE, 'tools', 'voices-done.json'); done = json.load(open(DONE)) if os.path.exists(DONE) else {}
async def one(sem, k, who, text):
    for a, b in SAY.items(): text = text.replace(a, b)
    v, r, p = VOICE[who]; key = hashlib.md5(f'{v}{r}{p}{text}'.encode()).hexdigest()[:10]; f = os.path.join(OUT, k + '.mp3')
    if os.path.exists(f) and done.get(k) == key and k not in sys.argv[1:]: return
    async with sem:
        for n in range(4):
            try: await edge_tts.Communicate(text, v, rate=r, pitch=p).save(f + '.tmp'); break
            except Exception as e: err = e; await asyncio.sleep(2 * (n + 1))
        else: print('could not make', k, err); return
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f + '.tmp', '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,loudnorm=I=-17:TP=-1.5', '-ar', '24000', '-ac', '1', '-b:a', '48k', f], check=True)
    os.remove(f + '.tmp'); done[k] = key; print('made', k)
async def main():
    sem = asyncio.Semaphore(4); await asyncio.gather(*(one(sem, k, *v) for k, v in LINES.items())); json.dump(done, open(DONE, 'w'), indent=0)
    print(len(LINES), 'lines,', sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT)) // 1024, 'KB')
asyncio.run(main())
