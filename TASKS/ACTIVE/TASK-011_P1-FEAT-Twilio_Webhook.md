# P1-FEAT-Twilio_Webhook

## Task Information

| Field | Value |
|-------|-------|
| **ID** | TASK-011 |
| **Priority** | P1 - High |
| **Type** | FEAT |
| **Status** | created |
| **Created** | 2026-02-18 |
| **Created By** | 01_Product_Manager |
| **Assigned To** | 03_Full_Stack_Developer |

---

## Description

Implement the Twilio webhook endpoint that receives WhatsApp message callbacks. For MVP, this logs incoming messages for debugging but does not auto-respond. Validates Twilio signature for security.

---

## Acceptance Criteria

- [ ] Endpoint: `POST /api/webhooks/twilio`
- [ ] Accepts `application/x-www-form-urlencoded` content type (Twilio format)
- [ ] Validates Twilio request signature using `twilio.validateRequest()`
- [ ] Rejects requests with invalid signatures (return 403)
- [ ] Logs incoming message details: from number, message body, timestamp
- [ ] Returns `200 OK` with empty TwiML response: `<Response></Response>`
- [ ] Does NOT auto-reply to messages (MVP — admin handles replies manually)

---

## Context

### Related Documents
- `CONTEXT/API_Contracts.md` — Webhook endpoint spec

### Technical Notes

**File location:** `src/app/api/webhooks/twilio/route.ts`

**Twilio signature validation:**
```typescript
import twilio from 'twilio';

export async function POST(request: Request) {
  const body = await request.text();
  const params = new URLSearchParams(body);
  
  const signature = request.headers.get('X-Twilio-Signature') || '';
  const url = `${process.env.NEXT_PUBLIC_APP_URL}/api/webhooks/twilio`;
  
  const isValid = twilio.validateRequest(
    process.env.TWILIO_AUTH_TOKEN!,
    signature,
    url,
    Object.fromEntries(params)
  );
  
  if (!isValid) {
    return new Response('Forbidden', { status: 403 });
  }
  
  // Log incoming message
  console.log('WhatsApp message received:', {
    from: params.get('From'),
    body: params.get('Body'),
    timestamp: new Date().toISOString(),
  });
  
  // Return empty TwiML
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><Response></Response>',
    { headers: { 'Content-Type': 'text/xml' } }
  );
}
```

**For development:** Twilio sandbox doesn't enforce signature validation, but implement it anyway for production readiness.

---

## Deliverables

- [ ] Webhook endpoint with Twilio signature validation
- [ ] Incoming message logging
- [ ] Empty TwiML response

---

## Blockers

- **Depends on:** TASK-009 (WhatsApp Integration) — shared Twilio configuration
- **External:** Twilio webhook URL must be configured in Twilio console

---

*Task created: 2026-02-18 by 01_Product_Manager*
