#!/usr/bin/env node
// Search and download openly licensed sound effects / music / images from Openverse
// (WordPress's official Creative Commons media search, https://openverse.org).
// No API key and no extra packages: uses Node 18+ fetch.
//
//   node scripts/openverse.mjs audio "whoosh"          -> list results
//   node scripts/openverse.mjs audio "whoosh" 2        -> download result #2 to public/sfx/
//   node scripts/openverse.mjs image "dubai skyline" 1 -> download to public/images/
//
// Only commercial-use licences (CC0, PDM, CC BY, CC BY-SA) are searched.
// Credits are appended to public/CREDITS.txt; CC BY / BY-SA need that credit in the post caption.

import { mkdir, writeFile, appendFile } from "node:fs/promises";
import path from "node:path";

const [type, query, pick] = process.argv.slice(2);
if (!["audio", "image"].includes(type) || !query) {
  console.log('Usage: node scripts/openverse.mjs <audio|image> "<search>" [number]');
  process.exit(1);
}

const url = new URL(`https://api.openverse.org/v1/${type}/`);
url.searchParams.set("q", query);
url.searchParams.set("license", "cc0,pdm,by,by-sa");
url.searchParams.set("page_size", "10");
if (type === "audio") url.searchParams.set("category", "sound_effect,music");

const res = await fetch(url, { headers: { "User-Agent": "reels-openverse-script" } });
if (res.status === 429) throw new Error("Openverse rate limit reached (anonymous use is limited per day). Try again later.");
if (!res.ok) throw new Error(`Openverse ${res.status}`);
const { results } = await res.json();

if (!pick) {
  results.forEach((r, i) =>
    console.log(
      `${i + 1}. ${r.title} | ${r.license.toUpperCase()} | ${r.creator ?? "unknown"}` +
        (r.duration ? ` | ${(r.duration / 1000).toFixed(1)}s` : "") +
        `\n   ${r.foreign_landing_url}`,
    ),
  );
  process.exit(0);
}

const r = results[Number(pick) - 1];
if (!r) throw new Error("No result with that number");
const ext = path.extname(new URL(r.url).pathname) || (type === "audio" ? ".mp3" : ".jpg");
const safe = r.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40);
const dir = type === "audio" ? "public/sfx" : "public/images";
await mkdir(dir, { recursive: true });
const file = path.join(dir, `${safe}${ext}`);
const media = await fetch(r.url);
if (!media.ok) throw new Error(`Download failed ${media.status}`);
await writeFile(file, Buffer.from(await media.arrayBuffer()));
const credit = `${file}: "${r.title}" by ${r.creator ?? "unknown"}, ${r.license.toUpperCase()} ${r.license_version ?? ""} - ${r.foreign_landing_url}\n`;
await appendFile("public/CREDITS.txt", credit);
console.log(`Saved ${file}\nCredit: ${credit}`);
