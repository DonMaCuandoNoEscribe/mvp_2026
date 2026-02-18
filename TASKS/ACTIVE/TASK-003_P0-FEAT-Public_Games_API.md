# P0-FEAT-Public_Games_API

## Task Information

| Field | Value |
|-------|-------|
| **ID** | TASK-003 |
| **Priority** | P0 - Critical |
| **Type** | FEAT |
| **Status** | done |
| **Created** | 2026-02-18 |
| **Created By** | 01_Product_Manager |
| **Assigned To** | 03_Full_Stack_Developer |

---

## Description

Build the public-facing games API endpoints: list all available games and get details for a single game. These power the landing page game board and game detail page.

---

## Acceptance Criteria

### GET /api/games (List Games)
- [ ] Returns games with status `open` or `full` only
- [ ] Only returns games where `date >= today`
- [ ] Sorted by date ascending (soonest first)
- [ ] Each game includes `current_players` and `confirmed_players` (from `games_with_counts` view)
- [ ] Response matches `GamesListResponse` contract: `{ games: Game[], count: number }`
- [ ] Empty array returned (not error) when no games available

### GET /api/games/[id] (Game Detail)
- [ ] Returns full game object including `current_players` and `confirmed_players`
- [ ] Response matches `GameDetailResponse` contract: `{ game: Game }`
- [ ] Returns `404` with `GAME_NOT_FOUND` code if game doesn't exist
- [ ] Returns `404` for cancelled or completed games (not visible to public)

### General
- [ ] All responses use `Content-Type: application/json`
- [ ] Error responses follow the standard `ErrorResponse` format with Spanish messages
- [ ] No authentication required (public endpoints)

---

## Context

### Related Documents
- `CONTEXT/API_Contracts.md` — Full request/response specs for these endpoints
- `CONTEXT/Technical_Context.md` — Database schema and view definition

### User Stories
- **US-01:** View Available Games
- **US-02:** View Game Card Details
- **US-04:** Empty State
- **US-05:** Full Game Indication
- **US-06:** View Game Details

### Technical Notes

**File locations:**
- `src/app/api/games/route.ts` — GET handler for list
- `src/app/api/games/[id]/route.ts` — GET handler for detail

**Use `games_with_counts` view** for all queries to get accurate player counts that respect the 15-minute hold logic.

**Example query for list:**
```typescript
const { data } = await supabase
  .from('games_with_counts')
  .select('*')
  .in('status', ['open', 'full'])
  .gte('date', today)
  .order('date', { ascending: true });
```

---

## Deliverables

- [ ] `src/app/api/games/route.ts` — List games endpoint
- [ ] `src/app/api/games/[id]/route.ts` — Game detail endpoint
- [ ] Tested with sample data (document curl/fetch examples)

---

## Blockers

- **Depends on:** TASK-002 (Database Setup) — need tables and view created

---

*Task created: 2026-02-18 by 01_Product_Manager*
