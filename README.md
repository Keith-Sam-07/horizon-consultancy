# Horizon · CT — Homepage

Wabi-sabi editorial homepage for **Horizon Consulting & Training**, built with React + Vite, plain CSS and Lucide icons.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Deploy to GitHub Pages

Push this project to the `main` or `master` branch. In the repository, open
**Settings → Pages** and set the build and deployment source to **GitHub Actions**.
The workflow builds the Vite app using the repository's Pages URL, then deploys
the generated site. Direct navigation to app pages is also supported.

## Where to edit

| What | File |
| --- | --- |
| All copy, navigation, speakers, talks, testimonials, links | `src/data/content.js` |
| Images (swap a file, keep the name — or re-point a key) | `src/assets/images/` + `src/assets/images/index.js` |
| Intro video URL (enables the "Watch Our Intro" player) | `site.introVideoUrl` in `src/data/content.js` |
| Colours, fonts, buttons, paper texture | `src/styles/global.css` |
| Section layouts + responsive breakpoints | `src/styles/components.css` |
| Gradient-wipe / reveal animations | `src/styles/animations.css` |

Speaker portraits are clipped by a generated torn-paper outline (`src/components/common/TornFrame.jsx`).
Each speaker's `seed` gives a unique tear; `focus`, `zoom` and `origin` fine-tune the crop.

Placeholder destinations: "Get in Touch" opens a `mailto:` to `hello@horizonct.com` — change `site.email` / `links` in `content.js`.
