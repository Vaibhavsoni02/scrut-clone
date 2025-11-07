import { useEffect, useState } from 'react';
import { mixpanelService } from '../services/mixpanel';
import '../styles/Module.css';

export const CloudTest = () => {
  const [selectedProvider, setSelectedProvider] = useState('AWS');

  useEffect(() => {
    mixpanelService.trackEvent('Cloud Test Module Viewed');
  }, []);

  const providers = [
    { id: 'AWS', name: 'Amazon Web Services', tests: 156, passed: 152, failed: 4 },
    { id: 'Azure', name: 'Microsoft Azure', tests: 98, passed: 96, failed: 2 },
    { id: 'GCP', name: 'Google Cloud', tests: 87, passed: 85, failed: 2 },
  ];

  const tests = [
    {
      id: 1,
      name: 'S3 Bucket Public Access',
      category: 'Storage Security',
      status: 'passed',
      severity: 'critical',
      lastRun: '2025-11-07 10:30',
    },
    {
      id: 2,
      name: 'IAM Password Policy',
      category: 'Identity & Access',
      status: 'passed',
      severity: 'high',
      lastRun: '2025-11-07 10:30',
    },
    {
      id: 3,
      name: 'Security Group Rules',
      category: 'Network Security',
      status: 'failed',
      severity: 'high',
      lastRun: '2025-11-07 10:30',
    },
    {
      id: 4,
      name: 'Encryption at Rest',
      category: 'Data Protection',
      status: 'passed',
      severity: 'critical',
      lastRun: '2025-11-07 10:30',
    },
    {
      id: 5,
      name: 'CloudTrail Logging',
      category: 'Monitoring',
      status: 'passed',
      severity: 'high',
      lastRun: '2025-11-07 10:30',
    },
  ];

  const handleProviderSelect = (providerId: string) => {
    setSelectedProvider(providerId);
    mixpanelService.trackEvent('Cloud Provider Selected', { provider: providerId });
  };

  const handleRunTests = () => {
    mixpanelService.trackEvent('Cloud Tests Initiated', { provider: selectedProvider });
    alert(`Running tests for ${selectedProvider}...`);
  };

  return (
    <div className="module-page">
      <div className="module-header">
        <h1>☁️ Cloud Test</h1>
        <p>Automated cloud infrastructure security testing</p>
      </div>

      <div className="module-content">
        <div className="providers-section">
          <h2>Cloud Providers</h2>
          <div className="providers-grid">
            {providers.map((provider) => (
              <div
                key={provider.id}
                className={`provider-card ${selectedProvider === provider.id ? 'selected' : ''}`}
                onClick={() => handleProviderSelect(provider.id)}
              >
                <h3>{provider.name}</h3>
                <div className="provider-stats">
                  <div className="provider-stat">
                    <span className="stat-label">Total Tests:</span>
                    <span className="stat-value">{provider.tests}</span>
                  </div>
                  <div className="provider-stat">
                    <span className="stat-label">Passed:</span>
                    <span className="stat-value passed">{provider.passed}</span>
                  </div>
                  <div className="provider-stat">
                    <span className="stat-label">Failed:</span>
                    <span className="stat-value failed">{provider.failed}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="tests-section">
          <div className="section-header">
            <h2>Security Tests for {selectedProvider}</h2>
            <button className="btn-primary" onClick={handleRunTests}>
              Run All Tests
            </button>
          </div>

          <div className="test-summary">
            <div className="summary-card success">
              <div className="summary-icon">✓</div>
              <div className="summary-content">
                <div className="summary-number">152</div>
                <div className="summary-label">Passed</div>
              </div>
            </div>
            <div className="summary-card danger">
              <div className="summary-icon">✗</div>
              <div className="summary-content">
                <div className="summary-number">4</div>
                <div className="summary-label">Failed</div>
              </div>
            </div>
            <div className="summary-card warning">
              <div className="summary-icon">⚠</div>
              <div className="summary-content">
                <div className="summary-number">12</div>
                <div className="summary-label">Warnings</div>
              </div>
            </div>
          </div>

          <div className="tests-table">
            <table>
              <thead>
                <tr>
                  <th>Test Name</th>
                  <th>Category</th>
                  <th>Severity</th>
                  <th>Status</th>
                  <th>Last Run</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tests.map((test) => (
                  <tr key={test.id}>
                    <td>{test.name}</td>
                    <td>{test.category}</td>
                    <td>
                      <span className={`severity-badge ${test.severity}`}>
                        {test.severity}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${test.status}`}>
                        {test.status}
                      </span>
                    </td>
                    <td>{test.lastRun}</td>
                    <td>
                      <button className="btn-action">Details</button>
                      <button className="btn-action">Re-run</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="test-schedule">
          <h2>Test Schedule</h2>
          <div className="schedule-info">
            <p>Automated tests run daily at 2:00 AM UTC</p>
            <button className="btn-secondary">Configure Schedule</button>
          </div>
        </div>
      </div>
    </div>
  );
};
