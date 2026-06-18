import React, { useState } from "react";

const firstNames = [
  "Aarav", "Vivaan", "Aditya", "Vihaan", "Arjun",
  "Emma", "Olivia", "Sophia", "Isla", "Ava"
];

const lastNames = [
  "Sharma", "Patel", "Verma", "Gupta", "Singh",
  "Smith", "Johnson", "Brown", "Williams", "Jones"
];

export default function NameGenerator() {
  const [name, setName] = useState("");

  const generateName = () => {
    const first = firstNames[Math.floor(Math.random() * firstNames.length)];
    const last = lastNames[Math.floor(Math.random() * lastNames.length)];
    setName(`${first} ${last}`);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Name Generator</h1>

      <button onClick={generateName} style={{ padding: "10px 20px" }}>
        Generate Name
      </button>

      {name && <h2 style={{ marginTop: "20px" }}>{name}</h2>}
    </div>
  );
}