import { useState } from "react";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const BASE_URL = import.meta.env.VITE_API_URL;

    const handleSubmit = async () => {
        if (!email) return alert("Enter email");

        setLoading(true);

        try {
            const res = await fetch(
                `${BASE_URL}/users/forgot-password?email=${email}`,
                { method: "POST" }
            );

            const text = await res.text();
            alert(text);
        } catch (e) {
            alert("Error sending reset email");
        }

        setLoading(false);
    };

    return (
        <div className="h-screen flex items-center justify-center bg-primary text-light">
            <div className="glass p-6 w-80">
                <h2 className="text-xl mb-4">Forgot Password</h2>

                <input
                    placeholder="Enter your email"
                    className="w-full p-2 mb-4 bg-secondary rounded"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <button
                    onClick={handleSubmit}
                    className="w-full bg-accent p-2 rounded"
                >
                    {loading ? "Sending..." : "Send Reset Link"}
                </button>
            </div>
        </div>
    );
}