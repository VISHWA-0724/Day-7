import React, { createContext, useState } from "react";

export const VoteContext = createContext();

export const VoteProvider = ({ children }) => {
  const [votes, setVotes] = useState({
    A: 0,
    B: 0,
    C: 0,
  });

  const voteFor = (candidate) => {
    setVotes((prev) => ({
      ...prev,
      [candidate]: prev[candidate] + 1,
    }));
  };

  return (
    <VoteContext.Provider value={{ votes, voteFor }}>
      {children}
    </VoteContext.Provider>
  );
};
