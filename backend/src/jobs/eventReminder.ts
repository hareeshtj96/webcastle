import cron from "node-cron";
import { getUsers } from "../services/user.service";
import { getUpcomingEvents } from "../services/googleCalender.service";
import { makeCall } from "../services/notification.service";
import { normalizePhone } from "../utils/phone.util";

export function startEventReminder() {
    // Check every 5 minutes
    cron.schedule('*/5 * * * *', async () => {
        console.log('Checking upcoming events for users...');

        const users = await getUsers();

        for (const user of users) {
            try {
                const events = await getUpcomingEvents(user.refreshToken!);
                if (!events.length) continue;

                const phone = normalizePhone(user.phoneNumber!);
                if (!phone) continue;

                const eventName = events[0].summary || "Upcoming Event";

                await makeCall(
                    phone,
                    `Hello ${user.name}. You have an event: ${eventName} starting soon.`
                );
                console.log(`📞 Called ${user.email}`);
            } catch (error) {
                console.error('Faied to make call for user:', error);
            }
        }
    })
}