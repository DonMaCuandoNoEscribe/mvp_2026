# P1-FEAT-Background_Jobs

## Task Information

| Field | Value |
|-------|-------|
| **ID** | TASK-010 |
| **Priority** | P1 - High |
| **Type** | FEAT |
| **Status** | created |
| **Created** | 2026-02-18 |
| **Created By** | 01_Product_Manager |
| **Assigned To** | 03_Full_Stack_Developer |

---

## Description

Implement three background jobs that run on a schedule: hold expiration (release unpaid spots), payment reminder (WhatsApp nudge after 15 min), and game reminder (WhatsApp 24h before game). These use Vercel Cron Jobs.

---

## Acceptance Criteria

### Job 1: Hold Expiration (every 1 minute)
- [ ] Finds registrations where `hold_expires_at < NOW()` AND `payment_status = 'pending'`
- [ ] Does NOT delete expired registrations (keep for records)
- [ ] Expired registrations are excluded from `current_players` count (handled by `games_with_counts` view)
- [ ] If a game was `full` and now has available spots due to expired holds, updates status to `open`
- [ ] Endpoint: `GET /api/cron/expire-holds`
- [ ] Secured with `CRON_SECRET` header verification

### Job 2: Payment Reminder (every 1 minute)
- [ ] Finds registrations where:
  - `payment_status = 'pending'`
  - `hold_expires_at < NOW()` (hold has expired)
  - `payment_reminder_sent = false`
- [ ] Sends WhatsApp payment reminder via `whatsapp.ts`
- [ ] Sets `payment_reminder_sent = true` after sending
- [ ] Endpoint: `GET /api/cron/payment-reminders`
- [ ] Secured with `CRON_SECRET` header verification

### Job 3: Game Reminder — 24h before (every 1 hour)
- [ ] Finds games where date is tomorrow (within 24-25 hour window to avoid duplicates)
- [ ] For each game, finds registrations with `payment_status = 'confirmed'`
- [ ] Sends WhatsApp game reminder to each confirmed player
- [ ] Tracks that reminder was sent (to avoid duplicates on next run)
- [ ] Endpoint: `GET /api/cron/game-reminders`
- [ ] Secured with `CRON_SECRET` header verification

### Vercel Cron Configuration
- [ ] `vercel.json` updated with cron schedule definitions
- [ ] All cron endpoints verify `CRON_SECRET` from request headers
- [ ] Jobs are idempotent (safe to run multiple times)

---

## Context

### Related Documents
- `CONTEXT/API_Contracts.md` — Background jobs spec
- `CONTEXT/Technical_Context.md` — Database schema for hold_expires_at, payment_reminder_sent

### User Stories
- **US-11:** 15-Minute Spot Reservation (hold expiration)
- **US-27:** Payment Reminder Message
- **US-29:** Game Reminder Message
- **US-31:** 24-Hour Payment Reminder

### Technical Notes

**File locations:**
- `src/app/api/cron/expire-holds/route.ts`
- `src/app/api/cron/payment-reminders/route.ts`
- `src/app/api/cron/game-reminders/route.ts`

**Vercel Cron config in `vercel.json`:**
```json
{
  "crons": [
    {
      "path": "/api/cron/expire-holds",
      "schedule": "* * * * *"
    },
    {
      "path": "/api/cron/payment-reminders",
      "schedule": "* * * * *"
    },
    {
      "path": "/api/cron/game-reminders",
      "schedule": "0 * * * *"
    }
  ]
}
```

**Security — CRON_SECRET verification:**
```typescript
export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  // ... job logic
}
```

**Hold expiration query:**
```sql
-- Find games that might need status change
SELECT g.id, g.max_players, g.status,
  COUNT(r.id) FILTER (
    WHERE r.payment_status = 'confirmed' 
    OR (r.payment_status = 'pending' AND r.hold_expires_at > NOW())
  ) as current_players
FROM games g
JOIN registrations r ON g.id = r.game_id
WHERE g.status = 'full'
GROUP BY g.id
HAVING COUNT(r.id) FILTER (...) < g.max_players;
-- These games should be set back to 'open'
```

**Game reminder — add tracking column:**
May need to add `game_reminder_sent BOOLEAN DEFAULT FALSE` to `registrations` table, or track in a separate table. Decide during implementation.

---

## Deliverables

- [ ] Hold expiration cron endpoint
- [ ] Payment reminder cron endpoint
- [ ] Game reminder cron endpoint
- [ ] Updated `vercel.json` with cron schedules
- [ ] `CRON_SECRET` added to `.env.example`

---

## Blockers

- **Depends on:** TASK-009 (WhatsApp Integration) — needs message sending capability
- **Note:** Vercel free tier has limited cron runs. Every-minute jobs may need to be adjusted to every 5 minutes on free tier.

---

*Task created: 2026-02-18 by 01_Product_Manager*
