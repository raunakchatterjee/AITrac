"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";


export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      router.push("/login"); // redirect to login if not authenticated
    } else {
      setAuthenticated(true);
    }
  }, [router]);

  if (!authenticated) return null; // prevent flash of protected content

  return (
    <div className="flex">
      <Sidebar /> {/* Fixed sidebar (becomes topbar on mobile) */}
      <div className="flex-1 flex flex-col min-h-screen pt-16 sm:pt-0">
        <TopBar /> {/* Topbar */}
        <main className="flex-1 p-6 ">{children}</main> {/* Avoid overlap with fixed sidebar on mobile via padding */}
      </div>
    </div>
  );
}

