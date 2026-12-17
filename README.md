# Likhitha’s Seemantham — Digital Invitation

A mobile-first English/Telugu digital invitation for Likhitha and AVS Sai Achyuth’s Seemantham Veduka.

**Date:** Friday, 25 December 2026  
**Ceremony:** 10:30 AM onwards  
**Lunch / Vindhu:** 1:00 PM  
**Venue:** Banquet Hall A/C, 3rd Floor, Hotel Prime Land, Railway Station Premises, Kurnool, Andhra Pradesh.

## Experience

- Approved sealed-envelope welcome screen and wax-seal opening animation.
- Four full-screen chapters: Welcome, Invitation, The Day, and Blessings.
- Pastel botanical storybook art with brighter sage, warm ivory, blush and antique-gold accents.
- English and Telugu language toggle.
- Personalised greetings with `?to=Guest` (also accepts `?guest=Guest`).
- Background instrumental starts only after the guest opens the envelope, loops continuously, and can be paused/resumed. Refreshing returns to the closed envelope with music stopped.
- Event details, Google Maps directions, calendar download, WhatsApp RSVP and native share support.
- Reduced-motion support and responsive mobile layouts.

## Run locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Build and preview the production site:

```bash
npm run build
npm run preview
```

Production output is written to `dist/`.

## GitHub Pages deployment

This project is configured for a GitHub Pages project site named `seemantham` at `https://YOUR-USERNAME.github.io/seemantham/`.

1. Create a GitHub repository named `seemantham`.
2. Put the contents of this folder at the repository root.
3. Push the `main` branch.
4. In **Settings → Pages**, select **GitHub Actions** as the deployment source.
5. The workflow in `.github/workflows/deploy.yml` installs dependencies, builds the site and deploys `dist/`.

If the repository name changes, update `base` in `vite.config.js`. Replace `YOUR-USERNAME` in the Open Graph image URL in `index.html` after the GitHub username is known.

## Personalised guest links

```text
https://YOUR-USERNAME.github.io/seemantham/?to=Ramesh
https://YOUR-USERNAME.github.io/seemantham/?to=Suresh%20Family
https://YOUR-USERNAME.github.io/seemantham/?to=Anjali%20%26%20Family
```

An optional client-side guest-link generator is available with `?admin=1`. It is a convenience feature, not an authenticated admin tool.

## Project structure

- `src/App.jsx` — invitation content, language strings, navigation, audio and interactions.
- `src/styles.css` — envelope, chapter layouts, responsive styling and animations.
- `src/components/Ornaments.jsx` — original vector floral and traditional motifs.
- `public/artwork/` — storybook illustrations.
- `public/audio/manasa-vacha-instrumental.mp3` — supplied instrumental recording.
- `.github/workflows/deploy.yml` — GitHub Pages build and deployment.

## Before sharing

- [ ] Run `npm install` and `npm run build`.
- [ ] Deploy with GitHub Actions and confirm the Pages URL.
- [ ] Replace the Open Graph placeholder username in `index.html`.
- [ ] Test envelope, music loop and refresh behaviour on iPhone and Android.
- [ ] Test English/Telugu switching, guest-specific links, maps, calendar download, RSVP and sharing.
- [ ] Ask a fluent Telugu speaker in the family to review the Telugu wording.

## Notes

The site has no backend or database. Google Fonts, Maps and WhatsApp links require an internet connection. Background music is a local MP3 asset and browser playback begins only after the visitor’s envelope click, as browsers restrict autoplay.
