import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    email: "",
    password: "",
    role: "Lender",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch("http://localhost:8084/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Signup successful! 🎉");
        setFormData({
          name: "",
          address: "",
          email: "",
          password: "",
          role: "Lender",
        });
        setTimeout(() => {
          navigate("/");
        }, 2000);
      } else {
        setMessage(data.message || "Signup failed. Try again!");
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage("Server error! Please try again later.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.signupBox}>
        <h2 style={styles.title}>Sign Up</h2>
        {message && (
          <p style={message.includes("successful") ? styles.successMessage : styles.errorMessage}>
            {message}
          </p>
        )}
        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>
            Full Name
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </label>
          <label style={styles.label}>
            Address
            <input
              type="text"
              name="address"
              placeholder="Enter your address"
              value={formData.address}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </label>
          <label style={styles.label}>
            Email
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </label>
          <label style={styles.label}>
            Password
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </label>
          <div style={styles.radioGroup}>
            <label style={styles.radioLabel}>
              <input
                type="radio"
                name="role"
                value="Lender"
                checked={formData.role === "Lender"}
                onChange={handleChange}
                style={styles.radio}
              />
              Lender
            </label>
            <label style={styles.radioLabel}>
              <input
                type="radio"
                name="role"
                value="Renter"
                checked={formData.role === "Renter"}
                onChange={handleChange}
                style={styles.radio}
              />
              Renter
            </label>
          </div>
          <button type="submit" style={styles.button}>Sign Up</button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f5f7fa, #ffffff)", // Subtle gradient for professional look
    padding: "1.5rem",
    boxSizing: "border-box",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  signupBox: {
    width: "100%",
    maxWidth: "480px",
    padding: "3rem",
    borderRadius: "16px",
    backgroundColor: "#ffffff",
    boxShadow: "0 6px 12px rgba(0, 0, 0, 0.08)",
    border: "1px solid #e8ecef",
    textAlign: "center",
  },
  title: {
    marginBottom: "2rem",
    fontSize: "2.25rem",
    fontWeight: "700",
    color: "#1a1a1a",
    lineHeight: "1.2",
  },
  successMessage: {
    color: "#2e7d32",
    fontSize: "0.95rem",
    fontWeight: "500",
    marginBottom: "1.5rem",
    backgroundColor: "#e8f5e9",
    padding: "1rem",
    borderRadius: "6px",
    textAlign: "center",
    transition: "opacity 0.3s ease",
  },
  errorMessage: {
    color: "#d32f2f",
    fontSize: "0.95rem",
    fontWeight: "500",
    marginBottom: "1.5rem",
    backgroundColor: "#ffebee",
    padding: "1rem",
    borderRadius: "6px",
    textAlign: "center",
    transition: "opacity 0.3s ease",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
  label: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    fontSize: "1rem",
    fontWeight: "500",
    color: "#333",
    textAlign: "left",
  },
  input: {
    width: "100%",
    padding: "1rem 1.25rem",
    marginTop: "0.5rem",
    borderRadius: "8px",
    border: "1px solid #e8ecef",
    fontSize: "1rem",
    color: "#333",
    backgroundColor: "#f9fafb",
    transition: "border-color 0.3s ease, box-shadow 0.3s ease",
    boxSizing: "border-box",
    outline: "none",
    "&:focus": {
      borderColor: "#1976d2",
      boxShadow: "0 0 0 4px rgba(25, 118, 210, 0.2)",
    },
  },
  radioGroup: {
    display: "flex",
    justifyContent: "center",
    gap: "2.5rem",
    marginBottom: "1.5rem",
  },
  radioLabel: {
    display: "flex",
    alignItems: "center",
    fontSize: "1.05rem",
    fontWeight: "500",
    color: "#333",
    cursor: "pointer",
  },
  radio: {
    marginRight: "0.75rem",
    accentColor: "#1976d2",
    width: "1.5rem",
    height: "1.5rem",
    cursor: "pointer",
  },
  button: {
    backgroundColor: "#1976d2",
    color: "#ffffff",
    padding: "1rem 1.5rem",
    borderRadius: "8px",
    border: "none",
    fontSize: "1.1rem",
    fontWeight: "600",
    cursor: "pointer",
    width: "100%",
    transition: "background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease",
    "&:hover": {
      backgroundColor: "#1565c0",
      transform: "translateY(-3px)",
      boxShadow: "0 6px 12px rgba(0, 0, 0, 0.12)",
    },
    "&:focus": {
      boxShadow: "0 0 0 4px rgba(25, 118, 210, 0.25)",
      outline: "none",
    },
    "&:active": {
      transform: "translateY(1px)",
      boxShadow: "0 3px 6px rgba(0, 0, 0, 0.1)",
    },
  },
};

export default Signup;