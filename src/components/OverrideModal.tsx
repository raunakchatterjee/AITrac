"use client";
import { useState } from "react";

interface OverrideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (reason: string, comments: string) => void;
}

export default function OverrideModal({ isOpen, onClose, onSubmit }: OverrideModalProps) {
  const [reason, setReason] = useState("Emergency");
  const [comments, setComments] = useState("");

  if (!isOpen) return null;

  const handleSubmit = () => {
    onSubmit(reason, comments);
    setComments("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-[#1C1B2E] rounded-xl p-6 w-96 shadow-2xl">
        <h2 className="text-xl font-bold text-[#9F7AEA] mb-4">Manual Override</h2>

        <label className="text-gray-300">Select Reason</label>
        <select
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="w-full mt-2 p-2 rounded bg-[#2A2740] border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option>Emergency</option>
          <option>External Request</option>
          <option>Maintenance Delay</option>
        </select>

        <label className="text-gray-300 mt-4">Comments</label>
        <textarea
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          className="w-full mt-2 p-2 rounded bg-[#2A2740] border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          rows={3}
        />

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-full bg-gray-600 text-white hover:bg-gray-700 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-[#9F7AEA] to-[#6B46C1] text-white hover:scale-105 transition-transform"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
