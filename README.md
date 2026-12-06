# Jaykant — Software & AI Portfolio

A modern, responsive personal portfolio built to showcase software development, backend, web, and AI engineering work.

## Live Portfolio

[Visit the portfolio](https://portfolio-ai-alpha-blue.vercel.app/)

## Overview

This portfolio presents Jaykant's services, selected projects, background, skills, and contact information in a polished single-page experience. The interface uses a dark visual theme, responsive layouts, smooth motion, and reusable React components.

## Features

- Fixed navigation with responsive mobile menu
- Hero section with clear project and contact calls to action
- Service offerings for web, backend, AI, automation, SaaS, and data solutions
- Featured project cards with descriptions, technologies, problems, solutions, and statuses
- About and skill sections
- Contact section with email and social links
- Responsive design for desktop, tablet, and mobile
- Scroll-based section navigation
- Animated UI elements and Lucide icons

## Tech Stack

- **React 19**
- **TypeScript**
- **Vite**
- **Tailwind CSS 4**
- **Motion** for animations
- **Lucide React** for icons
- **ESLint** for code quality

## Project Structure

```text
src/
├── components/
│   ├── common/       # Shared UI components
│   ├── home/         # Hero, About, Skills, and Contact sections
│   ├── layout/       # Navbar and Footer
│   ├── projects/     # Project section and project cards
│   └── services/     # Service section and service cards
├── data/             # Projects, services, and skills content
├── types/            # Shared TypeScript types
├── App.tsx           # Main application layout
├── App.css           # Application styles
├── index.css         # Global styles
└── main.tsx          # React entry point
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
npm install
```

### Development

Start the local development server:

```bash
npm run dev
```

Open the URL shown by Vite in your browser.

### Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Lint

Run ESLint:

```bash
npm run lint
```

## Customization

Portfolio content is stored in modular data files:

- `src/data/projects.ts` — project titles, descriptions, technologies, and statuses
- `src/data/services.ts` — offered services and capabilities
- `src/data/skills.ts` — skill categories and technologies

Page layout and section content can be updated in `src/components/`.

Before deployment, replace the placeholder values in `src/components/home/Contact.tsx` with your actual email address and social profile URLs.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## License

This project is for personal portfolio use.