import React, { useState } from "react";

export default function Verification({ onNext, onBack }) {
  const [idFile, setIdFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!idFile) return;
    onNext({ verification: idFile });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Verification</h2>
      <label>Upload Government ID</label>
      <input
        type="file"
        accept=".jpg,.png,.pdf"
        required
        onChange={(e) => setIdFile(e.target.files[0])}
      />
      {idFile && <p className="file-preview">{idFile.name}</p>}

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
