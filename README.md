# RAMSN — Cinematic Portfolio

A dark cinematic portfolio website for a Video Editor & Motion Graphics Artist.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS v3**
- **Framer Motion v11**
- **Google Fonts** — Bebas Neue · Space Mono · Rajdhani

## Color Theme

| Token | Value | Usage |
|---|---|---|
| `bg` | `#050505` | Primary background |
| `bg-secondary` | `#0a0002` | Card / section background |
| `red-neon` | `#ff003c` | Primary accent, glows |
| `red-bright` | `#ff1a4d` | Secondary accent |
| `white` | `#f0e8e8` | Body text |

## Project Structure

```
ramsn-portfolio/
├── app/
│   ├── globals.css        # Base styles, CSS vars, glitch/scan keyframes
│   ├── layout.tsx         # Fonts, metadata, root layout
│   └── page.tsx           # Page composition
├── components/
│   ├── ui/
│   │   ├── Button.tsx     # Primary + outline variants
│   │   ├── Cursor.tsx     # Custom neon cursor (Framer Motion spring)
│   │   ├── Reveal.tsx     # Scroll-triggered reveal wrapper
│   │   └── SectionLabel.tsx
│   ├── layout/
│   │   ├── Navbar.tsx     # Sticky nav, scroll-aware bg
│   │   └── Footer.tsx
│   └── sections/
│       ├── HeroSection.tsx
│       ├── MarqueeStrip.tsx
│       ├── AboutSection.tsx
│       ├── WorkSection.tsx
│       ├── ServicesSection.tsx
│       ├── ProcessSection.tsx
│       ├── TestimonialsSection.tsx
│       └── ContactSection.tsx
├── lib/
│   └── utils.ts           # cn() helper, SITE_DATA constants
├── types/
│   └── index.ts           # Shared TypeScript interfaces
├── tailwind.config.ts
├── next.config.mjs
└── tsconfig.json
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:3000
```

## Customization

### Update personal info
Edit `lib/utils.ts` → `SITE_DATA` object:
```ts
export const SITE_DATA = {
  name: "Ramsn",
  email: "hello@ramsn.in",
  location: "India",
  // ...
};
```

### Add real project images
In `WorkSection.tsx`, replace the gradient backgrounds with Next.js `<Image>` components:
```tsx
import Image from "next/image";

// Inside WorkCard, replace the gradient div with:
<Image
  src="/projects/shadows-delta.jpg"
  alt="Shadows of the Delta"
  fill
  className="object-cover"
/>
```

### Replace placeholder portrait
In `AboutSection.tsx`, replace the avatar div with:
```tsx
import Image from "next/image";

<Image
  src="/portrait.jpg"
  alt="Ramsn"
  fill
  className="object-cover object-top"
/>
```

### Add video playback
Install a video player: `npm install react-player`

Then in `WorkSection.tsx`, add a modal state and render `<ReactPlayer>` on card click.

## Production Build

```bash
npm run build
npm start
```

## Deployment

Works out of the box on:
- **Vercel** — `vercel deploy`
- **Netlify** — connect GitHub repo
- **Self-hosted** — `npm run build && npm start`
