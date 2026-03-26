import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {

    const navigate = useNavigate();

    return (
        <div className="bg-primary text-light p-4 flex justify-between">
            <h1 className="font-bold text-lg">Golf Charity</h1>

            <div className="flex gap-4 items-center">
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/leaderboard">Leaderboard</Link>
                <Link to="/admin">Admin</Link>

                <button
                    onClick={() => {
                        localStorage.removeItem("token");
                        localStorage.removeItem("role");
                        navigate("/");
                    }}
                    className="bg-gradient-to-r from-red-500 to-pink-500 px-4 py-2 rounded-lg text-white hover:scale-105 transition"
                >
                    Logout
                </button>
            </div>
        </div>
    );
}