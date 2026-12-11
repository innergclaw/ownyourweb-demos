# Jones Haus Interiors — Two Keys Demo 02

Single-page site, built to Alexis's development brief (Dec 6), the Featured Work carousel spec (Dec 8), and her bio, photo and copy updates (Dec 9).
Static HTML/CSS/JS served by GitHub Pages. No framework, no dependencies, no build step.

Live: https://innergclaw.github.io/ownyourweb-demos/demos/jones-haus-interiors/

## Sections
1. Header: logo; Home / Work / Services / Consultation; hamburger menu at 900px and below
2. Hero: "Every Space Holds a Possibility." / "Let us bring yours to life.", with the silver-arch photo masked into the ivory
3. Featured Work carousel (`#work`): Bride in Bloom, A Night in Hollywood, Pink Celebration. Arrows, dots, swipe, and 7s autoplay that pauses on interaction; View Project opens a gallery
4. Our Creations (`#services`): Balloon Artistry, Interior Styling, Event Design; each opens a gallery
5. Meet the Founder: new portrait and bio (Dec 9); Our Story links to Instagram
6. CTA band: "Let's bring your vision to life", linking to the form
7. Consultation form (`#consultation`): name, contact, project date (optional calendar, no past dates), and project idea; validation, loading and error states, and a success message
8. Footer: logo, Follow Along, Instagram and Facebook

## Files
- `index.html`: structure and copy
- `styles.css`: design tokens (colors, type, spacing) and responsive layouts
- `script.js`: **edit the top of this file.** `FEATURED` (carousel), `CATEGORIES` (arches + galleries), `FORM_ENDPOINT`
- `assets/img/`: WebP photos in two sizes each · `assets/videos/`: project reels · `assets/logo.png`, `satin.jpg`, `window-light.png`

## Before launch
1. **Form endpoint (required).** `FORM_ENDPOINT` is empty, so the form tells visitors to use Instagram instead of faking a success. Add a Formspree URL or `https://formsubmit.co/ajax/<business email>`.
2. **Original logo file.** `logo.png` was cut from an Instagram image (low resolution, clipped swashes).
3. **Splash screen.** It's in the brief (1.5–1.8s logo reveal) but on hold per Nas.
4. **Project names.** "A Night in Hollywood" comes from the event's own signage; "Pink Celebration" is a descriptive placeholder until the real name is confirmed.
