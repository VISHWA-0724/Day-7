 import React, { useContext } from "react";
import { VoteContext } from "../context/VoteContext";
import { Link } from "react-router-dom";

const ResultsPage = () => {
  const { votes } = useContext(VoteContext);

  const leadingCandidate = Object.keys(votes).reduce((a, b) =>
    votes[a] >= votes[b] ? a : b
  );

  return (
    <div className="page">
      <h1>Results Page</h1>
      <ul>
        {Object.entries(votes).map(([candidate, count]) => (
          <li key={candidate}>
            Candidate {candidate}: {count} votes
          </li>
        ))}
      </ul>
      <h2>🏆 Leading Candidate: {leadingCandidate}</h2>
      <Link to="/">
        <button className="nav-btn">Back to Voting</button>
      </Link>
    </div>
  );
};

export default ResultsPage;
