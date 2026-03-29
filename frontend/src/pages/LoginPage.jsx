import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm.jsx';
import { loginUser } from '../services/api.js';
import { saveUser } from '../utils/storage.js';

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function validate() {
    if (!form.email.trim() || !form.email.includes('@')) return 'A valid email is required.';
    if (!form.password) return 'Password is required.';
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
      const data = await loginUser(form);
      saveUser(data.user);
      setSuccess('Login successful! Redirecting…');
      setTimeout(() => navigate('/assessment'), 1000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const fields = (
    <>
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
          placeholder="Your password"
          value={form.password}
          onChange={handleChange}
          required
        />
      </div>
    </>
  );

  return (
    <div className="auth-page">
      <AuthForm
        title="Welcome Back"
        subtitle="Sign in to continue your career journey"
        fields={fields}
        onSubmit={handleSubmit}
        submitLabel="Sign In"
        loading={loading}
        error={error}
        success={success}
        footerText="Don't have an account?"
        footerLink="/register"
        footerLinkLabel="Register here"
      />
    </div>
  );
}
