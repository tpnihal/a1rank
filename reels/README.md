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

Add music in Instagram or CapCut after rendering, or drop an mp3 in `public/` and use `<Audio>`.

## Agent skill

`.claude/skills/remotion-best-practices` (official, from `remotion-dev/skills`) teaches Claude Remotion APIs.
The map/3D-flyover sub-skills were removed as unneeded.

## Licence note

Remotion is free for individuals and companies with up to 3 employees. Larger companies need a
company licence from remotion.pro. Font: Outfit (SIL Open Font License), bundled in `public/fonts`.
