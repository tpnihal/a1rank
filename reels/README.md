# A1 Rank Reels (Remotion)

Instagram reels (1080x1920, 30 fps) in A1 Rank brand colours, built in code with [Remotion](https://www.remotion.dev).
This folder is separate from the website: it is not built or deployed with it.

## Style: kinetic words

One bold word per beat, centred, on a soft glowing background that switches between
`light` (paper white), `dark` (black) and `coral` (coral to pink gradient). Instagram handle
top right, and an outro with the A1 logo, `@a1rank.co` and `www.a1rank.com`.
A trailing `.` `!` or `?` is coloured as a brand accent.

## Make a new reel

1. `cd reels && npm install` (first time only)
2. Copy the `sampleProps` block in `src/Root.tsx`, change the words and themes, and add a new `<Composition id="...">`.
   - `framesPerWord: 24` is 0.8 s per word at 30 fps; give one word more time with `frames: 36`.
3. Preview: `npm run studio` (opens Remotion Studio in the browser).
4. Render: `npx remotion render <CompositionId> out/<name>.mp4`
   (sample: `npm run render:sample`).

## Sound

- `public/sfx/` and `public/music/`: professional CC0 sounds from Freesound (credits in `public/CREDITS.txt`).
- `PromoReel` (scene engine in `src/PromoReel.tsx`) puts a matching sound on every visual event.
  See `.claude/skills/a1rank-reels/SKILL.md` for the sound map and timing rules.
- Background music: put an mp3 in `public/music/` and set `music: "music/your-track.mp3"` in the props.
  Or add trending audio inside Instagram after uploading.

## Free sounds and images (Openverse)

`scripts/openverse.mjs` searches Openverse (WordPress's official Creative Commons media search) with no API key
and no extra packages. Only commercial-use licences are searched; credits go to `public/CREDITS.txt`.

```
node scripts/openverse.mjs audio "whoosh"      # list
node scripts/openverse.mjs audio "whoosh" 2    # download #2 to public/sfx/
node scripts/openverse.mjs image "dubai" 1     # download to public/images/
```

For CC BY or BY-SA files, put the credit line in the post caption.
Remotion also hosts free effects at `https://remotion.media/<name>.wav` (list in the Remotion skill's `sfx.md`).

## Agent skill

`.claude/skills/remotion-best-practices` (official, from `remotion-dev/skills`) teaches Claude Remotion APIs.
The map/3D-flyover sub-skills were removed as unneeded.

## Licence note

Remotion is free for individuals and companies with up to 3 employees. Larger companies need a
company licence from remotion.pro. Font: Outfit (SIL Open Font License), bundled in `public/fonts`.

## Agent skills in `.claude/skills` (security-checked Dec 2026)

| Skill | Source | Licence | Notes |
|---|---|---|---|
| remotion-best-practices | remotion-dev/skills (official) | Remotion licence | Docs only; map sub-skills removed |
| hyperframes, hyperframes-cli | heygen-com/hyperframes (HeyGen) | Apache-2.0 | HTML-to-video engine. Its CLI sends usage analytics; turned off with `DO_NOT_TRACK` / `HYPERFRAMES_NO_TELEMETRY` in `.claude/settings.json`. Skip the skill's "usage note" (`hyperframes events`) step. |
| video-shotcraft | Vincentwei1021/video-shotcraft | Apache-2.0 | 124 shot recipe cards + Freesound SFX picker (`assets/scripts/sfx-source.py`). Demo videos, gallery and template left out (see the GitHub repo). |
| ig-* (13 skills) | Jakeschincariol/instagram-agent-skill | MIT | Hooks (26 scored formulas), reel scripts, captions, carousels, viral research. Plain Python, no network. |
| make-a-video, motion-showreel, short-form-*, video-storytelling, cut-*, edit-video, style-library, gsap, website-to-hyperframes, hyperframes-video-beats | nateherkai/herk-edit-kit | MIT | Editing + storytelling + motion style library (`reels/style-library`, `reels/style-templates`, scripts in `reels/scripts`; run from `reels/`). Only calls ElevenLabs or kie.ai when you give it that key. 400 MB of example videos left out. |
| yt-* (11 skills) | Jakeschincariol/youtube-agent-skill | MIT | Scripts with 21 scored hook formulas, Shorts, retention, SEO, titles. Plain Python, no network. |
| ffmpeg-skill | kajisho5/ffmpeg-skill | MIT | 42 local FFmpeg tools (cut, captions, loudness, platform exports, checks). No telemetry, no network (see its PRIVACY.md). |
| a1rank-reels | ours | - | Brand rules, sound map, workflow |

Not installed: nexu-io/openmotion (Apache-2.0) is a cloud service: it needs an OpenMotion account and OAuth sign-in, and your videos are uploaded to their servers. Add it later as a custom connector in claude.ai if wanted.
Rejected: anything2explainer (PolyForm Noncommercial licence: commercial use needs the author's permission).
None of them read passwords, keys or browser data. Not installed: Blender MCP (ahujasid/mcp-for-blender, GPL-3.0):
it needs Blender on a desktop computer, runs any Python inside Blender by design, and sends anonymous usage data
unless `DISABLE_TELEMETRY=true`. Add it only for 3D work, on a computer with Blender.
