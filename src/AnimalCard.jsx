import React from "react";

/**
 * Props:
 * - name: string
 * - species: string
 * - weight: string
 * - place: string
 * - imageUrl: string
 */
export default function AnimalCard({ name, species, weight, place, imageUrl }) {
  return (
    <div className="animal-card">
      <img src={imageUrl} alt={name} />
      <h3>{name}</h3>
      <small>{species}</small>
      <p>{weight}</p>
      <p>{place}</p>
    </div>
  );
}
