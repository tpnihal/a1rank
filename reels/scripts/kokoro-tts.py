#!/usr/bin/env python3
"""Free voice-over with Kokoro (Apache 2.0, runs on CPU, no credits).

  pip install kokoro-onnx soundfile
  python3 scripts/kokoro-tts.py "Text to speak." public/vo/name.wav [voice] [speed]

Voices: am_michael, am_fenrir, am_puck (male US), af_heart, af_bella (female US),
bm_george, bf_emma (UK). Model files download once into reels/.cache/kokoro/.
"""
import os, sys, urllib.request
import soundfile as sf
from kokoro_onnx import Kokoro

BASE = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
cache = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".cache", "kokoro")
os.makedirs(cache, exist_ok=True)
for name in ("kokoro-v1.0.onnx", "voices-v1.0.bin"):
    path = os.path.join(cache, name)
    if not os.path.exists(path):
        print("downloading", name)
        urllib.request.urlretrieve(BASE + name, path)

text, out = sys.argv[1], sys.argv[2]
voice = sys.argv[3] if len(sys.argv) > 3 else "am_michael"
speed = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
k = Kokoro(os.path.join(cache, "kokoro-v1.0.onnx"), os.path.join(cache, "voices-v1.0.bin"))
samples, sr = k.create(text, voice=voice, speed=speed, lang="en-us")
sf.write(out, samples, sr)
print(f"saved {out}: {len(samples)/sr:.2f}s, voice {voice}")
