# StarVoniq — Company Website

Official web application for **StarVoniq** (*Building Connected Technology*). StarVoniq connects software, data, AI, IoT, sensors, and embedded systems to deliver practical, scalable technology solutions from idea to deployment.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8 (`@vitejs/plugin-react`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router v7 (`react-router-dom`)
- **Icons:** Lucide React (`lucide-react`)
- **Linting:** Oxlint (`oxlint`)

## Pages & Routes

| Route | Page | Description |
| :--- | :--- | :--- |
| `/` | `HomePage` | Hero, key stats, services, production deployments showcase, value proposition, 7-step process, team, testimonials, and CTA |
| `/services` | `ServicesPage` | Detailed service capabilities and technology stack |
| `/portfolio` | `PortfolioPage` | Filterable project showcase with interactive detail modal |
| `/about` | `AboutPage` | Company overview, mission, and leadership team |
| `/blog` | `BlogPage` | Engineering insights and articles |
| `/contact` | `ContactPage` | Contact form, office details, and FAQs |
| `/privacy`, `/privacy-policy` | `PrivacyPolicyPage` | Privacy policy and BiasharaSmart account deletion instructions |

## Getting Started

### Prerequisites

- Node.js (LTS recommended) and `npm`

### Installation & Local Development

```bash
npm install
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check with `tsc -b` and create the production bundle in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run `oxlint` across the codebase |

## Project Structure

```text
├── public/
│   └── images/          # Brand assets, team photos, and project screenshots
├── src/
│   ├── components/      # Reusable UI sections, navbar, footer, and modals
│   ├── data/
│   │   └── siteData.ts  # Services, projects, team, process steps, blog posts, and FAQs
│   ├── pages/           # Route-level page components
│   ├── types/           # TypeScript interfaces
│   ├── App.tsx          # Router setup and global layout
│   └── main.tsx         # Application entry point
├── index.html           # HTML entry and font/meta configuration
├── vercel.json          # SPA rewrite rules for client-side routing on Vercel
└── vite.config.ts       # Vite + React + Tailwind configuration
```

## Updating Content

Most website content—including services, portfolio deployments (`projectsData`), team members, process steps, blog posts, and FAQs—is centralized in `src/data/siteData.ts`, with static image assets stored in `public/images/`.

## Deployment

The project builds to static files in `dist/` via `npm run build`. `vercel.json` includes a catch-all rewrite to `/index.html` so React Router paths work directly on page reload.
