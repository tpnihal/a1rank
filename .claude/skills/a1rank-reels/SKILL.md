---
name: a1rank-reels
description: Make scroll-stopping A1 Rank Instagram marketing reels (Remotion, 1080x1920) from a reference video or a topic, using real offers from a1rank.com, fast hooks, motion graphics and matching sound effects.
---

# A1 Rank marketing reels

Use this whenever the person asks for a reel, short, Instagram video or motion graphic for A1 Rank,
or sends a reference video to copy the style of. The project lives in `reels/` of `tpnihal/a1rank`.
Load `remotion-best-practices` too when you write new Remotion code. Use `ig-reel` for hooks and scripts,
and herk-edit-kit skills (`short-form-video`, `motion-showreel`, `video-storytelling`) for style and editing;
their `style-library/`, `style-templates/` and `scripts/` paths live under `reels/`, so run them from `reels/`.

## Golden rules (from the person)

1. **Copy the style, never the content.** A reference video gives timing, motion and layout only.
   All words, offers and prices come from A1 Rank: read `lib/site.ts` (SERVICES, WEBSITE_PLANS,
   social media PACKAGES, INDUSTRIES, apps). Never invent prices, stats, clients or phone numbers.
2. **Hook in the first second.** The first word is on screen by frame 0 to 6 and the big slam
   word lands before 1.0 s. Pattern: a short setup, then one punch word (INVISIBLE, IGNORED, WASTED).
3. **Fast but clean.** A new visual beat every 6 to 12 frames (0.2 to 0.4 s), a new scene every
   1.5 to 3 s, the whole reel 12 to 25 s. One idea per scene. Lots of white space, no clutter.
4. **Sound on every event, always.** Never ship a silent or half-silent reel. Each visual event has
   its matching sound (table below). Music bed under everything; voice-over when a person presents.
5. **Brand:** coral #F04651, gradient #EF5245 to #EC2563, white/paper #F8F4F5, black #0B0B0D.
   Fonts: Anton for punch words, Outfit for everything else. Handle `@a1rank.co`, site `www.a1rank.com`.
6. **Full-bleed reel only.** No frame, grid lines, corner brackets, scene counter or Instagram
   icon/handle on the scenes (the person rejected this HUD). The handle appears only in the outro.
7. **Every new topic gets a different look.** Take a fresh reference style for each reel; never
   reuse the same layout reel after reel. Bring in a presenter character and a voice-over now and
   then (free tools first: Kokoro TTS for voice; Canva AI video for a presenter, which uses the
   Canva AI limit, so ask first).
8. **Realistic, never dummy.** When a reel talks about a platform, show that platform's real look:
   Google Business / Maps / Search -> Google-style UI, Instagram -> Instagram-style post or profile,
   with real photos inside (see "Realism layer"). No grey boxes, placeholder icons or lorem text.
9. **Fresh music and sound per reel.** Never reuse the same music track reel after reel; pick a track
   that fits the topic's mood, and vary the SFX set (see "Sound map").
10. **End the same way every time:** CTA with a comment keyword (for example Comment "WEBSITE"),
   then the dimmed outro with the A1 logo, `@A1RANK.CO` and the website.

## What the reference reels do (learned Dec 2026)

- Words build one at a time (typing or rise + unblur), then one huge condensed word slams in with a
  short screen shake and a strike or underline swipe.
- Problem then solution: "Your content is INVISIBLE" -> "It's not an editing problem" ->
  "It's a STRUCTURE problem" -> what fixes it -> CTA.
- Service lists spin like a drum: the active item is bold and coloured, the others fade and tilt.
- Feature chips pop in one by one beside the subject ("Cinematic transitions", "Professional SFX").
- Real objects or mock-ups (phone, laptop, magnifier, key) carry the metaphor. Use real A1 Rank work
  screenshots from `public/images/works` of the website when a scene needs a mock-up.
- Outro: everything dims to black, the Instagram logo pops, handle underneath.

## Realism layer (platform UI + real photos)

**UI kit:** `reels/src/ui/PlatformUI.tsx` (preview: composition `A1UiKitDemo`, file `src/UiKitDemo.tsx`).

| Component | Use when the reel talks about | Animate with |
|---|---|---|
| `GbpCard` | Google Business Profile: photos, rating, category, Call/Directions/Website | `starFill` 0..1, `highlight` = category / photos / reviews |
| `MapsLocalPack` | "near me" searches, the top 3 on Google Maps | `typed` (characters), `shown` (results), `highlightIndex` |
| `GoogleSearchAd` | Google Ads | slide/scale in, then underline the headline |
| `InstaPost` | Instagram content, Meta Ads (`sponsored`), engagement | `liked`, `burst` 0..1 (double-tap heart), `dark` |
| `InstaProfile` | bio, grid, profile optimisation | stagger the grid tiles |
| `Phone` | wrap any of the above or a real screenshot in a phone | push-in, tilt, parallax |

