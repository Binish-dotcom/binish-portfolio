# Binish Fatima — Portfolio

Personal portfolio of **Binish Fatima**, Full Stack MERN Developer based in Lahore, Pakistan.

Built as a **multi-page React application** with **React Router**, **Vite**, **Tailwind CSS**,
and **Framer Motion**.

## Pages

| Route                | Description                                                        |
|-----------------------|---------------------------------------------------------------------|
| `/`                   | Hero, quick stats, "why hire me", featured projects, CTA           |
| `/about`              | Bio, workspace photo, skill highlights, stats                      |
| `/skills`             | Filterable tech-stack grid                                         |
| `/projects`           | All projects grid                                                  |
| `/projects/:id`       | Individual project case study (overview, API, DB schema, arch.)    |
| `/experience`         | Work experience & education                                        |
| `/playground`         | Interactive mock REST API tester                                   |
| `/resume`             | Printable CV page                                                   |
| `/contact`            | Working contact form (via FormSubmit)                              |

Features: animated route transitions, active-link highlighting, a scroll progress bar,
scroll-reveal animations, a rotating role headline in the hero, a timeline-style
Experience layout, per-skill icons with proficiency bars, a back-to-top button, and
next/previous navigation between project case studies.

## Getting started

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects the Vite framework (Build Command: `vite build`, Output Directory: `dist`).
4. This repo includes a `vercel.json` with a SPA rewrite rule, so client-side routes like
   `/about` or `/projects/easymart-multivendor` work correctly on direct visit and page refresh.
5. Click **Deploy**.

### Contact form setup (one-time step)

The contact form sends messages via FormSubmit to `binishf307@gmail.com`.
The **first** message sent after deployment triggers a one-time confirmation
email from FormSubmit — click the link inside it to activate the form. Every
submission after that is delivered straight to the inbox, no backend required.

## Project structure

```
src/
  components/   Shared UI: Navbar, Footer, Reveal, PageTransition, ScrollProgress, BackToTop
  pages/        One file per route
  hooks/        usePageTitle, useScrollToTop
  data/         projectsData.js — edit this to add/update projects
```

## Tech stack

React · React Router · Vite · Tailwind CSS · Framer Motion · lucide-react
