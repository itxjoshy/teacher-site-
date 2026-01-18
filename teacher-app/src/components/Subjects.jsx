import React, { useState } from "react";

export default function Subjects({ onNext, onBack }) {
  const [subjects, setSubjects] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext({ subjects: subjects.split(",").map((s) => s.trim()) });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Subjects</h2>
      <label>Subjects you can teach (comma separated)</label>
      <input
        type="text"
        value={subjects}
        onChange={(e) => setSubjects(e.target.value)}
        required
      />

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
