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

- `public/sfx/`: whoosh, swoosh, swipe (CC0 from Freesound via Openverse: sounds 351256, 60026, 60007)
  and impact, riser, pop, tick, type, notify, ding (made with ffmpeg for this project). Credits in `public/CREDITS.txt`.
- `PromoReel` (scene engine in `src/PromoReel.tsx`) puts a matching sound on every visual event.
  See `.claude/skills/a1rank-reels/SKILL.md` for the sound map and timing rules.
- `public/music/a1-pulse-120bpm.mp3` is a simple self-made beat bed; replace it with a real track for client work.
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
