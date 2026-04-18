import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showOTP, setShowOTP] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, verifyOTP } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (!showOTP) {
        const data = await login(email, password);

        if (data.role === "admin") navigate("/dashboard");
        else navigate("/user-dashboard");
      } else {
        const data = await verifyOTP(email, otp);

        if (data.role === "admin") navigate("/dashboard");
        else navigate("/user-dashboard");
      }
    } catch (err) {
      if (err.needsVerification) {
        setShowOTP(true);
        setError("Account not verified. OTP sent to your email.");
      } else {
        setError(err?.message || "Login failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 min-h-screen flex items-center justify-center text-white">
      <div className="bg-white/10 backdrop-blur-md p-10 rounded-xl shadow-lg w-full max-w-md">

        <h2 className="text-4xl font-bold mb-6 text-center">
          Welcome
        </h2>

        <p className="text-gray-300 text-center mb-8">
          Login to book and manage your events
        </p>

        {/* ✅ Error */}
        {error && (
          <p className="text-red-400 text-center mb-4">{error}</p>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>

          {!showOTP ? (
            <>
              {/* Email */}
              <div>
                <label className="block text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-lg bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-gray-300 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 rounded-lg bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </>
          ) : (
            <>
              {/* OTP */}
              <div>
                <label className="block text-gray-300 mb-2">OTP</label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter OTP"
                  className="w-full px-4 py-3 rounded-lg bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-lg font-bold flex items-center justify-center gap-2"
          >
            {loading
              ? "Processing..."
              : showOTP
              ? "Verify OTP"
              : "Login"}
            <ArrowRight size={20} />
          </button>
        </form>

        <div className="text-center mt-6 text-gray-400">
          <p>
            Don’t have an account?{" "}
            <Link to="/register" className="text-purple-400 hover:underline">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}