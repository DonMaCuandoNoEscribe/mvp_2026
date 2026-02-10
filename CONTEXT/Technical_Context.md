# TECHNICAL CONTEXT - Liga MVP

## Overview

This document defines the technical architecture, stack decisions, and infrastructure for the Liga MVP.

---

## Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 14.x | React framework with App Router |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 3.x | Utility-first styling |
| React | 18.x | UI library |

### Backend
| Technology | Purpose |
|------------|---------|
| Next.js API Routes | Server-side endpoints |
| Supabase Client | Database operations |
| Twilio | WhatsApp API |

### Database
| Technology | Purpose |
|------------|---------|
| Supabase | Hosted PostgreSQL |
| PostgreSQL | Relational database |

### Hosting & Infrastructure
| Service | Purpose |
|---------|---------|
| Vercel | Frontend hosting, serverless functions |
| Supabase | Database hosting |
| Twilio | WhatsApp Business API |

---

## Database Schema

### Tables

#### `games`
```sql
CREATE TABLE games (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  sport TEXT NOT NULL DEFAULT 'volleyball',
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  max_players INTEGER NOT NULL DEFAULT 12,
  price_cents INTEGER NOT NULL,
  location TEXT,
  notes TEXT,
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'full', 'cancelled', 'completed')),
  yape_number TEXT,
  plin_number TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_games_date ON games(date);
CREATE INDEX idx_games_status ON games(status);
```

#### `registrations`
```sql
CREATE TABLE registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  skill_level INTEGER NOT NULL CHECK (skill_level BETWEEN 1 AND 5),
  -- position removed for MVP, may add in future
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'confirmed', 'refunded')),
  hold_expires_at TIMESTAMPTZ,  -- 15-min hold, NULL when confirmed
  payment_reminder_sent BOOLEAN DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_registrations_game_id ON registrations(game_id);
CREATE INDEX idx_registrations_payment_status ON registrations(payment_status);
CREATE INDEX idx_registrations_hold_expires ON registrations(hold_expires_at) 
  WHERE hold_expires_at IS NOT NULL;

-- Unique constraint: one registration per phone per game
CREATE UNIQUE INDEX idx_registrations_unique ON registrations(game_id, whatsapp);
```

#### `admin_users`
```sql
CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Single admin for MVP
INSERT INTO admin_users (email, password_hash) 
VALUES ('admin@liga.pe', 'hashed_password_here');
```

### Row-Level Security (RLS)

```sql
-- Enable RLS
ALTER TABLE games ENABLE ROW LEVEL SECURITY;
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

-- Public can view open/full games
CREATE POLICY "Public can view games" ON games
  FOR SELECT
  USING (status IN ('open', 'full'));

-- Public can insert registrations
CREATE POLICY "Public can register" ON registrations
  FOR INSERT
  WITH CHECK (true);

-- Public can view their own registration (by phone)
CREATE POLICY "Users can view own registrations" ON registrations
  FOR SELECT
  USING (true);  -- Simplified for MVP

-- Service role bypasses RLS for admin operations
```

### Views

```sql
-- Game with registration count (accounts for 15-min holds)
CREATE VIEW games_with_counts AS
SELECT 
  g.*,
  -- current_players: confirmed + active holds (not expired)
  COUNT(r.id) FILTER (
    WHERE r.payment_status = 'confirmed' 
    OR (r.payment_status = 'pending' AND r.hold_expires_at > NOW())
  ) as current_players,
  COUNT(r.id) FILTER (WHERE r.payment_status = 'confirmed') as confirmed_players
FROM games g
LEFT JOIN registrations r ON g.id = r.game_id
GROUP BY g.id;
```

---

## API Endpoints

### Public Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/games` | List open games |
| GET | `/api/games/[id]` | Get game details |
| POST | `/api/registrations` | Join a game (15-min hold) |
| GET | `/api/registrations/[id]` | Get registration details (confirmation page) |

### Admin Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/admin/auth/login` | Admin login (email + password) |
| POST | `/api/admin/auth/logout` | Admin logout |
| GET | `/api/admin/games` | List all games |
| POST | `/api/admin/games` | Create game (blocks past dates) |
| PATCH | `/api/admin/games/[id]` | Update game |
| DELETE | `/api/admin/games/[id]` | Delete game (only if no registrations) |
| GET | `/api/admin/games/[id]/registrations` | List registrations |
| PATCH | `/api/admin/registrations/[id]` | Update registration (payment status) |
| DELETE | `/api/admin/registrations/[id]` | Remove player from game |

### Webhook Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/webhooks/twilio` | Receive WhatsApp responses |

---

## API Response Formats

### Game Object
```typescript
interface Game {
  id: string;
  title: string;
  sport: 'volleyball';
  date: string; // ISO date
  start_time: string; // HH:mm
  end_time: string; // HH:mm
  max_players: number;
  current_players: number;
  price_cents: number;
  location: string | null;
  notes: string | null;
  status: 'open' | 'full' | 'cancelled' | 'completed';
  created_at: string;
}
```

