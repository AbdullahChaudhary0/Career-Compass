import React from 'react';

export default function AuthForm({
  title,
  subtitle,
  fields,
  onSubmit,
  submitLabel,
  loading,
  error,
  success,
  footerText,
  footerLink,
  footerLinkLabel,
}) {
  return (
    <div className="auth-card">
      <div className="auth-header">
        <span className="auth-logo">🧭</span>
        <h2 className="auth-title">{title}</h2>
        {subtitle && <p className="auth-subtitle">{subtitle}</p>}
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={onSubmit} className="auth-form" noValidate>
        {fields}
        <button
          type="submit"
          className="btn btn-primary btn-full"
          disabled={loading}
        >
          {loading ? 'Please wait…' : submitLabel}
        </button>
      </form>

      {footerText && (
        <p className="auth-footer">
          {footerText}{' '}
          {footerLink && (
            <a href={footerLink} className="link">
              {footerLinkLabel}
            </a>
          )}
        </p>
      )}
    </div>
  );
}
