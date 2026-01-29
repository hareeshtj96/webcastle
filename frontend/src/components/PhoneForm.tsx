"use client";

import { updatePhoneNumber } from "@/actions/userActions";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState } from "react";

export default function PhoneForm({ initialPhone }: { initialPhone: string }) {
    const [phone, setPhone] = useState(initialPhone);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        // call the server action to update the phone number
        const result = await updatePhoneNumber(phone);

        if (result.error) {
            setMessage(`Error: ${result.error}`);
        } else {
            setMessage("Successfully updated phone number.");
        }
        setLoading(false);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Enter phone number" />
            {message && <p className="text-sm">{message}</p>}

            <Button type="submit" disabled={loading}>
                {loading ? "Saving..." : "Save Phone Number"}
            </Button>
        </form>
    )
}