---
name: ai-assets
description: Workflow for making images/video with Higgsfield (AI generation) for a site: when it is appropriate, prompt recipe, licence check, and handoff to video-prep. Use when the user wants AI-generated or AI-animated imagery, b-roll, or hero loops.
---

# AI assets (Higgsfield)

Higgsfield is the user's generation tool. There is no API wired up here: the user generates in their own account and drops files into `ref/ai/` (gitignored); this skill covers everything around that.

## When it fits
- Atmosphere/b-roll for hero backgrounds and section breaks: rain, neon, tunnels, smoke, glitch, CRT static.
- Animating the brand's real product photos (slow push-in, fabric movement) via image-to-video.

## When it doesn't
- Showing the clothes being sold as AI renders: the garment pictured must be the garment shipped.
- Real people's likeness, or third-party logos/characters.

## Licence (check before anything ships)
Free plan: sources say no commercial use; paid plans: commercial use included. Higgsfield's own terms read more permissive, so confirm with their support which governs, and verify current pricing at higgsfield.ai. Record the plan used at generation time. Clearing rights for anything depicted stays with us.

## Workflow
1. **Shot list**: where it goes (hero loop, carousel slide, section bg), aspect ratio, length (loops: 5-6 s).
2. **Prompt** in the brand's look: grainy, lo-fi, cool grey-blue grade, soft CRT/VHS texture, slow camera, no text, no logos. Keep the prompt in the log below.
3. User generates and downloads into `ref/ai/`.
4. Look at it (extract a frame, Read it). Reject uncanny hands/faces, garbled text, mismatched garments.
5. Video -> `video-prep` skill. Images -> compress (target < 200 KB, 1600 px wide, `ffmpeg -i in.png -vf scale=1600:-2 -q:v 4 out.jpg`) into `public/images/`.
6. Log it in `docs/ai-assets.md`: file, prompt, tool/model, date, plan tier, where used.
