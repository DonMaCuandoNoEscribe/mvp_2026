# P0-FEAT-Payment_Confirmation_Flow

## Task Information

| Field | Value |
|-------|-------|
| **ID** | TASK-008 |
| **Priority** | P0 - Critical |
| **Type** | FEAT |
| **Status** | created |
| **Created** | 2026-02-18 |
| **Created By** | 01_Product_Manager |
| **Assigned To** | 03_Full_Stack_Developer |

---

## Description

Implement the complete payment confirmation business logic. When admin confirms a payment, the system must: update payment status, clear the hold timer, and handle game status transitions. This is the most critical business flow in the MVP.

---

## Acceptance Criteria

### Confirm Payment (payment_status → 'confirmed')
- [ ] Clears `hold_expires_at` (set to NULL) — spot becomes permanent
- [ ] Updates `payment_status` to `confirmed`
- [ ] Updates `updated_at` timestamp
- [ ] Sets a flag/trigger for WhatsApp notification (TASK-009 will implement the actual send)
- [ ] Returns updated registration

### Refund Payment (payment_status → 'refunded')
- [ ] Updates `payment_status` to `refunded`
- [ ] Registration is excluded from `current_players` count
- [ ] If game was `full` and now has available spots, changes status to `open`
- [ ] Returns updated registration

### Game Status Transitions
- [ ] When `current_players` (confirmed + active holds) reaches `max_players` → status = `full`
- [ ] When `current_players` drops below `max_players` (refund or removal) and status was `full` → status = `open`
- [ ] Status transitions are atomic (no race conditions)

### Edge Cases
- [ ] Cannot confirm a registration that is already confirmed (idempotent — return success but no-op)
- [ ] Cannot confirm a registration for a cancelled game
- [ ] Expired hold: confirming payment on an expired hold should still work (admin manually verifying late payment)

---

## Context

### Related Documents
- `CONTEXT/API_Contracts.md` — PATCH /api/admin/registrations/[id] spec
- `CONTEXT/Domain_Context.md` — Payment statuses and rules

### User Stories
- **US-22:** Confirm Payment

### Technical Notes

**This task extends TASK-007's PATCH endpoint** with proper business logic. The PATCH handler in TASK-007 does the basic update; this task adds the domain rules.

**Payment confirmation should be a dedicated service function:**
```typescript
// src/lib/services/payments.ts
export async function confirmPayment(registrationId: string) {
  // 1. Update registration: payment_status='confirmed', hold_expires_at=null
  // 2. Recalculate game current_players
  // 3. Update game status if needed
  // 4. Return updated registration
}
```

**Game status recalculation:**
After any payment status change, query `games_with_counts` to get the real `current_players` and compare with `max_players` to determine if status should change.

---

## Deliverables

- [ ] `src/lib/services/payments.ts` — Payment confirmation logic
- [ ] Game status auto-transition logic
- [ ] Edge case handling (expired holds, already confirmed, cancelled games)

---

## Blockers

- **Depends on:** TASK-007 (Admin Registrations API) — extends the PATCH endpoint

---

*Task created: 2026-02-18 by 01_Product_Manager*
