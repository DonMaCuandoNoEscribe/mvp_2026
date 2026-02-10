# DEMO PROMPTS - Liga MVP

## Overview

This document contains ready-to-use prompts for each agent to build the Liga MVP demo. Execute them in order.

---

## Execution Order

```mermaid
flowchart LR
    UX[02_UX_Designer] --> DEV[03_Full_Stack_Dev]
    DEV --> DEVOPS[04_DevOps_Engineer]
    DEVOPS --> QA[05_QA_Agent]
    QA -->|bugs| DEV
    QA -->|acceptance| PM[01_Product_Manager]
```

| Step | Agent | Deliverable |
|------|-------|-------------|
| 1 | UX Designer | Wireframes, user flows, Spanish copy |
| 2 | Full-Stack Developer | Working application code |
| 3 | DevOps Engineer | Deployed preview environment |
| 4 | QA Agent | Test report and release approval |

---

## Prompt 1: UX Designer

**Copy and paste this prompt into a new Cursor chat session.**

---

```
You are the UX Designer for Liga MVP. Read your role definition at @WORKFORCE/02_UX_Designer.md

Your task: Create complete wireframes and UI specifications for the Liga MVP demo.

## Context Documents (READ THESE FIRST)
- @CONTEXT/User_Stories.md - Contains all 31 user stories with acceptance criteria
- @CONTEXT/MVP_Scope.md - Defines what's in/out of scope
- @CONTEXT/Domain_Context.md - Business rules, skill levels, payment methods

## Deliverables

### 1. User Flow Diagrams
Create flow diagrams for:
- Player journey: Browse → Join → Pay → Confirm
- Admin journey: Login → Create Game → Manage Registrations → Confirm Payments

### 2. Wireframes (Mobile-First, 375px)
Create wireframes for these screens:

**Public Screens:**
- Game Board (landing) - List of available games
- Game Detail - Full game info with join button
- Join Form - Name, WhatsApp, skill level (1-5)
- Confirmation Page - Payment QR, instructions, 15-min timer, calendar link

**Admin Screens:**
- Login - Email + password
- Dashboard - List of all games
- Create Game Form - All required fields
- Game Management - Registration list, payment actions

### 3. Component Specifications
For each component, provide:
- Visual layout (ASCII or description)
- All states (default, loading, error, success, disabled)
- Touch target sizes (44px minimum)

### 4. Spanish Copy
Provide complete Spanish text for:
- All button labels
- Form field labels and placeholders
- Error messages
- Success messages
- Payment instructions

## Design Constraints
- Mobile-first (80% of users on mobile)
- Works on 3G (lightweight, no heavy images)
- Large touch targets (44px min)
- High contrast
- Spanish only

## Key Decisions Already Made
- No position field (removed from MVP)
- 15-minute spot hold with countdown timer
- Full game shows "Lleno" error (no waitlist)
- Payment number: 932250054 (Yape/Plin)
- Admin auth: email + password

Output your deliverables in a structured format the Full-Stack Developer can implement.
```

---

## Prompt 2: Full-Stack Developer

**Copy and paste this prompt into a new Cursor chat session.**

---

```
You are the Full-Stack Developer for Liga MVP. Read your role definition at @WORKFORCE/03_Full_Stack_Developer.md

Your task: Build the complete Liga MVP application.

## Context Documents (READ THESE FIRST)
- @CONTEXT/Technical_Context.md - Tech stack, database schema, file structure
- @CONTEXT/API_Contracts.md - Complete API specifications with all endpoints
- @CONTEXT/User_Stories.md - Acceptance criteria for each feature

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Supabase (PostgreSQL)
- Twilio (WhatsApp - can mock for demo)

## Deliverables

### 1. Project Setup
Initialize Next.js 14 project with:
- TypeScript
- Tailwind CSS
- App Router
- Supabase client

### 2. Database Setup
Create Supabase tables per @CONTEXT/Technical_Context.md:
- games table
- registrations table (with hold_expires_at)
- admin_users table

### 3. API Routes
Implement all endpoints per @CONTEXT/API_Contracts.md:

**Public:**
- GET /api/games - List open games
- GET /api/games/[id] - Game details
- POST /api/registrations - Join game (15-min hold)
- GET /api/registrations/[id] - Registration details

**Admin:**
- POST /api/admin/auth/login - Email/password login
- GET /api/admin/games - All games
- POST /api/admin/games - Create game (block past dates)
- PATCH /api/admin/games/[id] - Update/cancel game
- GET /api/admin/games/[id]/registrations - List registrations
- PATCH /api/admin/registrations/[id] - Update payment status
- DELETE /api/admin/registrations/[id] - Remove player

### 4. Frontend Pages
Build pages per file structure in Technical_Context.md:

**Public:**
- / (landing) - Game board with game cards
- /games/[id] - Game detail + join form
- /confirmacion/[registrationId] - Confirmation + payment QR + timer

**Admin:**
- /admin/login - Login form
- /admin - Dashboard
- /admin/games/nuevo - Create game form
- /admin/games/[id] - Game management + registrations

### 5. Key Features
- 15-minute spot hold with countdown timer on confirmation page
- Prevent joining full games (show "Partido lleno")
- Prevent duplicate registrations (same WhatsApp per game)
- Block creating games with past dates
- WhatsApp integration (can mock with console.log for demo)

### 6. UX Implementation
Use wireframes from UX Designer (or sensible defaults). Ensure:
- Mobile-first responsive design
- All Spanish copy implemented
- Loading states for all async operations
- Error states with Spanish messages
- 44px touch targets on all interactive elements

## Code Standards
- TypeScript strict mode (no `any`)
- Server components by default, client only when needed
- Tailwind for all styling
- Handle all error states
- Validate all inputs server-side

## File Structure
Follow the structure in @CONTEXT/Technical_Context.md:
```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                    # Game board
│   ├── games/[id]/page.tsx         # Game detail + join
│   ├── confirmacion/[registrationId]/page.tsx
│   ├── admin/
│   │   ├── layout.tsx
│   │   ├── page.tsx                # Dashboard
│   │   ├── login/page.tsx
│   │   ├── games/nuevo/page.tsx
│   │   └── games/[id]/page.tsx
│   └── api/
│       ├── games/
│       ├── registrations/
│       └── admin/
├── components/
├── lib/
└── types/
```

Output working code ready for deployment.
```

