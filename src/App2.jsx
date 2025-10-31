import React from "react";

import StatsBoard from "./StatsBoard.jsx";

import stats from "./stats.js";

import "./App2.css"

export default function App() {
  return (
    <div>
      
      <StatsBoard title="RENDER LISTS" stats={stats} />
      
    </div>
  );
}
