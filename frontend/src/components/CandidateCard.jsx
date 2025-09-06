import React from "react";

export default function CandidateCard({ candidate, onSelect }) {
  const { name, details, photo } = candidate;
  return (
    <div className="border rounded p-4 mb-4 flex items-center space-x-4 bg-white shadow">
      {photo && (
        <img
          src={photo}
          alt={name}
          className="w-16 h-16 rounded-full object-cover"
        />
      )}
      <div className="flex-1">
        <h4 className="font-semibold">{name}</h4>
        <p className="text-sm text-gray-600">{details}</p>
      </div>
      <button
        onClick={() => onSelect(candidate._id)}
        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
      >
        Select
      </button>
    </div>
  );
}
