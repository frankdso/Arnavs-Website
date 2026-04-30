# Arnav Vaidya — Portfolio

A multi-page portfolio site with three tracks: Account Management, Brand & Strategy, and Creative Direction.

## Project structure

- **index.html** — Main page (landing, path choice, and all track pages)
- **css/styles.css** — All styles
- **js/main.js** — Page navigation and custom cursor

## Run locally

1. **Open in browser**  
   Double-click `index.html` or drag it into a browser window.

2. **With a local server (recommended)**  
   From this folder, run:
   ```bash
   npx serve .
   ```
   or:
   ```bash
   python3 -m http.server 8000
   ```
   Then open `http://localhost:8000` (or the port shown).

## Deploy

- **Netlify / Vercel:** Drag this folder into the dashboard or connect the repo; no build step.
- **GitHub Pages:** Push to a repo and enable Pages on the branch containing these files; use this folder as the root.

## Notes

- Custom cursor is enabled only on devices with a fine pointer (e.g. mouse); on touch devices the default cursor is used.
- Replace `arnav@email.com` and the LinkedIn URL with your real contact details.
- Add your CV file and link it to the “Download CV” buttons.
