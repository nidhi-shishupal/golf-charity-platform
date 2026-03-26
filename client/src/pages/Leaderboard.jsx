import { useEffect, useState } from "react";
import { getLeaderboard } from "../api/api";
import Navbar from "../components/Navbar";

export default function Leaderboard() {
    const [data, setData] = useState([]);
    const token = localStorage.getItem("token");

    useEffect(() => {
        getLeaderboard(token).then(setData);
    }, []);

    const top3 = data.slice(0, 3);
    const rest = data.slice(3);

    return (
        <div className="bg-primary min-h-screen text-light">
            <Navbar />

            <h1 className="text-3xl text-center mt-6 font-bold">
                🏆 Leaderboard
            </h1>

            {/* TOP 3 */}
            <div className="flex justify-center gap-6 mt-10 flex-wrap">
                {top3.map((user, index) => (
                    <div
                        key={index}
                        className={`glass p-6 text-center w-40 transform hover:scale-105 transition 
                        ${index === 0 ? "border-2 border-yellow-400" : ""}`}
                    >
                        <h2 className="text-lg font-bold">
                            {index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉"}
                        </h2>
                        <p className="mt-2">{user.name}</p>
                        <p className="text-accent font-bold">
                            {user.score}
                        </p>
                    </div>
                ))}
            </div>

            {/* REST */}
            <div className="mt-10 px-6 max-w-xl mx-auto">
                {rest.map((user, index) => (
                    <div
                        key={index}
                        className="glass flex justify-between p-4 mb-3"
                    >
                        <span>#{index + 4}</span>
                        <span>{user.name}</span>
                        <span className="text-accent">{user.score}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}