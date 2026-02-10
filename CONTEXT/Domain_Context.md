# DOMAIN CONTEXT - Liga MVP

## Overview

Liga is a court booking and open games platform for volleyball in Peru. Users can browse available games, join without creating an account, and pay via local methods (Yape/Plin).

---

## Business Model

### Court Details
- **Location:** Indoor court in Cusco, Peru
- **Sports:** Volleyball (MVP), expandable to futsal/basketball
- **Ownership:** Privately owned, no rent cost to operator
- **Operating Hours:** TBD (likely evenings and weekends)

### Revenue Model
- Players pay per game slot (e.g., S/20 per person)
- No subscription or membership fees
- Revenue = Price × Players - Operating costs (lights, equipment)

---

## Game Rules

### Game Types
- **Open Game (Partido Abierto):** Anyone can join, first-come first-served
- **Private Game:** Future feature, not in MVP

### Volleyball Specifics

**Skill Levels:**
| Level | Description |
|-------|-------------|
| 1 | Principiante - Just learning |
| 2 | Básico - Knows the basics |
| 3 | Intermedio - Regular recreational player |
| 4 | Avanzado - Competitive amateur |
| 5 | Experto - Former/current competitive player |

**Team Size:**
- Standard: 6 vs 6 (12 players)
- Can configure per game (e.g., 4v4 = 8 players)

### Game Statuses
| Status | Description |
|--------|-------------|
| open | Accepting registrations |
| full | All spots taken |
| cancelled | Game will not happen |
| completed | Game has finished |

---

## Registration Rules

### Join Requirements
- **Name:** Required (first name minimum)
- **WhatsApp:** Required (Peru format: 9XX XXX XXX)
- **Skill Level:** Required (1-5)

### Spot Reservation
- Spots are reserved on a first-come, first-served basis
- Registration does NOT guarantee a spot until payment is confirmed
- Unpaid registrations may be released 24h before game

### Capacity Rules
- Maximum players set per game
- When max reached, status changes to "full"
- Waitlist: Future feature, not in MVP

---

## Payment Rules

### Accepted Methods

| Method | Priority | Notes |
|--------|----------|-------|
| Yape | Primary | Most common in Peru |
| Plin | Primary | Second most common |
| BCP Transfer | Secondary | Bank transfer |
| Efectivo (Cash) | Discouraged | Only at court, tracking issues |

### Payment Flow
1. User registers for game
2. Confirmation page shows Yape/Plin QR code
3. User pays manually via their banking app
4. Admin verifies payment received
5. Admin marks registration as "paid"
6. System sends WhatsApp confirmation

### Payment Statuses
| Status | Description |
|--------|-------------|
| pending | Registered but not paid |
| confirmed | Payment verified by admin |
| refunded | Money returned (cancellation) |

### Payment Amounts
- Set per game (typically S/15 - S/30)
- Displayed in Peruvian Soles (S/)
- All prices include any fees

---

## Cancellation Policy

### Player Cancellations
| Timing | Policy |
|--------|--------|
| 24+ hours before | Full refund |
| 12-24 hours before | 50% refund or credit |
| < 12 hours before | No refund |
| No-show | No refund, flagged for tracking |

### Game Cancellations (by Admin)
- All players receive full refund
- WhatsApp notification sent to all registered players
- Refund processed within 48 hours

### No-Show Tracking
- Players who no-show are flagged
- After 2 no-shows: Warning message
- After 3 no-shows: May be blocked from future games

---

## Admin Operations

### Creating a Game
Required fields:
- Title (e.g., "Vóley Pick-up")
- Sport (volleyball for MVP)
- Date
- Start time
- End time
- Max players
- Price (in soles)
- Location (optional, can have default)
- Notes (optional)

### Managing Registrations
Admin can:
- View all registrations for a game
- See payment status
- Mark payments as confirmed
- Contact players via WhatsApp
- Remove no-shows

### Game Day Operations
1. Check registration list
2. Verify all payments confirmed
3. At the court: Check in players
4. After game: Mark as completed

---

## Glossary

| Term | Definition |
|------|------------|
| Cancha | Court |
| Partido | Game/Match |
| Jugador | Player |
| Armador | Setter (volleyball) |
| Remate | Spike |
| Bloqueo | Block |
| Saque | Serve |
| Yape | Mobile payment app (BCP) |
| Plin | Mobile payment app (Interbank/BBVA/Scotiabank) |

---

*Context document: Domain*
*Project: Liga MVP*
*Last updated: January 2026*
