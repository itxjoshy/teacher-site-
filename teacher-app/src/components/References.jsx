import React, { useState } from "react";

export default function References({ onNext, onBack }) {
  const [form, setForm] = useState({ refName: "", refContact: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>References</h2>
      <label>Reference Name</label>
      <input
        name="refName"
        value={form.refName}
        onChange={handleChange}
        required
      />

      <label>Reference Contact</label>
      <input
        name="refContact"
        value={form.refContact}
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
