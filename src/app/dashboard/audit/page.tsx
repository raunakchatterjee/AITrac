"use client";
import { useState } from "react";

// Mock audit log data
const mockAuditLogs = [
  {
    timestamp: "2025-09-27 08:00",
    trainId: "101",
    aiDecision: "Induct at Bay 3",
    actualAction: "Inducted at Bay 3",
    overrideReason: "",
    user: "Supervisor A",
  },
  {
    timestamp: "2025-09-27 08:15",
    trainId: "102",
    aiDecision: "Shunt to Bay 5",
    actualAction: "Shunted to Bay 5",
    overrideReason: "Emergency",
    user: "Supervisor B",
  },
];

export default function AuditPage() {
  const [logs] = useState(mockAuditLogs);

  return (
    <div className="flex flex-col space-y-6">
      <h1 className="text-2xl font-bold text-[#9F7AEA]">Audit & Analytics</h1>

      {/* KPI Dashboard */}
      <div className="grid grid-cols-4 gap-4">
        <div className="p-4 rounded-lg bg-[#2A2740] text-white shadow">
          <h2 className="text-gray-300 text-sm">Fleet Availability Rate</h2>
          <p className="text-2xl font-bold">92%</p>
        </div>
        <div className="p-4 rounded-lg bg-[#2A2740] text-white shadow">
          <h2 className="text-gray-300 text-sm">Average Maintenance Cost</h2>
          <p className="text-2xl font-bold">₹45,000</p>
        </div>
        <div className="p-4 rounded-lg bg-[#2A2740] text-white shadow">
          <h2 className="text-gray-300 text-sm">Branding Compliance Score</h2>
          <p className="text-2xl font-bold">87%</p>
        </div>
        <div className="p-4 rounded-lg bg-[#2A2740] text-white shadow">
          <h2 className="text-gray-300 text-sm">Punctuality Rate</h2>
          <p className="text-2xl font-bold">95%</p>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="overflow-auto rounded-lg border border-gray-700">
        <table className="min-w-full divide-y divide-gray-700">
          <thead className="bg-[#1C1B2E]">
            <tr>
              <th className="px-4 py-2 text-left text-gray-300">Timestamp</th>
              <th className="px-4 py-2 text-left text-gray-300">Train ID</th>
              <th className="px-4 py-2 text-left text-gray-300">AI Decision</th>
              <th className="px-4 py-2 text-left text-gray-300">Actual Action</th>
              <th className="px-4 py-2 text-left text-gray-300">Override Reason</th>
              <th className="px-4 py-2 text-left text-gray-300">User</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {logs.map((log, idx) => (
              <tr key={idx} className="hover:bg-[#2A2740]">
                <td className="px-4 py-2 text-gray-300">{log.timestamp}</td>
                <td className="px-4 py-2 text-gray-300">{log.trainId}</td>
                <td className="px-4 py-2 text-gray-300">{log.aiDecision}</td>
                <td className="px-4 py-2 text-gray-300">{log.actualAction}</td>
                <td className="px-4 py-2 text-gray-300">{log.overrideReason || "-"}</td>
                <td className="px-4 py-2 text-gray-300">{log.user}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
