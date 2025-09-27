// "use client";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { FiHome, FiMap, FiBarChart2, FiSliders } from "react-icons/fi";

// const navItems = [
//   { name: "Dashboard", href: "/dashboard", icon: FiHome },
//   { name: "Stabling Map", href: "/dashboard/stabling", icon: FiMap },
//   { name: "Audit & Analytics", href: "/dashboard/audit", icon: FiBarChart2 },
//   { name: "What-If Simulator", href: "/dashboard/simulator", icon: FiSliders },
// ];

// export default function Sidebar() {
//   const pathname = usePathname();

//   return (
//     <div className="w-64 bg-[#1C1B2E] h-screen flex flex-col p-4 space-y-4 shadow-lg">
//       <h1 className="text-2xl font-bold text-[#9F7AEA] mb-6">AITrac</h1>
//       {navItems.map((item) => {
//         const isActive = pathname.includes(item.href);
//         const Icon = item.icon;
//         return (
//           <Link
//             key={item.name}
//             href={item.href}
//             className={`flex items-center gap-3 p-3 rounded-lg font-semibold transition
//               ${isActive ? "bg-gradient-to-r from-[#9F7AEA] to-[#6B46C1] text-white" : "text-gray-300 hover:bg-[#2A2740] hover:text-white"}
//             `}
//           >
//             <Icon className="text-lg" />
//             {item.name}
//           </Link>
//         );
//       })}
//     </div>
//   );
// }


// "use client";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { FiHome, FiMap, FiBarChart2, FiSliders } from "react-icons/fi";

// const navItems = [
//   { name: "Dashboard", href: "/dashboard", icon: FiHome },
//   { name: "Stabling Map", href: "/dashboard/stabling", icon: FiMap },
//   { name: "Audit & Analytics", href: "/dashboard/audit", icon: FiBarChart2 },
//   { name: "What-If Simulator", href: "/dashboard/simulator", icon: FiSliders },
// ];

// export default function Sidebar() {
//   const pathname = usePathname();

//   return (
//     <div className="w-64 bg-[#1C1B2E] h-screen flex flex-col p-4 space-y-4 shadow-lg">
//       <h1 className="text-2xl font-bold text-[#9F7AEA] mb-6">AITrac</h1>
//       {navItems.map((item) => {
//         const isActive = pathname.includes(item.href);
//         const Icon = item.icon;
//         return (
//           <Link
//             key={item.name}
//             href={item.href}
//             className={`flex items-center gap-3 p-3 rounded-lg font-semibold transition
//               ${isActive ? "bg-gradient-to-r from-[#9F7AEA] to-[#6B46C1] text-white" : "text-gray-300 hover:bg-[#2A2740] hover:text-white"}
//             `}
//           >
//             <Icon className="text-lg" />
//             {item.name}
//           </Link>
//         );
//       })}
//     </div>
//   );
// }


"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiHome, FiMap, FiBarChart2, FiSliders, FiMenu } from "react-icons/fi";
import { useState } from "react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: FiHome },
  { name: "Stabling Map", href: "/dashboard/stabling", icon: FiMap },
  { name: "Audit & Analytics", href: "/dashboard/audit", icon: FiBarChart2 },
  { name: "What-If Simulator", href: "/dashboard/simulator", icon: FiSliders },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const widthClass = collapsed ? "w-20" : "w-64";
  const gapClass = "gap-4"; // same gap in both modes

  return (
    <div
      className={`h-screen bg-[#1C1B2E] shadow-lg flex flex-col transition-all duration-500 ${widthClass}`}
    >
      {/* Toggle Button + Branding */}
      <div
        className={`flex items-center px-3 py-3 border-b border-gray-700 ${
          collapsed ? "justify-center" : "justify-start"
        } gap-3 focus:outline-none`}
      >
        <button
          className="bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-md focus:outline-none transition"
          onClick={() => setCollapsed(!collapsed)}
        >
          <FiMenu size={24} />
        </button>
        {!collapsed && (
          <h1 className="text-2xl font-bold text-[#9F7AEA] transition-opacity duration-300">
            AITrac
          </h1>
        )}
      </div>

      {/* Sidebar Items */}
      <div
        className={`flex flex-col mt-4 ${gapClass} ${
          collapsed ? "items-center" : "items-start"
        }`}
      >
        {navItems.map((item) => {
          const isActive = pathname.includes(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center p-3 rounded-lg font-semibold transition
                ${isActive
                  ? collapsed
                    ? "text-[#9F7AEA]" // highlight color only for icon when collapsed
                    : "bg-gradient-to-r from-[#9F7AEA] to-[#6B46C1] text-white w-full" // full width highlight when expanded
                  : "text-gray-300 hover:bg-[#2A2740] hover:text-white w-full"} `}
              title={collapsed ? item.name : ""}
            >
              <Icon size={24} />
              <span
                className={`ml-3 overflow-hidden whitespace-nowrap transition-all duration-300 ${
                  collapsed ? "max-w-0 opacity-0" : "max-w-[150px] opacity-100"
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}


