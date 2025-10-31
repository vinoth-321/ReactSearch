import React from "react";

/**
 * Props:
 * - category: string
 * - items: Record<string, number>
 */
export default function StatsCategory({ category, items }) {
  return (
    <div>
      <h3>{category}</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {Object.entries(items).map(([name, count]) => (
          <li key={name}>
            {name}: <strong>{count}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
