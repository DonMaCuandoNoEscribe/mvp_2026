# API CONTRACTS - Liga MVP

## Overview

This document defines the complete API contracts for the Liga MVP, including request/response schemas, validation rules, error codes, and examples.

**Base URL:** `https://liga.pe/api` (production) | `http://localhost:3000/api` (development)

**Content-Type:** `application/json`

---

## Table of Contents

1. [Common Types](#common-types)
2. [Error Handling](#error-handling)
3. [Public Endpoints](#public-endpoints)
4. [Admin Endpoints](#admin-endpoints)
5. [Webhook Endpoints](#webhook-endpoints)

---

## Common Types

### Game Object

```typescript
interface Game {
  id: string;                    // UUID
  title: string;                 // e.g., "Vóley Pick-up"
  sport: 'volleyball';           // Fixed for MVP
  date: string;                  // ISO date: "2026-02-15"
  start_time: string;            // "18:00"
  end_time: string;              // "20:00"
  max_players: number;           // e.g., 12
  current_players: number;       // Count of valid registrations
  confirmed_players: number;     // Count with payment confirmed
  price_cents: number;           // e.g., 2000 = S/20
  location: string | null;       // e.g., "Cancha Liga, Cusco"
  notes: string | null;          // Additional info
  status: GameStatus;
  created_at: string;            // ISO timestamp
}

type GameStatus = 'open' | 'full' | 'cancelled' | 'completed';
```

### Registration Object

```typescript
interface Registration {
  id: string;                    // UUID
  game_id: string;               // UUID reference
  name: string;                  // Player name
  whatsapp: string;              // 9 digits, no country code
  skill_level: SkillLevel;
  payment_status: PaymentStatus;
  hold_expires_at: string | null; // ISO timestamp or null if paid
  created_at: string;            // ISO timestamp
}

type SkillLevel = 1 | 2 | 3 | 4 | 5;
type PaymentStatus = 'pending' | 'confirmed' | 'refunded';
```

### Admin User Object

```typescript
interface AdminUser {
  id: string;                    // UUID
  email: string;
  created_at: string;            // ISO timestamp
}

// Note: password_hash is never returned in API responses
```

---

## Error Handling

### Error Response Format

```typescript
interface ErrorResponse {
  error: string;                 // Human-readable message (Spanish)
  code: string;                  // Machine-readable code
  details?: Record<string, string>; // Field-level errors
}
```

### Standard Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `VALIDATION_ERROR` | 400 | Invalid request data |
| `GAME_NOT_FOUND` | 404 | Game ID does not exist |
| `GAME_FULL` | 409 | No spots available |
| `ALREADY_REGISTERED` | 409 | WhatsApp already registered for this game |
| `REGISTRATION_NOT_FOUND` | 404 | Registration ID does not exist |
| `PAST_DATE_NOT_ALLOWED` | 400 | Cannot create game in the past |
| `UNAUTHORIZED` | 401 | Missing or invalid auth token |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `INTERNAL_ERROR` | 500 | Server error |

### Example Error Response

```json
{
  "error": "El número de WhatsApp es inválido",
  "code": "VALIDATION_ERROR",
  "details": {
    "whatsapp": "Debe tener 9 dígitos"
  }
}
```

---

## Public Endpoints

### GET /api/games

List all open and full games (for public game board).

#### Request

```http
GET /api/games
```

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| - | - | - | No parameters |

#### Response

**Status:** `200 OK`

```typescript
interface GamesListResponse {
  games: Game[];
  count: number;
}
```

#### Example Response

```json
{
  "games": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Vóley Pick-up",
      "sport": "volleyball",
      "date": "2026-02-15",
      "start_time": "18:00",
      "end_time": "20:00",
      "max_players": 12,
      "current_players": 8,
      "confirmed_players": 6,
      "price_cents": 2000,
      "location": "Cancha Liga, Cusco",
      "notes": null,
      "status": "open",
      "created_at": "2026-01-27T10:00:00Z"
    }
  ],
  "count": 1
}
```

#### Business Rules

- Only returns games with status `open` or `full`
- Only returns games with date >= today
- Sorted by date ascending (soonest first)
- `current_players` includes registrations with active holds

---

### GET /api/games/[id]

Get detailed information for a single game.

#### Request

```http
GET /api/games/{id}
```

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | string (UUID) | Yes | Game ID |

#### Response

**Status:** `200 OK`

```typescript
interface GameDetailResponse {
  game: Game;
}
```

#### Example Response

```json
{
  "game": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Vóley Pick-up",
    "sport": "volleyball",
    "date": "2026-02-15",
    "start_time": "18:00",
    "end_time": "20:00",
    "max_players": 12,
    "current_players": 8,
    "confirmed_players": 6,
    "price_cents": 2000,
    "location": "Cancha Liga, Cusco",
    "notes": "Traer rodilleras",
    "status": "open",
    "created_at": "2026-01-27T10:00:00Z"
  }
}
```

#### Errors

| Code | When |
|------|------|
| `GAME_NOT_FOUND` | Game ID does not exist or is cancelled/completed |

---

### POST /api/registrations

Register a player for a game.

#### Request

```http
POST /api/registrations
Content-Type: application/json
```

**Request Body:**

```typescript
interface CreateRegistrationRequest {
  game_id: string;         // UUID of the game
  name: string;            // Player name (1-100 chars)
  whatsapp: string;        // 9 digits, no spaces
  skill_level: SkillLevel; // 1-5
}
```

#### Example Request

```json
{
  "game_id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "Carlos",
  "whatsapp": "999123456",
  "skill_level": 3
}
```

#### Validation Rules

| Field | Rules |
|-------|-------|
| `game_id` | Required, valid UUID, game must exist and be open |
| `name` | Required, 1-100 characters, trimmed |
| `whatsapp` | Required, exactly 9 digits, must start with 9 |
| `skill_level` | Required, integer 1-5 |

#### Response

**Status:** `201 Created`

```typescript
interface CreateRegistrationResponse {
  registration: Registration;
  payment_info: {
    amount_cents: number;
    yape_number: string;
    plin_number: string;
    hold_expires_at: string;
  };
}
```

#### Example Response

```json
{
  "registration": {
    "id": "660e8400-e29b-41d4-a716-446655440001",
    "game_id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Carlos",
    "whatsapp": "999123456",
    "skill_level": 3,
    "payment_status": "pending",
    "hold_expires_at": "2026-01-27T10:15:00Z",
    "created_at": "2026-01-27T10:00:00Z"
  },
  "payment_info": {
    "amount_cents": 2000,
    "yape_number": "932250054",
    "plin_number": "932250054",
    "hold_expires_at": "2026-01-27T10:15:00Z"
  }
}
```

#### Errors

| Code | When |
|------|------|
| `VALIDATION_ERROR` | Invalid request data |
| `GAME_NOT_FOUND` | Game does not exist |
| `GAME_FULL` | No spots available (including holds) |
| `ALREADY_REGISTERED` | WhatsApp already registered for this game |

#### Business Rules

1. Creates registration with `payment_status: 'pending'`
2. Sets `hold_expires_at` to current time + 15 minutes
3. Triggers WhatsApp confirmation message
4. If game reaches `max_players`, status changes to `full`
5. Spot is held for 15 minutes, counting toward `current_players`

---

### GET /api/registrations/[id]

Get registration details (for confirmation page).

#### Request

```http
GET /api/registrations/{id}
```

#### Response

**Status:** `200 OK`

```typescript
interface RegistrationDetailResponse {
  registration: Registration;
  game: Game;
  payment_info: {
    amount_cents: number;
    yape_number: string;
    plin_number: string;
    qr_image_url: string;
  };
}
```

#### Example Response

```json
{
  "registration": {
    "id": "660e8400-e29b-41d4-a716-446655440001",
    "game_id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Carlos",
    "whatsapp": "999123456",
    "skill_level": 3,
    "payment_status": "pending",
    "hold_expires_at": "2026-01-27T10:15:00Z",
    "created_at": "2026-01-27T10:00:00Z"
  },
  "game": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Vóley Pick-up",
    "date": "2026-02-15",
    "start_time": "18:00",
    "end_time": "20:00",
    "location": "Cancha Liga, Cusco"
  },
  "payment_info": {
    "amount_cents": 2000,
    "yape_number": "932250054",
    "plin_number": "932250054",
    "qr_image_url": "/images/yape-qr.png"
  }
}
```

---

## Admin Endpoints

All admin endpoints require authentication via Bearer token in the Authorization header.

```http
Authorization: Bearer <jwt_token>
```

---

### POST /api/admin/auth/login

Authenticate admin user.

#### Request

```http
POST /api/admin/auth/login
Content-Type: application/json
```

**Request Body:**

```typescript
interface AdminLoginRequest {
  email: string;
  password: string;
}
```

#### Example Request

```json
{
  "email": "admin@liga.pe",
  "password": "secretpassword"
}
```

#### Response

**Status:** `200 OK`

```typescript
interface AdminLoginResponse {
  user: AdminUser;
  token: string;           // JWT token
  expires_at: string;      // Token expiration (ISO timestamp)
}
```

#### Example Response

```json
{
  "user": {
    "id": "770e8400-e29b-41d4-a716-446655440002",
    "email": "admin@liga.pe",
    "created_at": "2026-01-01T00:00:00Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expires_at": "2026-01-28T10:00:00Z"
}
```

#### Errors

| Code | When |
|------|------|
| `UNAUTHORIZED` | Invalid email or password |

---

### POST /api/admin/auth/logout

Invalidate current session.

#### Request

```http
POST /api/admin/auth/logout
Authorization: Bearer <token>
```

#### Response

**Status:** `200 OK`

```json
{
  "success": true
}
```

---

### GET /api/admin/games

List all games (any status) for admin dashboard.

#### Request

```http
GET /api/admin/games
Authorization: Bearer <token>
```

**Query Parameters:**
| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| status | string | No | all | Filter by status |
| limit | number | No | 50 | Max results |
| offset | number | No | 0 | Pagination offset |

#### Response

**Status:** `200 OK`

```typescript
interface AdminGamesListResponse {
  games: Game[];
  total: number;
  limit: number;
  offset: number;
}
```

#### Example Response

```json
{
  "games": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Vóley Pick-up",
      "sport": "volleyball",
      "date": "2026-02-15",
      "start_time": "18:00",
      "end_time": "20:00",
      "max_players": 12,
      "current_players": 8,
      "confirmed_players": 6,
      "price_cents": 2000,
      "location": "Cancha Liga, Cusco",
      "notes": null,
      "status": "open",
      "created_at": "2026-01-27T10:00:00Z"
    }
  ],
  "total": 1,
  "limit": 50,
  "offset": 0
}
```

---

### POST /api/admin/games

Create a new game.

#### Request

```http
POST /api/admin/games
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**

```typescript
interface CreateGameRequest {
  title: string;           // 1-200 chars
  date: string;            // ISO date, must be future
  start_time: string;      // HH:mm format
  end_time: string;        // HH:mm format, after start_time
  max_players: number;     // 2-50
  price_cents: number;     // 0-100000 (S/0 - S/1000)
  location?: string;       // Optional, 0-500 chars
  notes?: string;          // Optional, 0-1000 chars
}
```

#### Example Request

```json
{
  "title": "Vóley Pick-up",
  "date": "2026-02-15",
  "start_time": "18:00",
  "end_time": "20:00",
  "max_players": 12,
  "price_cents": 2000,
  "location": "Cancha Liga, Cusco",
  "notes": "Traer rodilleras"
}
```

#### Validation Rules

| Field | Rules |
|-------|-------|
| `title` | Required, 1-200 characters |
| `date` | Required, ISO format, must be >= today |
| `start_time` | Required, HH:mm format |
| `end_time` | Required, HH:mm format, must be after start_time |
| `max_players` | Required, integer 2-50 |
| `price_cents` | Required, integer 0-100000 |
| `location` | Optional, max 500 characters |
| `notes` | Optional, max 1000 characters |

#### Response

**Status:** `201 Created`

```typescript
interface CreateGameResponse {
  game: Game;
}
```

#### Errors

| Code | When |
|------|------|
| `VALIDATION_ERROR` | Invalid request data |
| `PAST_DATE_NOT_ALLOWED` | Date is in the past |
| `UNAUTHORIZED` | Not authenticated |

---

### PATCH /api/admin/games/[id]

Update a game.

#### Request

```http
PATCH /api/admin/games/{id}
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**

```typescript
interface UpdateGameRequest {
  title?: string;
  date?: string;
  start_time?: string;
  end_time?: string;
  max_players?: number;
  price_cents?: number;
  location?: string;
  notes?: string;
  status?: 'open' | 'cancelled' | 'completed';
}
```

#### Example Request (Cancel Game)

```json
{
  "status": "cancelled"
}
```

#### Response

**Status:** `200 OK`

```typescript
interface UpdateGameResponse {
  game: Game;
}
```

#### Business Rules

1. Changing status to `cancelled` triggers WhatsApp notifications to all registered players
2. Cannot change date to past date
3. Cannot reduce `max_players` below `current_players`

---

### DELETE /api/admin/games/[id]

Delete a game (only if no registrations).

#### Request

```http
DELETE /api/admin/games/{id}
Authorization: Bearer <token>
```

#### Response

**Status:** `200 OK`

```json
{
  "success": true
}
```

#### Errors

| Code | When |
|------|------|
| `GAME_NOT_FOUND` | Game does not exist |
| `FORBIDDEN` | Game has registrations (use cancel instead) |

---

### GET /api/admin/games/[id]/registrations

List all registrations for a game.

#### Request

```http
GET /api/admin/games/{id}/registrations
Authorization: Bearer <token>
```

#### Response

**Status:** `200 OK`

```typescript
interface GameRegistrationsResponse {
  game: Game;
  registrations: Registration[];
  summary: {
    total: number;
    pending: number;
    confirmed: number;
    refunded: number;
  };
}
```

#### Example Response

```json
{
  "game": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Vóley Pick-up",
    "date": "2026-02-15"
  },
  "registrations": [
    {
      "id": "660e8400-e29b-41d4-a716-446655440001",
      "game_id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "Carlos",
      "whatsapp": "999123456",
      "skill_level": 3,
      "payment_status": "pending",
      "hold_expires_at": "2026-01-27T10:15:00Z",
      "created_at": "2026-01-27T10:00:00Z"
    }
  ],
  "summary": {
    "total": 1,
    "pending": 1,
    "confirmed": 0,
    "refunded": 0
  }
}
```

---

### PATCH /api/admin/registrations/[id]

Update a registration (primarily for payment status).

#### Request

```http
PATCH /api/admin/registrations/{id}
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**

```typescript
interface UpdateRegistrationRequest {
  payment_status?: PaymentStatus;
}
```

#### Example Request (Confirm Payment)

```json
{
  "payment_status": "confirmed"
}
```

#### Response

**Status:** `200 OK`

```typescript
interface UpdateRegistrationResponse {
  registration: Registration;
}
```

#### Business Rules

1. Changing to `confirmed`:
   - Clears `hold_expires_at` (permanent spot)
   - Triggers WhatsApp payment confirmation message
2. Changing to `refunded`:
   - Decrements game's `current_players`
   - If game was `full`, may change to `open`

---

### DELETE /api/admin/registrations/[id]

Remove a player from a game.

#### Request

```http
DELETE /api/admin/registrations/{id}
Authorization: Bearer <token>
```

#### Response

**Status:** `200 OK`

```json
{
  "success": true
}
```

#### Business Rules

1. Decrements game's `current_players`
2. If game was `full`, status changes to `open`
3. Does NOT trigger automatic WhatsApp notification (admin handles manually)

---

## Webhook Endpoints

### POST /api/webhooks/twilio

Receive WhatsApp message callbacks from Twilio.

#### Request

```http
POST /api/webhooks/twilio
Content-Type: application/x-www-form-urlencoded
```

**Twilio Signature Validation Required**

#### Response

**Status:** `200 OK`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Response></Response>
```

---

## Background Jobs

These are not HTTP endpoints but scheduled processes:

### Hold Expiration Job

**Schedule:** Every minute

**Logic:**
1. Find registrations where `hold_expires_at < NOW()` and `payment_status = 'pending'`
2. For each expired registration:
   - Do NOT delete (keep for record)
   - Exclude from `current_players` count
3. If game was `full` and now has available spots, change status to `open`

### Payment Reminder Job

**Schedule:** Every minute

**Logic:**
1. Find registrations where:
   - `payment_status = 'pending'`
   - `created_at + 15 minutes <= NOW()`
   - Reminder not yet sent
2. Send WhatsApp payment reminder
3. Mark reminder as sent

### Game Reminder Job

**Schedule:** Every hour

**Logic:**
1. Find games where:
   - `date` is tomorrow (24 hours from now)
   - `status` is `open` or `full`
2. For each confirmed registration:
   - Send WhatsApp game reminder

---

## Rate Limits

| Endpoint Type | Limit |
|---------------|-------|
| Public endpoints | 60 requests/minute per IP |
| Admin endpoints | 120 requests/minute per token |
| Registration creation | 5 requests/minute per IP |

---

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | Jan 2026 | Initial API contracts for MVP |

---

*Context document: API Contracts*  
*Project: Liga MVP*  
*Last updated: January 2026*
