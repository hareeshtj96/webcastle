import GoogleProvider from "next-auth/providers/google";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { NextAuthOptions } from "next-auth";
import { encrypt } from "@/utils/crypto";

export const authOptions: NextAuthOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            authorization: {
                params: {
                    scope: "https://www.googleapis.com/auth/calendar.readonly openid email profile",
                    access_type: "offline",
                    prompt: "consent",
                },
            },
        }),
    ],
    secret: process.env.NEXTAUTH_SECRET,
    callbacks: {
        async signIn({ user, account }: any) {
            await connectDB();
            try {
                const existingUser = await User.findOne({ email: user.email });
                if (existingUser) {
                    if (account?.refresh_token) {
                        existingUser.refreshToken = encrypt(account.refresh_token);
                        await existingUser.save();
                    }
                } else {
                    await User.create({
                        email: user.email,
                        name: user.name,
                        image: user.image,
                        refreshToken: account?.refresh_token
                            ? encrypt(account.refresh_token)
                            : null,
                    });
                }
                return true;
            } catch (error) {
                console.error("Error saving user", error);
                return false;
            }
        },
    },
};