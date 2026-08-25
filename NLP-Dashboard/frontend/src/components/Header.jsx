import React from 'react';
import { Search, Sparkles, Activity } from 'lucide-react';

export default function Header({ isOnline = true, activeSectionTitle = "Overview" }) {
  return (
    <header className="top-header">
      <div className="header-title-group">
        <h1>Text Detective</h1>
        <p>NLP Analysis Dashboard &bull; {activeSectionTitle}</p>
      </div>
      
      <div className="status-indicator">
        <span className="status-dot"></span>
        <Activity size={14} style={{ color: '#38bdf8' }} />
        <span>spaCy <strong style={{ color: '#f8fafc' }}>en_core_web_sm</strong></span>
      </div>
    </header>
  );
}
