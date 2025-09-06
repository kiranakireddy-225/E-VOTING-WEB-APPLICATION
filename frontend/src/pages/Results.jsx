import React, { useEffect, useState } from "react";
import ResultChart from "../components/ResultChart";

export default function Results() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    async function fetchResults() {
      // Replace with actual election ID
      const electionId = "YOUR_ELECTION_ID";
      const res = await fetch(`/api/result/${electionId}`);
      const data = await res.json();
      setResults(data);
    }
    fetchResults();
  }, []);

  return (
    <div>
      <h2 className="text-3xl font-semibold mb-6">Election Results</h2>
      {results.length > 0 ? (
        <ResultChart results={results} />
      ) : (
        <p>No results available yet.</p>
      )}
    </div>
  );
}
