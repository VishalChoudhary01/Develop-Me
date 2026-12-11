<div align="center">
  <img src="public/logo-mark.svg" width="76" height="76" alt="DEVLOP.ME logo mark" />
  <h1>DEVLOP.ME</h1>
  <p><strong>Creative web development · Thoughtful interfaces · Motion-led experiences</strong></p>
  <p><a href="https://develop-7a58oq36g-vishal-kumar-choudharys-projects.vercel.app/">Live website</a> · <a href="https://github.com/VishalChoudhary01/Develop-Me">Source code</a></p>
</div>

---

## About

**DEVLOP.ME** is an interactive developer portfolio exploring expressive typography, responsive interface design, and purposeful motion. It brings together an introduction, skills carousel, physics-based technology badge composition, work process, contact area, and animated footer.

The visual identity pairs a light editorial canvas with deep black typography and electric-lime accents. The implementation emphasizes reusable React components, shared design tokens, and distinct interaction patterns across screen sizes.

## Experience

- **Branded introduction** — custom logo mark, initial loader, hero reveal, and highlighted text.
- **Responsive navigation** — desktop navigation with a liquid-style active indicator and a compact mobile menu.
- **Skills carousel** — responsive card geometry, animated transitions, and previous/next controls.
- **Physics-based technology badges** — Matter.js bodies, collisions, and a dynamic badge composition in the About section.
- **Viewport-aware highlights** — Motion-powered `Mark` component reveals highlighted words as they enter view.
- **Work process cards** — animated active state and responsive tilt.
- **Scroll experience** — Lenis smooth scrolling, segmented desktop progress, draggable desktop scroll rail, and a section-aware mobile progress indicator.
- **Contact and footer** — responsive contact layout and a scroll-driven footer entrance.

> The contact form currently has a presentation-level submit handler. It does not send messages to a backend or email service.

## Interface previews

