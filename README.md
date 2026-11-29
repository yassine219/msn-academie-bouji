<div align="center">

<img src="./logo.png" alt="MSN Académie Bouji" width="140" />
# MSN Académie Bouji

**Full-Stack Web Platform & Admin CMS for a Vocational Training Center**

[![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![NestJS](https://img.shields.io/badge/NestJS_11-E0234E?style=flat-square&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript_5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma_5-2D3748?style=flat-square&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[Overview](#-overview) • [Features](#-features) • [Tech Stack](#-tech-stack) • [Project Structure](#-project-structure) • [Quick Start](#-quick-start) • [API Endpoints](#-api-endpoints)

</div>

---

## 📌 Overview

**MSN Académie Bouji** is a production web platform built for a professional training center based in Moknine, Monastir, Tunisia.

It consists of two main parts:
1. **Public Website (`frontend/`)**: Allows students to browse training programs (*formations*), filter by category, view the campus photo gallery, and send inquiries.
2. **Admin Dashboard (`frontend/src/app/admin` + `backend/`)**: A secure back-office CMS where administrators manage courses, categories, gallery images, and contact messages with Role-Based Access Control (RBAC).

---

## ✨ Features

| Public Website | Admin Dashboard (`/admin`) | Backend & Security |
| :--- | :--- | :--- |
| • **Course Catalog**: Filter & search formations with pricing (TND) and duration<br>• **Categories**: Dedicated pages per training domain<br>• **Photo Gallery**: Responsive showcase of the center<br>• **About & Contact**: Validated contact form & Google Maps integration<br>• **Bilingual Support**: Clean French & Arabic (RTL) typography | • **KPI Overview**: Live counts of courses, categories, photos & unread messages<br>• **Course Management**: Create, edit, reorder & toggle status (`DRAFT`, `PUBLISHED`, `ARCHIVED`)<br>• **Category Management**: Organize domains & toggle visibility<br>• **Media Manager**: Upload images to Cloudinary<br>• **Inbox**: Read, manage & filter visitor messages | • **JWT Auth**: Stateless authentication with token blacklisting on logout<br>• **Role-Based Access**: `SUPER_ADMIN`, `ADMIN`, and `EDITOR` permissions<br>• **Rate Limiting**: Brute-force & spam protection via `@nestjs/throttler`<br>• **Audit Logs**: Structured request & mutation logging with Pino<br>• **Validation**: Strict DTO & environment validation |

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router, Server Components, ISR) & React 19
- **Styling**: Tailwind CSS v4 (custom design token system)
- **Animations & Icons**: Framer Motion 12, Lucide React

### Backend
- **Framework**: NestJS 11 (TypeScript, Express)
- **Database & ORM**: PostgreSQL & Prisma 5
- **Auth & Security**: Passport JWT, Bcrypt, Helmet, Class-Validator
- **File Uploads**: Multer & Cloudinary

---

## 📂 Project Structure

```text
msn-academie-bouji/
├── frontend/                 # Next.js 16 Application (Port 3000)
│   ├── public/               # Static assets, brand logo & placeholders
│   └── src/
│       ├── app/(public)/     # Public pages (Home, Formations, Categories, Gallery, About, Contact)
│       ├── app/admin/        # Admin CMS pages (Login, Dashboard, CRUD views)
│       ├── components/       # UI components, cards, forms & layout
│       └── lib/              # API client wrappers, auth context & TypeScript types
│
└── backend/                  # NestJS 11 REST API (Port 3001)
    ├── prisma/               # Database schema, migrations & seed scripts
    ├── src/
    │   ├── admin/            # Admin guards, RBAC decorators & audit interceptors
    │   ├── common/           # Global filters, JWT guards & validators
    │   └── modules/          # Feature modules (auth, formation, category, contact, gallery, upload)
    └── test/                 # Jest unit & E2E test suites
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** `>= 20.x`
- **PostgreSQL** `>= 15.x`
- **npm**

### 1. Clone the repository
```bash
git clone https://github.com/yassine219/msn-academie-bouji.git
cd msn-academie-bouji
```

### 2. Configure Environment Variables

Create **`backend/.env`**:
```env
PORT=3001
NODE_ENV=development
API_PREFIX=api
CORS_ORIGINS=http://localhost:3000

DATABASE_URL="postgresql://postgres:password@localhost:5432/msn_academie_bouji?schema=public"

JWT_SECRET="your-super-secret-jwt-key-min-32-chars"
JWT_EXPIRATION="7d"
BCRYPT_SALT_ROUNDS=12

# Optional: Cloudinary for image uploads
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Create **`frontend/.env.local`**:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### 3. Start the Backend (`http://localhost:3001`)
```bash
cd backend
npm install

# Run database migrations & seed initial data
npm run db:generate
npm run db:migrate
npm run db:seed

# Start NestJS server
npm run start:dev
```

### 4. Start the Frontend (`http://localhost:3000`)
Open a new terminal in the root folder:
```bash
npm install
npm run dev
```

- **Public Website**: `http://localhost:3000`
- **Admin Dashboard**: `http://localhost:3000/admin/login`

---

## 🔌 API Endpoints

All endpoints are prefixed with `/api`.

### Public Routes
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/formations/public` | List all published formations |
| `GET` | `/api/formations/public/:slug` | Get formation details by slug |
| `GET` | `/api/formations/public/by-category/:slug` | Filter formations by category |
| `GET` | `/api/categories/public` | List all active categories |
| `GET` | `/api/categories/public/:slug` | Get category details by slug |
| `GET` | `/api/gallery-images/public` | List active gallery images |
| `GET` | `/api/center-info/public` | Get training center details & contact info |
| `GET` | `/api/social-links/public` | List active social media links |
| `POST` | `/api/contacts` | Submit a contact inquiry |

### Protected Admin Routes (`Bearer JWT`)
| Module | Endpoints |
| :--- | :--- |
| **Auth** | `POST /api/auth/login` • `POST /api/auth/logout` • `GET /api/auth/me` • `POST /api/auth/refresh` |
| **Formations** | `GET / POST /api/formations` • `PUT / DELETE /api/formations/:id` • `PATCH /api/formations/:id/{publish,archive,draft}` |
| **Categories** | `GET / POST /api/categories` • `PUT / DELETE /api/categories/:id` • `PATCH /api/categories/:id/toggle` |
| **Gallery** | `GET / POST /api/gallery-images` • `PUT / DELETE /api/gallery-images/:id` • `PATCH /api/gallery-images/:id/toggle-active` |
| **Contacts** | `GET /api/contacts` • `PATCH /api/contacts/:id/{read,unread}` • `DELETE /api/contacts/:id` |
| **Uploads** | `POST /api/admin/upload/:entity` (`formations`, `categories`, `galerie`) |

---

## 🧪 Running Tests

```bash
# Backend unit & E2E tests
cd backend
npm test

# Frontend lint & production build check
cd ../frontend
npm run lint
npm run build
```

---

## 📄 License

Built for **MSN Académie Bouji** — Moknine, Monastir, Tunisia.  
Maintained by [@yassine219](https://github.com/yassine219).
