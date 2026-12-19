# EVORIQUE — Independent Web Design & Development Agency

> **"Built to leave a mark."**

Evorique is an independent web design and development agency creating distinctive websites, landing pages, and full-stack web applications for businesses, startups, and ambitious founders.

---

## ✦ Aesthetic & Creative Direction

**Minimalist, editorial, and typography-led craftsmanship.**

Inspired by the quiet sophistication of editorial print design and contemporary atelier studios:
- **Warm Paper Palette:** Warm Cream (`#F5F1E7`), Clean White (`#FFFFFF`), Deep Charcoal Ink (`#292622`), Warm Taupe (`#756F65`), and Delicate Borders (`#D8D1C5`).
- **Primary Serif Typography:** Cormorant Garamond across all headlines, body copy, navigation, buttons, and case studies, featuring tall ascenders, refined stroke contrast, and poetic italic emphasis.
- **Spacious & Calm Composition:** Generous whitespace, centered hero with understated calls to action, delicate hairline dividers, and an unhurried visual rhythm.
- **Authentic Engineering Grounding:** Case studies showcase real telemetry and algorithmic implementations (e.g. ASTERIA TESS light curve analysis) and clearly labeled exploratory concepts. Zero fake stats or fabricated client claims.

---

## ✦ Routes & Page Architecture

| Route | View | Description |
| :--- | :--- | :--- |
| **`/`** | **Agency Homepage** | Curated editorial hero, capability strip, featured work teasers, services overview, studio philosophy excerpt, and direct contact prompts. |
| **`/work`** | **Selected Work** | Full portfolio gallery showcasing ASTERIA, RainSonar, and Business Concept with technical tags, summaries, and links to case studies. |
| **`/work/:slug`** | **Case Studies** | Individual project monographs with technical telemetry, problem context, objectives, deliverables, and next-project navigation. |
| **`/services`** | **Services & Capabilities** | In-depth breakdown of the 3 core disciplines (*Websites & Landing Pages*, *Full-Stack Web Applications*, *Maintenance & Improvements*) with agreed deliverables and engineering principles. |
| **`/studio`** | **Studio Philosophy** | The Evorique studio creed, craft tenets, and principles of engineering (*"Good work speaks through the details"*). |
| **`/contact`** | **Start a Project** | Dedicated project intake portal with budget/timeline selectors, honeypot spam protection, validation, and direct email info. |
| **`/*`** | **404 Not Found** | Minimalist error state with recovery links back to the homepage or selected work. |

---

## ✦ Technology Stack

- **Framework:** [React 18](https://react.dev/) + [Vite 5](https://vitejs.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 3](https://tailwindcss.com/)
- **Routing:** [React Router DOM 6](https://reactrouter.com/)
- **Icons:** [Lucide React](https://lucide.dev/) (used with delicate stroke weights)
- **Typography:** Cormorant Garamond & Inter (loaded via Google Fonts)

---

## ✦ Centralized Brand Configuration

All studio information, navigation links, and the contact form endpoint are managed centrally in [`src/config/brand.ts`](file:///Users/deven/Desktop/EVORIQUE/src/config/brand.ts):

```typescript
export const BRAND = {
  name: 'EVORIQUE',
  tagline: 'Built to leave a mark.',
  philosophy: 'We build products that leave a mark.',
  email: 'contact@evorique.dev',
  navLinks: [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Studio', href: '#studio' },
    { label: 'Contact', href: '#contact' },
  ],
  form: {
    // Paste your Formspree, Web3Forms, or custom endpoint URL here
    endpoint: 'https://formspree.io/f/your_form_id',
    fallbackEmail: 'contact@evorique.dev',
    isDemoMode: false,
  },
  // ...
};
```

### Connecting the Contact Form
1. By default, the form runs with client-side verification and honest local feedback.
2. To connect a live email service, register a free form on [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com).
3. Insert your endpoint URL into `BRAND.form.endpoint` in `src/config/brand.ts`.
4. Submissions will automatically POST form payloads to that endpoint with zero additional code changes required.

---

## ✦ Local Development & Production Commands

### 1. Install dependencies
```bash
npm install
```

### 2. Start local development server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Type check & build for production
```bash
npm run build
```
Generates an optimized, minified static bundle in the `dist/` directory ready for deployment to Cloudflare Pages, Vercel, Netlify, or Firebase Hosting.

### 4. Preview production build locally
```bash
npm run preview
```
Open `http://localhost:4173` to preview the production build.