Rules: use them at real scale (900 to 940 px wide on 1080) and animate *inside* them (typing, stars
filling, heart burst) so it feels like a screen recording. Example businesses must be clearly
fictional ("Bright Smile Dental") or A1 Rank's own; never show a real third-party business, never fake
A1 Rank numbers (reviews, followers, results). Glyph icons only: no official Google/Meta logo files.

**Real photos:**
- First look in `reels/public/images/stock/` (copied from the website's `public/images/stock`) and the
  client works in `reels/public/images/*.jpg` (Al Rawabi Dairy, Regal Sky Gold, Rogers Denim).
- New photos: `NODE_USE_ENV_PROXY=1 node scripts/images.mjs "dental clinic interior"` lists results from
  Unsplash (needs `UNSPLASH_ACCESS_KEY`), Pexels (`PEXELS_API_KEY`), Openverse (no key, works) and
  Wikimedia Commons (no key, often rate limited). Add a number to download to `public/images/stock/`;
  credits go to `public/CREDITS.txt`. CC BY / BY-SA photos need the credit line in the caption.
- Pick photos that match the niche and Dubai/UAE where possible; portrait or square; no visible
  third-party logos or faces in close-up unless the licence covers it.

## Sound map (files in `reels/public/sfx/`, all CC0 from Freesound, credits in `public/CREDITS.txt`)

| Visual event | Sound | Volume |
|---|---|---|
| Each word typed or built | `type` | 0.45 to 0.5 |
| Big slam word, price lands | `impact` | 0.9 to 1.0 |
| Scene enters, card flies in | `whoosh` | 0.6 to 0.7 |
| Strike/underline swipe, outro | `swoosh` | 0.6 to 0.7 |
| Chip, badge or icon pops | `pop` | 0.6 to 0.7 |
| List/drum item changes | `tick` | 0.5 to 0.55 |
| Build-up before a reveal | `riser` | 0.5 |
| Comment keyword typed in | `notify` | 0.8 |
| Logo on outro (riser into cinematic hit, never a bell) | `logo` | 0.85 |

Music bed: choose per topic mood (cinematic, deep house, trap, corporate tech, lo-fi), never the same
track as the last reel. Current library: `public/music/a1-upbeat-corporate.mp3` (128 BPM, used in the
tips and GBP reels; do not use it again until new tracks are added). Measure the grid with
`.claude/skills/motion-showreel/scripts/music-grid.mjs` and cut on it. Level: 0.35, or 0.18 under a voice-over, faded in and out.
New sounds: search freesound.org with the CC0 filter (search pages work without a key; previews are `cdn.freesound.org/previews/...-hq.mp3`), trim to the hit, normalise to -1 dB, log credits. Never use ffmpeg-synthesised SFX: the person rejected them.
With an ElevenLabs key you may generate SFX, music and voice-over instead; keep the same map.

## Which skills to combine

- Script and hook: `ig-reel` (26 hook formulas). Captions: `ig-caption`. Humanise text: `ig-human`.
- Motion style: `motion-showreel` (one motif, beat-grid cuts, value flip per chapter, flurry, logo
  lockup) was used for the Google Business reel (`src/GbpReel.tsx`) and is the current best template.
- Sound design: `video-shotcraft` (SFX picker and alignment). Audio checks: `ffmpeg-skill`.
- Remotion APIs: `remotion-best-practices`.

## Keep usage low (person's Claude limit is tight)

- One reel per fresh thread; do not continue in a long old thread.
- Copy an existing template (`GbpReel.tsx`) and change content; do not write a new engine each time.
- Load only the skills needed for this reel. Check with one contact sheet, not many stills.
- Render once, fix, render once more at most. Keep replies short.
- If the ElevenLabs connector is connected, use it for music, SFX and voice-over (spends the person's
  credits: one take per generation, never retry by calling again).

## How to build a reel

1. Pick the topic and the one offer it sells from `lib/site.ts`. Write the script as scenes:
   `hook` -> `statement` (problem/solution) -> `list` or proof -> `price` (real price only) -> `cta`.
2. For a beat-synced motion reel, copy `src/GbpReel.tsx` as the starting point and swap motif, chapters, UI kit
   components and music. For a quick text promo, add a props object and a `<Composition>` in `reels/src/Root.tsx` using `PromoReel`
   (scene types: hook, statement, list, price, cta; optional `music` and `voiceover`).
   Scene timing is automatic from `sceneFrames()` in `src/PromoReel.tsx`; keep it inside the rules above.
3. If the reference has a move the engine lacks, add a new scene type to `PromoReel.tsx`
   with its own `<Sfx>` cues, rather than one-off code.
4. Render: `npx remotion render <Id> out/<name>.mp4` (in the cloud add
   `--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`).
5. Check before sending: contact sheet (`ffmpeg -vf fps=1,scale=150:-1,tile=8x3`), first frame not
   empty, hook word before 1 s, audio peaks near -3 dB and no silent gap over 0.5 s
   (`ffmpeg -af silencedetect=n=-40dB:d=0.5`), text inside the safe area (180 px from each edge,
   clear of the bottom 380 px where Instagram puts captions).
6. Save the MP4 to `/mnt/project-files/reels/` and send it, with a suggested caption and hashtags.
