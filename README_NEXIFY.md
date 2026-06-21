# Nexify — Production-Ready Digital Agency Platform

A full-stack Next.js 14+ SaaS platform for digital agencies with admin CMS, lead management, and analytics.

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account (free)
- Resend account for email (optional)
- Upstash Redis for rate limiting (optional)

### 1. Environment Setup

Copy and fill in your credentials in `.env.local`:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Email
RESEND_API_KEY=your_resend_key
CONTACT_NOTIFICATION_EMAIL=admin@yourcompany.com

# Rate Limiting (Optional)
UPSTASH_REDIS_REST_URL=your_redis_url
UPSTASH_REDIS_REST_TOKEN=your_redis_token

# Admin
ADMIN_EMAIL=your@email.com

# Site
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 2. Supabase Setup

1. Create a new Supabase project
2. Go to SQL Editor
3. Run the SQL migration from `supabase_schema.sql`
4. Create an admin user:
   - Go to Authentication → Users
   - Click "Create new user"
   - Set email and password
   - Confirm the user

### 3. Local Development

```bash
npm install
npm run dev
```

Visit:
- **Public site**: http://localhost:3000
- **Admin**: http://localhost:3000/admin
- **Login**: http://localhost:3000/admin/login

### 4. Production Deployment

#### Vercel (Recommended)

1. Push code to GitHub
2. Connect repo to Vercel
3. Add environment variables in Vercel project settings
4. Deploy automatically on push

```bash
# Or manually deploy
npx vercel deploy --prod
```

#### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Project Structure

```
nexify/
├── app/
│   ├── (public)/           # Public website
│   ├── (admin)/            # Admin dashboard
│   ├── api/                # API routes
│   └── layout.tsx          # Root layout
├── components/
│   ├── ui/                 # Reusable components
│   ├── public/             # Public website components
│   └── admin/              # Admin components
├── lib/
│   ├── supabase/           # Database clients
│   ├── validations/        # Zod schemas
│   └── constants.ts        # App constants
├── public/                 # Static assets
└── supabase_schema.sql     # Database schema
```

## Key Features

### Public Website
- ✅ Responsive design (mobile-first)
- ✅ Hero section with CTAs
- ✅ Services showcase
- ✅ Portfolio/Projects
- ✅ Pricing plans
- ✅ Testimonials carousel
- ✅ Contact form (with validation & anti-spam)
- ✅ WhatsApp integration
- ✅ Newsletter signup ready
- ✅ SEO optimized

### Admin Dashboard
- ✅ Secure authentication (Supabase Auth)
- ✅ Lead management (view, filter, export, update status)
- ✅ Services CRUD
- ✅ Portfolio management (with image upload)
- ✅ Pricing plans editor
- ✅ Testimonials management
- ✅ Site settings (WhatsApp number, email, etc.)
- ✅ Analytics dashboard (visitors, conversions, device breakdown)
- ✅ Blog system (future-ready)
- ✅ CSV export functionality

### Backend
- ✅ Supabase PostgreSQL database
- ✅ Row-Level Security (RLS) enabled
- ✅ RESTful API routes
- ✅ Server Actions for mutations
- ✅ Rate limiting (anti-spam on contact form)
- ✅ Page view tracking
- ✅ Dynamic sitemap
- ✅ Robots.txt

## Database Schema

### Tables
- `services` - Service offerings
- `portfolio_items` - Project showcase
- `pricing_plans` - Pricing tiers
- `testimonials` - Client reviews
- `leads` - Contact form submissions
- `site_settings` - App configuration
- `page_views` - Analytics tracking
- `blog_posts` - Blog articles (future)

All tables include RLS policies for security.

## API Routes

### Content APIs
- `GET /api/content/services` - Fetch active services
- `GET /api/content/portfolio?category=all` - Fetch portfolio items
- `GET /api/content/pricing` - Fetch pricing plans
- `GET /api/content/testimonials` - Fetch testimonials
- `GET /api/content/settings` - Fetch site settings

