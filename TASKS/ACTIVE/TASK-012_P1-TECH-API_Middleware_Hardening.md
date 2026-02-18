# P1-TECH-API_Middleware_Hardening

## Task Information

| Field | Value |
|-------|-------|
| **ID** | TASK-012 |
| **Priority** | P1 - High |
| **Type** | TECH |
| **Status** | created |
| **Created** | 2026-02-18 |
| **Created By** | 01_Product_Manager |
| **Assigned To** | 03_Full_Stack_Developer |

---

## Description

Add production-ready middleware and hardening across all API endpoints: rate limiting, consistent error handling, CORS configuration, request logging, and input sanitization. This task can be started early (after TASK-001) and applied incrementally.

---

## Acceptance Criteria

### Rate Limiting
- [ ] Public endpoints: 60 requests/minute per IP
- [ ] Admin endpoints: 120 requests/minute per token
- [ ] Registration creation: 5 requests/minute per IP (stricter)
- [ ] Rate limit exceeded returns `429 Too Many Requests`
- [ ] Implementation using Vercel KV or in-memory (for MVP, in-memory is acceptable)

### Error Handling
- [ ] Global error handler catches unhandled exceptions
- [ ] All errors return consistent `ErrorResponse` format: `{ error, code, details? }`
- [ ] All user-facing error messages are in Spanish
- [ ] `500 INTERNAL_ERROR` for unexpected errors (generic message: `"Error interno del servidor"`)
- [ ] Stack traces logged server-side but NEVER returned to client

### CORS
- [ ] CORS headers set for allowed origins
- [ ] Development: allow `localhost:3000`
- [ ] Production: allow `liga.pe` and `www.liga.pe`

### Request Logging
- [ ] Log: method, path, status code, response time, IP
- [ ] Log errors with full context for debugging
- [ ] No sensitive data in logs (no passwords, no full WhatsApp numbers)

### Input Sanitization
- [ ] All string inputs trimmed
- [ ] HTML tags stripped from user input (prevent XSS)
- [ ] SQL injection prevented (Supabase client handles this, but verify)

### Response Headers
- [ ] `Content-Type: application/json` on all API responses
- [ ] Security headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`

---

## Context

### Related Documents
- `CONTEXT/API_Contracts.md` — Rate limits table, error response format

### Technical Notes

**File locations:**
- `src/middleware.ts` — Next.js middleware for CORS and rate limiting
- `src/lib/errors.ts` — Error classes and response helpers
- `src/lib/validation.ts` — Shared validation utilities

**Error helper pattern:**
```typescript
// src/lib/errors.ts
export class AppError extends Error {
  constructor(
    public message: string,
    public code: string,
    public statusCode: number,
    public details?: Record<string, string>
  ) {
    super(message);
  }
}

export function errorResponse(error: AppError) {
  return Response.json(
    { error: error.message, code: error.code, details: error.details },
    { status: error.statusCode }
  );
}
```

**Rate limiting for Vercel (serverless):**
Since Vercel functions are stateless, true rate limiting requires external storage. Options:
1. **Vercel KV (Redis)** — best for production
2. **Supabase table** — functional but adds latency
3. **Upstash Redis** — good free tier alternative
4. **Skip for MVP** — acceptable if launch is urgent, add post-launch

Recommend starting with Upstash Redis (free tier: 10k requests/day) or deferring to post-launch.

---

## Deliverables

- [ ] `src/middleware.ts` — CORS + basic middleware
- [ ] `src/lib/errors.ts` — Error classes and response helper
- [ ] `src/lib/validation.ts` — Shared sanitization utilities
- [ ] Rate limiting (implementation TBD based on approach)
- [ ] Security headers configured

---

## Blockers

- **Depends on:** TASK-001 (Project Setup) — need Next.js project initialized
- **Can be done in parallel** with Sprint 1-2 tasks

---

*Task created: 2026-02-18 by 01_Product_Manager*
