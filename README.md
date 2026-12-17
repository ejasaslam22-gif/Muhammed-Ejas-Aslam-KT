# EJAS — Creative Portfolio (Muhammed Ejas Aslam KT)

A dark, cinematic personal portfolio website for **Muhammed Ejas Aslam KT** — Video Editor & Graphic Designer based in Kerala, India.

## Structure
- `index.html` — Semantic page structure across Hero, About Me, Skills & Expertise, Software (`Adobe Premiere Pro` & `Adobe After Effects`), My Works, Contact, and Editorial Footer.
- `styles.css` — Responsive dark-cinema design system, typography, animations, and modal styling.
- `data/projects.js` — **Single configuration file** where you can update your contact details and swap/add portfolio projects.
- `main.js` — Interactive skills dial, portfolio category filtering, cinema video/image lightbox modal, copy-to-clipboard, and inquiry form handler.
- `assets/images/` — Project cover images and hero portrait.
- `assets/videos/` — Optional folder for local `.mp4` / `.webm` edits.

## How to Replace Images, Videos & Contact Info
1. **Replace Images:** Drop your images into `assets/images/` and update the `thumbnail` paths in `data/projects.js` (or replace `assets/images/hero-portrait.svg` in `index.html` with your own portrait photo).
2. **Add Videos:**
   - Local files: Place `.mp4` files inside `assets/videos/` and set `videoUrl: "assets/videos/your-edit.mp4"` in `data/projects.js`.
   - YouTube / Vimeo: Paste any YouTube or Vimeo link into `videoUrl` — the cinema lightbox modal automatically embeds it.
3. **Update Email / Instagram / Behance:** Edit the `profile` object at the top of `data/projects.js`.
