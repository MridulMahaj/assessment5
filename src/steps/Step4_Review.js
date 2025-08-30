import React, { useState } from "react";

export default function Step4({ data, prev }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    console.log("Outage Report Submitted:", data);
  };

  return (
    <div>
      <h2>Step 4: Review & Submit</h2>
      <p><strong>Description:</strong> {data.description}</p>
      <p><strong>Location:</strong> {data.location}</p>
      <p><strong>Files:</strong></p>
      <ul>
        {data.files.map((file, i) => (
          <li key={i}>{file.name}</li>
        ))}
      </ul>
      <button onClick={prev}>Back</button>
      <button onClick={handleSubmit}>Submit</button>

      {submitted && (
        <div style={{ marginTop: "20px", background: "#e0ffe0", padding: "10px" }}>
          <h3>Report Submitted Successfully!</h3>
        </div>
      )}
    </div>
  );
}
