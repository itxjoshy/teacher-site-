import React, { useState } from "react";

export default function Location({ onNext, onBack }) {
  const [form, setForm] = useState({ city: "", state: "", country: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext(form);
  };
  const [labelName, setLabelName] = useState("");
  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2 className="form-title">Location</h2>
      <div className="form-grid">
        <div className="form-group">
          <label>what county are you in?</label>
          <select required>
            <option value="">Select</option>
            <option>Nigeria</option>
            <option>Ghana</option>
            <option>Kenya</option>
            <option>Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>state</label>
          <select required>
            <option value="">Select</option>
            <option>Abuja</option>
            <option>Lagos</option>
            <option>Benue</option>
          </select>
        </div>
      </div>
      <div className="form-grid">
        <div className="form-group">
          <label>city</label>
          <select required>
            <option value="">Select</option>
            <option>Nigeria</option>
            <option>Ghana</option>
            <option>Kenya</option>
            <option>Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>what vicinity ?</label>
          <select required>
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Prefer not to say</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <label>enter your street adress</label>
        <select required>
          <option value="">Select</option>
          <option>Male</option>
          <option>Female</option>
          <option>Prefer not to say</option>
        </select>
      </div>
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
