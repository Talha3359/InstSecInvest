# InstSecInvest.com

**Institutional Securities & Investment Platform**

A production-grade Next.js financial platform frontend featuring ETP listings, investment products, market analytics, and institutional-level user experience.

## Features

- 🏦 **Institutional Finance UI** - Premium, clean design for professional investors
- 🔐 **Secure Authentication** - SQLite-based user authentication with NextAuth
- 📊 **Mock Analytics** - Interactive charts and data visualizations
- 💼 **Investment Products** - ETP listings and detailed product pages
- 🎯 **User Dashboard** - Portfolio overview and performance tracking
- 💰 **Pricing Plans** - Tiered subscription options
- 🎨 **Modern Stack** - Next.js 14, TypeScript, Tailwind CSS

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Authentication:** NextAuth.js
- **Database:** SQLite (better-sqlite3)
- **Charts:** Recharts
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Initialize the database:

```bash
npm run db:push
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
instsecinvest/
├── src/
│   ├── app/              # Next.js app router pages
│   ├── components/       # Reusable React components
│   ├── lib/             # Utility functions and configs
│   └── types/           # TypeScript type definitions
├── public/              # Static assets
└── data/                # SQLite database
```

## Pages

- `/` - Home
- `/products` - Investment products overview
- `/etps` - ETP listings
- `/etps/[slug]` - ETP detail pages
- `/markets` - Market overview
- `/insights` - Market insights and analysis
- `/research` - Research reports
- `/pricing` - Pricing plans
- `/about` - About the platform
- `/contact` - Contact form
- `/login` - User login
- `/signup` - User registration
- `/dashboard` - User dashboard (protected)
- `/profile` - User profile (protected)

## Authentication

- Email/password authentication
- Bcrypt password hashing
- Session-based security
- Protected routes with middleware

## License

MIT

## Disclaimer

This platform uses mock data for demonstration purposes. No real financial transactions or live trading capabilities.