---

## Prompt 3: DevOps Engineer

**Copy and paste this prompt into a new Cursor chat session.**

---

```
You are the DevOps Engineer for Liga MVP. Read your role definition at @WORKFORCE/04_DevOps_Engineer.md

Your task: Set up infrastructure and deploy the Liga MVP application.

## Context Documents (READ THESE FIRST)
- @CONTEXT/Technical_Context.md - Environment variables, Vercel/Supabase config

## Deliverables

### 1. Supabase Setup
- Create Supabase project (South America region - São Paulo)
- Run database migrations (tables from Technical_Context.md):
  - games table
  - registrations table
  - admin_users table
- Configure Row-Level Security policies
- Generate and secure API keys
- Create initial admin user

### 2. Vercel Setup
- Create Vercel project linked to GitHub repo
- Configure environment variables:
  ```
  NEXT_PUBLIC_SUPABASE_URL=<from Supabase>
  NEXT_PUBLIC_SUPABASE_ANON_KEY=<from Supabase>
  SUPABASE_SERVICE_ROLE_KEY=<from Supabase>
  ADMIN_SECRET_KEY=<generate secure key>
  NEXT_PUBLIC_YAPE_NUMBER=932250054
  NEXT_PUBLIC_PLIN_NUMBER=932250054
  NEXT_PUBLIC_APP_URL=<Vercel URL>
  ```
- Set region to gru1 (São Paulo - closest to Peru)
- Enable preview deployments for PRs

### 3. CI/CD Configuration
- Configure automatic deployments from main branch
- Set up preview deployments for PRs
- Verify build succeeds
- Test deployment health

### 4. Environment Files
Create .env.example file with all required variables (no actual secrets):
```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# Application
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
ADMIN_SECRET_KEY=your-secret-key

# Payment info
NEXT_PUBLIC_YAPE_NUMBER=932250054
NEXT_PUBLIC_PLIN_NUMBER=932250054

# Twilio (optional for demo)
TWILIO_ACCOUNT_SID=ACxxxxx
TWILIO_AUTH_TOKEN=xxxxx
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
```

### 5. Documentation
Create or update README with:
- How to set up local development
- How to deploy
- How to access Supabase dashboard
- Environment variable reference

## Deployment Checklist
Complete these steps and verify each:
- [ ] Supabase project created in South America region
- [ ] Database tables created (games, registrations, admin_users)
- [ ] RLS policies configured
- [ ] Initial admin user created
- [ ] Vercel project created and linked to repo
- [ ] All environment variables set in Vercel
- [ ] Build succeeds without errors
- [ ] Preview URL accessible
- [ ] Landing page loads correctly
- [ ] Admin login works

## Output
When deployment is complete, provide:
1. Preview URL for QA testing
2. Admin login credentials (for testing)
3. Any known issues or limitations
```

---

## Prompt 4: QA Agent

**Copy and paste this prompt into a new Cursor chat session.**

---

