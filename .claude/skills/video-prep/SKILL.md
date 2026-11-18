---
name: video-prep
description: Compress a raw clip (stock footage, phone video, AI generation) into a small looping web background and a poster frame, ready for the hero-parallax component. Use when adding or replacing a hero/background video, or when a video is too big for the site.
---

# Prepare a hero video

Raw clips are 10-100 MB; a hero loop should be about 1-3 MB.

## 1. ffmpeg
`ffmpeg -version`. If missing, the user runs `! winget install Gyan.FFmpeg` themselves, then use `ffmpeg` from `~/AppData/Local/Microsoft/WinGet/Links`. (Running a throwaway npm `ffmpeg-static` binary was blocked by the permission classifier; do not work around that.)

## 2. Inspect
`ffmpeg -hide_banner -i <clip> 2>&1 | grep -E "Duration|Stream"`. File names lie: a "uhd_3840" clip was really 2560x1440.

## 3. Compress (silent, 960 px wide, first 6 s, loop-friendly)
```
ffmpeg -y -i <clip> -t 6 -vf "scale=960:-2" -an -c:v libx264 -crf 34 -preset slow -pix_fmt yuv420p -movflags +faststart public/video/hero.mp4
ffmpeg -y -ss 3 -i public/video/hero.mp4 -frames:v 1 -q:v 3 public/video/hero-poster.jpg
```
- `-movflags +faststart` lets playback start before the file finishes loading; `-an` drops audio (autoplay needs muted anyway).
- Noisy footage (TV static, grain, rain) is incompressible: raise `-crf` / lower the width instead of keeping detail the tint hides. 20 MB -> 1.2 MB worked for CRT static.
- Look at the poster (Read the jpg) to see what the footage actually shows before choosing the tint/dimming.
- Check `ls -la`; target under about 3 MB.

## 4. Wire it
`<Hero videoSrc="/video/hero.mp4" posterSrc="/video/hero-poster.jpg" />`. The component desaturates, tints with `--color-brand` and dims, so any footage matches the palette. Reduced-motion users (including Windows with "Animation effects" off, which browsers report as reduced motion) get the still poster by design: if "the video isn't playing", check that setting first.

## 5. Licence
Stock sites (Coverr, Pexels, Pixabay, Mixkit) allow commercial use but check each clip; the licence covers the footage, not recognisable people or logos in it. Keep the raw file in `ref/` (gitignored), not in the repo.
