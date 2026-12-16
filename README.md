# Omkar Halpatrao — Portfolio

A single-page portfolio highlighting my work across data analytics, business analytics, and software development. It brings together selected projects, skills, education, credentials, achievements, and professional contact links.

![Portfolio social preview](public/branding/social-preview.png)

## Features

- Responsive single-page layout with anchor navigation and legacy route redirects.
- GSAP and ScrollTrigger hero and scroll reveals, with reduced-motion support.
- A custom Canvas Data Landscape background; speed and intensity are configured in `src/data/dataLandscape.ts`.
- Centralized profile, project, skills, education, certification, achievement, and site data.
- Project screenshot galleries, repository links, and expandable STAR case studies.
- Accessible image fallbacks, external links, and contact actions.

## Built with

React 18, TypeScript, Vite, GSAP, Lucide React, and CSS. Vitest and Testing Library cover the application and key components.

## Run locally

Use a supported Node.js release (`^20.19`, `^22.12`, or `>=24`) and npm.

```bash
npm install
npm run dev

```

## Project checks

```bash
npm test
npm run typecheck
npm run build
npm run preview
```

`npm run build` also performs TypeScript project checks. `npm run lint` is not configured in this repository.

## Project structure

```text
public/                 Public portrait, branding, and project screenshots
src/app/                Application composition and route compatibility
src/components/         Shared, navigation, background, project, and credential UI
src/data/                Central portfolio content, configuration, and data tests
src/layouts/             Shared page shell and section-anchor handling
src/pages/               Single-page portfolio
src/styles/              Design tokens, global styles, and Tailwind entry
src/test/                Vitest setup
src/types/               Shared TypeScript types
```

## Update portfolio content

- Edit `src/data/profile.ts` for the public profile and portrait path.
- Edit `src/data/projects.ts` for project text, screenshots, STAR notes, and repository links; `src/data/site.ts` chooses featured projects.
- Edit the corresponding files in `src/data/` for skills, education, certifications, achievements, contact, and animation settings.
- Place approved, public images in the matching `public/` subfolder and update their root-relative paths in the data record. See [`public/README.md`](public/README.md) for asset conventions.

Anything in `public/` is publicly downloadable. Do not add private resumes, identity documents, confidential datasets, credentials, or other people's personal information.

## Deployment

This project includes Netlify and Vercel single-page rewrite configuration. Import the repository into either platform and use the standard Vite settings: build command `npm run build`, output directory `dist`. No live deployment URL is configured yet.

## Contact

- GitHub: [omkarhalpatrao45](https://github.com/omkarhalpatrao45)
- LinkedIn: [Omkar Halpatrao](https://www.linkedin.com/in/omkar-halpatrao-55968b26b/)
- Email: [omkarhalpatrao001@gmail.com](mailto:omkarhalpatrao001@gmail.com)

Suggested GitHub repository name: **omkar-portfolio**.

Suggested repository description: “Personal portfolio showcasing my projects, skills and achievements across Data Analytics, Business Analytics and Software Development. Built with React, TypeScript and custom scroll-driven animations.”

Suggested topics: `portfolio`, `react`, `typescript`, `vite`, `gsap`, `data-analytics`, `business-analytics`, `software-development`, `canvas-animation`, `responsive-design`.
