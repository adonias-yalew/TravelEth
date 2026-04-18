import React, { useState } from "react";
import "../styles/global.css";

const PasswordInput = ({ value, onChange, showStrength = true }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  // Password validation rules
  const requirements = [
    {
      id: "length",
      label: "At least 8 characters",
      test: (v) => v.length >= 8,
    },
    {
      id: "uppercase",
      label: "One uppercase letter (A-Z)",
      test: (v) => /[A-Z]/.test(v),
    },
    {
      id: "lowercase",
      label: "One lowercase letter (a-z)",
      test: (v) => /[a-z]/.test(v),
    },
    { id: "number", label: "One number (0-9)", test: (v) => /\d/.test(v) },
    {
      id: "special",
      label: "One special character (@$!%*)",
      test: (v) => /[@$!%*?&]/.test(v),
    },
  ];

  const checkStrength = (password) => {
    const met = requirements.filter((r) => r.test(password)).length;
    if (met === 0) return { level: "empty", label: "Enter password" };
    if (met <= 2) return { level: "weak", label: "Weak" };
    if (met <= 3) return { level: "fair", label: "Fair" };
    if (met <= 4) return { level: "good", label: "Good" };
    return { level: "strong", label: "Strong" };
  };

  const strength = checkStrength(value);
  const metCount = requirements.filter((r) => r.test(value)).length;

  return (
    <div className="input-group">
      <label className="input-label">Password</label>
      <div className="input-wrapper">
        <input
          type={isVisible ? "text" : "password"}
          name="password"
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="••••••••"
          className={`input-field ${strength.level === "weak" && value ? "error" : ""}`}
          required
        />
        <button
          type="button"
          className="password-toggle"
          onClick={() => setIsVisible(!isVisible)}
          tabIndex="-1"
        >
          {isVisible ? "🙈" : "👁️"}
        </button>
      </div>

      {showStrength && (isFocused || value) && (
        <div className="password-strength">
          <div className="strength-bar-container">
            <div
              className={`strength-bar strength-${strength.level === "empty" ? "weak" : strength.level}`}
            />
          </div>

          <div className="password-requirements">
            {requirements.map((req) => {
              const isMet = req.test(value);
              return (
                <div
                  key={req.id}
                  className={`requirement-item ${isMet ? "met" : "unmet"}`}
                >
                  <span className="requirement-icon">{isMet ? "✓" : "○"}</span>
                  <span>{req.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// Validation helper function
export const validatePassword = (password) => {
  const requirements = [
    {
      id: "length",
      label: "At least 8 characters",
      test: (v) => v.length >= 8,
    },
    {
      id: "uppercase",
      label: "One uppercase letter (A-Z)",
      test: (v) => /[A-Z]/.test(v),
    },
    {
      id: "lowercase",
      label: "One lowercase letter (a-z)",
      test: (v) => /[a-z]/.test(v),
    },
    { id: "number", label: "One number (0-9)", test: (v) => /\d/.test(v) },
    {
      id: "special",
      label: "One special character (@$!%*)",
      test: (v) => /[@$!%*?&]/.test(v),
    },
  ];

  const failed = requirements.filter((r) => !r.test(password));

  if (failed.length === 0) return { isValid: true, message: null };

  return {
    isValid: false,
    message: `Password ${failed[0].label.toLowerCase()}`,
    failed: failed.map((f) => f.label),
  };
};

export default PasswordInput;
