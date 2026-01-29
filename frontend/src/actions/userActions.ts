'use server';

import connectDB from "@/lib/db";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function updatePhoneNumber(phone: string) {
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) {
        return { error: "Unauthorized" };
    }

    try {
        // connect db
        await connectDB();

        await User.findOneAndUpdate(
            { email: session.user.email },
            { phoneNumber: phone }
        );

        return { success: true };
    } catch (error) {
        console.error("Database Error:", error);
        return { error: "Failed to update" };
    }
}