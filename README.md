# Legal Work Platform — Hero Section

A pixel-perfect Next.js 14 implementation of the "Floating Hero Section" assignment.

## Tech Stack
- **Next.js 14** (App Router)
- **Tailwind CSS** (arbitrary values, dark mode via `class`)
- **Framer Motion** (floating animations, entrance transitions)
- **Lucide React** (icons)
- **Plus Jakarta Sans** (Google Fonts)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/
  layout.js         # Root layout with font import
  page.js           # Main page
  globals.css       # Tailwind base + Google Font import

components/
  FloatingCard.js   # Reusable pill card (color, rotation, icon, label props)
  PortalCard.js     # Unique portal notification card variant
  HeroSection.js    # Full hero section assembling all cards
  DarkModeToggle.js # Sun/Moon toggle with localStorage persistence
```

## FloatingCard Props

| Prop      | Type     | Description                        |
|-----------|----------|------------------------------------|
| color     | string   | `'blue'` \| `'orange'` \| `'dark'` |
| rotation  | number   | Rotation angle in degrees          |
| icon      | ReactNode| Lucide icon or any SVG node        |
| label     | string   | Text label on the pill             |
| delay     | number   | Framer Motion entrance delay (s)   |
| className | string   | Tailwind positioning classes       |

## Features
- ✅ Responsive (floating elements hidden on mobile, pills shown as flat chips)
- ✅ Dark mode support (toggle button + localStorage)
- ✅ Framer Motion floating animations with staggered delays
- ✅ Entrance fade-in transitions
- ✅ Hover scale effects
- ✅ Reusable `FloatingCard` component with color/rotation/icon props
- ✅ `PortalCard` variant with avatar, message, and metadata
