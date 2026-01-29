import dotenv from 'dotenv';
dotenv.config();

export const env = {
    MONGODB_URI: process.env.MONGODB_URI!,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID!,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET!,
    TWILIO_SID: process.env.TWILIO_SID!,
    TWILIO_TOKEN: process.env.TWILIO_TOKEN!,
    TWILIO_PHONE_NUMBER: process.env.TWILIO_PHONE_NUMBER!,
    PORT: Number(process.env.PORT || 5000),
    TOKEN_ENCRYPTION_KEY: process.env.TOKEN_ENCRYPTION_KEY!,
}