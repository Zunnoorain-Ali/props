import React, { useState } from "react";

function AuthForm({ onSubmit, onCancel }) {
  const [isSignup, setIsSignup] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    gender: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const submitForm = (e) => {
    e.preventDefault();

    if (isSignup) {
      alert("Response 1: Signup button clicked");
    }

    onSubmit(formData, isSignup ? "signup" : "login");
  };

  return (
    <div className="card shadow p-4 mx-auto" style={{ maxWidth: "420px" }}>
      <h3 className="text-center mb-3">
        {isSignup ? "Signup" : "Login"}
      </h3>

      <form onSubmit={submitForm}>

        {/* Signup Only Fields */}
        {isSignup && (
          <>
            <div className="mb-3">
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Enter Name"
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <input
                type="number"
                name="age"
                className="form-control"
                placeholder="Enter Age"
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <select
                name="gender"
                className="form-select"
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </>
        )}

        {/* Common Fields */}
        <div className="mb-3">
          <input
            type="email"
            name="email"
            className="form-control"
            placeholder="Enter Email"
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <input
            type="password"
            name="password"
            className="form-control"
            placeholder="Enter Password"
            onChange={handleChange}
          />
        </div>

        <div className="d-flex justify-content-between">
          <button type="submit" className="btn btn-primary">
            {isSignup ? "Signup" : "Login"}
          </button>

          <button
            type="button"
            className="btn btn-danger"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </form>

      <p className="text-center mt-3">
        {isSignup ? "Already have an account?" : "Don't have an account?"}
        <button
          className="btn btn-link"
          onClick={() => setIsSignup(!isSignup)}
        >
          {isSignup ? "Login" : "Signup"}
        </button>
      </p>
    </div>
  );
}

export default AuthForm;
