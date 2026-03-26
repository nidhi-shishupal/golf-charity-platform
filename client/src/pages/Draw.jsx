import { useState } from "react";
import { runDraw } from "../api/api";
import Navbar from "../components/Navbar";

export default function Draw() {
    const [winner, setWinner] = useState(null);
    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem("token");

    const handleDraw = async () => {
        setLoading(true);
        setWinner(null);

        // fake spinning effect
        setTimeout(async () => {
            const res = await runDraw(token);
            setWinner(res);
            setLoading(false);
        }, 2000);
    };

    return (
        <div className="bg-primary min-h-screen text-light text-center">
            <Navbar />

            <h1 className="text-3xl mt-10">🎯 Lucky Draw</h1>

            <button
                onClick={handleDraw}
                className="mt-6 bg-accent px-6 py-3 rounded hover:scale-105 transition"
            >
                Run Draw
            </button>

            {loading && (
                <p className="mt-6 animate-pulse">Spinning... 🎰</p>
            )}

            {winner && (
                <div className="glass mt-10 p-6 max-w-md mx-auto animate-bounce">
                    <h2 className="text-xl">🏆 Winner</h2>
                    <p className="text-2xl font-bold mt-2">
                        {winner.user?.email}
                    </p>
                    <p className="text-accent">
                        Prize: ₹{winner.prizeAmount}
                    </p>
                </div>
            )}
        </div>
    );
}