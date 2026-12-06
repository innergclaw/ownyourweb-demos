# Jones Haus Interiors — Two Keys Demo 02

One-page site: Splash → Hero → Our Creations → Meet the Founder → Book a Consultation → Footer.
Layout v2 follows Alexis's style reference (Slack, Dec 6).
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
3. **Logo.** `assets/logo.png` was cut out from the Instagram profile image, so it's low resolution and the J and s swashes are clipped. Replace it with the original logo file when available.
4. **Founder photo.** `assets/founder-brianna.jpg` is cropped from the style reference at low resolution. Replace it with the original photo, roughly square.
5. **Hero photo.** `assets/hero-balloon-arch.jpg` is a frame from the 03 video. Swap in a high-resolution photo if you want it sharper.
6. **Custom domain** (optional). Move the folder to its own repo, add a `CNAME` file, and point DNS to GitHub Pages.

## Splash
The intro is a walk-in video toward the balloon arch, made in Higgsfield (Seedance 2.5) from `assets/splash-arch.jpg`. It ends with a wash to white, and the site fades up from it. The two clips (wide for desktop, tall for phones) are linked from Higgsfield's CDN in `SPLASH_VIDEO` in `script.js`. Download them into `assets/videos/` and point those paths at the local files for a fully self-hosted site. If a clip can't load, the still photo does a slow push-in instead.

## Swapping panel content
Edit the `CREATIONS` array in `script.js`. Each entry has a title, cover image, and video path. Cards open the video in an on-site viewer.
