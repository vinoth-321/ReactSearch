import React from "react";
import StatsCategory from "./StatsCategory.jsx";

/**
 * Props:
 * - title: string
 * - stats: {fruits: Record<string,number>, vegetables: Record<string,number>}
 */
export default function StatsBoard({ title, stats }) {
  return (
    <section className="stats-board">
      <h1>{title}</h1>
      <div className="stats-grid">
        <StatsCategory category="Fruits" items={stats.fruits} />
        <StatsCategory category="Vegetables" items={stats.vegetables} />
      </div>
    </section>
  );
}
