"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function OTPLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock sending OTP
    console.log("Sending OTP to:", email);
    setOtpSent(true);
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock verification: accept '123456' as OTP
    if (otp === "123456") {
      localStorage.setItem("user", email);
      router.push("/dashboard");
    } else {
      setError("Invalid OTP");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-[#1A192F]">
      <div className="bg-[#1C1B2E] p-8 rounded-xl shadow-2xl w-96">
        <h1 className="text-3xl font-bold text-[#9F7AEA] mb-6 text-center">Login with OTP</h1>

        {!otpSent ? (
          <form onSubmit={handleSendOTP} className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-3 rounded bg-[#2A2740] border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
            <button
              type="submit"
              className="py-2 rounded-full bg-gradient-to-r from-[#9F7AEA] to-[#6B46C1] text-white font-semibold hover:scale-105 transition-transform"
            >
              Send OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOTP} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="p-3 rounded bg-[#2A2740] border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
              type="submit"
              className="py-2 rounded-full bg-gradient-to-r from-[#9F7AEA] to-[#6B46C1] text-white font-semibold hover:scale-105 transition-transform"
            >
              Verify OTP
            </button>
          </form>
        )}

        <div className="mt-4 text-center text-gray-300">
          Back to{" "}
          <Link href="/login" className="text-[#9F7AEA] font-semibold hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
