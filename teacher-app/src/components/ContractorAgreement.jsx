import React from "react";

export default function ContractorAgreement({ onNext, onBack }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onNext({ agreementAccepted: true });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Contractor Agreement</h2>
      <p>
        Please review the agreement terms. By clicking "Submit", you agree to
        act as an independent contractor under the platform's policies.
      </p>

      <div className="btn-group">
        <button type="button" className="btn-secondary" onClick={onBack}>
          Back
        </button>
        <button type="submit" className="btn-primary">
          Submit
        </button>
      </div>
    </form>
  );
}
