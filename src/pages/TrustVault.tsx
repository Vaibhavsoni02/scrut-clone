import { useEffect, useState } from 'react';
import { mixpanelService } from '../services/mixpanel';
import '../styles/Module.css';

export const TrustVault = () => {
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    mixpanelService.trackEvent('Trust Vault Module Viewed');
  }, []);

  const documents = [
    {
      id: 1,
      name: 'SOC 2 Type II Report',
      type: 'Compliance Report',
      size: '2.4 MB',
      shared: true,
      uploadDate: '2025-10-15',
      category: 'audit'
    },
    {
      id: 2,
      name: 'Security Policy Document',
      type: 'Policy',
      size: '856 KB',
      shared: false,
      uploadDate: '2025-10-20',
      category: 'policy'
    },
    {
      id: 3,
      name: 'Penetration Test Results',
      type: 'Security Assessment',
      size: '3.1 MB',
      shared: true,
      uploadDate: '2025-11-01',
      category: 'security'
    },
    {
      id: 4,
      name: 'Data Processing Agreement',
      type: 'Legal',
      size: '421 KB',
      shared: true,
      uploadDate: '2025-09-12',
      category: 'legal'
    },
    {
      id: 5,
      name: 'ISO 27001 Certificate',
      type: 'Certificate',
      size: '125 KB',
      shared: true,
      uploadDate: '2025-08-30',
      category: 'certificate'
    },
  ];

  const handleDocumentClick = (documentName: string) => {
    mixpanelService.trackEvent('Document Accessed', {
      document: documentName,
      filter: filter
    });
  };

  const filteredDocs = filter === 'all'
    ? documents
    : filter === 'shared'
    ? documents.filter(doc => doc.shared)
    : documents.filter(doc => !doc.shared);

  return (
    <div className="module-page">
      <div className="module-header">
        <h1>🔐 Trust Vault</h1>
        <p>Secure document storage and sharing</p>
      </div>

      <div className="module-content">
        <div className="vault-stats">
          <div className="stat-box">
            <div className="stat-number">156</div>
            <div className="stat-label">Total Documents</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">23</div>
            <div className="stat-label">Shared</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">8.2 GB</div>
            <div className="stat-label">Storage Used</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">47</div>
            <div className="stat-label">Stakeholders</div>
          </div>
        </div>

        <div className="vault-controls">
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Documents
            </button>
            <button
              className={`filter-btn ${filter === 'shared' ? 'active' : ''}`}
              onClick={() => setFilter('shared')}
            >
              Shared
            </button>
            <button
              className={`filter-btn ${filter === 'private' ? 'active' : ''}`}
              onClick={() => setFilter('private')}
            >
              Private
            </button>
          </div>
          <button className="btn-primary">Upload Document</button>
        </div>

        <div className="documents-grid">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className="document-card"
              onClick={() => handleDocumentClick(doc.name)}
            >
              <div className="document-icon">
                📄
              </div>
              <div className="document-info">
                <h3>{doc.name}</h3>
                <div className="document-meta">
                  <span className="doc-type">{doc.type}</span>
                  <span className="doc-size">{doc.size}</span>
                </div>
                <div className="document-footer">
                  <span className="upload-date">Uploaded: {doc.uploadDate}</span>
                  {doc.shared && (
                    <span className="shared-badge">Shared</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="sharing-section">
          <h2>Recent Shares</h2>
          <div className="shares-list">
            <div className="share-item">
              <div className="share-icon">👤</div>
              <div className="share-info">
                <div className="share-name">john@auditor.com</div>
                <div className="share-details">SOC 2 Report - Expires in 7 days</div>
              </div>
              <button className="btn-action">Revoke</button>
            </div>
            <div className="share-item">
              <div className="share-icon">👤</div>
              <div className="share-info">
                <div className="share-name">sarah@customer.com</div>
                <div className="share-details">ISO 27001 Certificate - Expires in 30 days</div>
              </div>
              <button className="btn-action">Revoke</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
