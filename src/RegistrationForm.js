import React, { useState } from "react";

const initialState = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  gender: "",
  country: "",
  terms: false,
};

export default function RegistrationForm() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const countries = ["India", "United States", "Germany", "Australia", "Canada"];

  const validate = () => {
    const newErrors = {};

    if (!form.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    } else if (form.fullName.trim().length < 3) {
      newErrors.fullName = "Full Name must be at least 3 characters";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Email is not valid";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (form.confirmPassword !== form.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!form.gender) {
      newErrors.gender = "Please select a gender";
    }

    if (!form.country) {
      newErrors.country = "Please select a country";
    }

    if (!form.terms) {
      newErrors.terms = "You must accept the terms";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const isFormValid = () => {
    return (
      form.fullName.trim().length >= 3 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
      form.password.length >= 6 &&
      form.confirmPassword === form.password &&
      form.gender &&
      form.country &&
      form.terms
    );
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto", fontFamily: "Arial" }}>
      <h2>User Registration</h2>
      {submitted ? (
        <div style={{ background: "#e0ffe0", padding: "10px", borderRadius: "5px" }}>
          <h3>Registration Successful!</h3>
          <p><strong>Full Name:</strong> {form.fullName}</p>
          <p><strong>Email:</strong> {form.email}</p>
          <p><strong>Gender:</strong> {form.gender}</p>
          <p><strong>Country:</strong> {form.country}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="fullName">Full Name</label><br />
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={form.fullName}
              onChange={handleChange}
            />
            {errors.fullName && <div style={{ color: "red" }}>{errors.fullName}</div>}
          </div>

          <div>
            <label htmlFor="email">Email</label><br />
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <div style={{ color: "red" }}>{errors.email}</div>}
          </div>

          <div>
            <label htmlFor="password">Password</label><br />
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
            />
            {errors.password && <div style={{ color: "red" }}>{errors.password}</div>}
          </div>

          <div>
            <label htmlFor="confirmPassword">Confirm Password</label><br />
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
            />
            {errors.confirmPassword && <div style={{ color: "red" }}>{errors.confirmPassword}</div>}
          </div>

          <fieldset>
            <legend>Gender</legend>
            {["Male", "Female", "Other"].map((g) => (
              <label key={g} style={{ marginRight: "10px" }}>
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  checked={form.gender === g}
                  onChange={handleChange}
                />
                {g}
              </label>
            ))}
            {errors.gender && <div style={{ color: "red" }}>{errors.gender}</div>}
          </fieldset>

          <div>
            <label htmlFor="country">Country</label><br />
            <select
              id="country"
              name="country"
              value={form.country}
              onChange={handleChange}
            >
              <option value="">Select Country</option>
              {countries.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            {errors.country && <div style={{ color: "red" }}>{errors.country}</div>}
          </div>

          <div>
            <label>
              <input
                type="checkbox"
                name="terms"
                checked={form.terms}
                onChange={handleChange}
              />
              I accept the Terms & Conditions
            </label>
            {errors.terms && <div style={{ color: "red" }}>{errors.terms}</div>}
          </div>

          <br />
          <button type="submit" disabled={!isFormValid()}>
            Submit
          </button>
        </form>
      )}
    </div>
  );
}
