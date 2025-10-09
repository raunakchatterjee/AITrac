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
  // Responsive width classes: full width on mobile (top bar), fixed width on desktop
  const desktopWidthClass = collapsed ? "sm:w-20" : "sm:w-64";

  return (
    // On small screens: horizontal top bar (fixed), on larger screens: vertical sidebar
    <div
      className={`bg-[#1C1B2E] shadow-lg transition-all duration-300 ${desktopWidthClass} w-full sm:h-screen fixed sm:relative top-0 left-0 z-40 sm:z-0 flex ${
        // mobile: row, desktop: column
        "flex-row sm:flex-col"
      } items-stretch`}
    >
      {/* Toggle Button + Branding */}
      <div
        className={`flex items-center px-3 py-2 border-b border-gray-700 sm:border-b sm:border-gray-700 ${
          // mobile: space-between so title and toggle align, desktop: start (left column)
          "justify-between sm:justify-start"
        } gap-3 w-full`}
      >
        <div className="flex items-center gap-3">
          <button
            className="bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-md focus:outline-none transition"
            onClick={() => setCollapsed(!collapsed)}
            aria-label="Toggle sidebar"
          >
            <FiMenu size={20} />
          </button>
          {/* show title only on desktop or when not collapsed */}
          <h1
            className={`text-2xl font-bold text-[#9F7AEA] transition-opacity duration-300 sm:block ${
              collapsed ? "opacity-0 max-w-0 overflow-hidden" : "opacity-100"
            }`}
          >
            AITrac
          </h1>
        </div>

        {/* On mobile, include a small branding or empty space for symmetry */}
        <div className="sm:hidden" />
      </div>

      {/* Sidebar Items */}
      <nav
        className={`flex-1 flex ${"sm:flex-col flex-row"} sm:items-start items-center sm:mt-4 mt-0 sm:overflow-y-auto overflow-x-auto gap-2 px-2 py-2`}
        aria-label="Main navigation"
      >
        {navItems.map((item) => {
          const isActive = pathname?.startsWith(item.href) ?? false;
          const Icon = item.icon;

          // Classes that adjust between mobile (icon + label stacked/inline) and desktop
          const baseLinkClass = `flex items-center gap-3 p-2 rounded-lg font-semibold transition-all min-w-0`;
          const activeClass = isActive
            ? "sm:bg-gradient-to-r sm:from-[#9F7AEA] sm:to-[#6B46C1] sm:text-white text-[#9F7AEA]"
            : "text-gray-300 hover:bg-[#2A2740] hover:text-white";

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`${baseLinkClass} ${activeClass} flex-shrink-0 w-auto sm:w-full justify-center sm:justify-start`}
              title={item.name}
            >
              <Icon size={20} />
              <span
                className={`ml-1 overflow-hidden whitespace-nowrap transition-all duration-200 sm:inline ${
                  // hide text when collapsed on desktop; on mobile always show text (space allows scroll)
                  collapsed ? "max-w-0 opacity-0 sm:max-w-0 sm:opacity-0" : "max-w-[140px] opacity-100"
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}


