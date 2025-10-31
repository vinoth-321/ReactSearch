import React from "react";
import AnimalCard from "./AnimalCard.jsx";

/**
 * Props:
 * - animals: Array<Animal>
 */
export default function AnimalList({ animals }) {
  return (
    <div className="animal-grid">
      {animals.map((animal) => (
        <AnimalCard key={animal.name} {...animal} />
      ))}
    </div>
  );
}
