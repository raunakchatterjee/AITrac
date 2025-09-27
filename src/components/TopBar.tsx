"use client";
import { FiLogOut } from "react-icons/fi";
import { useRouter } from "next/navigation";

export default function TopBar() {
  const router = useRouter();

  const handleLogout = () => {
    // Clear session and redirect to login
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <div className="w-full flex justify-between items-center p-4 bg-[#2A2740] shadow-md rounded-b-lg">
      <h2 className="text-xl font-bold text-[#9F7AEA]">AITrac Control Panel</h2>
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-[#9F7AEA] to-[#6B46C1] text-white hover:scale-105 transition-transform"
      >
        <FiLogOut />
        Logout
      </button>
    </div>
  );
}
