# P0-FEAT-Admin_Registrations_API

## Task Information

| Field | Value |
|-------|-------|
| **ID** | TASK-007 |
| **Priority** | P0 - Critical |
| **Type** | FEAT |
| **Status** | created |
| **Created** | 2026-02-18 |
| **Created By** | 01_Product_Manager |
| **Assigned To** | 03_Full_Stack_Developer |

---

## Description

Build the admin registration management API: view all registrations for a game, update registration payment status, and remove players. All endpoints require JWT authentication.

---

## Acceptance Criteria

### GET /api/admin/games/[id]/registrations (List Registrations)
- [ ] Requires JWT auth
- [ ] Returns game info + all registrations for that game
- [ ] Includes summary counts: `{ total, pending, confirmed, refunded }`
- [ ] Response matches `GameRegistrationsResponse` contract
- [ ] Returns `404 GAME_NOT_FOUND` if game doesn't exist
- [ ] Registrations sorted by `created_at` ascending (first registered first)

### PATCH /api/admin/registrations/[id] (Update Registration)
- [ ] Requires JWT auth
- [ ] Accepts `payment_status` update
- [ ] Returns `404 REGISTRATION_NOT_FOUND` if registration doesn't exist
- [ ] Returns updated registration object

### DELETE /api/admin/registrations/[id] (Remove Player)
- [ ] Requires JWT auth
- [ ] Deletes the registration record
- [ ] Decrements game's effective player count
- [ ] If game was `full`, updates status to `open`
- [ ] Returns `{ success: true }`
- [ ] Returns `404 REGISTRATION_NOT_FOUND` if registration doesn't exist

---

## Context

### Related Documents
- `CONTEXT/API_Contracts.md` — Admin registration endpoint specs

### User Stories
- **US-21:** View Game Registrations
- **US-23:** Remove Player

### Technical Notes

**File locations:**
- `src/app/api/admin/games/[id]/registrations/route.ts` — GET handler
- `src/app/api/admin/registrations/[id]/route.ts` — PATCH + DELETE handlers

**Summary counts query:**
```typescript
const summary = {
  total: registrations.length,
  pending: registrations.filter(r => r.payment_status === 'pending').length,
  confirmed: registrations.filter(r => r.payment_status === 'confirmed').length,
  refunded: registrations.filter(r => r.payment_status === 'refunded').length,
};
```

**On player removal — game status update:**
After deleting a registration, check if the game was `full` and now has available spots. If so, update status back to `open`.

---

## Deliverables

- [ ] List registrations for a game endpoint
- [ ] Update registration endpoint
- [ ] Delete registration endpoint
- [ ] Game status auto-update on player removal

---

## Blockers

- **Depends on:** TASK-005 (Admin Auth) — need JWT middleware
- **Depends on:** TASK-004 (Registration API) — need registration records to exist

---

*Task created: 2026-02-18 by 01_Product_Manager*
