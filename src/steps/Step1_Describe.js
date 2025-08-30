import React, { useState } from "react";

export default function Step1({ data, update, next }) {
  const [error, setError] = useState("");

  const handleNext = () => {
    if (!data.description.trim()) {
      setError("Please describe the issue.");
    } else {
      setError("");
      next();
    }
  };

  return (
    <div>
      <h2>Step 1: Describe the Issue</h2>
      <textarea
        rows={4}
        value={data.description}
        onChange={(e) => update({ description: e.target.value })}
        placeholder="Describe the outage..."
        style={{ width: "100%" }}
      />
      {error && <div style={{ color: "red" }}>{error}</div>}
      <br />
      <button onClick={handleNext}>Next</button>
    </div>
  );
}
