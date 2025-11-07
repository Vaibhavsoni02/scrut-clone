import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mixpanelService } from '../services/mixpanel';
import '../styles/Dashboard.css';

export const Dashboard = () => {
  useEffect(() => {
    mixpanelService.trackEvent('Dashboard Viewed');
  }, []);

  const modules = [
    {
      id: 'framework',
      title: 'Framework Management',
      description: 'Manage compliance frameworks like SOC2, ISO 27001, GDPR, and HIPAA',
      icon: '🛡️',
      path: '/framework',
      stats: { total: 12, active: 8, completed: 4 }
    },
    {
      id: 'trust-vault',
      title: 'Trust Vault',
      description: 'Secure document storage and sharing with stakeholders',
      icon: '🔐',
      path: '/trust-vault',
      stats: { documents: 156, shared: 23, private: 133 }
    },
    {
      id: 'cloud-test',
      title: 'Cloud Test',
      description: 'Automated cloud infrastructure security testing',
      icon: '☁️',
      path: '/cloud-test',
      stats: { tests: 45, passed: 42, failed: 3 }
    },
    {
      id: 'risk-vulnerability',
      title: 'Risk & Vulnerability',
      description: 'Track and manage security risks and vulnerabilities',
      icon: '⚠️',
      path: '/risk-vulnerability',
      stats: { critical: 2, high: 8, medium: 15 }
    }
  ];

  const handleModuleClick = (moduleName: string) => {
    mixpanelService.trackModuleAccess(moduleName);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Compliance Dashboard</h1>
        <p>Welcome to your compliance automation platform</p>
      </div>

      <div className="stats-overview">
        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <div className="stat-value">94%</div>
            <div className="stat-label">Compliance Score</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✓</div>
          <div className="stat-content">
            <div className="stat-value">127</div>
            <div className="stat-label">Controls Implemented</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🔍</div>
          <div className="stat-content">
            <div className="stat-value">8</div>
            <div className="stat-label">Active Audits</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏱️</div>
          <div className="stat-content">
            <div className="stat-value">12</div>
            <div className="stat-label">Days to Certification</div>
          </div>
        </div>
      </div>

      <div className="modules-grid">
        {modules.map((module) => (
          <Link
            key={module.id}
            to={module.path}
            className="module-card"
            onClick={() => handleModuleClick(module.title)}
          >
            <div className="module-header">
              <div className="module-icon">{module.icon}</div>
              <h3>{module.title}</h3>
            </div>
            <p className="module-description">{module.description}</p>
            <div className="module-stats">
              {Object.entries(module.stats).map(([key, value]) => (
                <div key={key} className="module-stat">
                  <span className="stat-key">{key}:</span>
                  <span className="stat-val">{value}</span>
                </div>
              ))}
            </div>
          </Link>
        ))}
      </div>

      <div className="recent-activity">
        <h2>Recent Activity</h2>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon">🛡️</div>
            <div className="activity-content">
              <div className="activity-title">SOC2 Type II framework updated</div>
              <div className="activity-time">2 hours ago</div>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">☁️</div>
            <div className="activity-content">
              <div className="activity-title">Cloud security scan completed</div>
              <div className="activity-time">5 hours ago</div>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">⚠️</div>
            <div className="activity-content">
              <div className="activity-title">3 vulnerabilities resolved</div>
              <div className="activity-time">1 day ago</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
