import React from 'react';
import { Database, GitBranch, Play, Github } from 'lucide-react';

export const Header = ({ activeTab, setActiveTab }) => {
  return (
    <header className="dashboard-header">
      <div className="header-left">
        <div className="header-title-row">
          <div className="header-logo">
            <Database size={24} />
          </div>
          <h1 className="header-title">SMS-Vault</h1>
        </div>
        <p className="header-subtitle">Unified Offline-First Digital Infrastructure Framework</p>
        <div className="tech-badges-list">
          <span className="tech-badge">Python 3.11</span>
          <span className="tech-badge">Google Cloud Run</span>
          <span className="tech-badge">Cloud Firestore</span>
          <span className="tech-badge">Twilio SMS API</span>
          <span className="tech-badge">Webhooks / HTTPS</span>
          <span className="tech-badge">Research: Transactions · Offline AI · Agriculture</span>
          <span className="tech-badge">Diagram: Secure-Fetch Prototype</span>
        </div>
      </div>

      <div className="view-selector-tabs" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <a 
          href="https://github.com/likhith0705/sms-vault-secure-fetch" 
          target="_blank" 
          rel="noopener noreferrer"
          className="view-tab-btn"
          style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <Github size={14} />
          ← View Repository
        </a>
        <div style={{ width: '1px', height: '16px', background: 'var(--border-color)', margin: '0 4px' }} />
        <button 
          className={`view-tab-btn ${activeTab === 'lifecycle' ? 'active' : ''}`}
          onClick={() => setActiveTab('lifecycle')}
        >
          <Play size={14} />
          Request Lifecycle
        </button>
        <button 
          className={`view-tab-btn ${activeTab === 'deployment' ? 'active' : ''}`}
          onClick={() => setActiveTab('deployment')}
        >
          <GitBranch size={14} />
          Deployment Architecture
        </button>
      </div>
    </header>
  );
};
