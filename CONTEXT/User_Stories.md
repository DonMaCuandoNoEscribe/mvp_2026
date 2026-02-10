# USER STORIES - Liga MVP

## Overview

This document contains all user stories for the Liga MVP, organized by feature area. Each story includes acceptance criteria in Given/When/Then format.

**Roles:**
- **Player**: Person browsing and joining games (no account required)
- **Admin**: Court operator managing games and payments

---

## 1. Public Game Board (Landing Page)

### US-01: View Available Games
**Priority:** P0 - Critical

**As a** player,  
**I want to** see a list of upcoming open games,  
**So that** I can find a game to join.

**Acceptance Criteria:**
- **Given** I visit the landing page
- **When** the page loads
- **Then** I see a list of games with status "open" or "full"
- **And** each game shows: title, date, time, spots available (e.g., "8/12"), price in soles
- **And** games are sorted by date (soonest first)
- **And** past games are not displayed

---

### US-02: View Game Card Details
**Priority:** P0 - Critical

**As a** player,  
**I want to** see key information on each game card,  
**So that** I can quickly decide if I want to join.

**Acceptance Criteria:**
- **Given** I am viewing the game board
- **When** I look at a game card
- **Then** I see:
  - Game title (e.g., "Vóley Pick-up")
  - Date formatted in Spanish (e.g., "Sábado 15 Feb")
  - Time range (e.g., "18:00 - 20:00")
  - Spots indicator (e.g., "8/12 jugadores")
  - Price (e.g., "S/20")
  - "Unirme" button (if spots available)
  - "Lleno" badge (if full)

---

### US-03: Mobile-First Experience
**Priority:** P0 - Critical

**As a** player,  
**I want to** browse games on my phone,  
**So that** I can join from anywhere.

**Acceptance Criteria:**
- **Given** I access the site on a mobile device (375px viewport)
- **When** I browse the game board
- **Then** the layout is optimized for mobile
- **And** buttons are touch-friendly (min 44px tap target)
- **And** text is readable without zooming
- **And** page loads in under 5 seconds on 3G

---

### US-04: Empty State
**Priority:** P1 - High

**As a** player,  
**I want to** see a helpful message when no games are available,  
**So that** I know to check back later.

**Acceptance Criteria:**
- **Given** there are no open or full games
- **When** I visit the landing page
- **Then** I see a friendly message: "No hay partidos disponibles"
- **And** I see a suggestion to check back later

---

### US-05: Full Game Indication
**Priority:** P0 - Critical

**As a** player,  
**I want to** clearly see when a game is full,  
**So that** I don't waste time trying to join.

**Acceptance Criteria:**
- **Given** a game has reached max_players
- **When** I view the game card
- **Then** the "Unirme" button is replaced with "Lleno" badge
- **And** the badge is visually distinct (different color)
- **And** clicking the card still shows game details (read-only)

---

## 2. Game Detail Page

### US-06: View Game Details
**Priority:** P0 - Critical

**As a** player,  
**I want to** see full details of a game,  
**So that** I can decide if it's right for me.

**Acceptance Criteria:**
- **Given** I click on a game card
- **When** the game detail page loads
- **Then** I see:
  - Game title
  - Full date and time
  - Location details
  - Current registrations count
  - Price
  - Game notes/description (if any)
  - "Unirme" button (if spots available)

---

## 3. Join Flow (Registration)

### US-07: Join a Game
**Priority:** P0 - Critical

**As a** player,  
**I want to** register for an open game,  
**So that** I can reserve my spot.

**Acceptance Criteria:**
- **Given** I am on a game detail page with available spots
- **When** I click "Unirme"
- **Then** I see a registration form with:
  - Name field (required)
  - WhatsApp number field (required)
  - Skill level selector 1-5 (required)
- **And** clear labels in Spanish

---

### US-08: Form Validation
**Priority:** P0 - Critical

**As a** player,  
**I want to** see clear validation errors,  
**So that** I can fix my input.

**Acceptance Criteria:**
- **Given** I submit the form with invalid data
- **When** validation fails
- **Then** I see error messages next to invalid fields:
  - Empty name: "Ingresa tu nombre"
  - Invalid WhatsApp: "Ingresa un número válido (9 dígitos)"
  - No skill level: "Selecciona tu nivel"
- **And** the form does not submit until errors are fixed

---

### US-09: WhatsApp Number Format
**Priority:** P0 - Critical

**As a** player,  
**I want to** enter my WhatsApp in a simple format,  
**So that** I don't get confused by formatting.

**Acceptance Criteria:**
- **Given** I am entering my WhatsApp number
- **When** I type my number
- **Then** the field accepts 9 digits (Peru mobile format)
- **And** the field shows placeholder: "999 123 456"
- **And** the field strips spaces and validates 9 digits
- **And** country code (+51) is not required (added automatically)

---

### US-10: Skill Level Selection
**Priority:** P0 - Critical

**As a** player,  
**I want to** indicate my skill level,  
**So that** games can be balanced.

