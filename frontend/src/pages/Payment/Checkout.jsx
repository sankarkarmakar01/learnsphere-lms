import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import axios from "axios";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { FiArrowLeft } from "react-icons/fi";

const stripePromise = loadStripe(
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
);

const Checkout = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const handlePayment = async () => {
    try {
      const stripe = await stripePromise;

      const response = await axios.post(
        window.BACKEND_URL + "/api/create-checkout-session",
        {
          course: state,
          userId: localStorage.getItem("userId"),
        }
      );

      const session = response.data;
      await stripe.redirectToCheckout({ sessionId: session.id });
    } catch (error) {
      console.error("Error creating Stripe session:", error.message);
      alert("Payment initiation failed. Please try again.");
    }
  };

  if (!state) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center text-gray-600">
        <h2 className="text-2xl font-bold mb-4">No Course Data Found</h2>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
        >
          Go Back Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-indigo-600 hover:text-indigo-800 flex items-center"
        >
          <FiArrowLeft className="mr-2" />
          Back to Course
        </button>

        <div className="grid md:grid-cols-2 gap-6">
          <img
            src={state.image}
            alt={state.title}
            className="w-full h-auto rounded-xl shadow-md"
          />

          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {state.title}
            </h2>
            <p className="text-gray-600 mb-4">
              <strong>Instructor:</strong> {state.createdBy}
            </p>
            <p className="text-gray-700 mb-4">{state.description}</p>

            <div className="text-2xl font-bold text-indigo-600 mb-6 flex items-center">
              <FaIndianRupeeSign className="mr-1" />
              {state.price}
            </div>

            <button
              onClick={handlePayment}
              className="w-full px-6 py-3 bg-indigo-600 text-white text-lg font-semibold rounded-lg hover:bg-indigo-700 transition-all duration-300 cursor-pointer"
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
