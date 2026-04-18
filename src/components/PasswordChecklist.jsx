import React from 'react';

const PasswordChecklist = ({ password }) => {
  const requirements = [
    { id: 'length', label: 'At least 8 characters', test: (v) => v.length >= 8 },
    { id: 'uppercase', label: 'One uppercase letter', test: (v) => /[A-Z]/.test(v) },
    { id: 'number', label: 'One number', test: (v) => /\d/.test(v) },
    { id: 'special', label: 'One special character', test: (v) => /[!@#$%^&*(),.?":{}|<>]/.test(v) },
  ];

  const allMet = requirements.every((req) => req.test(password));

  if (!password && !allMet) return null;

  return (
    <div className="password-checklist">
      <p className="checklist-title">Password must contain:</p>
      <ul className="checklist-items">
        {requirements.map((req) => {
          const isMet = req.test(password);
          return (
            <li key={req.id} className={`checklist-item ${isMet ? 'met' : ''}`}>
              <svg
                className="checklist-icon"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                {isMet ? (
                  <>
                    <circle cx="8" cy="8" r="7" fill="#22c55e" />
                    <path
                      d="M5 8L7 10L11 6"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </>
                ) : (
                  <>
                    <circle cx="8" cy="8" r="7" stroke="#cbd5e1" strokeWidth="1.5" />
                    <circle cx="8" cy="8" r="2" fill="#cbd5e1" />
                  </>
                )}
              </svg>
              <span className="checklist-label">{req.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default PasswordChecklist;
