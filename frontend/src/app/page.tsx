import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { redirect } from "next/navigation";
import { Calendar } from "lucide-react";
import GoogleSignInButton from "@/components/GoogleSignIn";

export default async function Home() {
  const session = await getServerSession(authOptions);

  //  Redirect if logged in
  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <Card className="w-87.5 shadow-lg">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
            <Calendar className="h-6 w-6 text-blue-600" />
          </div>
          <CardTitle className="text-2xl">Call Alert System</CardTitle>
          <CardDescription>
            Sync your Google Calendar and get a phone call 5 minutes before any event.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <GoogleSignInButton />
        </CardContent>
      </Card>
    </div>
  );
}