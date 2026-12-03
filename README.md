# Syed Aman Mirzanullah — Developer Portfolio

A modern, interactive 3D developer portfolio built with **React**, **Vite**, **Framer Motion**, and **React Three Fiber (Three.js)** using a **Tech Slate & Cobalt** design system (Dark Mode default with persistent Light/Dark theme switching).

## Technology Stack

- **Frontend:** React 18, Vite 5, Framer Motion, Lucide React
- **3D & Motion:** Three.js, `@react-three/fiber` (lazy-loaded with mobile & `prefers-reduced-motion` fallbacks)
- **Typography:** Space Grotesk (Headings), Inter (Body & Navigation), JetBrains Mono (Technical Labels)
- **Integrations:** GitHub REST API (live repository sync), Web3Forms / Formspree / `mailto:` fallback for Contact

## Architecture

```text
src/
├── components/
│   ├── three/              # Lazy-loaded React Three Fiber 3D scenes (HeroOrbScene, AmbientScene)
│   ├── WelcomeScreen.jsx   # Cinematic first-visit introduction
│   ├── Navbar.jsx          # Floating glass navigation + mobile drawer + theme toggle
│   ├── Hero.jsx            # 3D Hero with portrait, metallic rings & verified stats
│   ├── About.jsx           # Editorial profile & academic snapshot
│   ├── Skills.jsx          # Interactive technology ecosystem & inspector
│   ├── Projects.jsx        # Featured projects + Godavari Pickles & NovaMart showcases
│   ├── GitHubProjects.jsx  # Live GitHub repository sync with skeleton loading
│   ├── FreelanceProjects.jsx # Concept project presentations
│   ├── Education.jsx       # Academic timeline & achievements
│   ├── Experience.jsx      # Verified internships & leadership timeline
│   ├── Certifications.jsx  # Certifications & recognitions
│   ├── Resume.jsx          # Resume preview & download
│   ├── Contact.jsx         # Validated contact form & direct links
│   ├── CommandPalette.jsx  # Ctrl+K / Cmd+K developer command palette
│   └── CustomCursor.jsx    # Desktop-only contextual cursor
├── context/                # ToastContext for action feedback
├── data/                   # portfolioData.js (centralized verified portfolio data)
├── hooks/                  # useGitHubProjects.js
└── services/               # github.js, emailService.js
```

## Installation

```bash
npm install
npm run dev
```

## Environment Variables (Optional Contact Providers)

Create a `.env` file in the root directory if you want to enable direct form submission via Web3Forms or Formspree (otherwise the form falls back to a pre-filled `mailto:` link):

```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
VITE_FORMSPREE_ID=your_formspree_form_id
```

## Production Build

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` directory to Vercel, Netlify, or GitHub Pages.
