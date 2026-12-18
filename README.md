# SANDI PHOTOGRAPHY — V2
Responsive photography portfolio with an automatic hero slideshow, previous/next controls, category filters, image lightbox and mobile layout.

## Preview locally
Run `python3 -m http.server 8000` in this folder, then open http://localhost:8000.

## Add photographs
1. Copy an image into `assets/` (example: `street-01.jpg`).
2. To include it in the hero slideshow, add `{src:"assets/street-01.jpg",title:"STREET MOMENT"}` to the `slides` array in `script.js`.
3. Add another `.photo-card` button in `index.html`. Set `data-src`, `data-title`, and `data-category`.
4. Category values: `street`, `nature`, `light`, `details`, `travel`, `portrait`. Separate multiple categories with spaces.

## Before publishing
Replace `YOUR_EMAIL@example.com` in `index.html` with your contact email. When updating the existing GitHub repository, keep its `.git` folder.
