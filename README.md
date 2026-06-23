# 3D Environment Artist Portfolio

A modern, dark-themed portfolio website built for a 3D Environment Artist in the game industry.

## Tech Stack

- **Next.js 16** — App Router
- **TypeScript**
- **Tailwind CSS v4**

## Pages

| Route | Description |
|-------|-------------|
| `/` | Hero, featured projects, skills overview |
| `/projects` | Full project grid with cards and descriptions |
| `/about` | Bio, software proficiency bars, work experience |
| `/contact` | Email, ArtStation, and GitHub links |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

Edit `src/data/portfolio.ts` to update:

- Artist name, title, and tagline
- Project listings and tags
- Skills and experience
- Contact links (email, ArtStation, GitHub)

Replace gradient thumbnail placeholders with real project images by adding files to `public/` and updating the `ProjectCard` component to use `next/image`.

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```
