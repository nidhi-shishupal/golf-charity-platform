import { useEffect, useState } from "react";
import { getDashboard, addScore } from "../api/api";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const [data, setData] = useState(null);
    const [score, setScore] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const fetchData = async () => {
        try {
            const res = await getDashboard(token);
            setData(res);
        } catch (e) {
            alert("Failed to load dashboard");
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleAddScore = async () => {
        if (!score) return alert("Enter score");

        setLoading(true);
        await addScore(token, score);
        setScore("");
        await fetchData();
        setLoading(false);
    };

    if (!data) {
        return (
            <div className="h-screen flex items-center justify-center bg-primary text-light">
                Loading...
            </div>
        );
    }

    return (
        <div className="min-h-screen text-white bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#020617]">
            <Navbar />

            {/* GRID LAYOUT */}
            <div className="p-6 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">

                {/* CARD 1 */}
                <div className="glass p-5 text-white hover:scale-105 transition duration-300">
                    <h3 className="text-sm opacity-70">Welcome</h3>
                    <p className="text-xl font-bold">{data.name}</p>
                </div>

                {/* CARD 2 */}
                <div className="glass p-5 text-white hover:scale-105 transition duration-300">
                    <h3 className="text-sm opacity-70">Total Score</h3>
                    <p className="text-2xl font-bold text-accent">
                        {data.totalScore}
                    </p>
                </div>

                {/* CARD 3 */}
                <div className="glass p-5 text-white hover:scale-105 transition duration-300">
                    <h3 className="text-sm opacity-70">Latest Score</h3>
                    <p className="text-2xl font-bold">
                        {data.latestScore}
                    </p>
                </div>

                {/* CARD 4 */}
                <div className="glass p-5 text-white hover:scale-105 transition duration-300">
                    <h3 className="text-sm opacity-70">Rank</h3>
                    <p className="text-2xl font-bold">
                        #{data.rank}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6">

                {/* CARD 5 */}
                <div className="glass p-5 text-white hover:scale-105 transition duration-300">
                    <h3 className="text-sm opacity-70">Subscription</h3>
                    <p className="text-xl font-semibold mt-2">
                        {data.subscriptionStatus || "Active"}
                    </p>
                </div>

                {/* CARD 6 */}
                <div className="glass p-5 text-white hover:scale-105 transition duration-300">
                    <h3 className="text-sm opacity-70">Charity</h3>
                    <p className="text-xl font-semibold mt-2">
                        Charity: {data.charityName || "Not Selected"}
                    </p>
                </div>

                {/* CARD 7 */}
                <div className="glass p-5 text-white hover:scale-105 transition duration-300">
                    {/* ACTION BUTTONS */}
                    <div className="p-6 flex gap-4 justify-center">

                        <button
                            onClick={() => navigate("/subscription")}
                            className="bg-gradient-to-r from-indigo-500 to-cyan-500 px-6 py-2 rounded-lg hover:scale-105 transition"
                        >
                            Subscribe
                        </button>

                        <button
                            onClick={() => navigate("/charity")}
                            className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-2 rounded-lg hover:scale-105 transition"
                        >
                            Select Charity
                        </button>

                    </div>
                    <div className="glass p-5 hover:scale-105 transition">
                        <p className="text-sm opacity-70">Winnings</p>
                        <h2 className="text-xl font-semibold mt-2 text-accent">
                            ₹{data.totalWinnings || 0}
                        </h2>
                    </div>
                </div>
            </div>

            {/* ADD SCORE SECTION */}
            <div className="p-6">
                <div className="glass p-6 max-w-md mx-auto">
                    <h3 className="mb-4 text-lg">Add New Score</h3>

                    <input
                        type="number"
                        value={score}
                        placeholder="Enter score"
                        className="w-full p-3 mb-4 rounded bg-secondary text-white placeholder-gray-400 outline-none"
                        onChange={(e) => setScore(e.target.value)}
                    />

                    <button
                        onClick={handleAddScore}
                        disabled={loading}
                        className="w-full bg-accent p-3 rounded hover:opacity-90 transition"
                    >
                        {loading ? "Adding..." : "Add Score"}
                    </button>
                </div>
            </div>
        </div>
    );
}