import React, { useState } from 'react';
import { BookOpen, Search, ArrowRight } from 'lucide-react';

export default function LemmatizationView({ tokens = [], lemmaFrequencies = [] }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTokens = tokens.filter(tok => {
    return tok.Token.toLowerCase().includes(searchTerm.toLowerCase()) ||
           tok.Lemma.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const maxFreq = Math.max(...lemmaFrequencies.map(l => l.Frequency), 1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Top Lemma Frequencies */}
      <div className="glass-card">
        <div className="card-header">
          <div className="card-title-wrap">
            <div className="card-title-icon" style={{ background: 'rgba(129, 140, 248, 0.15)', color: '#818cf8' }}>
              <BookOpen size={18} />
            </div>
            <div>
              <h3 className="card-title">Most Frequent Lemmas</h3>
              <p className="card-subtitle">Non-stopword base canonical word forms extracted via spaCy</p>
            </div>
          </div>
        </div>

        {lemmaFrequencies.length === 0 ? (
          <div className="empty-state">
            <BookOpen className="empty-state-icon" />
            <p>No content word lemmas available to display.</p>
          </div>
        ) : (
          <div className="bar-chart-list">
            {lemmaFrequencies.map((item, idx) => {
              const barWidth = ((item.Frequency / maxFreq) * 100).toFixed(1);
              return (
                <div key={idx} className="bar-row">
                  <div className="bar-info">
                    <span style={{ color: '#f8fafc', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                      {item.Lemma}
                    </span>
                    <span style={{ color: '#818cf8', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                      {item.Frequency} {item.Frequency === 1 ? 'time' : 'times'}
                    </span>
                  </div>
                  <div className="bar-track">
                    <div 
                      className="bar-fill"
                      style={{ 
                        width: `${barWidth}%`,
                        background: 'linear-gradient(90deg, #818cf8, #c084fc)'
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lemmatization Table */}
      <div className="glass-card">
        <div className="card-header">
          <h3 className="card-title" style={{ fontSize: '1rem' }}>Original Token &rarr; Canonical Lemma Mapping</h3>
        </div>

        <div className="table-filter-bar">
          <input
            type="text"
            className="search-input"
            placeholder="Search token or lemma..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="table-container">
          <table className="nlp-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Original Token (Surface Form)</th>
                <th></th>
                <th>Canonical Lemma</th>
                <th>POS Category</th>
                <th>Stopword?</th>
              </tr>
            </thead>
            <tbody>
              {filteredTokens.map((tok, idx) => {
                const isChanged = tok.Token.toLowerCase() !== tok.Lemma.toLowerCase();
                return (
                  <tr key={idx}>
                    <td style={{ color: '#64748b', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>{idx + 1}</td>
                    <td className="token-cell">{tok.Token}</td>
                    <td style={{ color: isChanged ? '#38bdf8' : '#64748b', textAlign: 'center' }}>
                      <ArrowRight size={14} />
                    </td>
                    <td style={{ 
                      color: isChanged ? '#38bdf8' : '#cbd5e1', 
                      fontWeight: isChanged ? 700 : 400,
                      fontFamily: 'var(--font-mono)'
                    }}>
                      {tok.Lemma}
                    </td>
                    <td><span className="badge badge-pos">{tok.POS}</span></td>
                    <td>
                      <span className={`badge ${tok.Stopword === 'Yes' ? 'badge-yes' : 'badge-no'}`}>
                        {tok.Stopword}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
