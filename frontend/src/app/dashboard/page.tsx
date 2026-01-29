import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import connectDB from "@/lib/db";
import User from "@/models/User";
import PhoneForm from "@/components/PhoneForm";
import SignOutButton from "@/components/SignOutButton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BellRing } from "lucide-react";

export default async function Dashboard() {
    // Get Session
    const session = await getServerSession(authOptions);

    // Protect Route
    if (!session || !session.user?.email) {
        redirect("/");
    }

    await connectDB();
    const user = await User.findOne({ email: session.user.email });

    // Extract phone number 
    const savedPhone = user?.phoneNumber || "";

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="mx-auto max-w-2xl space-y-6">

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                        <p className="text-gray-500 mt-1">
                            Welcome, {session.user.name}
                        </p>
                    </div>
                    <SignOutButton />
                </div>

                {/* Configuration Card */}
                <Card className="shadow-sm">
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <BellRing className="h-5 w-5 text-blue-600" />
                            </div>
                            <CardTitle>Call Alert Configuration</CardTitle>
                        </div>
                        <CardDescription>
                            We will call this number 5 minutes before your Google Calendar events.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {/* Pass the data to the client form */}
                        <PhoneForm initialPhone={savedPhone} />
                    </CardContent>
                </Card>
                <div className="bg-white p-4 rounded-lg border text-sm text-gray-500">
                    <p><strong>Status:</strong> {user?.refreshToken ? "✅ Connected to Google Calendar" : "❌ No Refresh Token Found"}</p>
                    <p><strong>Email:</strong> {user?.email}</p>
                </div>

            </div>
        </div>
    );
}