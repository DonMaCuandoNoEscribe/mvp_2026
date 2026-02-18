import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromNumber = process.env.TWILIO_WHATSAPP_FROM;

function getClient() {
  if (!accountSid || !authToken) {
    throw new Error('Twilio credentials not configured');
  }
  return twilio(accountSid, authToken);
}

/**
 * Send a WhatsApp message to a Peruvian phone number.
 * @param to - 9-digit Peruvian number (e.g. "999123456")
 * @param body - Message text
 */
export async function sendWhatsApp(to: string, body: string): Promise<void> {
  const client = getClient();
  await client.messages.create({
    from: fromNumber,
    to: `whatsapp:+51${to}`,
    body,
  });
}