**Acceptance Criteria:**
- **Given** I am filling the registration form
- **When** I select skill level
- **Then** I see 5 options with descriptions:
  - 1 - Principiante
  - 2 - Básico
  - 3 - Intermedio
  - 4 - Avanzado
  - 5 - Experto
- **And** I can only select one level

---

### US-11: 15-Minute Spot Reservation
**Priority:** P0 - Critical

**As a** player,  
**I want to** have my spot held for 15 minutes after registration,  
**So that** I have time to complete payment.

**Acceptance Criteria:**
- **Given** I successfully submit my registration
- **When** the registration is created
- **Then** my spot is held for 15 minutes
- **And** the spot counts toward the game's current_players
- **And** after 15 minutes without payment, the hold expires
- **And** expired holds no longer count toward current_players

---

### US-12: Prevent Joining Full Game
**Priority:** P0 - Critical

**As a** player,  
**I want to** be prevented from joining a full game,  
**So that** I don't waste time filling out a form.

**Acceptance Criteria:**
- **Given** a game has reached max_players (including active holds)
- **When** I try to access the join form
- **Then** I see a "Partido lleno" message
- **And** the registration form is not displayed
- **And** I see a link to return to the game board

---

### US-13: Duplicate Registration Prevention
**Priority:** P0 - Critical

**As a** player,  
**I want to** be notified if I've already registered,  
**So that** I don't accidentally register twice.

**Acceptance Criteria:**
- **Given** I have already registered for a game with my WhatsApp number
- **When** I try to register again with the same number
- **Then** I see a message: "Ya estás registrado para este partido"
- **And** a new registration is not created

---

## 4. Confirmation Page

### US-14: View Registration Confirmation
**Priority:** P0 - Critical

**As a** player,  
**I want to** see confirmation of my registration,  
**So that** I know it was successful.

**Acceptance Criteria:**
- **Given** I successfully submit my registration
- **When** the confirmation page loads
- **Then** I see:
  - Success message: "¡Te registraste!"
  - Game title and date/time
  - My name
  - Payment amount due

---

### US-15: View Payment Instructions
**Priority:** P0 - Critical

**As a** player,  
**I want to** see clear payment instructions,  
**So that** I can pay for my spot.

**Acceptance Criteria:**
- **Given** I am on the confirmation page
- **When** I view payment instructions
- **Then** I see:
  - Yape QR code image
  - Yape number: 932250054
  - Plin number: 932250054
  - Amount to pay (e.g., "S/20")
  - Clear instruction: "Paga en los próximos 15 minutos para confirmar tu lugar"

---

### US-17: 15-Minute Timer Display
**Priority:** P1 - High

**As a** player,  
**I want to** see how much time I have left to pay,  
**So that** I know if my spot is still reserved.

**Acceptance Criteria:**
- **Given** I am on the confirmation page
- **When** my 15-minute hold is active
- **Then** I see a countdown timer
- **And** the timer updates in real-time
- **And** when the timer expires, I see a warning message

---

## 5. Admin Panel

### US-18: Admin Login
**Priority:** P0 - Critical

**As an** admin,  
**I want to** log in securely,  
**So that** only I can manage games.

**Acceptance Criteria:**
- **Given** I navigate to /admin
- **When** I am not authenticated
- **Then** I see a login form with email and password fields
- **And** invalid credentials show an error message
- **And** successful login redirects to admin dashboard
- **And** session persists across browser refreshes

---

### US-19: Admin Dashboard
**Priority:** P0 - Critical

**As an** admin,  
**I want to** see an overview of upcoming games,  
**So that** I can manage them efficiently.

**Acceptance Criteria:**
- **Given** I am logged in as admin
- **When** I view the dashboard
- **Then** I see a list of all games (any status)
- **And** each game shows: title, date, registrations count, status
- **And** I can filter by status (open, full, cancelled, completed)
- **And** games are sorted by date (soonest first)

---

### US-20: Create New Game
**Priority:** P0 - Critical

**As an** admin,  
**I want to** create a new game,  
**So that** players can register.

**Acceptance Criteria:**
- **Given** I am on the admin dashboard
- **When** I click "Crear partido"
- **Then** I see a form with:
  - Title (required)
  - Date (required, must be in the future)
  - Start time (required)
  - End time (required, must be after start)
  - Max players (required, default 12)
  - Price in soles (required)
  - Location (optional)
  - Notes (optional)
- **And** submitting creates the game with status "open"
- **And** past dates are blocked with error: "La fecha debe ser futura"

---

### US-21: View Game Registrations
**Priority:** P0 - Critical

**As an** admin,  
**I want to** see all registrations for a game,  
**So that** I can manage players and payments.

**Acceptance Criteria:**
- **Given** I click on a game in the admin panel
- **When** the game detail page loads
- **Then** I see a list of all registrations with:
  - Player name
  - WhatsApp number (clickable to open WhatsApp)
  - Skill level
  - Payment status (pending/confirmed/refunded)
  - Registration time
  - Hold expiry countdown (if pending and hold active)

---

### US-22: Confirm Payment
**Priority:** P0 - Critical

**As an** admin,  
**I want to** mark a payment as confirmed,  
**So that** the player's spot is secured.

