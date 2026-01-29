import twilio from 'twilio';
import { env } from '../config/env';

const client = twilio(env.TWILIO_SID, env.TWILIO_TOKEN);

export async function makeCall(
    phone: string,
    message: string
) {
    return client.calls.create({
        to: phone,
        from: env.TWILIO_PHONE_NUMBER,
        twiml: `<Response><Say>${message}</Say></Response>`,
    });
}