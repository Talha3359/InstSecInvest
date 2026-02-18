# Getting Started with InstSecInvest

## Quick Start

### 1. Install Dependencies (if not already done)

```bash
npm install
```

### 2. Initialize the Database

```bash
npm run db:push
```

This will create a SQLite database with the default admin user.

### 3. Start the Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## Project Structure

```
instsecinvest/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (auth)/            # Authentication pages
│   │   ├── api/               # API routes
│   │   ├── dashboard/         # Protected dashboard
│   │   ├── profile/           # User profile
│   │   ├── etps/              # ETP listings and details
│   │   ├── products/          # Products page
│   │   ├── markets/           # Markets page
│   │   ├── insights/          # Insights page
│   │   ├── research/          # Research page
│   │   ├── pricing/           # Pricing page
│   │   ├── about/             # About page
│   │   ├── contact/           # Contact page
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── components/            # Reusable components
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── lib/                   # Utilities and configurations
│   │   ├── auth.ts           # NextAuth configuration
│   │   ├── db.ts             # Database utilities
│   │   ├── utils.ts          # Helper functions
│   │   └── data/             # Mock data
│   │       ├── etps.ts
│   │       └── market-data.ts
│   ├── types/                 # TypeScript type definitions
│   └── middleware.ts          # Next.js middleware for auth
├── scripts/
│   └── init-db.ts            # Database initialization script
├── public/                    # Static assets
├── data/                      # SQLite database (created after db:push)
└── Configuration files
```

## Available Pages

### Public Pages
- **/** - Home page with hero, features, and CTAs
- **/products** - Investment products overview
- **/etps** - ETP listings with filtering
- **/etps/[slug]** - Individual ETP detail pages
- **/markets** - Market overview and indices
- **/insights** - Market insights and articles
- **/research** - Research reports
- **/pricing** - Pricing plans
- **/about** - About the platform
- **/contact** - Contact form

### Authentication Pages
- **/login** - User login
- **/signup** - User registration
- **/forgot-password** - Password reset (UI only)

### Protected Pages (Require Login)
- **/dashboard** - User dashboard with portfolio overview
- **/profile** - User profile and settings

## Features

### ✅ Implemented
- Complete Next.js 14 setup with App Router
- TypeScript throughout
- Tailwind CSS styling
- SQLite database with better-sqlite3
- NextAuth.js authentication
- Protected routes with middleware
- Responsive design
- SEO optimization (sitemap, robots.txt, metadata)
- Mock data for ETPs and market information
- User dashboard with portfolio stats
- Professional institutional design

### 🎨 Design Elements
- Institutional color scheme (blue, slate)
- Clean, premium UI
- Smooth transitions
- Mobile-responsive layout
- Professional typography
- Card-based layouts
- Data tables and charts (visual only)

## Authentication

The platform uses NextAuth.js with credentials provider and SQLite database.

**Create New Account:**
- Navigate to `/signup`
- Fill in name, email, and password
- Passwords are hashed with bcrypt

**Protected Routes:**
- Dashboard and Profile pages require authentication
- Middleware redirects unauthenticated users to login

## Database

The SQLite database includes:

**Tables:**
- `users` - User accounts
- `sessions` - User sessions (for NextAuth)
- `saved_products` - User saved products (future feature)

## Mock Data

All investment data is mocked and includes:
- 6 sample ETPs across different categories
- Market indices with simulated prices
- Insights articles
- Research reports
- Portfolio statistics (in dashboard)

## Environment Variables

Required in `.env.local`:
```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-change-this-in-production
DATABASE_URL=./data/instsecinvest.db
```

## Development Tips

1. **Adding New Pages:** Create under `src/app/[page-name]/page.tsx`
2. **Adding Components:** Place in `src/components/`
3. **Mock Data:** Add to `src/lib/data/`
4. **Styling:** Use Tailwind classes, global styles in `globals.css`
5. **Protected Routes:** Add to middleware matcher in `src/middleware.ts`

## Production Deployment

### Build the Application
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Before Deploying
- Update `NEXTAUTH_SECRET` with a secure random string
- Update `NEXTAUTH_URL` to your production domain
- Consider using a more robust database for production
- Review and update SEO metadata
- Add real images and assets
- Configure proper error handling
- Set up monitoring and analytics

## Tech Stack Summary

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** SQLite (better-sqlite3)
- **Authentication:** NextAuth.js
- **Icons:** Lucide React
- **Utilities:** clsx, tailwind-merge, zod, bcryptjs

## Support

For questions or issues, refer to:
- Next.js Documentation: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- NextAuth.js: https://next-auth.js.org

## License

MIT

## Disclaimer

This platform uses mock data for demonstration purposes. No real financial transactions or live market data.
