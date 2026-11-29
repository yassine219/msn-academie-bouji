<div align="center">
<img src="./logo.png" alt="MSN Académie Bouji Logo" width="180" />
MSN Académie Bouji — Professional Training Platform
A production-grade, full-stack web platform and Content Management System (CMS) built for MSN Académie Bouji, a vocational training center in Moknine, Monastir, Tunisia.
![Image](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![Image](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Image](https://img.shields.io/badge/NestJS-11-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![Image](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Image](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Image](https://img.shields.io/badge/Prisma-5-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![Image](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
</div>
📖 Overview
MSN Académie Bouji is a modern, full-stack web application designed to showcase certified vocational training programs (formations), manage prospective student inquiries, and provide administrators with a secure back-office dashboard to control all platform content in real time.
Built with a decoupled monorepo architecture, the platform pairs a high-performance Next.js 16 (App Router) frontend with an enterprise-grade NestJS 11 REST API backed by PostgreSQL and Prisma ORM.
✨ Key Features
🌐 Public Portal (frontend)
Dynamic Course Catalog (/formations): Browse certified training programs with instant category filtering, search, pricing in TND, duration, prerequisites, learning objectives, and target audience details.
Domain Specializations (/categories): Dedicated landing pages for training domains (IT & Software Development, Languages & Communication, Office Productivity, Business Management, Design & Multimedia, Digital Marketing).
Interactive Media Gallery (/galerie): Responsive photo showcase of campus facilities, workshops, and training events.
Institutional Profile (/a-propos): Dynamic mission, vision, values, and center information managed directly via the database.
Student Inquiry & Contact System (/contact): Validated contact form with rate-limiting protection and direct Google Maps directions integration.
Design Token Architecture & Accessibility: Built on a centralized CSS custom property token system (globals.css), WCAG AA/AAA contrast compliance, bilingual (French/Arabic RTL) content support, and prefers-reduced-motion support.
🛡️ Admin Back-Office CMS (/admin)
Overview Dashboard (/admin/dashboard): Real-time KPI metrics across published formations, active categories, gallery assets, and unread inquiry badges.
Formation Lifecycle Management (/admin/formations): Full CRUD with status workflows (DRAFT → PUBLISHED → ARCHIVED), multi-category assignment, custom ordering, and rich metadata.
Category Management (/admin/categories): Create, edit, reorder, and toggle visibility (ACTIVE / INACTIVE) of training categories.
Gallery Manager (/admin/gallery): Upload images via Cloudinary/Multer, edit alt-text metadata, and toggle public visibility.
Inquiry Inbox (/admin/contacts): Split-pane message reader with read/unread tracking, pagination, and deletion controls.
Role-Based Access Control (RBAC): Granular permission tiers (SUPER_ADMIN, ADMIN, EDITOR) enforced on both the API and UI layers.
🏗️ System Architecture & Tech Stack
Text
msn-academie-bouji/
├── frontend/                 # Next.js 16 App Router (React 19, Tailwind CSS v4, Framer Motion)
│   ├── src/app/(public)/     # SSR & ISR public-facing pages
│   ├── src/app/admin/        # Protected client-side Admin CMS dashboard
│   ├── src/components/       # Reusable UI primitives, domain cards, forms & layouts
│   └── src/lib/              # Typed API clients, auth context, and DTO interfaces
│
└── backend/                  # NestJS 11 REST API (TypeScript, Pino Logger)
    ├── prisma/               # PostgreSQL schema, migrations, and bilingual seed data
    ├── src/admin/            # Admin guards, RBAC decorators, throttlers & audit interceptors
    ├── src/modules/          # Domain modules (Auth, Formations, Categories, Contacts, Gallery, Upload)
    └── test/                 # E2E & unit test suites (Jest, Supertest)
Layer	Technology	Purpose
Frontend Framework	Next.js 16 (App Router), React 19	Server-Side Rendering (SSR), Incremental Static Regeneration (ISR), SEO metadata
Styling & Motion	Tailwind CSS v4, Framer Motion 12, Lucide Icons	Responsive layout, custom design tokens, micro-interactions
Backend Framework	NestJS 11 (Express Platform)	Modular dependency injection, REST controllers, guards, interceptors
Database & ORM	PostgreSQL, Prisma 5	Relational data modeling, declarative migrations, type-safe queries
Authentication	Passport.js, JWT, Bcrypt	Stateless bearer authentication, token blacklisting on logout
Media Storage	Cloudinary, Multer	Cloud image hosting and multipart file uploads
Security & Observability	Helmet, @nestjs/throttler, Joi, nestjs-pino	HTTP security headers, endpoint rate limiting, schema validation, structured JSON logging
🔒 Security Highlights
JWT Authentication & Immediate Revocation: Access tokens are validated against a TokenBlacklist table to ensure immediate invalidation upon logout.
Role-Based Access Control (RBAC): Custom @Roles() and @AdminRoles() guards restrict sensitive operations (SUPER_ADMIN for user management, ADMIN for publishing/deletion, EDITOR for drafting).
Rate Limiting: Configured via @nestjs/throttler to protect public contact submission and authentication endpoints against brute-force and spam attacks.
Strict Input Validation: DTO validation using class-validator and class-transformer with whitelist stripping, plus startup environment variable validation via Joi.
Audit Logging: Admin mutations are intercepted and logged via AdminAuditInterceptor and nestjs-pino.
🗄️ Database Schema Summary
The PostgreSQL database is managed via Prisma (backend/prisma/schema.prisma) and consists of 9 core models:
Role & AdminUser: Administrative accounts with soft-delete (isActive) and role relations (SUPER_ADMIN, ADMIN, EDITOR).
Category & Formation: Training programs and domain categories linked through the FormationCategory many-to-many junction table.
CenterInfo: Singleton table storing organizational metadata, contact details, and GPS coordinates.
GalleryImage: Ordered visual gallery items with active status toggles.
SocialLink: External social media links (FACEBOOK, INSTAGRAM, LINKEDIN, YOUTUBE, TIKTOK, TWITTER, WHATSAPP).
Contact: Visitor inquiries submitted via the public contact form with isRead tracking.
TokenBlacklist: Revoked JWT registry with expiration indexing.
🚀 Getting Started (Local Development)
Prerequisites
Node.js >= 20.x (Node 22 LTS recommended)
PostgreSQL >= 15.x
npm >= 10.x
1. Clone the Repository
Bash
git clone https://github.com/yassine219/msn-academie-bouji.git
cd msn-academie-bouji
2. Environment Configuration
Create a .env file in /backend based on /.env.example:
Env
# Server & API
PORT=3001
NODE_ENV=development
API_PREFIX=api
CORS_ORIGINS=http://localhost:3000

# Database (PostgreSQL)
DATABASE_URL="postgresql://postgres:password@localhost:5432/msn_academie_bouji?schema=public"

# Authentication
JWT_SECRET="replace-with-a-strong-32-character-secret"
JWT_EXPIRATION="7d"
BCRYPT_SALT_ROUNDS=12

# Cloudinary (Optional — for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
Create a .env.local file in /frontend:
Env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
3. Setup & Run the Backend (:3001)
Bash
cd backend
npm install

# Generate Prisma Client & run migrations
npm run db:generate
npm run db:migrate

# Seed roles, initial Super Admin, and demo formations/categories
npm run db:seed

# Start NestJS in watch mode
npm run start:dev
4. Setup & Run the Frontend (:3000)
In a separate terminal from the project root (or inside frontend/):
Bash
npm install
npm run dev
The public site will be available at http://localhost:3000 and the Admin CMS at http://localhost:3000/admin/login.
🔌 API Reference Overview
All backend endpoints are prefixed with /api:
Module	Public Endpoints	Protected Admin Endpoints (JWT + RBAC)
Auth	POST /api/auth/login	GET /api/auth/me, POST /api/auth/logout, POST /api/auth/refresh, POST /api/auth/change-password
Formations	GET /api/formations/public
GET /api/formations/public/:slug
GET /api/formations/public/by-category/:slug	GET /api/formations, POST /api/formations, PUT /api/formations/:id, DELETE /api/formations/:id
PATCH /api/formations/:id/{publish,archive,draft}
Categories	GET /api/categories/public
GET /api/categories/public/:slug	GET /api/categories, POST /api/categories, PUT /api/categories/:id, DELETE /api/categories/:id
PATCH /api/categories/:id/toggle
Gallery	GET /api/gallery-images/public	GET /api/gallery-images, POST /api/gallery-images, PUT /api/gallery-images/:id, DELETE /api/gallery-images/:id
PATCH /api/gallery-images/:id/toggle-active
Contacts	POST /api/contacts	GET /api/contacts, GET /api/contacts/:id, DELETE /api/contacts/:id
PATCH /api/contacts/:id/{read,unread}
Center Info	GET /api/center-info/public	GET /api/center-info, POST /api/center-info, PUT /api/center-info
Social Links	GET /api/social-links/public	GET /api/social-links, POST /api/social-links, PUT /api/social-links/:id, DELETE /api/social-links/:id
Users & Upload	—	GET /api/admin-users, POST /api/admin-users, POST /api/admin/upload/:entity
🧪 Testing & Quality Assurance
The repository includes automated unit, integration, and security test suites for the backend API:
Bash
cd backend

# Run Jest unit & E2E suites (Auth, RBAC, Rate-Limiting, Audit Logging, Public API)
npm test

# Run test coverage report
npm run test:cov

# Lint backend TypeScript files
npm run lint
To verify the frontend build and type safety:
Bash
cd frontend
npm run lint
npm run build
🚢 Production Deployment
Database: Provision a managed PostgreSQL instance and run npm run db:migrate:prod inside /backend.
Backend (backend/): Build with npm run build and launch via PM2, Docker, or systemd using npm run start:prod behind Nginx/Caddy with TLS enabled.
Frontend (frontend/): Configured with output: 'standalone' in next.config.ts for lightweight container or VPS deployment, or deployable directly to Vercel with NEXT_PUBLIC_API_URL pointing to the production API origin.
📄 License & Author
Developed for MSN Académie Bouji (Moknine, Monastir, Tunisia).
Repository maintained by @yassine219.
