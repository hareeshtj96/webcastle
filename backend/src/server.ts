import { app } from "./app";
import { connectDB } from "./config/db";
import { startEventReminder } from "./jobs/eventReminder";
import { env } from './config/env';

async function bootstrap() {
    try {
        await connectDB();

        // Start the event reminder job
        startEventReminder();

        app.listen(env.PORT, () => {
            console.log(`Server running on http://localhost:${env.PORT}`);
        })
    } catch (error) {
        console.error('Failed to start server', error);
        process.exit(1);
    }
}

bootstrap();