### Form & Analytics
- `POST /api/contact` - Submit contact form
- `POST /api/analytics/pageview` - Track page views

### Utilities
- `GET /sitemap.xml` - Dynamic sitemap
- `GET /robots.txt` - SEO robots file

## Security Features

- ✅ Supabase RLS policies
- ✅ Admin authentication middleware
- ✅ Honeypot field on contact form
- ✅ Input validation with Zod
- ✅ Rate limiting on form submissions
- ✅ Server Actions (CSRF protected)
- ✅ Environment variable validation
- ✅ No sensitive data in client bundle

## Performance Optimization

- ✅ Next.js Image Optimization
- ✅ Dynamic imports for heavy components
- ✅ Font `font-display: swap` strategy
- ✅ Turbopack for fast builds
- ✅ Compression and minification
- ✅ Bundle analysis ready

### Performance Targets
- Lighthouse: ≥ 90
- LCP: < 2.5s
- CLS: < 0.1
- FID: < 100ms
- JS Bundle: < 200KB gzipped

## Configuration

### Tailwind Theme
Brand colors defined in `tailwind.config.ts`:
- Background: `#0A0A0B`
- Surface: `#111113`
- Accent: `#00D4AA` (neon teal)
- Text Primary: `#F0F0F5`
- Text Muted: `#8A8A9A`

### Fonts
- Display: Space Grotesk
- Body: Inter
- Mono: JetBrains Mono

## Future Features Ready

The architecture supports these features without major refactoring:
- Online payments (`orders` table schema ready)
- Client dashboard (routes reserved)
- Appointment booking (`bookings` table schema)
- AI chatbot integration
- Multi-language support
- Team collaboration

## Troubleshooting

### Build Issues
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Database Connection
- Verify Supabase credentials in `.env.local`
- Check Supabase project is active
- Ensure RLS policies are correctly set

### Email Not Sending
- Add Resend API key if needed
- Check `CONTACT_NOTIFICATION_EMAIL` is set
- Verify email address is correct

### Admin Login Not Working
- Ensure user is created in Supabase Auth
- Check user status is "Confirmed"
- Clear browser cookies and try again

## Deployment Checklist

- [ ] Run SQL migrations in Supabase
- [ ] Create admin user in Supabase Auth
- [ ] Set all environment variables
- [ ] Test contact form submission
- [ ] Verify admin login
- [ ] Test lead export
- [ ] Check mobile responsiveness
- [ ] Verify WhatsApp link works
- [ ] Test analytics tracking
- [ ] Check SEO (meta tags, sitemap, robots.txt)
- [ ] Run Lighthouse audit
- [ ] Enable HTTPS/SSL
- [ ] Set up custom domain
- [ ] Configure analytics
- [ ] Set up monitoring/errors (Sentry recommended)

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v3 |
| Animations | Framer Motion |
| Forms | React Hook Form + Zod |
| State | Zustand + React Query |
| Database | Supabase PostgreSQL |
| Auth | Supabase Auth |
| Email | Resend |
| Rate Limiting | Upstash Redis |
| Deployment | Vercel |

## Support & Maintenance

- TypeScript strict mode enforced
- ESLint configured
- Pre-commit hooks ready (add husky if needed)
- Conventional commits recommended
- Detailed API documentation in code

## License

Built as a complete digital agency platform template.

## Next Steps

1. ✅ Set up Supabase project
2. ✅ Run SQL migrations
3. ✅ Configure environment variables
4. ✅ Create admin account
5. ✅ Add content (services, portfolio, pricing)
6. ✅ Customize branding/content
7. ✅ Set up domain
8. ✅ Deploy to production
9. ✅ Monitor analytics
10. ✅ Iterate based on metrics

---

**For detailed implementation guide, see IMPLEMENTATION.md**
