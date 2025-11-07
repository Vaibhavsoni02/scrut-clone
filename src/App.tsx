import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { EmailAccess } from './components/EmailAccess';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Framework } from './pages/Framework';
import { TrustVault } from './pages/TrustVault';
import { CloudTest } from './pages/CloudTest';
import { RiskVulnerability } from './pages/RiskVulnerability';
import { mixpanelService } from './services/mixpanel';
import './App.css';

function App() {
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    // Initialize Mixpanel
    mixpanelService.init();

    // Check if user email exists in localStorage
    const storedEmail = localStorage.getItem('userEmail');
    if (storedEmail) {
      setUserEmail(storedEmail);
      mixpanelService.identifyUser(storedEmail);
    }
  }, []);

  const handleAccessGranted = (email: string) => {
    setUserEmail(email);
  };

  const handleLogout = () => {
    mixpanelService.trackEvent('User Logged Out', { email: userEmail });
    localStorage.removeItem('userEmail');
    setUserEmail(null);
  };

  if (!userEmail) {
    return <EmailAccess onAccessGranted={handleAccessGranted} />;
  }

  return (
    <Router>
      <Layout userEmail={userEmail} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/framework" element={<Framework />} />
          <Route path="/trust-vault" element={<TrustVault />} />
          <Route path="/cloud-test" element={<CloudTest />} />
          <Route path="/risk-vulnerability" element={<RiskVulnerability />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
