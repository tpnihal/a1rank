#!/usr/bin/env python3
"""Free, expressive voice-over with Chatterbox (Resemble AI, MIT licence). Runs on CPU, slower than Kokoro.

  uv venv -p 3.11 /tmp/cb && uv pip install -p /tmp/cb/bin/python chatterbox-tts   (large, 20+ min)
  /tmp/cb/bin/python scripts/chatterbox-tts.py "Text to speak." public/vo/name.wav [exaggeration] [cfg]

exaggeration 0.5 = neutral, 0.7 = energetic ad read; cfg 0.5 default, lower (0.3) for a faster pace.
Long text is split into sentences and joined. Output carries Resemble's inaudible AI watermark.
Only clone a voice (audio_prompt_path) with that person's permission.
"""
import re, sys
import torch, torchaudio
from chatterbox.tts import ChatterboxTTS

text, out = sys.argv[1], sys.argv[2]
exag = float(sys.argv[3]) if len(sys.argv) > 3 else 0.6
cfg = float(sys.argv[4]) if len(sys.argv) > 4 else 0.4
torch.manual_seed(7)
model = ChatterboxTTS.from_pretrained(device="cpu")
parts = [p.strip() for p in re.split(r"(?<=[.?!])\s+", text) if p.strip()]
gap = torch.zeros(1, int(model.sr * 0.18))
chunks = []
for p in parts:
    chunks += [model.generate(p, exaggeration=exag, cfg_weight=cfg), gap]
wav = torch.cat(chunks[:-1], dim=1)
torchaudio.save(out, wav, model.sr)
print(f"saved {out}: {wav.shape[1]/model.sr:.2f}s")
