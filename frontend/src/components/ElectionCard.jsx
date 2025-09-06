import React from "react";

export default function ElectionCard({ election, onVoteClick }) {
  const { title, startDate, endDate, status } = election;
  return (
    <div className="border rounded p-4 mb-4 bg-white shadow">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm text-gray-600">
        {new Date(startDate).toLocaleDateString()} -{" "}
        {new Date(endDate).toLocaleDateString()}
      </p>
      <p className="mt-1 font-medium">Status: {status}</p>
      <button
        disabled={status !== "ongoing"}
        onClick={() => onVoteClick(election._id)}
        className={`mt-2 px-4 py-2 rounded ${
          status === "ongoing"
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "bg-gray-400 text-gray-700 cursor-not-allowed"
        }`}
      >
        Vote Now
      </button>
    </div>
  );
}