### Registration Object
```typescript
interface Registration {
  id: string;
  game_id: string;
  name: string;
  whatsapp: string;
  skill_level: 1 | 2 | 3 | 4 | 5;
  payment_status: 'pending' | 'confirmed' | 'refunded';
  hold_expires_at: string | null;  // ISO timestamp, null when confirmed
  created_at: string;
}
```

### Error Response
```typescript
interface ErrorResponse {
  error: string;
  code: string;
  details?: Record<string, string>;
}
```

---

## Environment Variables

### Required

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# Twilio WhatsApp
TWILIO_ACCOUNT_SID=ACxxxxx
TWILIO_AUTH_TOKEN=xxxxx
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886

# Application
NEXT_PUBLIC_APP_URL=https://liga.pe
ADMIN_SECRET_KEY=xxxxx  # For admin API authentication
```

### Optional

```bash
# Analytics
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=xxxxx

# Payment info (displayed to users)
NEXT_PUBLIC_YAPE_NUMBER=932250054
NEXT_PUBLIC_PLIN_NUMBER=932250054
```

---

## WhatsApp Integration

### Provider: Twilio

**Setup Required:**
1. Twilio account with WhatsApp Business API
2. Approved WhatsApp Business number
3. Message templates approved by WhatsApp

### Message Sending

```typescript
import twilio from 'twilio';

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

async function sendWhatsApp(to: string, body: string) {
  await client.messages.create({
    from: process.env.TWILIO_WHATSAPP_FROM,
    to: `whatsapp:+51${to}`, // Peru country code
    body,
  });
}
```

### Phone Number Format
- Store as: `999123456` (9 digits, no country code)
- Send as: `+51999123456` (with country code)

---

## Google Calendar Integration

### Generating Calendar Links

No API required - generate URLs directly:

```typescript
function generateGoogleCalendarLink(game: Game): string {
  const startDate = new Date(`${game.date}T${game.start_time}`);
  const endDate = new Date(`${game.date}T${game.end_time}`);
  
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: game.title,
    dates: `${formatDate(startDate)}/${formatDate(endDate)}`,
    details: `Liga - ${game.title}\nPrecio: S/${game.price_cents / 100}`,
    location: game.location || '',
  });
  
  return `https://calendar.google.com/calendar/render?${params}`;
}

function formatDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}
```

---

## File Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                    # Game board (landing)
│   ├── games/
│   │   └── [id]/
│   │       └── page.tsx            # Game detail + join form
│   ├── confirmacion/
│   │   └── [registrationId]/
│   │       └── page.tsx            # Confirmation + payment
│   ├── admin/
│   │   ├── layout.tsx              # Admin layout with auth
│   │   ├── page.tsx                # Dashboard
│   │   ├── games/
│   │   │   ├── page.tsx            # Games list
│   │   │   ├── nuevo/
│   │   │   │   └── page.tsx        # Create game
│   │   │   └── [id]/
│   │   │       └── page.tsx        # Game management
│   │   └── login/
│   │       └── page.tsx            # Admin login
│   └── api/
│       ├── games/
│       │   ├── route.ts            # GET, POST
│       │   └── [id]/
│       │       └── route.ts        # GET, PATCH, DELETE
│       ├── registrations/
│       │   └── route.ts            # POST
│       ├── admin/
│       │   └── ...                 # Admin endpoints
│       └── webhooks/
│           └── twilio/
│               └── route.ts        # WhatsApp webhook
├── components/
│   ├── ui/                         # Reusable UI components
│   ├── GameCard.tsx
│   ├── JoinForm.tsx
│   ├── PaymentInfo.tsx
│   └── AdminNav.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts               # Browser client
│   │   └── server.ts               # Server client
│   ├── whatsapp.ts                 # Twilio integration
│   ├── calendar.ts                 # Calendar link generation
│   └── utils.ts                    # Helpers
└── types/
    └── index.ts                    # TypeScript types
```

---

## Deployment

### Vercel Configuration

```json
// vercel.json
{
  "framework": "nextjs",
  "regions": ["gru1"],  // São Paulo (closest to Lima)
  "env": {
    "TZ": "America/Lima"
  }
}
```

### Supabase Configuration

- **Region:** South America (São Paulo) - closest to Peru
- **Plan:** Free tier (sufficient for MVP)
- **Pooling:** Session mode (default)

---

## Performance Targets

| Metric | Target | Measurement |
|--------|--------|-------------|
| LCP | < 2.5s | Largest Contentful Paint |
| FID | < 100ms | First Input Delay |
| CLS | < 0.1 | Cumulative Layout Shift |
| TTFB | < 600ms | Time to First Byte |
| Page Load (3G) | < 5s | Full page load on slow 3G |

---

*Context document: Technical*
*Project: Liga MVP*
*Last updated: January 2026*
