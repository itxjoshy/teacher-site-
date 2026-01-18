import React, { useState } from "react";

export default function Interview({ onNext, onBack }) {
  const [availability, setAvailability] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext({ interviewAvailability: availability });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Interview Availability</h2>
      <label>Available Days/Times</label>
      <input
        type="text"
        value={availability}
        onChange={(e) => setAvailability(e.target.value)}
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
