const BASE_URL = import.meta.env.VITE_API_URL;

export const loginUser = async (data) => {
    const res = await fetch(`${BASE_URL}/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    return res.text(); // JWT token
};

export const getDashboard = async (token) => {
    const res = await fetch(`${BASE_URL}/dashboard`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return res.json();
};

export const getLeaderboard = async (token) => {
    const res = await fetch(`${BASE_URL}/scores/leaderboard`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return res.json();
};

export const addScore = async (token, score) => {
    const res = await fetch(`${BASE_URL}/scores?score=${score}`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return res.text();
};

export const createOrder = async (amount) => {
    const token = localStorage.getItem("token");

    const res = await fetch(
        `${BASE_URL}/payment/create-order?amount=${amount}`,
        {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        }
    );

    return res.json();
};

export const selectCharity = async (charityId) => {
    const token = localStorage.getItem("token");

    const res = await fetch(
        `${BASE_URL}/charities/select?charityId=${charityId}`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return res.text();
};