# P0-FEAT-Admin_Games_API

## Task Information

| Field | Value |
|-------|-------|
| **ID** | TASK-006 |
| **Priority** | P0 - Critical |
| **Type** | FEAT |
| **Status** | created |
| **Created** | 2026-02-18 |
| **Created By** | 01_Product_Manager |
| **Assigned To** | 03_Full_Stack_Developer |

---

## Description

Build the admin game management API: list all games (any status), create new games, update games, and delete games. All endpoints require JWT authentication.

---

## Acceptance Criteria

### GET /api/admin/games (List All Games)
- [ ] Requires JWT auth
- [ ] Returns ALL games (any status, including cancelled/completed)
- [ ] Supports query parameters: `status` (filter), `limit` (default 50), `offset` (default 0)
- [ ] Response matches `AdminGamesListResponse` with pagination: `{ games, total, limit, offset }`
- [ ] Sorted by date ascending

### POST /api/admin/games (Create Game)
- [ ] Requires JWT auth
- [ ] Validates with Zod:
  - `title`: required, 1-200 chars
  - `date`: required, ISO format, must be >= today
  - `start_time`: required, HH:mm format
  - `end_time`: required, HH:mm format, must be after start_time
  - `max_players`: required, integer 2-50
  - `price_cents`: required, integer 0-100000
  - `location`: optional, max 500 chars
  - `notes`: optional, max 1000 chars
- [ ] Returns `400 VALIDATION_ERROR` for invalid data
- [ ] Returns `400 PAST_DATE_NOT_ALLOWED` for past dates
- [ ] Creates game with status `open`, returns `201` with `{ game: Game }`

### PATCH /api/admin/games/[id] (Update Game)
- [ ] Requires JWT auth
- [ ] Accepts partial updates (any subset of fields)
- [ ] Cannot change date to a past date
- [ ] Cannot reduce `max_players` below `current_players`
- [ ] Status change to `cancelled` triggers notification flag (WhatsApp handled in TASK-009)
- [ ] Returns updated game object

### DELETE /api/admin/games/[id] (Delete Game)
- [ ] Requires JWT auth
- [ ] Only allows deletion if game has ZERO registrations
- [ ] Returns `403 FORBIDDEN` if game has registrations (message: `"No se puede eliminar un partido con registros. Usa cancelar."`)
- [ ] Returns `404 GAME_NOT_FOUND` if game doesn't exist
- [ ] Returns `{ success: true }` on successful deletion

---

## Context

### Related Documents
- `CONTEXT/API_Contracts.md` — Admin game endpoint specs
- `CONTEXT/Domain_Context.md` — Game creation rules, admin operations

### User Stories
- **US-19:** Admin Dashboard
- **US-20:** Create New Game
- **US-24:** Cancel Game
- **US-25:** Mark Game as Completed

### Technical Notes

**File locations:**
- `src/app/api/admin/games/route.ts` — GET (list) + POST (create)
- `src/app/api/admin/games/[id]/route.ts` — PATCH (update) + DELETE (delete)

**All handlers must start with auth check:**
```typescript
const admin = await verifyAdmin(request);
```

**Use `supabase` service role client** for admin operations (bypasses RLS).

---

## Deliverables

- [ ] List games endpoint (with pagination + filtering)
- [ ] Create game endpoint (with validation)
- [ ] Update game endpoint (with business rules)
- [ ] Delete game endpoint (with registration check)
- [ ] Zod validation schemas for game input

---

## Blockers

- **Depends on:** TASK-005 (Admin Auth) — need JWT middleware

---

*Task created: 2026-02-18 by 01_Product_Manager*
