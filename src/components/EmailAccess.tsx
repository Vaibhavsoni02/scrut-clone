import { useState, FormEvent } from 'react';
import { mixpanelService } from '../services/mixpanel';
import '../styles/EmailAccess.css';

interface EmailAccessProps {
  onAccessGranted: (email: string) => void;
}

export const EmailAccess = ({ onAccessGranted }: EmailAccessProps) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    // Store email in localStorage
    localStorage.setItem('userEmail', email);

    // Identify user in Mixpanel
    mixpanelService.identifyUser(email);
    mixpanelService.trackEvent('User Access Granted', { email });

    onAccessGranted(email);
  };

  return (
    <div className="email-access-container">
      <div className="email-access-card">
        <div className="logo-section">
          <div className="logo">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <rect width="48" height="48" rx="8" fill="#6366f1"/>
              <path d="M24 12L32 20L24 28L16 20L24 12Z" fill="white"/>
              <path d="M24 20L32 28L24 36L16 28L24 20Z" fill="white" opacity="0.6"/>
            </svg>
          </div>
          <h1>Compliance Automation</h1>
          <p>Enterprise-grade compliance management platform</p>
        </div>

        <form onSubmit={handleSubmit} className="email-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              placeholder="Enter your email to access"
              className={error ? 'error' : ''}
              autoFocus
            />
            {error && <span className="error-message">{error}</span>}
          </div>

          <button type="submit" className="access-button">
            Access Platform
          </button>
        </form>

        <div className="features">
          <div className="feature-item">
            <span className="feature-icon">🛡️</span>
            <span>Framework Management</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🔐</span>
            <span>Trust Vault</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">☁️</span>
            <span>Cloud Testing</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">⚠️</span>
            <span>Risk Assessment</span>
          </div>
        </div>
      </div>
    </div>
  );
};
