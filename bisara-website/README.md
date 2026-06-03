# Bisara & Co. Advocates Website

A static Next.js website for Bisara & Co. Advocates — a Jakarta advocacy firm.

## Features

- **Static Export**: Generates static HTML files for easy deployment
- **Centralized Content**: All text/content is in `content.json` for easy editing
- **Liquid Glass Design System**: Elegant dark/light theme with glassmorphism effects
- **Responsive**: Mobile-first responsive design
- **Video Hero**: Mux video background with HLS support
- **Theme Toggle**: Dark/light mode with persistence
- **Animated Reveals**: Scroll-triggered animations with reduced-motion support
- **Animated Counters**: Statistics with counting animation

## Project Structure

```
bisara-website/
├── app/                      # Next.js App Router
│   ├── components/           # Reusable components
│   │   ├── Icons.tsx         # SVG icons
│   │   ├── Nav.tsx           # Navigation bar
│   │   ├── Footer.tsx        # Footer
│   │   ├── Hero.tsx          # Hero section with video
│   │   ├── Reveal.tsx        # Scroll reveal animation wrapper
│   │   ├── Counter.tsx       # Animated counter
│   │   ├── PageHead.tsx      # Page header component
│   │   ├── StatsBand.tsx     # Statistics band
│   │   ├── CtaBand.tsx       # Call-to-action band
│   │   ├── Intro.tsx         # Home intro section
│   │   ├── PracticeTeaser.tsx # Practice areas teaser
│   │   ├── hooks.ts          # Custom React hooks
│   │   └── types.ts          # TypeScript types
│   ├── firm/                 # Firm (About) page
│   ├── practice/             # Practice areas page
│   ├── counsel/              # Team/Counsel page
│   ├── contact/              # Contact page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── content.json              # Centralized content file ⭐
├── next.config.js            # Next.js config (static export)
├── package.json
├── tsconfig.json
└── README.md
```

## Centralized Content Editing

All website content is stored in **`content.json`**. To edit text on the website, simply modify this file:

### Key sections in content.json:

- **`firm`**: Company info (name, address, phone, email, hours)
- **`nav`**: Navigation menu items
- **`hero`**: Home page hero section
- **`intro`**: Home page intro statement
- **`stats`**: Statistics numbers
- **`practice`**: Practice areas (6 disciplines)
- **`why`**: Why choose us commitments
- **`team`**: Team members
- **`ctaBand`**: Call-to-action section
- **`footer`**: Footer content
- **`firmPage`**: Firm/About page content
- **`practicePage`**: Practice page content
- **`counselPage`**: Counsel/Team page content
- **`contactPage`**: Contact page content including form

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd bisara-website

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
# Build static site
npm run build

# The static files will be in the `dist/` directory
```

## Deployment

The site is configured for static export. After building:

1. The `dist/` folder contains all static files
2. Deploy to any static hosting service:
   - Vercel
   - Netlify
   - GitHub Pages
   - AWS S3
   - Any web server

## Design System

### Colors (Dark mode default)
- Background: Deep slate (`oklch(0.165 0.018 268)`)
- Accent: Indigo-blue (`oklch(0.70 0.12 264)`)
- Text: Near-white (`oklch(0.965 0.005 270)`)

### Typography
- Headings: Spectral (serif)
- Body: Plus Jakarta Sans (sans-serif)

### Glass Effect
- Backdrop blur: 22px
- Saturation: 165%
- Semi-transparent backgrounds with specular highlights

## Browser Support

- Chrome/Edge 88+
- Firefox 78+
- Safari 14+
- iOS Safari 14+
- Chrome Android 88+

## License

© Bisara & Co. Advocates. All rights reserved.
