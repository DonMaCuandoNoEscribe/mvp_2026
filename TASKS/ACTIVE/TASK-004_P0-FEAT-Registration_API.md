# P0-FEAT-Registration_API

## Task Information

| Field | Value |
|-------|-------|
| **ID** | TASK-004 |
| **Priority** | P0 - Critical |
| **Type** | FEAT |
| **Status** | done |
| **Created** | 2026-02-18 |
| **Created By** | 01_Product_Manager |
| **Assigned To** | 03_Full_Stack_Developer |

---

## Description

Build the player registration API: create a registration (join a game) and retrieve registration details (for the confirmation page). This is the core write path — a player joins a game, gets a 15-minute spot hold, and sees payment instructions.

---

## Acceptance Criteria

### POST /api/registrations (Join Game)
- [ ] Validates all required fields with Zod:
  - `game_id`: required, valid UUID
  - `name`: required, 1-100 chars, trimmed
  - `whatsapp`: required, exactly 9 digits, must start with `9`
  - `skill_level`: required, integer 1-5
- [ ] Returns `400 VALIDATION_ERROR` with field-level `details` for invalid input (messages in Spanish)
- [ ] Verifies game exists and has status `open`
- [ ] Returns `404 GAME_NOT_FOUND` if game doesn't exist or is not open
- [ ] Checks available spots (using `games_with_counts` logic — confirmed + active holds < max_players)
- [ ] Returns `409 GAME_FULL` if no spots available
- [ ] Checks for duplicate registration (same WhatsApp + same game)
- [ ] Returns `409 ALREADY_REGISTERED` if duplicate found
- [ ] Creates registration with `payment_status: 'pending'`
- [ ] Sets `hold_expires_at` to current time + 15 minutes
- [ ] Returns `201` with `CreateRegistrationResponse` including `registration` and `payment_info`
- [ ] If game reaches `max_players` after this registration, updates game status to `full`

### GET /api/registrations/[id] (Registration Detail)
- [ ] Returns registration details with game info and payment instructions
- [ ] Response matches `RegistrationDetailResponse` contract
- [ ] Includes `payment_info` with Yape/Plin numbers and QR image URL
- [ ] Returns `404 REGISTRATION_NOT_FOUND` if registration doesn't exist

### General
- [ ] All error responses in Spanish, following `ErrorResponse` format
- [ ] No authentication required (public endpoints)

---

## Context

### Related Documents
- `CONTEXT/API_Contracts.md` — Full specs for registration endpoints
- `CONTEXT/Domain_Context.md` — Payment rules, WhatsApp format, skill levels

### User Stories
- **US-07:** Join a Game
- **US-08:** Form Validation
- **US-09:** WhatsApp Number Format
- **US-10:** Skill Level Selection
- **US-11:** 15-Minute Spot Reservation
- **US-12:** Prevent Joining Full Game
- **US-13:** Duplicate Registration Prevention
- **US-14:** View Registration Confirmation
- **US-15:** View Payment Instructions

### Technical Notes

**File locations:**
- `src/app/api/registrations/route.ts` — POST handler
- `src/app/api/registrations/[id]/route.ts` — GET handler

**15-minute hold logic:**
```typescript
const hold_expires_at = new Date(Date.now() + 15 * 60 * 1000).toISOString();
```

**Spot availability check (critical — must be atomic):**
The check for available spots and the insert must be done in a way that prevents race conditions. Consider using a Supabase RPC function or a transaction to:
1. Count current valid registrations (confirmed + active holds)
2. Compare against `max_players`
3. Insert if spots available

**Validation error messages (Spanish):**
- Empty name: `"Ingresa tu nombre"`
- Name too long: `"El nombre no puede tener más de 100 caracteres"`
- Invalid WhatsApp: `"Ingresa un número válido (9 dígitos)"`
- WhatsApp doesn't start with 9: `"El número debe comenzar con 9"`
- Invalid skill level: `"Selecciona tu nivel (1-5)"`
- Invalid game_id: `"ID de partido inválido"`

**Payment info to return:**
```json
{
  "amount_cents": 2000,
  "yape_number": "932250054",
  "plin_number": "932250054",
  "hold_expires_at": "2026-02-18T10:15:00Z"
}
```
Yape/Plin numbers come from environment variables or the game record.

---

## Deliverables

- [ ] `src/app/api/registrations/route.ts` — Create registration
- [ ] `src/app/api/registrations/[id]/route.ts` — Get registration details
- [ ] Zod validation schemas for registration input
- [ ] Tested with valid and invalid inputs (document examples)

---

## Blockers

- **Depends on:** TASK-003 (Public Games API) — uses same database tables/view
- **Note:** WhatsApp notification on registration is handled in TASK-009 — for now, just create the registration without sending WhatsApp

---

*Task created: 2026-02-18 by 01_Product_Manager*
