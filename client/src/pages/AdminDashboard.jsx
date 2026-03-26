import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

const BASE_URL = import.meta.env.VITE_API_URL;

export default function AdminDashboard() {
    const [users, setUsers] = useState([]);
    const [charities, setCharities] = useState([]);
    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem("token");

    const fetchData = async () => {
        try {
            const usersRes = await fetch(`${BASE_URL}/admin/users`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            const charityRes = await fetch(`${BASE_URL}/admin/charities`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setUsers(await usersRes.json());
            setCharities(await charityRes.json());
        } catch (e) {
            alert("Failed to load admin data");
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const runDraw = async () => {
        setLoading(true);

        try {
            const res = await fetch(`${BASE_URL}/admin/draw`, {
                method: "POST",
                headers: { Authorization: `Bearer ${token}` }
            });

            const data = await res.json();
            alert(`Winner: ${data.user?.email} | Prize: ₹${data.prizeAmount}`);
        } catch (e) {
            alert("Draw failed");
        }

        setLoading(false);
    };

    return (
        <div className="bg-primary min-h-screen text-light">
            <Navbar />

            <div className="p-6 space-y-6">

                <h1 className="text-3xl font-bold">Admin Panel</h1>

                {/* DRAW BUTTON */}
                <div className="glass p-5 text-center">
                    <button
                        onClick={runDraw}
                        className="bg-accent px-6 py-3 rounded-lg hover:scale-105 transition"
                    >
                        {loading ? "Running..." : "Run Draw 🎯"}
                    </button>
                </div>

                {/* USERS */}
                <div className="glass p-5">
                    <h2 className="text-xl mb-4">Users</h2>

                    <div className="space-y-2 max-h-60 overflow-auto">
                        {users.map((u) => (
                            <div key={u.id} className="flex justify-between border-b pb-2">
                                <span>{u.email}</span>
                                <span className="text-sm opacity-70">
                                    {u.charity?.name || "No Charity"}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CHARITIES */}
                <div className="glass p-5">
                    <h2 className="text-xl mb-4">Charities</h2>

                    <div className="space-y-2">
                        {charities.map((c) => (
                            <div key={c.id} className="border-b pb-2">
                                {c.name}
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}