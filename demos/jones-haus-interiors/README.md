# Jones Haus Interiors — Two Keys Demo 02

One-page site: Hero → Our Creations → Meet the Founder → Book a Consultation → Footer.
Built to the approved reference (layout v2) and Alexis's creative-direction brief, "The Art of Glamour".
Static HTML/CSS/JS served by GitHub Pages. There is no build step.

Live: https://innergclaw.github.io/ownyourweb-demos/demos/jones-haus-interiors/

## Files
- `index.html`: page structure and copy
- `styles.css`: colour system, type, layout, responsive rules
- `script.js`: portfolio content, the on-site viewer, and form delivery. **Edit the top of this file.**
- `assets/`: logo, hero, founder photo, portfolio photos and covers, videos, satin and window-light textures

## Creative-direction rules (QC checklist)
- Colours: Silk Ivory #F7F0E8, Champagne #EDE0D2, Blush #E7D8D3, Plum #3B1539, Aubergine #542B4D, Antique Gold #B88B42, Text #392C35
- Fonts: Bodoni Moda (oversized headlines), Cormorant Garamond (secondary headings), Pinyon Script (accents), Jost (body, nav, buttons, labels)
- Hero headline: 64–100px on desktop, 40–52px on mobile
- Natural daylight atmosphere (window light, satin), with no glow and no heavy metallic gradients
- Only the client's real work: no drawn balloons, no stock photos presented as hers
- The founder portrait is used as supplied; never regenerate it

## Still needed
1. **Founder portrait (original file).** `assets/founder-brianna.jpg` is cropped from the reference at low resolution.
2. **Logo (original file).** `assets/logo.png` was cut from an Instagram image, so it's low resolution with clipped swashes.
3. **Form delivery.** Set `FORM_ENDPOINT` in `script.js` (Formspree, or `https://formsubmit.co/ajax/<email>`).
4. **Splash.** On hold. The walk-in video version is in git history (commit 89396d3) if it comes back.

## Swapping portfolio content
Edit `PORTFOLIO` in `script.js`. Each card has a title, a cover image, and items (photos and/or videos). Clicking a card opens the on-site viewer.
