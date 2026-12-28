# South Asian Law Chambers — Navbar & Hero

Corrected React + Vite + Tailwind CSS v4 project based on "Diligent Counsel in a Warm Law Office".

## Run
Use Node.js 20+.
```bash
npm ci
npm run dev
```
Open the URL displayed in the terminal (normally http://localhost:5173).
```bash
npm run build
npm run preview
```

## Structure
- src/components/layout/Navbar.jsx — desktop navigation and mobile menu
- src/components/home/Hero.jsx — background, headings and action links
- src/config/navigation.js — navigation link configuration
- src/pages/Home.jsx — page composition
- src/assets/images/hero-background.webp — clean, optimized office photograph (1740 x 904)
- src/assets/images/advocate.webp — original supplied portrait, retained for future sections
- src/assets/logos/logo-white.png — original supplied transparent logo
- src/index.css — Tailwind theme and responsive hero styles
- design-reference.png — original mockup, not used as a webpage background
- previews/ — screenshots of the actual running corrected project

The clean office background is an AI-edited version of the supplied mockup: text, buttons and navigation have been removed, and the underlying room has been reconstructed wherever necessary. It retains the reference composition and objects, but small image details may vary. The original logo differs from the reference's mock logo and is used as supplied. Desktop typography uses Playfair Display and Inter bundled through Fontsource; mobile images crop to preserve the advocate and keep text readable. Wider/taller viewport ratios can crop the edges of the scene.

Only the Navbar and Hero are implemented, as requested. Links to sections not yet built (including Resources and Contact) are placeholders; the Resources chevron follows the visual reference and is not a submenu yet. The mobile navigation opens/closes. No bottom feature bar. Verify copy and applicable professional rules before publishing.

## Validation
Production build succeeded. Chromium rendering tested at 1740x904, 1440x900, and 390x844; no JavaScript page errors or horizontal overflow, image loaded at all sizes, and mobile menu open/close passed.
