import React, { useState } from "react";
import "./TeacherApplication.css";

import PersonalInfo from "./components/PersonalInfo";
import Location from "./components/Location";
import Qualifications from "./components/Qualifications";
import Profile from "./components/Profile";
import Subjects from "./components/Subjects";
import Interview from "./components/Interview";
import Verification from "./components/Verification";
import Payment from "./components/Payment";
import References from "./components/References";
import ContractorAgreement from "./components/ContractorAgreement";
import Header from "./components/Header";

export default function TutorApplication() {
  const steps = [
    "Personal Info",
    "Location",
    "Qualifications",
    "Profile",
    "Subjects",
    "Interview",
    "Verification",
    "Payment",
    "References",
    "Contractor Agreement",
  ];

  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({});

  const handleNext = (data) => {
    setFormData({ ...formData, ...data });
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const StepComponent = [
    PersonalInfo,
    Location,
    Qualifications,
    Profile,
    Subjects,
    Interview,
    Verification,
    Payment,
    References,
    ContractorAgreement,
  ][step];

  return (
    <div className="app-container">
      <Header />
      <div className="form-card">
        <div className="progress">
          {steps.map((_, idx) => (
            <div
              key={idx}
              className={`progress-step ${idx <= step ? "active" : ""}`}
            />
          ))}
        </div>
        <StepComponent
          onNext={handleNext}
          onBack={handleBack}
          step={step}
          totalSteps={steps.length}
          formData={formData}
        />
      </div>
    </div>
  );
}
