import React from 'react';
import { BarChart3 } from 'lucide-react';

export default function POSDistributionView({ posDistribution = [] }) {
  const totalCount = posDistribution.reduce((acc, item) => acc + item.Count, 0);
  const maxCount = Math.max(...posDistribution.map(item => item.Count), 1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="glass-card">
        <div className="card-header">
          <div className="card-title-wrap">
            <div className="card-title-icon" style={{ background: 'rgba(96, 165, 250, 0.15)', color: '#60a5fa' }}>
              <BarChart3 size={18} />
            </div>
            <div>
              <h3 className="card-title">Part-of-Speech Distribution</h3>
              <p className="card-subtitle">Frequency distribution calculated by excluding punctuation and whitespace</p>
            </div>
          </div>
        </div>

        {posDistribution.length === 0 ? (
          <div className="empty-state">
            <BarChart3 className="empty-state-icon" />
            <p>No POS distribution data available for empty text.</p>
          </div>
        ) : (
          <div className="bar-chart-list" style={{ marginTop: '8px' }}>
            {posDistribution.map((item, idx) => {
              const pct = ((item.Count / totalCount) * 100).toFixed(1);
              const barWidth = ((item.Count / maxCount) * 100).toFixed(1);

              return (
                <div key={idx} className="bar-row">
                  <div className="bar-info">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className="badge badge-pos" style={{ fontWeight: 700 }}>{item.POS}</span>
                      <span style={{ color: '#cbd5e1', fontSize: '0.82rem' }}>{item.Meaning}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: '#38bdf8', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{item.Count} words</span>
                      <span style={{ color: '#64748b', fontSize: '0.75rem' }}>({pct}%)</span>
                    </div>
                  </div>

                  <div className="bar-track">
                    <div 
                      className="bar-fill"
                      style={{ 
                        width: `${barWidth}%`,
                        background: idx % 3 === 0 
                          ? 'linear-gradient(90deg, #38bdf8, #818cf8)' 
                          : idx % 3 === 1 
                          ? 'linear-gradient(90deg, #34d399, #38bdf8)' 
                          : 'linear-gradient(90deg, #c084fc, #f472b6)'
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* POS Breakdown Table */}
      {posDistribution.length > 0 && (
        <div className="glass-card">
          <div className="card-header">
            <h3 className="card-title" style={{ fontSize: '1rem' }}>POS Breakdown Data</h3>
          </div>

          <div className="table-container">
            <table className="nlp-table">
              <thead>
                <tr>
                  <th>POS Tag</th>
                  <th>Grammatical Category</th>
                  <th>Occurrence Count</th>
                  <th>Percentage of Words</th>
                </tr>
              </thead>
              <tbody>
                {posDistribution.map((item, idx) => (
                  <tr key={idx}>
                    <td><span className="badge badge-pos">{item.POS}</span></td>
                    <td style={{ color: '#e2e8f0' }}>{item.Meaning}</td>
                    <td style={{ fontWeight: 700, color: '#38bdf8', fontFamily: 'var(--font-mono)' }}>{item.Count}</td>
                    <td style={{ color: '#94a3b8' }}>{((item.Count / totalCount) * 100).toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
