# A Little Something for Dana ♡

## Purple & Rose — Dark Cinematic Edition

A static, responsive mini-site built from the supplied Dana project. The original English letter is preserved, the ten original `assets/dana-XX.png` images remain in place, and the requested reminders and date are retained.

## Run locally

1. Extract the project ZIP.
2. Open the extracted folder in Visual Studio Code.
3. Install/enable the **Live Server** extension if it is not already installed.
4. Right-click `index.html` and choose **Open with Live Server**.

No build step, package installation, backend, or framework is required. The Google Fonts link is optional; the site falls back to system fonts if you are offline.

## Features

- Purple, rose and pink dark theme with layered ambient lighting, subtle stars and glass-style panels.
- Responsive layout for desktop and mobile.
- Live elapsed-time counter from **April 1, 2026, 12:00 AM local browser time**, updated every second.
- Ten original gallery images, lazy-loaded, with click-to-enlarge viewer, previous/next controls and Escape-key close.
- Interactive envelope with keyboard support and animated letter reveal.
- Scroll reveal and restrained floating heart/sparkle effects.
- Respects the operating system's reduced-motion preference.

## Project files

- `index.html` — page content and accessible interactive elements.
- `style.css` — theme, responsive layout and animations.
- `script.js` — counter, gallery, lightbox, envelope and motion behavior.
- `assets/` — the ten original Dana images.

Keep the `assets` folder beside `index.html` so image paths continue to resolve.
