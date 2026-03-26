import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Charity() {
    const [charities, setCharities] = useState([]);
    const token = localStorage.getItem("token");

    const BASE_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();
    const fetchCharities = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${BASE_URL}/charities`, {
                headers: {
                    "Authorization": `Bearer ${token}`,
                },
            });

            const data = await res.json();

            const uniqueCharities = Array.from(
                new Map(data.map(item => [item.name, item])).values()
            );

            setCharities(uniqueCharities);

        } catch (e) {
            alert("Failed to load charities");
        }
    };

    useEffect(() => {
        fetchCharities();
    }, []);

    const selectCharity = async (id) => {
        try {
            const res = await fetch(
                `${BASE_URL}/charities/select?charityId=${id}`,
                {
                    method: "POST",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                    },
                }
            );

            const text = await res.text();
            alert(text);

            navigate("/dashboard");

        } catch (e) {
            alert("Error selecting charity");
        }
    };

    return (
        <div className="bg-primary min-h-screen text-light">
            <Navbar />

            <h1 className="text-3xl text-center mt-6">
                ❤️ Select Charity
            </h1>

            <div className="grid md:grid-cols-3 gap-6 p-6">
                {charities.map((c) => (
                    <div key={c.id} className="glass p-6 text-center">
                        <h2 className="text-xl">{c.name}</h2>
                        <p className="mt-2 opacity-70">{c.description}</p>

                        <button
                            onClick={() => selectCharity(c.id)}
                            className="mt-4 bg-accent px-4 py-2 rounded"
                        >
                            Select
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}