# P0-TECH-Project_Setup

## Task Information

| Field | Value |
|-------|-------|
| **ID** | TASK-001 |
| **Priority** | P0 - Critical |
| **Type** | TECH |
| **Status** | done |
| **Created** | 2026-02-18 |
| **Created By** | 01_Product_Manager |
| **Assigned To** | 03_Full_Stack_Developer |

---

## Description

Initialize the Next.js 14 project with App Router, TypeScript, Tailwind CSS, and Supabase client. This is the foundation that every other backend task depends on.

---

## Acceptance Criteria

- [ ] Next.js 14 project initialized with App Router and TypeScript strict mode
- [ ] Tailwind CSS 3.x configured and working
- [ ] Supabase client libraries installed (`@supabase/supabase-js`, `@supabase/ssr`)
- [ ] Two Supabase clients created: browser client (`lib/supabase/client.ts`) and server client (`lib/supabase/server.ts`)
- [ ] Twilio SDK installed (`twilio`)
- [ ] `.env.example` file created with all required variables (see Technical_Context.md)
- [ ] `.env.local` with placeholder values for local development
- [ ] `vercel.json` configured with region `gru1` and timezone `America/Lima`
- [ ] TypeScript types defined in `types/index.ts` matching API contracts (Game, Registration, AdminUser, ErrorResponse, etc.)
- [ ] Project file structure matches `CONTEXT/Technical_Context.md`
- [ ] `npm run dev` starts without errors
- [ ] Zod installed for runtime validation (`zod`)

---

## Context

### Related Documents
- `CONTEXT/Technical_Context.md` — File structure, env vars, tech stack
- `CONTEXT/API_Contracts.md` — TypeScript interfaces

### Technical Notes

**Dependencies to install:**
```
next@14 react react-dom typescript @types/react @types/node
tailwindcss postcss autoprefixer
@supabase/supabase-js @supabase/ssr
twilio
zod
jsonwebtoken @types/jsonwebtoken
bcryptjs @types/bcryptjs
```

**File structure to create:**
```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── api/          (empty, ready for endpoints)
├── components/       (empty, ready for components)
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   └── server.ts
│   ├── whatsapp.ts   (stub)
│   ├── calendar.ts   (stub)
│   └── utils.ts
└── types/
    └── index.ts
```

---

## Deliverables

- [ ] Working Next.js 14 project with all dependencies
- [ ] Supabase client configuration (browser + server)
- [ ] TypeScript types matching API contracts
- [ ] `.env.example` with documentation
- [ ] Clean project structure ready for feature development

---

## Blockers

None — this is the first task.

---

*Task created: 2026-02-18 by 01_Product_Manager*
