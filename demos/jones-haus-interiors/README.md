# Jones Haus Interiors — Two Keys Demo 02

One-page site: Splash → Hero → Our Creations → Book Consultation → Footer.
Static HTML/CSS/JS served by GitHub Pages. No build step.

Live: https://innergclaw.github.io/ownyourweb-demos/demos/jones-haus-interiors/

## Files
- `index.html`: page structure and copy
- `styles.css`: Luxe Amethyst palette, layout, animations
- `balloons.js`: glossy SVG balloon renderer (splash arc, hero cascade, corner cluster)
- `script.js`: panel content, form delivery, splash, and interactions. **Edit the top of this file.**
- `assets/`: hero image, panel cover images, and `videos/` for the reel MP4s

## To finish
1. **Videos.** Instagram's embed player sends visitors to Instagram when they press play, which the brief rules out, so the panels use an on-site player. Put the original clips in `assets/videos/` with these names:
   `01-balloons.mp4`, `02-home.mp4`, `03-balloons.mp4`, `04-home.mp4`, `05-event-space.mp4`
   Use portrait 9:16 H.264 at about 1080×1920, under 15 MB each. Until a file is present, its panel shows the cover image and a "Video coming soon" label.
   Source reels: DZGlvPeBrY1, Dc9ShpdOfwt, DZ8qa7XOXb_, DPg0evxDe4X, DLiPqy1yi_f (instagram.com/reel/ID).
2. **Form delivery.** Set `FORM_ENDPOINT` in `script.js` to a Formspree form URL or `https://formsubmit.co/ajax/<business email>`. When it's empty, the form shows the confirmation message but sends nothing (demo mode).
3. **Logo.** The header currently uses a placeholder balloon mark and a typeset wordmark. Swap in the real logo inside `<a class="logo">`.
4. **Hero image.** This is pending. `assets/hero-transformation.jpg` (the bedroom reel cover) holds the spot. Replace it with a styled photo of Brianna, or a higher-resolution transformation photo, at 3:4.6 portrait.
5. **Custom domain** (optional). Move the folder to its own repo, add a `CNAME` file, and point DNS to GitHub Pages.

## Swapping panel content
Edit the `CREATIONS` array in `script.js`. Each entry has a title, cover image, and video path.
