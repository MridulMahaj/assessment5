import React, { useState } from "react";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  phone: "",
  dob: "",
  gender: "",
  country: "",
  plan: "",
  interests: [],
  about: "",
  newsletter: true,
  terms: false,
};

const requiredFields = [
  "firstName", "lastName", "email", "password",
  "phone", "dob", "gender", "country", "plan", "terms"
];

export default function PulseTel() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (field, value = form[field]) => {
    switch (field) {
      case "firstName":
      case "lastName":
        return value.trim() ? "" : "Required";
      case "email":
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Invalid email";
      case "password":
        return value.length >= 6 ? "" : "Minimum 6 characters";
      case "phone":
        return /^\d{10}$/.test(value) ? "" : "Must be 10 digits";
      case "dob":
        return value ? "" : "Required";
      case "gender":
        return value ? "" : "Required";
      case "country":
        return value ? "" : "Required";
      case "plan":
        return value ? "" : "Required";
      case "terms":
        return value ? "" : "You must accept terms";
      default:
        return "";
    }
  };

  const isFormValid = () => {
    return requiredFields.every((field) => validate(field) === "");
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let newValue = value;

    if (type === "checkbox" && name === "interests") {
      newValue = form.interests.includes(value)
        ? form.interests.filter((i) => i !== value)
        : [...form.interests, value];
    } else if (type === "checkbox") {
      newValue = checked;
    }

    setForm((prev) => ({ ...prev, [name]: newValue }));
    if (touched[name] || submitted) {
      setErrors((prev) => ({ ...prev, [name]: validate(name, newValue) }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validate(name) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const newErrors = {};
    requiredFields.forEach((field) => {
      const error = validate(field);
      if (error) newErrors[field] = error;
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      alert("Registration successful!");
      console.log("Form Data:", form);
    }
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
    setTouched({});
    setSubmitted(false);
  };

  return (
    <div style={{ display: "flex", padding: "20px", fontFamily: "Arial" }}>
      <form onSubmit={handleSubmit} style={{ flex: 1, marginRight: "20px" }}>
        <h2>PulseTel Registration</h2>

        {[
          { label: "First Name", name: "firstName", type: "text" },
          { label: "Last Name", name: "lastName", type: "text" },
          { label: "Email", name: "email", type: "email" },
          { label: "Password", name: "password", type: "password" },
          { label: "Phone", name: "phone", type: "text" },
          { label: "Date of Birth", name: "dob", type: "date" },
        ].map(({ label, name, type }) => (
          <div key={name}>
            <label htmlFor={name}>{label}</label><br />
            <input
              id={name}
              name={name}
              type={type}
              value={form[name]}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {((touched[name] || submitted) && errors[name]) && (
              <div style={{ color: "red" }}>{errors[name]}</div>
            )}
            <br />
          </div>
        ))}

        <fieldset>
          <legend>Gender</legend>
          {["Female", "Male", "Other"].map((g) => (
            <label key={g} style={{ marginRight: "10px" }}>
              <input
                type="radio"
                name="gender"
                value={g}
                checked={form.gender === g}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {g}
            </label>
          ))}
          {((touched.gender || submitted) && errors.gender) && (
            <div style={{ color: "red" }}>{errors.gender}</div>
          )}
        </fieldset>

        <label htmlFor="country">Country</label><br />
        <select
          id="country"
          name="country"
          value={form.country}
          onChange={handleChange}
          onBlur={handleBlur}
        >
          <option value="">Select</option>
          {["India", "United States", "United Kingdom", "Germany", "Australia"].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        {((touched.country || submitted) && errors.country) && (
          <div style={{ color: "red" }}>{errors.country}</div>
        )}
        <br />

        <label htmlFor="plan">Plan</label><br />
        <select
          id="plan"
          name="plan"
          value={form.plan}
          onChange={handleChange}
          onBlur={handleBlur}
        >
          <option value="">Select</option>
          {["Basic", "Standard", "Premium"].map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        {((touched.plan || submitted) && errors.plan) && (
          <div style={{ color: "red" }}>{errors.plan}</div>
        )}
        <br />

        <fieldset>
          <legend>Interests</legend>
          {["Sports", "Music", "Travel", "Tech", "Movies"].map((i) => (
            <label key={i} style={{ marginRight: "10px" }}>
              <input
                type="checkbox"
                name="interests"
                value={i}
                checked={form.interests.includes(i)}
                onChange={handleChange}
              />
              {i}
            </label>
          ))}
        </fieldset>

        <label htmlFor="about">About You</label><br />
        <textarea
          id="about"
          name="about"
          value={form.about}
          onChange={handleChange}
        /><br />

        <label>
          <input
            type="checkbox"
            name="newsletter"
            checked={form.newsletter}
            onChange={handleChange}
          />
          Subscribe to newsletter
        </label><br />

        <label>
          <input
            type="checkbox"
            name="terms"
            checked={form.terms}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          I accept Terms & Conditions
        </label>
        {((touched.terms || submitted) && errors.terms) && (
          <div style={{ color: "red" }}>{errors.terms}</div>
        )}
        <br /><br />

        <button type="submit" disabled={!isFormValid()}>Submit</button>
        <button type="button" onClick={handleReset}>Reset</button>
      </form>

      <div style={{ flex: 1 }}>
        <h3>Live State</h3>
        <pre>{JSON.stringify(form, null, 2)}</pre>
      </div>
    </div>
  );
}
