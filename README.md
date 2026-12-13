# The Summer of Seventeen — Official Author Website

A cinematic, single-page author website for *The Summer of Seventeen* by **Vedant Baviskar** (ISBN-13: `979-8144760607`).

## Tech Stack
- **Next.js 16 (App Router)** + TypeScript + Tailwind CSS v4
- **GSAP + ScrollTrigger** & **Lenis** for scroll choreography and smooth scrolling
- **Framer Motion** for interactive UI micro-interactions and physics-based note dragging
- **Three.js / React Three Fiber / drei** (lazy-loaded) for golden dust particles and the 3D paperback

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build & Vercel Deployment

```bash
npm run build
npm run start
```

Deploy directly to Vercel by importing this repository (zero extra environment variables required). Update `SITE_URL` in `src/app/layout.tsx`, `src/app/sitemap.ts`, and `src/app/robots.ts` to your custom domain when live.

## TODO Placeholders to Replace
- `src/components/sections/ThreeAmKnock.tsx`: Replace the placeholder 3 a.m. quote and chapter label.
- `src/components/sections/CharacterGallery.tsx`: Replace `TODO` character names, descriptions, and teasers.
- `src/components/sections/SampleReader.tsx`: Replace the 3 placeholder spreads with real excerpts.
- `src/components/sections/VeerPlaylist.tsx`: Add your Spotify playlist embed URL.
- `src/components/sections/ReaderReviews.tsx`: Replace placeholder reviews with real reader quotes.
- `src/components/sections/AboutAuthor.tsx`: Add `/public/author.jpg`, author bio, and social handles.
- `src/components/sections/FinalDoorCTA.tsx`: Update footer social links and connect newsletter form to your email provider.
