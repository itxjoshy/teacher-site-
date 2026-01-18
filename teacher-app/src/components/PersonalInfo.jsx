import React, { useState } from "react";
import "../TeacherApplication.css";

const PersonalInfo = ({ onNext }) => {
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext(); // go to next step
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2 className="form-title">Personal Information</h2>
      <p
        style={{
          maxWidth: "30rem",
          marginBottom: "2rem",
        }}
      >
        Please enter your information accurately. Your names and date of birth
        should match those on your valid means of identity.
      </p>

      <div className="form-grid">
        <div className="form-group">
          <label>First Name</label>
          <input type="text" placeholder="John" required />
        </div>
        <div className="form-group">
          <label>Last Name</label>
          <input type="text" placeholder="Doe" required />
        </div>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label>Email</label>
          <input type="email" placeholder="johndoe@email.com" required />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input type="tel" placeholder="+123456789" required />
        </div>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label>Nationality</label>
          <select required>
            <option value="">Select</option>
            <option>Nigeria</option>
            <option>Ghana</option>
            <option>Kenya</option>
            <option>Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Gender</label>
          <select required>
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Prefer not to say</option>
          </select>
        </div>
      </div>

      {/* Birthday */}
      <div className="form-group">
        <label>Birthday</label>
        <div
          className="form-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
          }}
        >
          <select required>
            <option>Day</option>
            {[...Array(31)].map((_, i) => (
              <option key={i}>{i + 1}</option>
            ))}
          </select>
          <select required>
            <option>Month</option>
            {[
              "January",
              "February",
              "March",
              "April",
              "May",
              "June",
              "July",
              "August",
              "September",
              "October",
              "November",
              "December",
            ].map((m, i) => (
              <option key={i}>{m}</option>
            ))}
          </select>
          <select required>
            <option>Year</option>
            {Array.from({ length: 60 }, (_, i) => 2025 - i).map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </div>
        <small
          className="helper-text"
          style={{
            marginTop: "1rem",
          }}
        >
          You must be 18 or over to apply
        </small>
      </div>

      {/* Phone numbers */}
      <div className="form-grid">
        <div className="form-group">
          <label>Primary phone number</label>
          <input type="tel" placeholder="+234 812 019 574 4" required />
        </div>
        <div className="form-group">
          <label>WhatsApp number</label>
          <input type="tel" placeholder="+234 812 019 574 4" />
        </div>
      </div>

      {/* Profile Photo */}
      <div className="upload-section">
        <h3 className="form-subtitle">Add profile photo</h3>
        <p className="form-description">
          Upload your best profile photo. Clients will see this when selecting
          tutors. Tutors with professional, high-quality photos can get 3x more
          bookings than others.
        </p>

        <div className="upload-box">
          {preview ? (
            <img src={preview} alt="Preview" className="profile-preview" />
          ) : (
            <span className="upload-placeholder">Upload Photo</span>
          )}
          <input type="file" accept="image/*" onChange={handleImageChange} />
        </div>
      </div>

      <button type="submit" className="btn-primary">
        Next
      </button>
    </form>
  );
};

export default PersonalInfo;
