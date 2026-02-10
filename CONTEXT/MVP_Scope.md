# MVP SCOPE - Liga

## Overview

This document defines what is IN and OUT of scope for the Liga MVP, along with success criteria and phase planning.

---

## MVP Goal

**Validate demand for an open games platform in the Peru volleyball community.**

We will consider the MVP successful if we can host games, get players to register and pay, and receive positive feedback about the experience.

---

## Features: IN Scope

### 1. Public Game Board (Landing Page)
**Priority:** P0 - Critical

- Display list of upcoming open games
- Show for each game:
  - Title (e.g., "Vóley Pick-up")
  - Date and time
  - Spots available (e.g., "8/12")
  - Price (e.g., "S/20")
  - "Unirme" (Join) button
- Filter: Only show games with status "open" or "full"
- Mobile-first responsive design
- No login required to view

### 2. Game Detail Page
**Priority:** P0 - Critical

- Full game information
- Current registrations count
- Join button (if spots available)
- Location details
- Game notes/description

### 3. Join Flow
**Priority:** P0 - Critical

- Simple form with:
  - Name (required)
  - WhatsApp number (required, Peru format)
  - Skill level 1-5 (required)
- Form validation
- Submit creates registration
- Redirect to confirmation page
- No account creation required

### 4. Confirmation Page
**Priority:** P0 - Critical

- Show registration confirmation
- Display payment instructions:
  - Yape QR code and number
  - Plin number
  - Amount to pay
- Google Calendar link
- Clear next steps

### 5. WhatsApp Notifications
**Priority:** P1 - High

- On registration: Confirmation + payment instructions
- On payment confirmed: Confirmation message
- 24h before game: Reminder
- On cancellation: Notification + refund info

### 6. Admin Panel
**Priority:** P0 - Critical

- Simple login (password only, single admin)
- Dashboard showing upcoming games
- Create new game form
- View game registrations
- Mark payments as confirmed
- Cancel games

### 7. Manual Payment Verification
**Priority:** P0 - Critical

- Admin receives Yape/Plin payment
- Admin finds registration in panel
- Admin clicks "Confirmar pago"
- System updates status and sends WhatsApp

---

## Features: OUT of Scope (Post-MVP)

### User Accounts
- No user registration/login
- No password management
- No user profiles
- No booking history for users

### Automated Payments
- No Culqi integration
- No MercadoPago
- No automatic payment verification
- No in-app payment processing

### Multiple Courts/Venues
- Single court only
- No venue selection
- No multi-location support

### Advanced Features
- No waitlist functionality
- No recurring games
- No team formation/balancing
- No in-app chat
- No player ratings or reviews
- No friend system

### Other Sports (Initially)
- MVP focuses on volleyball only
- Futsal, basketball, etc. are post-MVP

### Advanced Admin
- No multiple admin accounts
- No role-based permissions
- No analytics dashboard
- No financial reporting

---

## Success Criteria

### Quantitative Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Games Hosted | 10+ | Games with status "completed" |
| Total Registrations | 50+ | Total registration records |
| Payment Conversion | 80%+ | Confirmed / Total registrations |
| Repeat Players | 20%+ | Players who join 2+ games |

### Qualitative Criteria

- Players can successfully find and join games
- Payment flow is clear and works
- WhatsApp notifications are received
- Admin can manage games efficiently
- No critical bugs in production
- Positive verbal feedback from players

### Technical Criteria

- Page loads in < 5s on 3G
- No downtime during game hours
- All forms work on mobile
- WhatsApp messages deliver reliably

---

## Phase Planning

### Phase 1: MVP Launch (Current)
- All P0 features working
- Basic WhatsApp notifications
- Single admin user
- Manual payment verification
- Volleyball only

### Phase 2: Enhancement
- Improve based on user feedback
- Add waitlist functionality
- Add recurring games
- Better admin dashboard
- Payment reminders automation

### Phase 3: Expansion
- Add futsal support
- Add basketball support
- Consider automated payments
- User accounts (optional)
- Multiple courts (if demand)

---

## Constraints

### Technical Constraints
- Must work on slow 3G connections
- Must be mobile-first
- Must use free tier services initially
- Must support Spanish language only

### Business Constraints
- Single court location
- Manual payment verification only
- One admin operator
- Limited marketing budget

### Timeline Constraints
- MVP should be launchable quickly
- Iterate based on real user feedback
- Don't over-engineer for scale

---

## Risks and Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Low adoption | High | Start with personal network, volleyball groups |
| Payment friction | High | Clear instructions, WhatsApp support |
| No-shows | Medium | Track no-shows, consider deposits |
| WhatsApp API issues | Medium | Have backup manual messaging |
| Court scheduling conflicts | Low | Clear calendar, confirmation system |

---

## Definition of Done

A feature is considered DONE when:

1. ✅ Meets all acceptance criteria
2. ✅ Tested on mobile (375px viewport)
3. ✅ Tested on 3G network simulation
4. ✅ Spanish copy reviewed
5. ✅ No console errors
6. ✅ QA Agent approval
7. ✅ Deployed to production

---

## Out of Scope Requests

If stakeholder requests features not in MVP scope:

1. Acknowledge the request
2. Document in "Post-MVP Ideas" section below
3. Explain MVP focus
4. Revisit after MVP validation

### Post-MVP Ideas (Parking Lot)

*Add feature requests here as they come up:*

- [ ] Automated payments (Culqi/MercadoPago)
- [ ] User accounts and login
- [ ] Multiple sports
- [ ] Multiple courts
- [ ] Waitlist
- [ ] Player ratings
- [ ] Team balancing
- [ ] Chat/messaging
- [ ] Recurring games
- [ ] Mobile app (native)

---

*Context document: MVP Scope*
*Project: Liga MVP*
*Last updated: January 2026*
