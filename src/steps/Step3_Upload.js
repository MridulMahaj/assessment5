import React from "react";

export default function Step3({ data, update, next, prev }) {
  const handleFiles = (e) => {
    const files = Array.from(e.target.files);
    update({ files });
  };

  return (
    <div>
      <h2>Step 3: Upload Files</h2>
      <input type="file" multiple onChange={handleFiles} />
      <ul>
        {data.files.map((file, i) => (
          <li key={i}>{file.name}</li>
        ))}
      </ul>
      <button onClick={prev}>Back</button>
      <button onClick={next}>Next</button>
    </div>
  );
}
