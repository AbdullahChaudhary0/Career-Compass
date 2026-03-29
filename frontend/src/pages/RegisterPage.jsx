import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthForm from '../components/AuthForm.jsx';
import { registerUser } from '../services/api.js';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    password: '',
    confirm_password: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function validate() {
    if (!form.full_name.trim()) return 'Full name is required.';
    if (!form.email.trim() || !form.email.includes('@')) return 'A valid email is required.';
    if (form.password.length < 6) return 'Password must be at least 6 characters.';
    if (form.password !== form.confirm_password) return 'Passwords do not match.';
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setLoading(true);
    try {
      await registerUser(form);
      setSuccess('Account created! Redirecting to login…');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const fields = (
    <>
      <div className="form-group">
        <label htmlFor="full_name" className="form-label">Full Name</label>
        <input
          id="full_name"
          name="full_name"
          type="text"
          className="form-input"
          placeholder="Jane Smith"
          value={form.full_name}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="email" className="form-label">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          className="form-input"
          placeholder="jane@example.com"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="password" className="form-label">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          className="form-input"
          placeholder="At least 6 characters"
          value={form.password}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="confirm_password" className="form-label">Confirm Password</label>
        <input
          id="confirm_password"
          name="confirm_password"
          type="password"
          className="form-input"
          placeholder="Repeat your password"
          value={form.confirm_password}
          onChange={handleChange}
          required
        />
      </div>
    </>
  );

  return (
    <div className="auth-page">
      <AuthForm
        title="Create Your Account"
        subtitle="Start your career journey with Career Compass"
        fields={fields}
        onSubmit={handleSubmit}
        submitLabel="Create Account"
        loading={loading}
        error={error}
        success={success}
        footerText="Already have an account?"
        footerLink="/login"
        footerLinkLabel="Sign in here"
      />
    </div>
  );
}
