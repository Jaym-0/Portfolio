# Dhananjay Prajapati — Developer Portfolio

A responsive React + TypeScript portfolio built with Vite, Tailwind CSS, and GSAP. It uses a consistent night palette and a minimal header with the DUNE terminal launcher; a mobile hamburger menu also links directly to each section. Each portfolio section has its own route and is explored through DUNE; its folder commands ask for a second Enter before navigating. DUNE stays visible beside the introduction on the landing page, starts minimized on mobile, and opens as a dark terminal dialog on other pages. The landing page also has an animated ASCII koi pond: fish respond to pointer movement and can be fed with a click or tap on open water. The pond pauses when offscreen and respects reduced-motion settings. The site has no backend: the contact form validates locally and opens an email draft after an email address is configured.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local URL (usually `http://localhost:5173`).

## Build and preview

```bash
npm run build
npm run preview
```

The production site is written to `dist/`.

## Personalize the portfolio

- Edit `src/data/profile.ts` to add your email, GitHub, LinkedIn, résumé, LeetCode profile, spoken languages, education dates, and problem solving milestones.
- Edit `src/data/projects.ts` to update project descriptions, features, technologies, repository links, and demos.
- Edit `src/data/skills.ts` to update skill groups and current areas of exploration.
- Add a résumé file under `public/` and point `profile.resume` to its public URL, or set it to a hosted résumé link.

Empty profile and project links are shown as editable prompts and are not emitted as broken links. DUNE's `github`, `linkedin`, and `resume` commands open the configured URL when present and otherwise explain which value to add.

## DUNE

DUNE is a simulated portfolio directory navigator. It accepts only the predefined commands in `src/components/dune/commands.ts`; it never invokes a system shell or evaluates arbitrary code. Use `ls` to list section folders and `dir` to show the virtual portfolio tree. Type `cd projects` (or `cd"projects"`) to select a section; DUNE waits for a second, empty Enter before opening it. Use `cd ..` or `cd..` to return to Home with the same confirmation. `help` lists commands, including the configured `github`, `linkedin`, and `resume` actions. The terminal also supports `clear`, arrow-key history, folder Tab completion, and Escape to cancel a pending page change.

## ASCII koi pond

The animated pond is isolated in `src/components/pond/`. It renders fish, water wakes, ripples, and feeding pellets with a 2D canvas and ASCII glyphs. Click or tap open space on the landing page to feed the fish; links, controls, and portfolio copy remain interactive. It uses no additional package and does not send analytics or network requests.

The pages are available at `/`, `/about`, `/projects`, `/skills`, `/languages`, `/education`, `/dsa`, `/exploring`, and `/contact`. Use a host with SPA history fallback enabled so refreshing one of these routes serves `index.html`.

## Contact form

There is no server or email service in this project. After `profile.email` is configured, a valid form submission opens a prefilled `mailto:` draft in the visitor's email app. The form includes a hidden honeypot field and accessible validation and feedback states.

## Project structure

```text
src/
  components/
    dune/       DUNE terminal and command registry
    layout/     Responsive navbar and footer
    sections/   Portfolio sections
    ui/         Shared headings, icons, and social links
  data/         Editable portfolio content
    hooks/        Reduced motion hook
  lib/          Shared navigation behavior
  styles/       Tailwind layers and responsive design system
  types/        Shared TypeScript interfaces
```

GSAP and ScrollTrigger add short entrance reveals. They are skipped for users who prefer reduced motion. Browser Back and Forward work with the page routes.
