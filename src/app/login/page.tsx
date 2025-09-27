// "use client";
// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";

// export default function LoginPage() {
//   const router = useRouter();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   useEffect(() => {
//     const user = localStorage.getItem("user");
//     if (user) router.push("/dashboard"); // redirect if already logged in
//   }, [router]);

//   const handleLogin = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (email === "admin@aitrac.com" && password === "password123") {
//       localStorage.setItem("user", email);
//       router.push("/dashboard");
//     } else {
//       alert("Invalid credentials");
//     }
//   };

//   return (
//     <div className="m-4 w-2xl flex items-center justify-center min-h-screen bg-darkbg">
//       <div className="w-full max-w-md p-8 rounded-xl shadow-lg bg-panel">
//         <h1 className="text-3xl font-bold text-gradient text-center mb-6">
//           AITrac Login
//         </h1>

//         <form className="flex flex-col gap-4" onSubmit={handleLogin}>
//           {/* Email Input */}
//           <div className="flex flex-col">
//             <label className="mb-1 text-gray-300">Email</label>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               placeholder="admin@aitrac.com"
//               className="rounded-xl border border-gray-600 p-3 bg-darkbg focus:border-primary focus:ring-1 focus:ring-primary text-white"
//             />
//           </div>

//           {/* Password Input */}
//           <div className="flex flex-col">
//             <label className="mb-1 text-gray-300">Password</label>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               placeholder="********"
//               className="rounded-xl border border-gray-600 p-3 bg-darkbg focus:border-primary focus:ring-1 focus:ring-primary text-white"
//             />
//           </div>

//           {/* Login Button */}
//           <button
//             type="submit"
//             className="py-3 rounded-full bg-gradient-to-r from-[#9F7AEA] to-[#6B46C1] text-white font-semibold hover:scale-105 transition-transform"
//           >
//             Login
//           </button>
//           <button
//             className="mt-0 bg-primary hover:bg-secondary text-white font-semibold py-3 rounded-xl transition-all" onClick={() => router.push("/register")}
//           >
//             Register
            
//           </button>
//         </form>

//         {/* Links */}
//         <div className="mt-4 flex justify-between text-sm text-gray-400">
//           <a href="/forgot-password" className="hover:text-primary">
//             Forgot Password?
//           </a>
//           <a href="/otp-login" className="hover:text-primary">
//             Login with OTP
//           </a>
//         </div>
//       </div>

"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) router.push("/dashboard"); // redirect if already logged in
  }, [router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "admin@aitrac.com" && password === "password123") {
      localStorage.setItem("user", email);
      router.push("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="m-4 w-2xl flex items-center justify-center min-h-screen bg-darkbg">
      <div className="w-full max-w-md p-8 rounded-xl shadow-lg bg-panel">
        <h1 className="text-3xl font-bold text-gradient text-center mb-6">
          AITrac Login
        </h1>

        {/* Login Form */}
        <form className="flex flex-col gap-4" onSubmit={handleLogin}>
          {/* Email Input */}
          <div className="flex flex-col">
            <label className="mb-1 text-gray-300">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="admin@aitrac.com"
              className="rounded-xl border border-gray-600 p-3 bg-darkbg focus:border-primary focus:ring-1 focus:ring-primary text-white"
            />
          </div>

          {/* Password Input */}
          <div className="flex flex-col">
            <label className="mb-1 text-gray-300">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="********"
              className="rounded-xl border border-gray-600 p-3 bg-darkbg focus:border-primary focus:ring-1 focus:ring-primary text-white"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="py-3 rounded-full bg-gradient-to-r from-[#9F7AEA] to-[#6B46C1] text-white font-semibold hover:scale-105 transition-transform"
          >
            Login
          </button>
        </form>

        {/* ✅ Register Button outside the form, no alerts */}
        <button
          onClick={() => router.push("/register")}
          className="w-full mt-4 bg-primary hover:bg-secondary text-white font-semibold py-3 rounded-xl transition-all"
        >
          Register
        </button>

        {/* Links */}
        <div className="mt-4 flex justify-between text-sm text-gray-400">
          <Link href="/forgot-password" className="hover:text-primary">
            Forgot Password?
          </Link>
          <Link href="/otp-login" className="hover:text-primary">
            Login with OTP
          </Link>
        </div>
      </div>
    </div>
  );
}

//     </div>
//   );
// }

