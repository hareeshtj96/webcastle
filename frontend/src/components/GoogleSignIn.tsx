"use client";

import { Button } from "./ui/button";
import { signIn } from "next-auth/react";
import { useState } from "react";

export default function GoogleSignInButton() {
    const [isLoading, setIsLoading] = useState(false);

    // Handle Google Login
    const handleLogin = async () => {
        setIsLoading(true);

        await signIn("google", { callbackUrl: "/dashboard" });
    };

    return (
        <Button className="w-full" onClick={handleLogin} disabled={isLoading}>
            {isLoading ? "Connecting..." : "Sign in with Google"}
        </Button>
    )
}