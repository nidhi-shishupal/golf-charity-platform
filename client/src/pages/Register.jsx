import { useState } from "react";

export default function Register() {

    const BASE_URL = import.meta.env.VITE_API_URL;
    const [form, setForm] = useState({});

    const handleRegister = async () => {
        await fetch(`${BASE_URL}/users/signup`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        alert("Registered!");
        window.location.href = "/";
    };

    return (
        <div className="h-screen flex items-center justify-center bg-primary">
            <div className="glass p-8 w-96 text-light space-y-4">

                <h2 className="text-2xl font-bold text-center">Create Account</h2>

                <input
                    autoComplete="off"
                    placeholder="Name"
                    className="w-full p-3 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-accent"
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                />

                <input
                    autoComplete="off"
                    placeholder="Email"
                    className="w-full p-3 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-accent"
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />

                <input
                    autoComplete="new-password"
                    type="password"
                    placeholder="Password"
                    className="w-full p-3 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-accent"
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                />

                <button
                    onClick={handleRegister}
                    className="w-full bg-accent py-3 rounded-lg hover:scale-105 transition"
                >
                    Register
                </button>

            </div>
        </div>
    );
}