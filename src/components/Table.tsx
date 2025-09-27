"use client";
import { useState } from "react";
import ExplainPanel from "./ExplainPanel";
import OverrideModal from "./OverrideModal";

interface Train {
  id: string;
  status: string;
  recommendedService: string;
  assignedBay: string;
  mileageBalance: number;
  brandingPriority: string;
  certificatesValid: boolean;
}

interface TableProps {
  trains: Train[];
}

export default function Table({ trains }: TableProps) {
  const [selectedTrain, setSelectedTrain] = useState<Train | null>(null);
  const [showExplain, setShowExplain] = useState(false);
  const [showOverride, setShowOverride] = useState(false);

  const handleRowClick = (train: Train) => {
    setSelectedTrain(train);
    setShowExplain(true);
  };

  const handleOverrideSubmit = (reason: string, comments: string) => {
    console.log("Override submitted:", selectedTrain?.id, reason, comments);
    setShowOverride(false);
  };

  return (
    <div className="overflow-auto rounded-lg border border-gray-700 shadow-lg">
      <table className="min-w-full divide-y divide-gray-700">
        <thead className="bg-[#1C1B2E]">
          <tr>
            <th className="px-4 py-2 text-left text-gray-300">Train ID</th>
            <th className="px-4 py-2 text-left text-gray-300">Status</th>
            <th className="px-4 py-2 text-left text-gray-300">Recommended Service</th>
            <th className="px-4 py-2 text-left text-gray-300">Assigned Bay</th>
            <th className="px-4 py-2 text-left text-gray-300">Mileage Balance</th>
            <th className="px-4 py-2 text-left text-gray-300">Branding Priority</th>
            <th className="px-4 py-2 text-left text-gray-300">Certificates</th>
            <th className="px-4 py-2 text-left text-gray-300">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {trains.map((train, idx) => (
            <tr
              key={idx}
              className="hover:bg-[#2A2740] cursor-pointer transition"
              onClick={() => handleRowClick(train)}
            >
              <td className="px-4 py-2 text-gray-300">{train.id}</td>
              <td className="px-4 py-2 text-gray-300">{train.status}</td>
              <td className="px-4 py-2 text-gray-300">{train.recommendedService}</td>
              <td className="px-4 py-2 text-gray-300">{train.assignedBay}</td>
              <td className="px-4 py-2 text-gray-300">{train.mileageBalance}</td>
              <td className="px-4 py-2 text-gray-300">{train.brandingPriority}</td>
              <td className="px-4 py-2 text-gray-300">
                {train.certificatesValid ? "✅" : "❌"}
              </td>
              <td className="px-4 py-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTrain(train);
                    setShowOverride(true);
                  }}
                  className="px-3 py-1 rounded-full bg-gradient-to-r from-[#9F7AEA] to-[#6B46C1] text-white hover:scale-105 transition-transform"
                >
                  Override
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Explain Panel */}
      {selectedTrain && (
        <ExplainPanel
          isOpen={showExplain}
          data={{
            trainId: selectedTrain.id,
            aiDecision: selectedTrain.recommendedService,
            reasoning: `AI Decision: Chosen due to highest branding priority (${selectedTrain.brandingPriority}) and mileage balance (${selectedTrain.mileageBalance}km).`,
          }}
          onClose={() => setShowExplain(false)}
        />
      )}

      {/* Override Modal */}
      {selectedTrain && (
        <OverrideModal
          isOpen={showOverride}
          onClose={() => setShowOverride(false)}
          onSubmit={handleOverrideSubmit}
        />
      )}
    </div>
  );
}
