import React, { useState, useEffect } from "react";
import ElectionCard from "../components/ElectionCard";

export default function Dashboard() {
  const [elections, setElections] = React.useState([]);

  React.useEffect(() => {
    async function fetchElections() {
      const res = await fetch("/api/election");
      const data = await res.json();
      setElections(data);
    }
    fetchElections();
  }, []);

  const handleVoteClick = (electionId) => {
    alert(`Vote clicked for election ${electionId}`);
  };

  return (
    <div>
      <h2 className="text-3xl font-semibold mb-6">Election Dashboard</h2>
      {elections.map((e) => (
        <ElectionCard key={e._id} election={e} onVoteClick={handleVoteClick} />
      ))}
    </div>
  );
}
