# BACKEND DEVELOPMENT PLAN - Liga MVP

## Overview

This plan defines the complete backend build-out for Liga MVP. The backend will be built with **Next.js 14 API Routes**, **Supabase (PostgreSQL)**, **Twilio WhatsApp**, and deployed on **Vercel**.

**Created by:** 01_Product_Manager  
**Assigned to:** 03_Full_Stack_Developer  
**Date:** 2026-02-18  

---

## Current State

- Frontend: Static HTML/CSS prototypes exist (`frontend/`)
- Backend: **Nothing built yet** — no `package.json`, no Next.js project, no database
- Documentation: API contracts, database schema, user stories, and technical context are fully defined

---

## Architecture Summary

```
Client (Browser)
    │
    ▼
Next.js App (Vercel)
    ├── /app/page.tsx          → Public pages (SSR)
    ├── /app/admin/            → Admin panel (SSR + auth)
    └── /app/api/              → API Routes
            ├── /games/        → Public game endpoints
            ├── /registrations/→ Public registration endpoints
            ├── /admin/        → Admin endpoints (JWT auth)
            └── /webhooks/     → Twilio callback
                    │
                    ▼
            Supabase (PostgreSQL)
                    │
                    ▼
            Twilio WhatsApp API
```

---

## Sprint Plan

### Sprint 1: Foundation (TASK-001 → TASK-004)
**Goal:** Project scaffolding, database, and public-facing API endpoints working.

| Task | ID | Priority | Description |
|------|----|----------|-------------|
| Project Setup | TASK-001 | P0 | Initialize Next.js 14, TypeScript, Tailwind, Supabase client, env config |
| Database Setup | TASK-002 | P0 | Create Supabase tables, indexes, RLS policies, views, seed data |
| Public Games API | TASK-003 | P0 | `GET /api/games` + `GET /api/games/[id]` endpoints |
| Registration API | TASK-004 | P0 | `POST /api/registrations` + `GET /api/registrations/[id]` with 15-min hold |

**Deliverable:** A player can call the API to list games, view a game, and register — the core read/write path works end-to-end.

---

### Sprint 2: Admin Backend (TASK-005 → TASK-008)
**Goal:** Admin can authenticate and manage games + registrations through the API.

| Task | ID | Priority | Description |
|------|----|----------|-------------|
| Admin Auth | TASK-005 | P0 | `POST /api/admin/auth/login` + logout, JWT middleware |
| Admin Games API | TASK-006 | P0 | CRUD games: `GET/POST /api/admin/games`, `PATCH/DELETE /api/admin/games/[id]` |
| Admin Registrations API | TASK-007 | P0 | `GET /api/admin/games/[id]/registrations`, `PATCH/DELETE /api/admin/registrations/[id]` |
| Payment Confirmation Flow | TASK-008 | P0 | Confirm payment → clear hold → update game status if needed |

**Deliverable:** Admin can log in, create games, view registrations, confirm payments, and cancel games via the API.

---

### Sprint 3: Integrations & Jobs (TASK-009 → TASK-012)
**Goal:** WhatsApp notifications work, background jobs run, production-ready middleware.

| Task | ID | Priority | Description |
|------|----|----------|-------------|
| WhatsApp Integration | TASK-009 | P1 | Twilio client setup + send confirmation, payment confirmed, cancellation messages |
| Background Jobs | TASK-010 | P1 | Hold expiration (every 1 min), payment reminder (every 1 min), game reminder (every 1 hour) |
| Twilio Webhook | TASK-011 | P1 | `POST /api/webhooks/twilio` — receive and log WhatsApp responses |
| API Middleware & Hardening | TASK-012 | P1 | Rate limiting, input validation (zod), error handling, CORS, logging |

**Deliverable:** Full backend feature-complete — notifications sending, holds auto-expiring, API secured and validated.

---

## Dependency Graph

```
TASK-001 (Project Setup)
    │
    ├──► TASK-002 (Database Setup)
    │        │
    │        ├──► TASK-003 (Public Games API)
    │        │        │
    │        │        └──► TASK-004 (Registration API)
    │        │                 │
    │        │                 ├──► TASK-008 (Payment Flow)
    │        │                 └──► TASK-009 (WhatsApp Integration)
    │        │                          │
    │        │                          └──► TASK-010 (Background Jobs)
    │        │                                   │
    │        │                                   └──► TASK-011 (Twilio Webhook)
    │        │
    │        └──► TASK-005 (Admin Auth)
    │                 │
    │                 ├──► TASK-006 (Admin Games API)
    │                 └──► TASK-007 (Admin Registrations API)
    │
    └──► TASK-012 (Middleware — can start in parallel after TASK-001)
```

---

## User Stories Covered

| Sprint | User Stories |
|--------|-------------|
| Sprint 1 | US-01, US-02, US-04, US-05, US-06, US-07, US-08, US-09, US-10, US-11, US-12, US-13 |
| Sprint 2 | US-18, US-19, US-20, US-21, US-22, US-23, US-24, US-25 |
| Sprint 3 | US-26, US-27, US-28, US-29, US-30, US-31, US-17 |

---

## Definition of Done (per task)

1. All acceptance criteria met
2. TypeScript strict mode — no `any` types
3. Error responses follow API contract format (Spanish messages)
4. Tested with sample requests (documented in task)
5. Environment variables documented in `.env.example`
6. Ready for QA Agent review

---

## Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| Supabase free tier limits | Monitor usage, keep queries efficient |
| Twilio WhatsApp approval delays | Build with sandbox first, apply for production early |
| Vercel serverless cold starts | Keep functions small, use edge where possible |
| Hold expiration timing accuracy | Use Supabase cron or Vercel cron, test edge cases |
| 3G network performance | SSR by default, minimal client JS, optimize payloads |

---

## Notes for Full-Stack Developer

- **Reference documents:** `CONTEXT/API_Contracts.md`, `CONTEXT/Technical_Context.md`, `CONTEXT/Domain_Context.md`
- **Database schema:** Defined in `CONTEXT/Technical_Context.md` — use exactly as specified
- **API contracts:** Follow `CONTEXT/API_Contracts.md` exactly for request/response shapes
- **Error messages:** All user-facing errors must be in Spanish
- **Start with TASK-001** and work sequentially within each sprint
- **TASK-012** (middleware) can be started in parallel after TASK-001 is complete

---

*Plan created: 2026-02-18*  
*By: 01_Product_Manager*  
*For: 03_Full_Stack_Developer*
