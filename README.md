# EduTrack — Cloud-Based Student Performance Analytics Platform

A modern, production-ready web application for tracking and analyzing student academic performance. Built with Next.js, TypeScript, Prisma, and deployed on cloud infrastructure.

## Problem Statement

Educational institutions lack modern tools for students to track their academic progress in real-time. Traditional grade portals are outdated, non-interactive, and provide no analytics or insights. EduTrack solves this by providing a comprehensive dashboard with performance analytics, trend visualization, and course management.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (React), TypeScript, Tailwind CSS |
| Backend | Next.js API Routes, NextAuth.js |
| Database | PostgreSQL (SQLite for dev), Prisma ORM |
| Charts | Recharts |
| Auth | NextAuth.js with Credentials |
| Styling | Tailwind CSS, clsx, tailwind-merge |
| Container | Docker, Docker Compose |
| CI/CD | GitHub Actions |
| Deployment | Vercel / Render |

## Architecture

```
┌─────────────┐     ┌──────────────┐     ┌──────────┐
│   Browser   │────▶│  Next.js App  │────▶│ Database │
└─────────────┘     │  (API + UI)   │     │ (SQLite) │
                    └──────────────┘     └──────────┘
                            │
                    ┌───────┴───────┐
                    │  NextAuth.js   │
                    │  (JWT Session) │
                    └───────────────┘
```

## Features

- **Dashboard**: Overview of courses, grades, GPA, and performance metrics
- **Course Management**: Browse enrolled courses with detailed grade breakdowns
- **Performance Analytics**: Interactive charts for grade distribution and trends
- **Authentication**: Secure login/register with JWT sessions
- **Responsive Design**: Works on desktop and mobile devices

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd cloud-based-web-system

# Install dependencies
npm install

# Generate Prisma client
npm run db:generate

# Push database schema
npm run db:push

# Seed demo data
npm run db:seed

# Start development server
npm run dev
```

Visit `http://localhost:3000`

### Demo Credentials

- **Student**: student@edutrack.com / password123
- **Teacher**: teacher@edutrack.com / password123

### Docker Deployment

```bash
docker compose up --build
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/[...nextauth] | Authentication |
| POST | /api/register | User registration |
| GET | /api/dashboard | Dashboard statistics |
| GET | /api/courses | List enrolled courses |
| GET | /api/courses/:id | Course details with grades |
| POST | /api/courses/:id | Enroll in course |
| GET | /api/grades | List all grades |
| POST | /api/grades | Record grade |

## Project Structure

```
├── app/
│   ├── api/           # Backend API routes
│   ├── dashboard/     # Dashboard page
│   ├── courses/       # Courses pages
│   ├── analytics/     # Analytics page
│   ├── settings/      # Settings page
│   ├── login/         # Login page
│   └── register/      # Registration page
├── components/
│   ├── ui/            # Reusable UI components
│   ├── dashboard/     # Dashboard-specific components
│   └── layout/        # Layout components
├── lib/               # Utilities and configuration
├── prisma/            # Database schema and seed
└── types/             # TypeScript type definitions
```

## License

MIT — Academic Project
