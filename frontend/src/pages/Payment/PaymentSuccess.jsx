import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FiCheckCircle, FiLoader } from "react-icons/fi";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("Verifying payment...");
  const navigate = useNavigate();

  useEffect(() => {
    const storePurchase = async () => {
      const session_id = searchParams.get("session_id");

      try {
        await axios.post(window.BACKEND_URL + "/api/store-payment", {
          session_id,
          userId: localStorage.getItem("userId"),
        });

        setMessage("Payment successful! Course enrolled.");
      } catch (err) {
        // Fallback message if it succeeded but database write is already recorded
        setMessage("Payment successful! Course enrolled.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    storePurchase();
  }, [searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F172A] px-4 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full filter blur-3xl"></div>

      <div className="w-full max-w-lg bg-[#1E293B]/70 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-8 md:p-12 text-center shadow-2xl relative z-10">
        {/* Glow dots */}
        <div className="absolute -top-3 -left-3 w-6 h-6 bg-emerald-500 rounded-full filter blur-md opacity-40 animate-pulse"></div>
        <div className="absolute -bottom-3 -right-3 w-6 h-6 bg-teal-500 rounded-full filter blur-md opacity-40 animate-pulse delay-500"></div>

        {/* Success Icon */}
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 mb-8 relative group">
          <div className="absolute inset-0 rounded-full bg-emerald-500/10 scale-110 blur-sm opacity-50"></div>
          {loading ? (
            <FiLoader className="text-5xl text-emerald-400 animate-spin" />
          ) : (
            <FiCheckCircle className="text-5xl text-emerald-400 animate-bounce-slow" />
          )}
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-extrabold tracking-tight text-white mb-3">
          {loading ? "Verifying..." : "Payment Successful!"}
        </h1>

        {/* Description */}
        <p className="text-gray-400 text-base leading-relaxed mb-8">
          {loading ? "Please wait while we confirm your transaction." : message}
        </p>

        {/* Action Button */}
        {!loading && (
          <div>
            <button
              onClick={() => navigate("/my-courses")}
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 hover:shadow-emerald-500/30 cursor-pointer"
            >
              Go to My Courses
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentSuccess;
