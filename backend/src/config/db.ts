import mongoose from "mongoose";
import { env } from "./env";

export async function connectDB() {
    try {
        await mongoose.connect(env.MONGODB_URI);
        console.log('Database Connected');
    } catch (error) {
        console.error('MongoDB error', error);
        process.exit(1);
    }
}