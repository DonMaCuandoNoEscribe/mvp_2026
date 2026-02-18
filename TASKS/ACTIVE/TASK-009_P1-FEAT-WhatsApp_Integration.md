# P1-FEAT-WhatsApp_Integration

## Task Information

| Field | Value |
|-------|-------|
| **ID** | TASK-009 |
| **Priority** | P1 - High |
| **Type** | FEAT |
| **Status** | created |
| **Created** | 2026-02-18 |
| **Created By** | 01_Product_Manager |
| **Assigned To** | 03_Full_Stack_Developer |

---

## Description

Integrate Twilio WhatsApp Business API to send notifications at key moments: registration confirmation, payment confirmed, game reminder, and game cancellation. Build a reusable WhatsApp service module.

---

## Acceptance Criteria

### WhatsApp Service Module
- [ ] Twilio client initialized in `src/lib/whatsapp.ts`
- [ ] `sendWhatsApp(to: string, body: string)` function handles Peru phone format (+51 prefix)
- [ ] Graceful error handling — WhatsApp failures must NOT block the main operation (fire-and-forget with logging)
- [ ] Function logs send attempts and failures for debugging

### Message 1: Registration Confirmation (US-26)
- [ ] Sent immediately after successful registration (POST /api/registrations)
- [ ] Includes: game title, date, time, payment amount, payment instructions (Yape/Plin numbers)
- [ ] Sent within 30 seconds of registration
- [ ] Message in Spanish

### Message 2: Payment Confirmed (US-28)
- [ ] Sent when admin confirms payment (PATCH registration → confirmed)
- [ ] Includes: confirmation message, game title, date, time, location
- [ ] Message in Spanish

### Message 3: Game Cancellation (US-30)
- [ ] Sent to ALL registered players when admin cancels a game
- [ ] Includes: cancellation notice, refund information (if payment was confirmed)
- [ ] Message in Spanish

### Message 4: Payment Reminder (US-27)
- [ ] Handled by background job (TASK-010), but message template defined here
- [ ] Includes: reminder about pending payment, payment instructions, warning about spot release

### Message 5: Game Reminder — 24h before (US-29)
- [ ] Handled by background job (TASK-010), but message template defined here
- [ ] Includes: game details, location, time

### General
- [ ] All messages in Spanish
- [ ] Phone numbers stored as 9 digits, sent as `+51XXXXXXXXX`
- [ ] WhatsApp send failures are logged but do not cause API errors

---

## Context

### Related Documents
- `CONTEXT/Technical_Context.md` — Twilio setup, phone format, env vars
- `CONTEXT/Domain_Context.md` — Payment methods, game rules
- `CONTEXT/API_Contracts.md` — When messages are triggered

### User Stories
- **US-26:** Registration Confirmation Message
- **US-27:** Payment Reminder Message
- **US-28:** Payment Confirmed Message
- **US-29:** Game Reminder Message
- **US-30:** Game Cancellation Message

### Technical Notes

**File location:** `src/lib/whatsapp.ts`

**Message templates (Spanish):**

```typescript
// Registration confirmation
const registrationMsg = (name: string, game: Game) => 
`¡Hola ${name}! 🏐

Te registraste para *${game.title}*
📅 ${formatDate(game.date)} | ⏰ ${game.start_time} - ${game.end_time}
💰 Precio: S/${game.price_cents / 100}

Para confirmar tu lugar, paga por:
• Yape: ${yapeNumber}
• Plin: ${plinNumber}

Tienes 15 minutos para completar el pago. ¡Nos vemos en la cancha!`;

// Payment confirmed
const paymentConfirmedMsg = (name: string, game: Game) =>
`¡Pago confirmado, ${name}! ✅

Tu lugar está asegurado para *${game.title}*
📅 ${formatDate(game.date)} | ⏰ ${game.start_time} - ${game.end_time}
📍 ${game.location}

¡Nos vemos ahí! 🏐`;

// Game cancellation
const cancellationMsg = (name: string, game: Game, wasConfirmed: boolean) =>
`Hola ${name},

Lamentamos informarte que *${game.title}* del ${formatDate(game.date)} ha sido cancelado.
${wasConfirmed ? '\nTu pago será reembolsado en las próximas 48 horas.' : ''}

Disculpa las molestias. ¡Esperamos verte pronto!`;
```

**Twilio sandbox for development:**
Use Twilio sandbox (`whatsapp:+14155238886`) for development. Production requires approved WhatsApp Business number.

---

## Deliverables

- [ ] `src/lib/whatsapp.ts` — WhatsApp service with Twilio client
- [ ] Message templates for all 5 notification types
- [ ] Integration points in registration and payment confirmation flows
- [ ] Error logging for failed sends

---

## Blockers

- **Depends on:** TASK-004 (Registration API) — hook into registration creation
- **Depends on:** TASK-008 (Payment Flow) — hook into payment confirmation
- **External:** Twilio account needed (can use sandbox for dev)

---

*Task created: 2026-02-18 by 01_Product_Manager*
