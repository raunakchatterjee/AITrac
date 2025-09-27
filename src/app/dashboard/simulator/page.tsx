"use client";
import { useState } from "react";

// Mock train list for simulation
const mockTrains = [
  { id: "101", recommended: "Bay 3" },
  { id: "102", recommended: "Bay 5" },
  { id: "103", recommended: "Bay 2" },
];

export default function SimulatorPage() {
  const [maintenanceToggle, setMaintenanceToggle] = useState(false);
  const [cleaningManpower, setCleaningManpower] = useState(5);
  const [brandingPriority, setBrandingPriority] = useState("XYZ Corp");
  const [simResults, setSimResults] = useState(mockTrains);

  const handleRunSimulation = () => {
    // Simple simulated results logic
    const newResults = mockTrains.map((train) => ({
      ...train,
      recommended:
        maintenanceToggle && train.id === "101"
          ? "Hold"
          : `Bay ${Math.floor(Math.random() * 5) + 1}`,
    }));
    setSimResults(newResults);
  };

  return (
    <div className="flex flex-col space-y-6">
      <h1 className="text-2xl font-bold text-[#9F7AEA]">What-If Simulator</h1>

      {/* Input Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Maintenance toggle */}
        <div className="p-4 rounded-lg bg-[#2A2740] text-white">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={maintenanceToggle}
              onChange={(e) => setMaintenanceToggle(e.target.checked)}
              className="accent-[#9F7AEA]"
            />
            Simulate Maintenance Completion for Train 101
          </label>
        </div>

        {/* Cleaning manpower slider */}
        <div className="p-4 rounded-lg bg-[#2A2740] text-white">
          <label>
            Increase Cleaning Manpower: {cleaningManpower}
          </label>
          <input
            type="range"
            min={1}
            max={10}
            value={cleaningManpower}
            onChange={(e) => setCleaningManpower(Number(e.target.value))}
            className="w-full accent-[#9F7AEA]"
          />
        </div>

        {/* Branding priority dropdown */}
        <div className="p-4 rounded-lg bg-[#2A2740] text-white">
          <label>Prioritize Branding Contract:</label>
          <select
            value={brandingPriority}
            onChange={(e) => setBrandingPriority(e.target.value)}
            className="w-full mt-2 p-2 rounded bg-[#1C1B2E] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option>XYZ Corp</option>
            <option>ABC Ltd</option>
            <option>Metro Branding</option>
          </select>
        </div>
      </div>

      {/* Run Simulation Button */}
      <button
        onClick={handleRunSimulation}
        className="w-40 py-2 rounded-full bg-gradient-to-r from-[#9F7AEA] to-[#6B46C1] text-white font-semibold hover:scale-105 transition-transform"
      >
        Run Simulation
      </button>

      {/* Simulated Results Table */}
      <div className="overflow-auto rounded-lg border border-gray-700">
        <table className="min-w-full divide-y divide-gray-700">
          <thead className="bg-[#1C1B2E]">
            <tr>
              <th className="px-4 py-2 text-left text-gray-300">Train ID</th>
              <th className="px-4 py-2 text-left text-gray-300">New Simulated Induction</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {simResults.map((train, idx) => (
              <tr key={idx} className="hover:bg-[#2A2740]">
                <td className="px-4 py-2 text-gray-300">{train.id}</td>
                <td className="px-4 py-2 text-gray-300">{train.recommended}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
