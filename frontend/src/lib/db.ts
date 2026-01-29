import mongoose from 'mongoose';
import { buffer } from 'stream/consumers';

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
    throw new Error('Please define the MONGODB_URI env variable.')
}

// Prevent multiple connections in development
let cached = (global as any).mongoose;

if (!cached) {
    cached = (global as any).mongoose = { connection: null, promise: null };
}

async function connectDB() {
    if (cached.connection) {
        return cached.connection;
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
        };

        cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
            return mongoose;
        });
    }

    try {
        cached.connection = await cached.promise;
    } catch (error) {
        cached.promise = null;
        throw error;
    }

    return cached.connection;
}

export default connectDB;