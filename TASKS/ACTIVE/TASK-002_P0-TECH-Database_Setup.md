# P0-TECH-Database_Setup

## Task Information

| Field | Value |
|-------|-------|
| **ID** | TASK-002 |
| **Priority** | P0 - Critical |
| **Type** | TECH |
| **Status** | done |
| **Created** | 2026-02-18 |
| **Created By** | 01_Product_Manager |
| **Assigned To** | 03_Full_Stack_Developer |

---

## Description

Set up the Supabase database with all tables, indexes, RLS policies, views, and seed data. This provides the data layer that all API endpoints depend on.

---

## Acceptance Criteria

- [ ] Supabase project created (free tier, São Paulo region)
- [ ] `games` table created with all columns per Technical_Context.md schema
- [ ] `registrations` table created with all columns, constraints, and foreign key
- [ ] `admin_users` table created
- [ ] All indexes created (`idx_games_date`, `idx_games_status`, `idx_registrations_game_id`, `idx_registrations_payment_status`, `idx_registrations_hold_expires`, `idx_registrations_unique`)
- [ ] Row-Level Security (RLS) enabled on `games` and `registrations`
- [ ] RLS policies created: public can view open/full games, public can insert registrations, public can view registrations
- [ ] `games_with_counts` view created (calculates `current_players` and `confirmed_players` accounting for hold expiration)
- [ ] Seed admin user inserted (`admin@liga.pe` with bcrypt-hashed password)
- [ ] Seed game data inserted (2-3 sample games for development)
- [ ] SQL migration files stored in `supabase/migrations/` for version control
- [ ] Database connection verified from Next.js app

---

## Context

### Related Documents
- `CONTEXT/Technical_Context.md` — Complete SQL schema, RLS policies, views
- `CONTEXT/API_Contracts.md` — Data types and constraints

### User Stories
- Supports all user stories (data layer for everything)

### Technical Notes

**Tables to create:**

1. **games** — Stores game information (title, date, time, price, status, etc.)
2. **registrations** — Stores player registrations with payment status and 15-min hold
3. **admin_users** — Single admin user for MVP

**Critical: `games_with_counts` view**
```sql
CREATE VIEW games_with_counts AS
SELECT 
  g.*,
  COUNT(r.id) FILTER (
    WHERE r.payment_status = 'confirmed' 
    OR (r.payment_status = 'pending' AND r.hold_expires_at > NOW())
  ) as current_players,
  COUNT(r.id) FILTER (WHERE r.payment_status = 'confirmed') as confirmed_players
FROM games g
LEFT JOIN registrations r ON g.id = r.game_id
GROUP BY g.id;
```

This view is essential — it correctly counts spots by including confirmed players AND players with active (non-expired) holds. All `GET /api/games` queries should use this view.

**Seed data for development:**
- Admin: `admin@liga.pe` / password to be hashed with bcrypt
- 2-3 sample games with different statuses and dates
- A few sample registrations with mixed payment statuses

---

## Deliverables

- [ ] All Supabase tables, indexes, and constraints
- [ ] RLS policies active
- [ ] `games_with_counts` view
- [ ] Seed data (admin + sample games)
- [ ] Migration SQL files in `supabase/migrations/`

---

## Blockers

- **Depends on:** TASK-001 (Project Setup) — need Supabase client configured

---

*Task created: 2026-02-18 by 01_Product_Manager*
