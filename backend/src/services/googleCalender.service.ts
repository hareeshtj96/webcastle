import { google } from 'googleapis';
import { env } from '../config/env';
import { decrypt } from '../utils/crypto';


export async function getUpcomingEvents(encryptedRefreshToken: string) {
    // security measurements
    const refreshToken = decrypt(encryptedRefreshToken);

    const oauth2Client = new google.auth.OAuth2(
        env.GOOGLE_CLIENT_ID,
        env.GOOGLE_CLIENT_SECRET,
    );

    oauth2Client.setCredentials({ refresh_token: refreshToken });

    const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

    const now = new Date();
    const afterFiveMins = new Date(now.getTime() + 5 * 60000);

    const res = await calendar.events.list({
        calendarId: 'primary',
        timeMin: now.toISOString(),
        timeMax: afterFiveMins.toISOString(),
        singleEvents: true,
        orderBy: 'startTime',
    });

    return res.data.items || [];
}