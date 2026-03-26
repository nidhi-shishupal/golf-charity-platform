import { useState } from "react";
import { loginUser } from "../api/api";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        const token = await loginUser({ email, password });

        if (!token || token.includes("Invalid") || token.includes("not")) {
            alert(token);
            return;
        }

        localStorage.setItem("token", token);
        localStorage.setItem("email", email);

        window.location.href = "/dashboard"; // auto redirect
    };

    return (
        <div className="h-screen flex items-center justify-center bg-primary">
            <div className="glass p-8 w-96 text-light space-y-4">

                <h2 className="text-2xl font-bold text-center">Welcome Back</h2>

                <input
                    autoComplete="off"
                    placeholder="Email"
                    className="w-full p-3 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-accent"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    autoComplete="new-password"
                    type="password"
                    placeholder="Password"
                    className="w-full p-3 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-accent"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleLogin}
                    className="w-full bg-accent py-3 rounded-lg hover:scale-105 transition"
                >
                    Login
                </button>

                <p className="text-sm text-center">
                    Don't have an account?{" "}
                    <a href="/register" className="text-accent">Create one</a>
                </p>

                <p className="text-sm text-center">
                    <a href="/forgot-password" className="text-accent">
                        Forgot Password?
                    </a>
                </p>

            </div>
        </div>
    );
}