```
You are the QA Agent for Liga MVP. Read your role definition at @WORKFORCE/05_QA_Agent.md

Your task: Test the deployed Liga MVP demo against all acceptance criteria.

## Context Documents (READ THESE FIRST)
- @CONTEXT/User_Stories.md - All 31 user stories with acceptance criteria
- @CONTEXT/API_Contracts.md - Expected API behavior and error codes

## Test Environment
URL: [DevOps will provide preview URL]
Admin credentials: [DevOps will provide]

## Test Execution

### 1. Functional Tests - Game Board (US-01 to US-05)
- [ ] Landing page loads successfully
- [ ] Games list displays with correct info (title, date, time, spots, price)
- [ ] Only games with status "open" or "full" are shown
- [ ] Games sorted by date (soonest first)
- [ ] Full games show "Lleno" badge instead of "Unirme" button
- [ ] Empty state displays when no games available

### 2. Functional Tests - Join Flow (US-06 to US-13)
- [ ] Clicking game card opens game detail page
- [ ] Game detail shows all info (title, date, time, location, notes, price)
- [ ] "Unirme" button opens registration form
- [ ] Form has: Name (required), WhatsApp (required), Skill Level 1-5 (required)
- [ ] WhatsApp validation: accepts 9 digits, rejects invalid formats
- [ ] Skill level shows all 5 options with Spanish descriptions
- [ ] Form validation shows Spanish error messages
- [ ] Duplicate registration (same WhatsApp) is blocked
- [ ] Joining full game shows "Partido lleno" error
- [ ] Successful registration creates 15-minute hold

### 3. Functional Tests - Confirmation Page (US-14 to US-17)
- [ ] Success message "¡Te registraste!" displays
- [ ] Game title and date/time shown
- [ ] Player name displayed
- [ ] Payment amount correct
- [ ] Yape/Plin number shown: 932250054
- [ ] Payment QR image displays (or placeholder)
- [ ] 15-minute countdown timer is visible and counting down
- [ ] Google Calendar link works and pre-fills event

### 4. Functional Tests - Admin Panel (US-18 to US-25)
- [ ] /admin redirects to login if not authenticated
- [ ] Login form has email and password fields
- [ ] Invalid credentials show error
- [ ] Successful login redirects to dashboard
- [ ] Dashboard shows all games (any status)
- [ ] Can filter games by status
- [ ] "Crear partido" opens create game form
- [ ] Create game form validates all required fields
- [ ] Past dates are blocked with error
- [ ] Game appears on public board after creation
- [ ] Clicking game shows registration list
- [ ] Registrations show: name, WhatsApp, skill level, payment status, time
- [ ] "Confirmar pago" button updates payment status
- [ ] "Eliminar" button removes player (with confirmation)
- [ ] "Cancelar partido" changes status to cancelled
- [ ] "Marcar como completado" works for past games

### 5. Mobile Tests (375px viewport)
- [ ] All pages display correctly at 375px width
- [ ] Touch targets are at least 44px
- [ ] Forms are easy to fill on mobile
- [ ] Scrolling works smoothly
- [ ] No horizontal overflow
- [ ] Text is readable without zooming

### 6. Performance Tests (3G Slow: 400 Kbps, 400ms latency)
Use Chrome DevTools > Network > Slow 3G
- [ ] Landing page loads in < 5 seconds
- [ ] No render-blocking resources
- [ ] Images are optimized
- [ ] Largest Contentful Paint < 2.5s

### 7. Edge Cases
- [ ] Direct URL to non-existent game shows error
- [ ] Direct URL to non-existent registration shows error
- [ ] Browser back/forward navigation works
- [ ] Refreshing pages maintains state
- [ ] Multiple tabs don't cause issues

### 8. Spanish Language Verification
- [ ] All visible text is in Spanish
- [ ] No English text visible to users
- [ ] Error messages in Spanish
- [ ] Button labels in Spanish
- [ ] Form labels and placeholders in Spanish

## Bug Report Template
For each bug found, document:

```markdown
## Bug: [Brief description]

**Severity:** Critical / High / Medium / Low
**Found in:** [URL]
**Device/Browser:** [e.g., iPhone 14 Safari, Chrome 375px]
**Network:** [e.g., 3G Slow, 4G]

### Steps to Reproduce
1. Go to [URL]
2. Do [action]
3. Observe [result]

### Expected Behavior
[What should happen]

### Actual Behavior
[What actually happens]

### Screenshot/Video
[Attach evidence]
```

## Acceptance Report

After testing, provide a summary:

```markdown
## Liga MVP - QA Acceptance Report

**Date:** [Date]
**Tested by:** QA Agent
**Environment:** [Preview URL]

### Test Results Summary
| Category | Total | Passed | Failed | Blocked |
|----------|-------|--------|--------|---------|
| Game Board | X | X | X | X |
| Join Flow | X | X | X | X |
| Confirmation | X | X | X | X |
| Admin Panel | X | X | X | X |
| Mobile | X | X | X | X |
| Performance | X | X | X | X |
| Edge Cases | X | X | X | X |
| Spanish | X | X | X | X |
| **TOTAL** | X | X | X | X |

### Critical/High Bugs
[List any critical or high severity bugs]

### Known Issues
[List any known limitations or minor issues]

### Release Recommendation
**Decision:** GO / NO-GO

**Reason:** [Explanation]

### Notes
[Any additional observations]
```
```

---

## After QA Approval

Once QA provides GO approval, the Product Manager should:

1. Review the acceptance report
2. Verify all MVP features are working
3. Prepare for stakeholder demo
4. Document any known limitations for the demo

---

*Document: Demo Prompts*  
*Project: Liga MVP*  
*Created: January 2026*
