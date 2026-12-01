# MetaEdge Creatives - Premium Agency Website

## Overview
A premium multi-page agency website for MetaEdge Creatives featuring modern design with Mehrun red (#C41E3A) color scheme, smooth animations, and responsive layout. The site showcases 8 core services: Web Development, Custom CRM, Mobile App Development, AI Automations, SEO and GEO, Digital Marketing, Graphic Design, and Video Editing. Company tagline: "Innovate, Create, Elevate". Contact: +1 (307) 310-7196, info@metaedgecreatives.com, 312 W 2nd St Unit #A8985 Casper, WY 82601.

## Project Architecture

### Frontend Structure
- **client/src/pages/Home.tsx** - Main homepage assembling all sections
- **client/src/components/**
  - Header.tsx - Glassmorphism navigation with scroll effects, service dropdown, about dropdown
  - Hero.tsx - Animated hero section with text reveals
  - Services.tsx - 8-service grid with hover effects (homepage component)
  - Stats.tsx - Animated counter statistics
  - About.tsx - Company values and achievements
  - TechStack.tsx - Infinite scrolling technology carousel
  - CTA.tsx - Call-to-action "Let's Connect" section
  - HomeTestimonials.tsx - Client testimonials section on homepage
  - CompanyLogos.tsx - Partner/company logos marquee section
  - Footer.tsx - Premium footer with social links
  - AnimatedCounter.tsx - Reusable animated number counter component

### Service Pages (client/src/pages/services/)
- WebDevelopment.tsx - /services/web-development
- CustomCRM.tsx - /services/custom-crm (NEW)
- MobileAppDevelopment.tsx - /services/mobile-app-development (NEW)
- CRMAutomation.tsx - /services/ai-automations (renamed, content updated)
- SEO.tsx - /services/seo-and-geo (renamed, content updated)
- DigitalMarketing.tsx - /services/digital-marketing
- GraphicDesign.tsx - /services/graphic-design
- VideoEditing.tsx - /services/video-editing
- Each service page includes a ServicePortfolio section showing related portfolio projects filtered by category

### Shared Components
- **client/src/components/ServicePortfolio.tsx** - Reusable component displaying portfolio projects filtered by category, used on all service detail pages

### Platform Pages
- **client/src/data/platforms.ts** - Comprehensive data file with ~50 platforms/tools (slugs, icons, descriptions, features, use cases, related services)
- **client/src/pages/PlatformPage.tsx** - Dynamic reusable page component rendering platform details based on URL slug
- Route: /platforms/:slug (e.g., /platforms/react, /platforms/nodejs, /platforms/shopify)
- All platform/tool icons across the site are clickable and link to their respective platform pages
- Clickable in: TechStack carousel, Hero section, CompanyLogos marquee, homepage Services, all service detail pages, Services overview page

### Portfolio Pages
- **client/src/data/portfolio.ts** - Data file with 15 project case studies (slug, title, category, summary, overview, features, techStack, highlights, deliverables)
- **client/src/pages/Portfolio.tsx** - Main portfolio listing page with category filtering at /portfolio
- **client/src/pages/PortfolioProject.tsx** - Dynamic project detail page at /portfolio/:slug
- Categories: Web Development, E-Commerce, Marketing, Automation, AI & Automation, Social Media
- Projects: Custom CRM, Shopify Stores, WordPress eCommerce, Figma to WordPress, Donation Websites, GHL Landing Pages, N8N/Zapier Automations, AI Calling System, Website Migrations, Social Media (Music Artist), Wix Websites, ClickFunnels, Portfolio Websites, Pet Donation Websites, eCommerce Solutions

### Other Pages
- About.tsx - /about - Company info, team, values
- Testimonials.tsx - /about/testimonials - Client testimonials
- Services.tsx (page) - /services - All services overview
- Contact.tsx - /contact
- FAQs.tsx - /faqs
- PrivacyPolicy.tsx, TermsOfService.tsx, WorkspacePolicy.tsx

### Admin Portal System
- **Authentication**: JWT-based auth with email + password login (bcrypt hashing, 7-day token expiry)
- **User Roles**: super_admin (full access) and admin (permission-based access)
- **Permissions**: blog, careers, team, messages, settings, users
- **Super Admin**: wmisaw99@gmail.com (seeded on startup)
- **client/src/hooks/use-admin-auth.ts** - Shared auth hook for all admin pages (login, logout, hasPermission, isSuperAdmin)
- **client/src/components/AdminLogin.tsx** - Shared login component with email + password fields
- **client/src/pages/AdminDashboard.tsx** - Main admin dashboard at /admin showing sections based on user permissions
- **client/src/pages/AdminUsers.tsx** - User management at /admin/users (super_admin only) - create, edit, delete users, set permissions
- **client/src/pages/AdminSettings.tsx** - Site settings management at /admin/settings (contact info, social media links, company details)
- **client/src/pages/AdminTeam.tsx** - Team member management at /admin/team (add, edit, delete, reorder)
- **client/src/pages/AdminMessages.tsx** - Contact form submissions at /admin/messages (view, delete)
- **client/src/pages/AdminPages.tsx** - Page meta/SEO management at /admin/pages (edit titles, meta descriptions, keywords, OG images for all pages)
- **client/src/pages/AdminNewsletter.tsx** - Newsletter subscriber management at /admin/newsletter (view, search, export CSV, delete)
- **client/src/hooks/use-site-settings.ts** - Reusable hook for fetching site settings across frontend components
- **client/src/hooks/use-page-meta.ts** - Hook for applying page-specific meta tags (title, description, OG) from database
- Database tables: admin_users (email, name, passwordHash, role, permissions, isActive), site_settings, team_members, page_meta (pageSlug, pageName, title, metaTitle, metaDescription, description, ogImage, keywords)
- API routes: POST /api/admin/login (email+password), GET /api/admin/me; CRUD for /api/admin/users (super_admin only); GET/PUT /api/admin/pages
- Email notifications sent to wmisaw99@gmail.com when admin users are created, updated, or deleted
- Frontend components (Footer, WhatsAppWidget, About page) dynamically fetch settings and team data
- All 20 frontend pages use usePageMeta hook for dynamic SEO/meta tag management

### Team
- Muhammad Wasim - CEO & Founder
- Muhammad Anas Ali - Director
- Muhammad Mughees - Operations Manager

### Career System
- **client/src/pages/Careers.tsx** - Public careers listing page at /careers
- **client/src/pages/CareerDetail.tsx** - Individual job detail page at /careers/:slug with responsibilities, requirements, and apply info
- **client/src/pages/AdminCareers.tsx** - Admin portal at /admin/careers with JWT auth, add/edit/delete job listings
- API routes: GET /api/careers, GET /api/careers/:slug, POST/PATCH/DELETE /api/admin/careers
- Initial positions: Admin Assistant, Junior WordPress Developer
- Each job page shows email (info@metaedgecreatives.com) and phone (+1 307 310-7196) for CV/portfolio submissions

### Blog System
- **client/src/pages/Blog.tsx** - Public blog listing page at /blog with search
- **client/src/pages/BlogPost.tsx** - Individual blog post page at /blog/:slug with markdown rendering
- **client/src/pages/AdminBlog.tsx** - Admin portal at /admin/blog with JWT auth, editor, publish/draft controls
- **server/db.ts** - PostgreSQL database connection via drizzle-orm
- **server/storage.ts** - DatabaseStorage class with full CRUD for blog posts, admin users, and all admin entities
- **server/routes.ts** - API routes: GET /api/blog, GET /api/blog/:slug, POST/PATCH/DELETE /api/admin/blog
- Blog content supports markdown-style formatting (## headings, **bold**, - lists)
- Tags, cover images, excerpts, published/draft status, auto-generated slugs

### Design System
- Primary color: Mehrun red HSL(350, 78%, 42%) / #C41E3A
- Font: Plus Jakarta Sans
- Animations: Framer Motion for smooth transitions
- Icons: Lucide React and React Icons
- All numbers animate with AnimatedCounter component

## Performance Optimizations
- React.lazy() code splitting for all 30+ page components - reduces initial bundle significantly
- Suspense fallback with loading spinner for smooth page transitions
- All images in optimized WebP format
- Background images use efficient repeat/cover patterns
- All admin portal image fields use file upload (not URL-only input)
- Blog editor inline images use file upload instead of URL prompt

## Recent Changes (February 2026)
- Created Portfolio section with 72 project case studies at /portfolio and /portfolio/:slug (10 per category across 7 categories)
- Portfolio features category filtering, project highlights, tech stack, features, and deliverables sections
- Generated themed background for portfolio pages (bg-portfolio.png)
- Updated Header nav: Portfolio link now points to /portfolio page
- Updated Footer: "Our Work" link now points to /portfolio
- Created individual platform/tool pages (~50 platforms) with dynamic routing at /platforms/:slug
- All platform icons/logos across the entire site are now clickable and link to platform detail pages
- Homepage services section now shows only 5 services (was 8)
- CTA section moved to bottom of homepage
- Restructured services to 8: added Custom CRM, Mobile App Development
- Renamed CRM Automation to AI Automation, SEO to SEO and GEO
- Renamed AI Automations to AI Automation (singular) across all pages and routes
- Portfolio categories updated to 7: Web Development, Custom CRM, SEO & GEO, Digital Marketing, AI Automation, Mobile App Development, Social Media
- Added 2 new Digital Marketing portfolio projects: USA eCommerce Brand campaigns and Pet Rescue advertising
- Added 4 SEO & GEO portfolio projects: Clarity Consultant SEO, Pet Donation Organizations SEO, Service-Based Businesses SEO, Consultation/Coaching Business SEO & GEO
- Added 3 Mobile App Development portfolio projects: FitTrack Pro (fitness app), QuickBite (restaurant ordering app), PropManage (property management app)
- Total portfolio projects: 72 (10 per category)
- N8N/Zapier Automations moved from Automation to AI Automation category
- Route changed from /services/ai-automations to /services/ai-automation
- Removed Social Media Management service
- Created new service detail pages for Custom CRM and Mobile App Development
- Updated About page: Anas Ali to Director, Mughees to Operations Manager
- Created Testimonials page at /about/testimonials
- Added HomeTestimonials section on homepage below CTA
- Added CompanyLogos partner marquee section on homepage
- Updated all navigation (Header, Footer) with new service order
- Added Testimonials to About dropdown menu
- Built complete blog system with PostgreSQL database (DatabaseStorage), API endpoints, and 3 frontend pages
- Blog listing page at /blog with search and filtering
- Blog detail page at /blog/:slug with markdown content rendering
- Admin blog portal at /admin/blog with password authentication, WYSIWYG editor, publish/draft controls, delete
- Added Blog link to Header navigation and Footer
- Migrated storage from MemStorage to DatabaseStorage using drizzle-orm with PostgreSQL
- Seeded 3 sample blog posts (CRM, SEO, AI Automation topics)
- Built complete career system with job listings, detail pages, and admin portal
- Careers page at /careers with list of open positions
- Individual job detail pages at /careers/:slug with responsibilities, requirements, and apply section
- Admin careers portal at /admin/careers with add/edit/delete/publish controls
- Seeded 2 initial positions: Admin Assistant, Junior WordPress Developer
- Added Careers link to Header navigation and Footer

## Technical Notes
- Using Framer Motion for animations
- TanStack Query for data fetching (prepared for API integration)
- Shadcn UI components for base styling
- Tailwind CSS for utility-based styling
- AnimatedCounter uses requestAnimationFrame with useInView triggers

## User Preferences
- Premium, award-winning design aesthetic
- Unique animations and hover effects
- Mehrun red color scheme extracted from logo
- White background with subtle gradients
- All numbers should animate using AnimatedCounter
- Services order: Web Dev, Custom CRM, Mobile App Dev, AI Automations, SEO & GEO, Digital Marketing, Graphic Design, Video Editing