**Acceptance Criteria:**
- **Given** I am viewing a game's registrations
- **When** I click "Confirmar pago" on a pending registration
- **Then** the payment status changes to "confirmed"
- **And** a WhatsApp confirmation is sent to the player
- **And** the hold_expires_at is cleared (permanent spot)

---

### US-23: Remove Player
**Priority:** P0 - Critical

**As an** admin,  
**I want to** remove a player from a game,  
**So that** I can handle no-shows or issues.

**Acceptance Criteria:**
- **Given** I am viewing a game's registrations
- **When** I click "Eliminar" on a registration
- **Then** I see a confirmation dialog
- **And** confirming removes the registration
- **And** the spot becomes available again
- **And** the game status updates if it was "full"

---

### US-24: Cancel Game
**Priority:** P0 - Critical

**As an** admin,  
**I want to** cancel a game,  
**So that** I can handle unforeseen circumstances.

**Acceptance Criteria:**
- **Given** I am viewing a game in the admin panel
- **When** I click "Cancelar partido"
- **Then** I see a confirmation dialog
- **And** confirming changes status to "cancelled"
- **And** the game is hidden from the public game board
- **And** all registered players receive a WhatsApp notification
- **And** refunds are tracked manually (payment status → "refunded")

---

### US-25: Mark Game as Completed
**Priority:** P1 - High

**As an** admin,  
**I want to** mark a game as completed,  
**So that** I can track finished games.

**Acceptance Criteria:**
- **Given** a game's date has passed
- **When** I click "Marcar como completado"
- **Then** the game status changes to "completed"
- **And** the game is hidden from the public game board

---

## 6. WhatsApp Notifications

### US-26: Registration Confirmation Message
**Priority:** P1 - High

**As a** player,  
**I want to** receive a WhatsApp message when I register,  
**So that** I have confirmation and payment instructions.

**Acceptance Criteria:**
- **Given** I successfully register for a game
- **When** the registration is created
- **Then** I receive a WhatsApp message with:
  - Confirmation of registration
  - Game details (title, date, time)
  - Payment instructions
  - Amount to pay
- **And** the message is sent within 30 seconds

**Message Template:** `[TO BE PROVIDED]`

---

### US-27: Payment Reminder Message
**Priority:** P1 - High

**As a** player,  
**I want to** receive a payment reminder,  
**So that** I don't lose my spot.

**Acceptance Criteria:**
- **Given** I registered but haven't paid
- **When** 15 minutes pass after registration
- **Then** I receive a WhatsApp reminder
- **And** the message includes payment instructions
- **And** the message warns that the spot may be released

**Message Template:** `[TO BE PROVIDED]`

---

### US-28: Payment Confirmed Message
**Priority:** P1 - High

**As a** player,  
**I want to** receive confirmation when my payment is verified,  
**So that** I know my spot is secured.

**Acceptance Criteria:**
- **Given** my payment is confirmed by admin
- **When** the payment status changes to "confirmed"
- **Then** I receive a WhatsApp message confirming payment
- **And** the message includes game details

**Message Template:** `[TO BE PROVIDED]`

---

### US-29: Game Reminder Message
**Priority:** P1 - High

**As a** player,  
**I want to** receive a reminder before the game,  
**So that** I don't forget to show up.

**Acceptance Criteria:**
- **Given** I am registered and paid for a game
- **When** 24 hours before the game
- **Then** I receive a WhatsApp reminder with:
  - Game details
  - Location
  - Time

**Message Template:** `[TO BE PROVIDED]`

---

### US-30: Game Cancellation Message
**Priority:** P1 - High

**As a** player,  
**I want to** be notified if a game is cancelled,  
**So that** I know not to show up and can expect a refund.

**Acceptance Criteria:**
- **Given** I am registered for a game
- **When** the admin cancels the game
- **Then** I receive a WhatsApp message with:
  - Cancellation notice
  - Refund information (if payment was confirmed)

**Message Template:** `[TO BE PROVIDED]`

---

## 7. 24-Hour Unpaid Reminder

### US-31: 24-Hour Payment Reminder
**Priority:** P1 - High

**As an** admin,  
**I want** unpaid players to receive a reminder 24 hours before the game,  
**So that** they either pay or I can release their spot.

**Acceptance Criteria:**
- **Given** a player has registered but not paid
- **When** 24 hours before the game
- **Then** they receive a WhatsApp reminder about pending payment
- **And** the reminder includes payment instructions

**Message Template:** `[TO BE PROVIDED]`

---

## Appendix: Decision Log

| Decision | Rationale | Date |
|----------|-----------|------|
| No positions field in MVP | Simplify registration, add later if needed | Jan 2026 |
| 15-minute spot hold | Balance urgency with reasonable payment time | Jan 2026 |
| Show "Game Full" error (no waitlist) | Keep MVP simple, add waitlist post-MVP | Jan 2026 |
| Email + password for admin | Simple auth, single admin for now | Jan 2026 |
| Manual refund tracking | Avoid payment integration complexity | Jan 2026 |

---

*Context document: User Stories*  
*Project: Liga MVP*  
*Last updated: January 2026*
