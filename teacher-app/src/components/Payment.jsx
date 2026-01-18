import React, { useState } from "react";

export default function Payment({ onNext, onBack }) {
  const [form, setForm] = useState({ accountName: "", accountNumber: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Payment Information</h2>
      <label>Account Name</label>
      <input
        name="accountName"
        value={form.accountName}
        onChange={handleChange}
        required
      />

      <label>Account Number</label>
      <input
        name="accountNumber"
        value={form.accountNumber}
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
