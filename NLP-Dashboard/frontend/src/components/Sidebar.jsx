import React from 'react';
import { 
  LayoutDashboard, 
  Tag, 
  Share2, 
  Layers, 
  BarChart3, 
  BookOpen, 
  Scissors, 
  Cpu, 
  GitBranch, 
  ShieldAlert,
  Play,
  FileText
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard, category: 'Main' },
  { id: 'entities', label: 'Named Entities', icon: Tag, category: 'Analysis', badgeKey: 'entities' },
  { id: 'relationships', label: 'Relationships', icon: Share2, category: 'Analysis', badgeKey: 'relationships' },
  { id: 'pos', label: 'POS Tagging', icon: Layers, category: 'Analysis' },
  { id: 'pos-distribution', label: 'POS Distribution', icon: BarChart3, category: 'Analysis' },
  { id: 'lemmatization', label: 'Lemmatization', icon: BookOpen, category: 'Analysis' },
  { id: 'stemming', label: 'Stemming', icon: Scissors, category: 'Analysis' },
  { id: 'morphology', label: 'Morphology', icon: Cpu, category: 'Analysis' },
  { id: 'dependencies', label: 'Dependencies', icon: GitBranch, category: 'Analysis' },
  { id: 'stopwords', label: 'Stopwords', icon: ShieldAlert, category: 'Analysis' },
];

export default function Sidebar({ activeTab, setActiveTab, onAnalyzeAll, isAnalyzing, data }) {
  const getBadgeCount = (item) => {
    if (!data) return null;
    if (item.badgeKey === 'entities' && data.entities) {
      return data.entities.length;
    }
    if (item.badgeKey === 'relationships' && data.relationships) {
      return data.relationships.length;
    }
    return null;
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-badge">
          <FileText size={22} color="#fff" />
        </div>
        <div>
          <div className="sidebar-title">Text Detective</div>
          <div className="sidebar-subtitle">NLP Intelligence</div>
        </div>
      </div>

      <div className="sidebar-nav">
        <div className="nav-section-label">Dashboard</div>
        {NAV_ITEMS.filter(item => item.category === 'Main').map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              className={`nav-btn ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}

        <div className="nav-section-label" style={{ marginTop: '12px' }}>Analysis</div>
        {NAV_ITEMS.filter(item => item.category === 'Analysis').map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const badgeCount = getBadgeCount(item);
          return (
            <button
              key={item.id}
              className={`nav-btn ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={18} />
              <span>{item.label}</span>
              {badgeCount !== null && badgeCount > 0 && (
                <span className="nav-badge">{badgeCount}</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="sidebar-footer">
        <button 
          className="analyze-all-btn"
          onClick={onAnalyzeAll}
          disabled={isAnalyzing}
        >
          <Play size={16} fill="white" />
          <span>{isAnalyzing ? 'Processing...' : 'Analyze All'}</span>
        </button>
      </div>
    </aside>
  );
}
