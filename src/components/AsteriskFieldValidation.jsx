import React, { useState } from "react";

const obj = {
  name: "",
  location: "",
};

function AsteriskFieldValidation() {
  const [formData, setFormData] = useState(obj);
  const [submittedFormData, setSubmittedFormData] = useState(null);
  const [errorData, setErrorData] = useState({
    name: false,
    location: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = {
      name: formData.name.trim() === "",
      location: formData.location.trim() === "",
    };
    setErrorData(err);
    const hasError = Object.values(err).some(Boolean);
    console.log(hasError);
    if (hasError) return;
    setFormData(obj);
    setSubmittedFormData(formData);
  };

  return (
    <div className="container">
      <h1 className="title">Asterisk Field Validation</h1>
      <form className="form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="name" className="label">
            Name <span className="asterisk">*</span>
          </label>
          <input
            id="name"
            className="input"
            type="text"
            placeholder="Enter your name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          {errorData.name && <span className="error">Name is required</span>}
        </div>

        <div className="input-group">
          <label htmlFor="location" className="label">
            Location <span className="asterisk">*</span>
          </label>
          <input
            id="location"
            className="input"
            type="text"
            placeholder="Enter your location"
            name="location"
            value={formData.location}
            onChange={handleChange}
          />
          {errorData.location && (
            <span className="error">Location is required</span>
          )}
        </div>

        <button type="submit" className="submit-button">
          Submit
        </button>
      </form>

      {submittedFormData && (
        <div className="success-message">
          <p>
            Form Submitted Successfully! <br />
            Name: {submittedFormData.name} <br />
            Location: {submittedFormData.location}
          </p>
        </div>
      )}
    </div>
  );
}

export default AsteriskFieldValidation;