**[Open the live DEVLOP.ME website](https://develop-7a58oq36g-vishal-kumar-choudharys-projects.vercel.app/)**

Real desktop and mobile screenshots should be added under `docs/screenshots/` through a local Git workflow. Binary screenshot uploads are not available through the connected repository write operation used for this README update, so this document intentionally does not embed mock or fabricated screenshots.

Suggested capture set:

| Viewport | Sections |
|---|---|
| Desktop · 1440px | Home, Skills, About, Work Process, Contact, Footer |
| Mobile · 390px | Home, Skills, About, Work Process, Contact, Footer |
| Motion | Hero reveal, Matter.js badges, skills carousel, work process, mobile reading progress |

## Motion and interaction design

Motion is used to explain state and create continuity rather than animate every element indiscriminately.

| Area | Implementation | Role |
|---|---|---|
| Hero and highlighted words | Motion for React | Entrance and viewport-triggered reveal |
| Skills carousel | Motion for React | Card transitions and spring-driven movement |
| Technology badge composition | Matter.js | Physics simulation and collisions |
| Work process | Motion for React | Active card treatment and tilt |
| Scroll progress | Motion for React | Spring-based reading progress and scroll feedback |
| Smooth scrolling | Lenis | Consistent scroll behavior |
| Footer | Motion for React | Scroll-linked perspective and reveal |

Reduced-motion preferences are considered in motion components. Test individual interactions with keyboard, touch, and reduced-motion settings when extending the site.

## Technology

| Technology | Use |
|---|---|
| [React 19](https://react.dev/) | UI and component architecture |
| [Vite 8](https://vite.dev/) | Development server and production build |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility styling and theme tokens |
| [Motion](https://motion.dev/) | UI animation, scroll values, and transitions |
| [Matter.js](https://brm.io/matter-js/) | 2D physics simulation |
| [Lenis](https://lenis.darkroom.engineering/) | Smooth scrolling |
| [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) | Linting |

The project uses JavaScript with ES modules. TypeScript is not used for the application source.

## Project structure

```text
Develop-Me/
├── public/
│   ├── font/
│   │   ├── bw-gradual-demo-regular-font/
│   │   └── sporting-grotesque/
│   ├── icons/
│   ├── images/
│   │   └── background/
│   ├── favicon.svg
│   ├── icons.svg
│   └── logo-mark.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Container.jsx
│   │   │   ├── FluidButton.jsx
│   │   │   ├── FormButton.jsx
│   │   │   ├── InitialLoader.jsx
│   │   │   ├── Mark.jsx
│   │   │   ├── ScrollUi.jsx
│   │   │   └── SectionTitle.jsx
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   └── index.js
│   │   └── sections/
│   │       ├── ContactSection.jsx
│   │       ├── FeatureSection.jsx
│   │       ├── HeroSection.jsx
│   │       ├── SkillSection.jsx
│   │       └── WorkSection.jsx
│   ├── constants/
│   │   ├── footer.js
│   │   ├── navMenu.js
│   │   ├── skills.js
│   │   └── worksStep.js
│   ├── pages/
│   │   └── Portfolio.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

### Architecture at a glance

- `components/common/` contains reusable interface primitives and shared interaction components.
- `components/layout/` contains the site-wide header and footer.
- `components/sections/` contains the five main portfolio sections.
- `constants/` keeps navigation, skills, footer content, and work-process data separate from presentation.
- `pages/Portfolio.jsx` composes the sections into the portfolio page.
- `index.css` defines global styles, Tailwind theme, typography, and shared design tokens.
- `public/` holds static brand assets, fonts, icons, and background artwork.

## Design system

The design tokens live in `src/index.css` inside the Tailwind CSS 4 `@theme` configuration.

| Color role | Value |
|---|---|
| Ink / black | `#000000` |
| Paper / off-white | `#FDFFFB` |
| Lime brand | `#C7FF42` |
| Electric lime | `#B8FF00` |
| Dark surface | `#141414` |
| Mint accent | `#C9FBE6` |

Typography uses locally hosted Sporting Grotesque and Bw Gradual font files, with Roboto Flex loaded from Google Fonts in `index.html`. Shared responsive typography tokens cover section headings, card titles, body copy, and supporting text. Desktop display roles are separately defined in the theme.

## Getting started

### Requirements

- Node.js compatible with Vite 8 (Node.js 20.19+ or 22.12+ recommended).
- npm.

### Install

```bash
git clone https://github.com/VishalChoudhary01/Develop-Me.git
cd Develop-Me
npm install
```

### Run locally

```bash
npm run dev
```

Vite prints the local development URL in the terminal.

### Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Animation and performance notes

- Prefer the existing Motion and Matter.js patterns when extending interactions.
- Respect the user's reduced-motion preference when adding transitions.
- Keep physics engines, event listeners, observers, and animation loops scoped to component lifecycles and clean them up on unmount.
- Avoid unnecessary layout reads during scroll; prefer transforms or opacity for animation where suitable.
- Test interactive sections on touch devices as well as desktop pointers.

## Current scope and known limitations

- This repository is a frontend portfolio; no application backend is defined in the current project structure.
- The contact form submit handler currently prevents the browser's default submission and contains a TODO for a future integration. It is not a working message-delivery endpoint.
- Contact details and several social/navigation destinations are content values in constants and components. Verify and replace placeholders before treating them as production contact channels.
- The current build completes, but reports an unresolved `featured_gradient.svg` reference and a large-chunk advisory. These are worth reviewing.

## Development notes

Keep changes aligned with existing component boundaries and design tokens. When changing a shared visual primitive, check all sections, footer, and both mobile and desktop layouts to avoid inconsistent behavior.

---

<div align="center">
  <img src="public/logo-mark.svg" width="44" height="44" alt="DEVLOP.ME mark" />
  <p><strong>DEVLOP.ME</strong></p>
  <p>Designed with intent. Built with motion.</p>
  <a href="https://github.com/VishalChoudhary01/Develop-Me">Explore the repository</a>
</div>
