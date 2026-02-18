# P0-FEAT-Admin_Auth

## Task Information

| Field | Value |
|-------|-------|
| **ID** | TASK-005 |
| **Priority** | P0 - Critical |
| **Type** | FEAT |
| **Status** | created |
| **Created** | 2026-02-18 |
| **Created By** | 01_Product_Manager |
| **Assigned To** | 03_Full_Stack_Developer |

---

## Description

Implement admin authentication: login endpoint (email + password → JWT), logout endpoint, and JWT middleware that protects all `/api/admin/*` routes. Single admin user for MVP.

---

## Acceptance Criteria

### POST /api/admin/auth/login
- [ ] Accepts `email` and `password` in request body
- [ ] Validates credentials against `admin_users` table (bcrypt comparison)
- [ ] Returns `401 UNAUTHORIZED` for invalid email or password (generic message: `"Credenciales inválidas"`)
- [ ] On success, returns `AdminLoginResponse`: user object + JWT token + expiration
- [ ] JWT token includes `user_id` and `email` in payload
- [ ] JWT expires in 24 hours
- [ ] JWT signed with `ADMIN_SECRET_KEY` from environment variables

### POST /api/admin/auth/logout
- [ ] Requires valid JWT in `Authorization: Bearer <token>` header
- [ ] Returns `{ success: true }`
- [ ] Client-side token deletion is sufficient for MVP (no server-side token blacklist)

### JWT Middleware
- [ ] Created as reusable middleware/helper in `src/lib/auth.ts`
- [ ] Extracts token from `Authorization: Bearer <token>` header
- [ ] Validates JWT signature and expiration
- [ ] Returns `401 UNAUTHORIZED` if token is missing, expired, or invalid
- [ ] Makes user info available to route handlers
- [ ] Applied to ALL `/api/admin/*` routes (except `/api/admin/auth/login`)

### General
- [ ] Password is NEVER returned in any API response
- [ ] Error messages in Spanish

---

## Context

### Related Documents
- `CONTEXT/API_Contracts.md` — Login/logout endpoint specs
- `CONTEXT/Technical_Context.md` — admin_users table schema

### User Stories
- **US-18:** Admin Login

### Technical Notes

**File locations:**
- `src/app/api/admin/auth/login/route.ts` — Login endpoint
- `src/app/api/admin/auth/logout/route.ts` — Logout endpoint
- `src/lib/auth.ts` — JWT middleware helper

**Auth helper pattern:**
```typescript
// src/lib/auth.ts
import jwt from 'jsonwebtoken';

export async function verifyAdmin(request: Request) {
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  if (!token) throw new AuthError('Token requerido');
  
  try {
    const payload = jwt.verify(token, process.env.ADMIN_SECRET_KEY!);
    return payload as AdminPayload;
  } catch {
    throw new AuthError('Token inválido o expirado');
  }
}
```

**Usage in admin route handlers:**
```typescript
export async function GET(request: Request) {
  try {
    const admin = await verifyAdmin(request);
    // ... handler logic
  } catch (error) {
    if (error instanceof AuthError) {
      return Response.json({ error: error.message, code: 'UNAUTHORIZED' }, { status: 401 });
    }
  }
}
```

---

## Deliverables

- [ ] Login endpoint
- [ ] Logout endpoint
- [ ] `src/lib/auth.ts` — JWT middleware helper
- [ ] Tested with valid and invalid credentials

---

## Blockers

- **Depends on:** TASK-002 (Database Setup) — need `admin_users` table with seeded admin

---

*Task created: 2026-02-18 by 01_Product_Manager*
