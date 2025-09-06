import React, { useState } from "react";

export default function VoteForm({ candidates, onVoteSubmit }) {
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedCandidate) {
      onVoteSubmit(selectedCandidate);
    } else {
      alert("Please select a candidate");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow">
      {candidates.map((candidate) => (
        <label
          key={candidate._id}
          className="block mb-2 cursor-pointer hover:bg-gray-50 rounded p-2"
        >
          <input
            type="radio"
            name="candidate"
            value={candidate._id}
            onChange={() => setSelectedCandidate(candidate._id)}
            className="mr-2"
          />
          {candidate.name}
        </label>
      ))}
      <button
        type="submit"
        className="mt-3 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Confirm Vote
      </button>
    </form>
  );
}
