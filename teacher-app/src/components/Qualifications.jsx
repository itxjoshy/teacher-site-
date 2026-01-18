import React, { useState } from "react";

export default function Qualifications({ onNext, onBack }) {
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) return;
    onNext({ qualification: file });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Qualifications</h2>
      <label>Upload your highest qualification (required)</label>
      <input
        type="file"
        accept=".pdf,.jpg,.png"
        required
        onChange={(e) => setFile(e.target.files[0])}
      />
      {file && <p className="file-preview">{file.name}</p>}

      <div className="btn-group">
        <button type="button" className="btn-secondary" onClick={onBack}>
          Back
        </button>
        <button type="submit" className="btn-primary">
          Next
        </button>
      </div>
    </form>
  );
}
