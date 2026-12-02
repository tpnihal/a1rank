#!/usr/bin/env node
// Find and download REAL, commercial-use photos for reels from free sources. Node 18+, no packages.
//
//   node scripts/images.mjs "dentist clinic"            -> list results from every source that works
//   node scripts/images.mjs "dentist clinic" 3          -> download result #3 to public/images/stock/
//   node scripts/images.mjs "dentist clinic" 3 --name=clinic   (custom file name)
//
// Sources, in order (each one is skipped quietly if it is blocked or has no key):
//   pixabay   - pixabay.com/api, needs env PIXABAY_API_KEY (free). Pixabay licence: free commercial use. --type=illustration|vector|photo
//   unsplash  - api.unsplash.com, needs env UNSPLASH_ACCESS_KEY (free). Unsplash licence: free commercial use.
//   pexels    - api.pexels.com, needs env PEXELS_API_KEY (free). Pexels licence: free commercial use.
//   openverse - api.openverse.org, no key (anonymous limit per day). CC0 / PDM / CC BY / CC BY-SA only.
//   commons   - commons.wikimedia.org, no key. CC0 / public domain / CC BY / CC BY-SA only.
// Credits are appended to public/CREDITS.txt. CC BY / BY-SA need the credit line in the post caption.
// In the cloud run with NODE_USE_ENV_PROXY=1 so fetch uses the proxy.
import { mkdir, writeFile, appendFile } from "node:fs/promises";
import path from "node:path";

const args = process.argv.slice(2);
const flags = Object.fromEntries(args.filter((a) => a.startsWith("--")).map((a) => a.slice(2).split("=")));
const [query, pick] = args.filter((a) => !a.startsWith("--"));
if (!query) {
  console.log('Usage: node scripts/images.mjs "<search>" [number] [--name=file] [--source=unsplash|pexels|openverse|commons]');
  process.exit(1);
}
const UA = { "User-Agent": "ReelsImageScript/1.0 (Node.js fetch; open-licence image search)" };
const OK_LICENCE = /^(cc0|pdm|public domain|cc by( |-)?(sa)?|cc-by(-sa)?)/i;

const sources = {
  async unsplash() {
    const key = process.env.UNSPLASH_ACCESS_KEY;
    if (!key) return [];
    const u = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=10&orientation=portrait`;
    const j = await (await fetch(u, { headers: { ...UA, Authorization: `Client-ID ${key}` } })).json();
    return (j.results ?? []).map((r) => ({
      title: r.alt_description ?? query, url: `${r.urls.raw}&w=1600&q=85&fm=jpg`, licence: "Unsplash License",
      creator: r.user?.name, page: r.links.html, track: r.links.download_location, key,
    }));
  },
  async pexels() {
    const key = process.env.PEXELS_API_KEY;
    if (!key) return [];
    const u = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=10&orientation=portrait`;
    const j = await (await fetch(u, { headers: { ...UA, Authorization: key } })).json();
    return (j.photos ?? []).map((r) => ({ title: r.alt || query, url: r.src.large2x, licence: "Pexels License", creator: r.photographer, page: r.url }));
  },
  async pixabay() {
    // --type=illustration|vector|photo (default all). Pixabay Content License: free commercial use, no credit needed.
    const key = process.env.PIXABAY_API_KEY;
    if (!key) return [];
    const type = flags.type ?? "all";
    const u = `https://pixabay.com/api/?key=${key}&q=${encodeURIComponent(query)}&image_type=${type}&per_page=20&safesearch=true`;
    const j = await (await fetch(u, { headers: UA })).json();
    return (j.hits ?? []).map((r) => ({ title: r.tags, url: r.largeImageURL, licence: "Pixabay Content License", creator: r.user, page: r.pageURL }));
  },
  async openverse() {
    const u = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(query)}&license=cc0,pdm,by,by-sa&page_size=10`;
    const res = await fetch(u, { headers: UA });
    if (!res.ok) return [];
    const j = await res.json();
    return (j.results ?? []).map((r) => ({ title: r.title, url: r.url, licence: `${r.license.toUpperCase()} ${r.license_version ?? ""}`.trim(), creator: r.creator, page: r.foreign_landing_url }));
  },
  async commons() {
    const u = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=15&gsrsearch=${encodeURIComponent(query + " filetype:bitmap")}&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1600`;
    const j = await (await fetch(u, { headers: UA })).json();
    return Object.values(j.query?.pages ?? {})
      .map((p) => {
        const ii = p.imageinfo?.[0];
        const m = ii?.extmetadata ?? {};
        const lic = m.LicenseShortName?.value ?? "";
        return { title: p.title.replace(/^File:/, ""), url: ii?.thumburl ?? ii?.url, licence: lic, creator: (m.Artist?.value ?? "").replace(/<[^>]+>/g, "").trim(), page: ii?.descriptionurl };
      })
      .filter((r) => r.url && OK_LICENCE.test(r.licence));
  },
};

const order = flags.source ? [flags.source] : ["pixabay", "unsplash", "pexels", "openverse", "commons"];
const results = [];
for (const name of order) {
  try {
    const list = await sources[name]();
    list.forEach((r) => results.push({ ...r, source: name }));
  } catch {
    /* blocked or offline: skip */
  }
}
if (!results.length) {
  console.log("No results. Sources may be blocked by the network policy, rate limited, or need a key (see top of file).");
  process.exit(1);
}

if (!pick) {
  results.forEach((r, i) => console.log(`${i + 1}. [${r.source}] ${r.title} | ${r.licence} | ${r.creator ?? "unknown"}\n   ${r.page}`));
  process.exit(0);
}
const r = results[Number(pick) - 1];
if (!r) throw new Error("No result with that number");
const dir = "public/images/stock";
await mkdir(dir, { recursive: true });
const safe = (flags.name ?? r.title).toLowerCase().replace(/\.[a-z]+$/, "").replace(/[^a-z0-9]+/g, "-").slice(0, 40);
const file = path.join(dir, `${safe}.jpg`);
const media = await fetch(r.url, { headers: UA });
if (!media.ok) throw new Error(`Download failed ${media.status}`);
await writeFile(file, Buffer.from(await media.arrayBuffer()));
if (r.source === "unsplash" && r.track) fetch(r.track, { headers: { ...UA, Authorization: `Client-ID ${r.key}` } }).catch(() => {}); // required by Unsplash API terms
const credit = `${file}: "${r.title}" by ${r.creator || "unknown"}, ${r.licence} (${r.source}) - ${r.page}\n`;
await appendFile("public/CREDITS.txt", credit);
console.log(`Saved ${file}\nCredit: ${credit}`);
