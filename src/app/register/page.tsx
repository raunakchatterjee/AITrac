"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    // Mock registration
    console.log("Registered:", email, password);
    setSuccess("Registration successful! Redirecting to login...");
    setTimeout(() => router.push("/login"), 2000);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-[#1A192F]">
      <div className="bg-[#1C1B2E] p-8 rounded-xl shadow-2xl w-96">
        <h1 className="text-3xl font-bold text-[#9F7AEA] mb-6 text-center">AITrac Register</h1>
        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 rounded bg-[#2A2740] border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 rounded bg-[#2A2740] border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="p-3 rounded bg-[#2A2740] border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          {success && <p className="text-green-400 text-sm">{success}</p>}
          <button
            type="submit"
            className="py-2 rounded-full bg-gradient-to-r from-[#9F7AEA] to-[#6B46C1] text-white font-semibold hover:scale-105 transition-transform"
          >
            Register
          </button>
        </form>

        <div className="mt-4 text-center text-gray-300">
          Already have an account?{" "}
          <Link href="/login" className="text-[#9F7AEA] font-semibold hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
