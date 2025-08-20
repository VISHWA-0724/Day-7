import React, { useContext } from "react";
import { VoteContext } from "../context/VoteContext";
import { Link } from "react-router-dom";

const VotingPage = () => {
  const { votes, voteFor } = useContext(VoteContext);

  return (
    <div className="page">
      <h1>Voting Page</h1>
      <div className="candidates">
        {Object.keys(votes).map((candidate) => (
          <div key={candidate} className="card">
            <h2>Candidate {candidate}</h2>
            <p>Votes: {votes[candidate]}</p>
            <button onClick={() => voteFor(candidate)}>Vote</button>
          </div>
        ))}
      </div>
      <Link to="/results">
        <button className="nav-btn">Go to Results</button>
      </Link>
    </div>
  );
};

export default VotingPage;
