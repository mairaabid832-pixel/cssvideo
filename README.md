# W3.CSS Masterclass: 17-minute animated course (Remotion)

1920x1080, 30 fps, exactly 30,600 frames (17:00). All 57 W3.CSS topics, 56 scenes, 79 narration segments.
One recurring project: Moonkiln, a small ceramics shop. No generated audio: record your own voiceover.

## Run
```
npm install
npm run dev          # Remotion Studio: scrub the whole film
npm run typecheck
npm run validate     # coverage, frame count, narration pace
npm run render       # out/course.mp4 (1080p, H.264)
```
Easiest: render on GitHub (see Actions tab, "Render video", Run workflow). Weak PC? Render a lighter 720p file: `npx remotion render Course out/course-720p.mp4 --scale=0.6667 --concurrency=1`
(or 540p: `--scale=0.5`). Rendering in a free cloud machine (GitHub Codespaces) also works with the same commands.

## Voiceover
`python3 scripts/voiceover_kit.py .` writes `voiceover-kit/` (script with timestamps, cue sheet, SRT/VTT; already included).
Record, put the file in `public/audio/`, then set `voiceover: 'audio/voiceover.mp3'` in `src/data/settings.ts`.
Or skip re-rendering: add your recording to the silent MP4 in CapCut/Clipchamp and import `captions.srt`.

## Edit
- Timing and wording: `src/data/course.json` (then `npm run validate`).
- Lessons: `src/data/demos.ts` (code typed on the left is exactly what the browser renders on the right; `states` script hover, clicks, JavaScript results).
- Look: `src/styles/theme.ts` (Moonkiln: kiln ember + glaze teal on ink; Bricolage Grotesque, Inter, JetBrains Mono, loaded from npm, no internet needed).

## How accurate are the previews?
The browser panel runs the real W3.CSS 4.x stylesheet (npm `w3-css`) and evaluates its media queries against an emulated screen width.
W3.CSS 6 additions (flex helpers, w3-gap, w3-grid, w3-dark-mode, w3-rtl, w3-note, --w3-* variables) are approximated from the
W3Schools docs. Behaviour that needs JavaScript (tabs, accordion, modal, slideshow, filters) is shown as scripted states.
Fonts such as Georgia or cursive depend on your computer's installed fonts.
