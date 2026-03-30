import React, { useState } from 'react';
import { useNavigate } from "react-router-dom"; 

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e) => {
    setNewPassword(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    const data = { password: newPassword };

    try {
      const response = await fetch(`http://localhost:8084/users/${email}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      
      if (response.ok) {
        setMessage('Password updated successfully!');
        setTimeout(() => {
            navigate('/');
          }, 2000);
      } else {
        setMessage(result.message || 'Failed to update password.');
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('Server error! Please try again later.');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <h2 style={styles.title}>Forgot Password</h2>
        {message && (
          <p style={message.includes("successfully") ? styles.successMessage : styles.errorMessage}>
            {message}
          </p>
        )}
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={handleEmailChange}
            style={styles.input}
            required
          />
          <input
            type="password"
            placeholder="Enter new password"
            value={newPassword}
            onChange={handlePasswordChange}
            style={styles.input}
            required
          />
          <button type="submit" style={styles.button}>Update Password</button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f5f7fa, #ffffff)', // Subtle gradient
    padding: '1.5rem',
    boxSizing: 'border-box',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  formBox: {
    width: '100%',
    maxWidth: '400px',
    padding: '3rem',
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.08)',
    border: '1px solid #e8ecef',
    textAlign: 'center',
  },
  title: {
    marginBottom: '2rem',
    fontSize: '2.25rem',
    fontWeight: '700',
    color: '#1a1a1a',
    lineHeight: '1.2',
  },
  successMessage: {
    color: '#2e7d32',
    fontSize: '0.95rem',
    fontWeight: '500',
    marginBottom: '1.5rem',
    backgroundColor: '#e8f5e9',
    padding: '1rem',
    borderRadius: '6px',
    textAlign: 'center',
    transition: 'opacity 0.3s ease',
  },
  errorMessage: {
    color: '#d32f2f',
    fontSize: '0.95rem',
    fontWeight: '500',
    marginBottom: '1.5rem',
    backgroundColor: '#ffebee',
    padding: '1rem',
    borderRadius: '6px',
    textAlign: 'center',
    transition: 'opacity 0.3s ease',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  input: {
    width: '100%',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    border: '1px solid #e8ecef',
    backgroundColor: '#f9fafb',
    fontSize: '1rem',
    color: '#333',
    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
      borderColor: '#1976d2',
    },
    '&:focus': {
      borderColor: '#1976d2',
      boxShadow: '0 0 0 4px rgba(25, 118, 210, 0.2)',
      outline: 'none',
    },
  },
  button: {
    padding: '1rem 1.5rem',
    fontSize: '1.1rem',
    fontWeight: '600',
    textTransform: 'none',
    backgroundColor: '#1976d2',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
      backgroundColor: '#1565c0',
      transform: 'translateY(-3px)',
      boxShadow: '0 6px 12px rgba(0, 0, 0, 0.12)',
    },
    '&:focus': {
      boxShadow: '0 0 0 4px rgba(25, 118, 210, 0.25)',
      outline: 'none',
    },
    '&:active': {
      transform: 'translateY(1px)',
      boxShadow: '0 3px 6px rgba(0, 0, 0, 0.1)',
    },
  },
};

export default ForgotPassword;