#!/usr/bin/env python3
"""Cut out the subject of an image (transparent PNG) with rembg, locally and free.

  pip install "rembg[cpu]"            # once per container
  python3 scripts/cutout.py in.jpg public/images/cutouts/camel.png [--model isnet-general-use]

Models: isnet-general-use (default, objects), u2net_human_seg (people), birefnet-general (best, slower).
The model downloads once from GitHub releases (~180 MB) into ~/.rembg.
"""
import argparse
from pathlib import Path

from PIL import Image
from rembg import new_session, remove

ap = argparse.ArgumentParser()
ap.add_argument("src")
ap.add_argument("dst")
ap.add_argument("--model", default="isnet-general-use")
a = ap.parse_args()
out = remove(Image.open(a.src), session=new_session(a.model))
bbox = out.getbbox()
if bbox:
    out = out.crop(bbox)
Path(a.dst).parent.mkdir(parents=True, exist_ok=True)
out.save(a.dst)
print(f"saved {a.dst} {out.size}")
