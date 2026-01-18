import React, { useState } from "react";

export default function Profile({ onNext, onBack }) {
  const [form, setForm] = useState({ bio: "", experience: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Profile</h2>
      <label>Short Bio</label>
      <textarea
        name="bio"
        value={form.bio}
        onChange={handleChange}
        rows="3"
        required
      />

      <label>Years of Experience</label>
      <input
        type="number"
        name="experience"
        value={form.experience}
        onChange={handleChange}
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
