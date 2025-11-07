import { useEffect, useState } from 'react';
import { mixpanelService } from '../services/mixpanel';
import '../styles/Module.css';

export const Framework = () => {
  const [selectedFramework, setSelectedFramework] = useState('SOC2');

  useEffect(() => {
    mixpanelService.trackEvent('Framework Module Viewed');
  }, []);

  const frameworks = [
    { id: 'SOC2', name: 'SOC 2 Type II', status: 'active', progress: 85 },
    { id: 'ISO27001', name: 'ISO 27001', status: 'active', progress: 72 },
    { id: 'GDPR', name: 'GDPR', status: 'active', progress: 94 },
    { id: 'HIPAA', name: 'HIPAA', status: 'in-progress', progress: 45 },
    { id: 'PCI-DSS', name: 'PCI DSS', status: 'planned', progress: 0 },
  ];

  const controls = [
    { id: 1, name: 'Access Control Policy', status: 'implemented', lastReview: '2025-10-15' },
    { id: 2, name: 'Incident Response Plan', status: 'implemented', lastReview: '2025-09-20' },
    { id: 3, name: 'Data Encryption', status: 'implemented', lastReview: '2025-11-01' },
    { id: 4, name: 'Vulnerability Management', status: 'in-progress', lastReview: '2025-10-28' },
    { id: 5, name: 'Business Continuity Plan', status: 'pending', lastReview: null },
  ];

  const handleFrameworkSelect = (frameworkId: string) => {
    setSelectedFramework(frameworkId);
    mixpanelService.trackEvent('Framework Selected', { framework: frameworkId });
  };

  return (
    <div className="module-page">
      <div className="module-header">
        <h1>🛡️ Framework Management</h1>
        <p>Manage and monitor compliance frameworks</p>
      </div>

      <div className="module-content">
        <div className="frameworks-section">
          <h2>Active Frameworks</h2>
          <div className="frameworks-list">
            {frameworks.map((framework) => (
              <div
                key={framework.id}
                className={`framework-item ${selectedFramework === framework.id ? 'selected' : ''}`}
                onClick={() => handleFrameworkSelect(framework.id)}
              >
                <div className="framework-info">
                  <h3>{framework.name}</h3>
                  <span className={`status-badge ${framework.status}`}>
                    {framework.status}
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${framework.progress}%` }}
                  ></div>
                </div>
                <div className="progress-label">{framework.progress}% Complete</div>
              </div>
            ))}
          </div>
        </div>

        <div className="controls-section">
          <div className="section-header">
            <h2>Controls for {selectedFramework}</h2>
            <button className="btn-primary">Add Control</button>
          </div>
          <div className="controls-table">
            <table>
              <thead>
                <tr>
                  <th>Control Name</th>
                  <th>Status</th>
                  <th>Last Review</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {controls.map((control) => (
                  <tr key={control.id}>
                    <td>{control.name}</td>
                    <td>
                      <span className={`status-badge ${control.status}`}>
                        {control.status}
                      </span>
                    </td>
                    <td>{control.lastReview || 'Not reviewed'}</td>
                    <td>
                      <button className="btn-action">View</button>
                      <button className="btn-action">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="compliance-score">
          <h2>Compliance Score</h2>
          <div className="score-card">
            <div className="score-circle">
              <svg viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="10"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="10"
                  strokeDasharray={`${85 * 2.827} ${100 * 2.827}`}
                  strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <div className="score-value">85%</div>
            </div>
            <div className="score-details">
              <div className="score-item">
                <span>Implemented:</span> <strong>42</strong>
              </div>
              <div className="score-item">
                <span>In Progress:</span> <strong>8</strong>
              </div>
              <div className="score-item">
                <span>Pending:</span> <strong>5</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
