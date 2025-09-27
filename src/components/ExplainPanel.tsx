"use client";

interface ExplainPanelProps {
  isOpen: boolean;
  data?: {
    trainId: string;
    aiDecision: string;
    reasoning: string;
  };
  onClose: () => void;
}

export default function ExplainPanel({ isOpen, data, onClose }: ExplainPanelProps) {
  if (!isOpen || !data) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-[#1C1B2E] rounded-xl p-6 w-96 shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-[#9F7AEA]">
            AI Explanation - Train {data.trainId}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3 text-gray-300">
          <p>
            <span className="font-semibold text-white">AI Decision:</span> {data.aiDecision}
          </p>
          <p>
            <span className="font-semibold text-white">Reasoning:</span> {data.reasoning}
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-[#9F7AEA] to-[#6B46C1] text-white hover:scale-105 transition-transform"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
