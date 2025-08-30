import React, { useState } from "react";

export default function Step2({ data, update, next, prev }) {
  const [error, setError] = useState("");

  const handleNext = () => {
    if (!data.location.trim()) {
      setError("Please enter your location.");
    } else {
      setError("");
      next();
    }
  };

  return (
    <div>
      <h2>Step 2: Location Details</h2>
      <input
        type="text"
        value={data.location}
        onChange={(e) => update({ location: e.target.value })}
        placeholder="Enter location..."
        style={{ width: "100%" }}
      />
      {error && <div style={{ color: "red" }}>{error}</div>}
      <br />
      <button onClick={prev}>Back</button>
      <button onClick={handleNext}>Next</button>
    </div>
  );
}
