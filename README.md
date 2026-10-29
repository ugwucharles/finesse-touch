# Finesse Touch Catering - Website Foundation

## 1. Project Overview

Finesse Touch Catering is a premium Nigerian restaurant and catering service based in Dallas, Texas. This project provides a modern web application delivering an authentic culinary experience with digital ordering and catering services.

The platform is designed around the owner's existing Square workflow:
- The owner continues managing menu items, variations, prices, and orders exclusively through **Square**.
- No custom admin dashboard is built or required.
- All online orders will sync directly to Square with pickup as the fulfillment method.

> **Status Notice**: This project is currently in **Phase 1: Project Foundation & Technical Setup**. Online ordering, Square API connectivity, payment processing, catering enquiry forms, and public page designs belong to subsequent phases and are not yet implemented.

---

## 2. Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) 15 (App Router architecture)
- **Language**: [TypeScript](https://www.typescriptlang.org/) with `strict: true` enabled
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom brand color palette
- **Linting**: [ESLint](https://eslint.org/) (Next.js core-web-vitals configuration)
- **Package Manager**: `npm`
- **Deployment Platform**: [Vercel](https://vercel.com/)
- **Commerce & Payments Backend**: [Square API](https://developer.squareup.com/) (planned for subsequent phases)

### Brand Colors:
- **Burnt Orange**: `#CC4E00` (`brand.orange`)
- **Soft Peach**: `#F9C7B0` (`brand.peach`)
- **Deep Brown**: `#75371F` (`brand.brown`)
- **Black**: `#000000` (`brand.black`)

---

## 3. Prerequisites

- [Node.js](https://nodejs.org/) v18.18.0 or newer (tested on Node.js v24.x)
- [npm](https://www.npmjs.com/) v9 or newer
- [Git](https://git-scm.com/) installed

---

## 4. Installation Instructions

1. Clone or open the repository:
   ```bash
   cd "FINESSE TOUCH"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

---

## 5. Development Server Instructions

Start the local development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 6. Available Scripts

The following scripts are defined in `package.json`:

- `npm run dev` - Starts the development server at `http://localhost:3000`
- `npm run build` - Creates an optimized production build
- `npm run start` - Runs the built application in production mode
- `npm run lint` - Runs ESLint code style and quality checks
- `npm run typecheck` - Runs the TypeScript compiler (`tsc --noEmit`) to verify types

---

## 7. Environment Variable Setup

1. Copy the example environment template:
   ```bash
   cp .env.example .env.local
   ```
2. Configure the variables in `.env.local` for future integrations:
   - `SQUARE_APPLICATION_ID`: Square Developer App ID
   - `SQUARE_ACCESS_TOKEN`: Secret Square Access Token (**Server-side only**)
   - `SQUARE_LOCATION_ID`: Square Location ID for Finesse Touch Catering
   - `SQUARE_ENVIRONMENT`: `sandbox` for development, `production` for live transactions
   - `EMAIL_PROVIDER_API_KEY`: API key for catering enquiry alerts
   - `DATABASE_URL`: Connection string for catering submissions (if required)

> **Security Note**: Never commit `.env` or `.env.local` files to Git. Square access tokens and private secrets must never be prefixed with `NEXT_PUBLIC_` or exposed to client-side code.

---

## 8. Basic Project Structure

```
FINESSE TOUCH/
├── docs/
│   └── ARCHITECTURE_PLAN.md      # Future architecture & Square integration design
├── public/                       # Static public assets
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── globals.css           # Global CSS and Tailwind directives
│   │   ├── layout.tsx            # Root application layout
│   │   └── page.tsx              # Phase 1 project foundation placeholder
│   ├── components/               # Reusable presentation components
│   │   └── common/
│   │       └── BrandBadge.tsx    # Brand status badge component
│   ├── config/                   # Site metadata & brand configuration
│   │   └── site.ts               # Brand constants & navigation links
│   ├── lib/                      # Shared utility functions
│   │   └── utils.ts              # Class name and currency formatting helpers
│   ├── services/                 # Server-side external service adapters
│   │   └── square.ts             # Square configuration loader & service stubs
│   └── types/                    # Domain TypeScript type definitions
│       └── index.ts              # Square, Catering, and Catalog models
├── .env.example                  # Environment variable reference template
├── .gitignore                    # Git exclusion rules
├── eslint.config.mjs             # ESLint configuration
├── next.config.ts                # Next.js configuration
├── package.json                  # Dependencies and project scripts
├── postcss.config.mjs            # PostCSS configuration for Tailwind
├── README.md                     # Project documentation
├── tailwind.config.ts            # Tailwind CSS configuration with brand colors
└── tsconfig.json                 # TypeScript strict compiler configuration
```

---

## 9. Intended Deployment Platform

The application is targeted for deployment on **Vercel**:
- Automatic zero-configuration builds via Next.js.
- Serverless edge execution for API routes.
- Environment variables configured securely in the Vercel Project Dashboard.
- Custom domain connection with automatic HTTPS / SSL provisioning.

---

## 10. Current Project Status

- **Phase Completed**: Phase 1 — Project Foundation & Technical Setup.
- **Current State**:
  - Technical stack initialized and validated.
  - TypeScript strict mode verified with zero errors.
  - ESLint checks passing with zero errors.
  - Production build succeeding cleanly.
  - Architecture plan documented in `docs/ARCHITECTURE_PLAN.md`.
- **Pending Later Phases**:
  - Phase 2: Design System, Brand Guidelines & Core Layout.
  - Phase 3: Square Catalog Integration (Menu display, variations, modifiers).
  - Phase 4: Shopping Cart & Square Pickup Order/Payment Flow.
  - Phase 5: Catering Packages & Enquiry System.
  - Phase 6+: Informational Pages (About, Contact), Polish, SEO, and Vercel Launch.
