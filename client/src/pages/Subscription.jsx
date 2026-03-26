import Navbar from "../components/Navbar";
import { createOrder } from "../api/api";

export default function Subscription() {
    const BASE_URL = import.meta.env.VITE_API_URL;

    const handlePayment = async (amount) => {

        const order = await createOrder(amount);

        const options = {
            key: import.meta.env.VITE_RAZORPAY_KEY,
            amount: order.amount,
            currency: "INR",
            name: "Golf Charity",
            description: "Subscription Payment",
            order_id: order.orderId,

            handler: async function (response) {

                const token = localStorage.getItem("token");

                await fetch(
                    `${BASE_URL}/payment/verify?email=${localStorage.getItem("email")}&orderId=${response.razorpay_order_id}&paymentId=${response.razorpay_payment_id}&amount=${amount}`,
                    {
                        method: "POST",
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                alert("Payment Successful 🎉");
            },

            theme: {
                color: "#A27B5C",
            },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    return (
        <div className="bg-primary min-h-screen text-light">
            <Navbar />

            <h1 className="text-3xl text-center mt-6">💳 Subscription</h1>

            <div className="grid md:grid-cols-3 gap-6 p-6">

                {/* BASIC */}
                <div className="glass p-6 text-center">
                    <h2 className="text-xl">Basic</h2>
                    <p className="text-accent text-2xl mt-2">₹99</p>
                    <button
                        onClick={() => handlePayment(99)}
                        className="mt-4 bg-accent px-4 py-2 rounded"
                    >
                        Subscribe ₹99
                    </button>
                </div>

                {/* PRO */}
                <div className="glass p-6 text-center border border-accent">
                    <h2 className="text-xl">Pro</h2>
                    <p className="text-accent text-2xl mt-2">₹199</p>
                    <button
                        onClick={() => handlePayment(199)}
                        className="mt-4 bg-accent px-4 py-2 rounded"
                    >
                        Subscribe ₹199
                    </button>
                </div>

                {/* PREMIUM */}
                <div className="glass p-6 text-center">
                    <h2 className="text-xl">Premium</h2>
                    <p className="text-accent text-2xl mt-2">₹299</p>
                    <button
                        onClick={() => handlePayment(299)}
                        className="mt-4 bg-accent px-4 py-2 rounded"
                    >
                        Subscribe ₹299
                    </button>
                </div>

            </div>
        </div>
    );
}