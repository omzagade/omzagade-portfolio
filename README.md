# Cinematic AI Portfolio

React + Vite + Tailwind CSS v4 + Framer Motion + GSAP (ScrollTrigger) + Lenis + Lucide.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

Production build:

```bash
npm run build
npm run preview    # http://localhost:4173
```

Requires Node 20 or newer.

## Make it yours

Everything you are likely to edit is in **`src/data/content.js`**:

- `profile`: your name, email, LinkedIn and GitHub (all placeholders right now).
- `projects`: each project's `view` and `github` links are `"#"` placeholders. Replace them with real URLs. Set `github: null` to hide a GitHub button.
- `skills`, `about`, `journey`: copy for those sections.

Also update the `<title>` in `index.html`.

The four project previews are illustrative drawings built in code. To use real screenshots, replace the visual in `src/sections/Projects.jsx`.

## Structure

```
src/
  App.jsx                 page assembly, loader state
  index.css               design tokens, grain, effects
  data/content.js         all editable content
  lib/SmoothScroll.jsx    Lenis + GSAP ScrollTrigger bridge
  sections/               Hero, About, Expertise, Projects, Journey, Contact
  components/
    canvas/               NeuralNetwork (3D hero), ParticleField
    visuals/              project previews (workflow, dashboard, prediction, booking)
    ui/                   Header, SideRail, Loader, MaskText, Button, Tilt, ...
```

## Notes

- Fonts (Bricolage Grotesque, Geist) load from Google Fonts; the site falls back to system fonts offline.
- Respects `prefers-reduced-motion`: smooth scroll, loader, particles and animated reveals switch off.
- Cursor light is shown only on devices with a mouse.
