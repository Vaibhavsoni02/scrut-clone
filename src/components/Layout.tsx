import { ReactNode, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { mixpanelService } from '../services/mixpanel';
import '../styles/Layout.css';

interface LayoutProps {
  children: ReactNode;
  userEmail: string;
  onLogout: () => void;
}

export const Layout = ({ children, userEmail, onLogout }: LayoutProps) => {
  const location = useLocation();

  useEffect(() => {
    // Track page view on route change
    const pageName = location.pathname === '/' ? 'Dashboard' : location.pathname.substring(1);
    mixpanelService.trackPageView(pageName);
    mixpanelService.startPageTimer(pageName);

    return () => {
      mixpanelService.endPageTimer(pageName);
    };
  }, [location]);

  const navItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/framework', label: 'Framework', icon: '🛡️' },
    { path: '/trust-vault', label: 'Trust Vault', icon: '🔐' },
    { path: '/cloud-test', label: 'Cloud Test', icon: '☁️' },
    { path: '/risk-vulnerability', label: 'Risk & Vulnerability', icon: '⚠️' },
  ];

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo-small">
            <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
              <rect width="48" height="48" rx="8" fill="#6366f1"/>
              <path d="M24 12L32 20L24 28L16 20L24 12Z" fill="white"/>
              <path d="M24 20L32 28L24 36L16 28L24 20Z" fill="white" opacity="0.6"/>
            </svg>
          </div>
          <h2>Compliance</h2>
        </div>

        <nav className="nav-menu">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">
              {userEmail.charAt(0).toUpperCase()}
            </div>
            <div className="user-details">
              <div className="user-email">{userEmail}</div>
              <button onClick={onLogout} className="logout-btn">
                Logout
              </button>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        {children}
      </main>
    </div>
  );
};
