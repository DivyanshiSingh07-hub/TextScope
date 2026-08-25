import React from 'react';
import { 
  Hash, 
  FileText, 
  Sparkles, 
  ShieldAlert, 
  AlertCircle, 
  Tag, 
  Layers, 
  Activity, 
  PenTool, 
  Compass 
} from 'lucide-react';

export default function OverviewStats({ stats }) {
  if (!stats) return null;

  const STAT_CONFIG = [
    { label: "Total Tokens", value: stats.total_tokens, accent: "#38bdf8", icon: Hash },
    { label: "Words", value: stats.words, accent: "#60a5fa", icon: FileText },
    { label: "Unique Lemmas", value: stats.unique_lemmas, accent: "#818cf8", icon: Sparkles },
    { label: "Stopwords", value: stats.stopwords, accent: "#f59e0b", icon: ShieldAlert },
    { label: "Punctuation", value: stats.punctuation, accent: "#94a3b8", icon: AlertCircle },
    { label: "Named Entities", value: stats.entities, accent: "#c084fc", icon: Tag },
    { label: "Nouns / PROPN", value: stats.nouns, accent: "#38bdf8", icon: Layers },
    { label: "Verbs / AUX", value: stats.verbs, accent: "#34d399", icon: Activity },
    { label: "Adjectives", value: stats.adjectives, accent: "#fbbf24", icon: PenTool },
    { label: "Adverbs", value: stats.adverbs, accent: "#fb7185", icon: Compass },
  ];

  return (
    <div className="glass-card">
      <div className="card-header">
        <div className="card-title-wrap">
          <h3 className="card-title" style={{ fontSize: '1rem' }}>Corpus Metrics & POS Distribution Overview</h3>
        </div>
      </div>

      <div className="stats-grid">
        {STAT_CONFIG.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="stat-card" style={{ '--card-accent': item.accent }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="stat-label">{item.label}</span>
                <Icon size={14} style={{ color: item.accent, opacity: 0.8 }} />
              </div>
              <div className="stat-value">{item.value ?? 0}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
