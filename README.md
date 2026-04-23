# Satnam Singh — Portfolio

Personal portfolio built in the **Noir Editorial** style. Entered in the *Best Portfolio of 2026* competition.

Live: [satnam.dev](https://satnam.dev) <!-- update with your actual URL -->

---

## Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 14 (App Router, TypeScript) |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Fonts | Cormorant Garamond · IBM Plex Mono |

---

## Local Setup

**Requirements:** Node.js 18+

```bash
# 1. Clone
git clone git@github.com:ProbotisOP/portfolio.git
cd portfolio

# 2. Install
npm install

# 3. Dev server
npm run dev
# → http://localhost:3000

# 4. Production build
npm run build
npm start
```

---

## Deploy to Vercel (recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy (follow prompts)
vercel

# Production deploy
vercel --prod
```

Or connect the GitHub repo to [vercel.com](https://vercel.com) for automatic deploys on push.

---

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css      # Design tokens, typography, grain texture
│   ├── layout.tsx       # Root layout + metadata
│   └── page.tsx         # Page composition
├── components/
│   ├── Navigation.tsx   # Fixed nav, issue strip, mobile overlay
│   ├── Hero.tsx         # Parallax name, stats, CTA, marquee
│   ├── About.tsx        # Drop cap, pull quote, stat column
│   ├── Experience.tsx   # Article-style job entries
│   ├── Skills.tsx       # Animated progress bars
│   ├── Projects.tsx     # Accordion project list
│   ├── Achievements.tsx # HoF, certifications, book, education
│   ├── Contact.tsx      # Email headline, links, contact form
│   ├── Footer.tsx       # Slow marquee, social links
│   ├── CustomCursor.tsx # Spring-physics cursor (desktop only)
│   └── ScrollProgress.tsx # Red scroll indicator
├── public/
├── tailwind.config.ts
└── package.json
```

---

## Design System

- **Background:** `#F2EDE4` (warm cream)
- **Text:** `#0D0D0B` (near-black)
- **Accent:** `#C41E1E` (red — only accent color used)
- **Muted:** `#7A6E61` (warm tan)
- **Serif:** Cormorant Garamond — headlines, pull quotes, stats
- **Mono:** IBM Plex Mono — bylines, tags, labels, captions

Newspaper vocabulary: section markers (`No. 01–06`), thick rules, drop caps, pull quotes, classified boxes, issue strip.

---

## Contact

- Email: [sohalsatnam792@gmail.com](mailto:sohalsatnam792@gmail.com)
- LinkedIn: [linkedin.com/in/satnams](https://www.linkedin.com/in/satnams/)
- GitHub: [github.com/ProbotisOP](https://github.com/ProbotisOP)
