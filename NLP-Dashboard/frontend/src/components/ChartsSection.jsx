import React from 'react';
import { BarChart3, PieChart, Tag, Sparkles } from 'lucide-react';

export default function ChartsSection({ 
  posDistribution = [], 
  stopwordsDistribution = { stopwords: 0, non_stopwords: 0 }, 
  entityCounts = [], 
  lemmaFrequencies = [] 
}) {
  const maxPosCount = Math.max(...posDistribution.map(p => p.Count), 1);
  const totalStopwords = (stopwordsDistribution.stopwords || 0) + (stopwordsDistribution.non_stopwords || 0);
  const stopwordRatio = totalStopwords > 0 ? (((stopwordsDistribution.stopwords || 0) / totalStopwords) * 100).toFixed(1) : 0;
  const maxEntityCount = Math.max(...entityCounts.map(e => e.Count), 1);
  const maxLemmaFreq = Math.max(...lemmaFrequencies.map(l => l.Frequency), 1);

  return (
    <div className="charts-grid">
      {/* Chart 1: POS Distribution */}
      <div className="glass-card">
        <div className="card-header">
          <div className="card-title-wrap">
            <div className="card-title-icon" style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8' }}>
              <BarChart3 size={16} />
            </div>
            <h4 className="card-title" style={{ fontSize: '0.95rem' }}>POS Distribution</h4>
          </div>
        </div>

        {posDistribution.length === 0 ? (
          <p style={{ color: '#64748b', fontSize: '0.8rem', textAlign: 'center', padding: '20px 0' }}>No POS data</p>
        ) : (
          <div className="bar-chart-list">
            {posDistribution.slice(0, 6).map((item, idx) => (
              <div key={idx} className="bar-row">
                <div className="bar-info">
                  <span style={{ color: '#cbd5e1', fontSize: '0.78rem' }}>{item.POS} ({item.Meaning})</span>
                  <span style={{ color: '#38bdf8', fontWeight: 600, fontSize: '0.78rem' }}>{item.Count}</span>
                </div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${(item.Count / maxPosCount) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Chart 2: Stopwords vs Content */}
      <div className="glass-card">
        <div className="card-header">
          <div className="card-title-wrap">
            <div className="card-title-icon" style={{ background: 'rgba(251, 191, 36, 0.15)', color: '#fbbf24' }}>
              <PieChart size={16} />
            </div>
            <h4 className="card-title" style={{ fontSize: '0.95rem' }}>Stopwords vs Content Words</h4>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', padding: '8px 0' }}>
          <div className="bar-row">
            <div className="bar-info">
              <span style={{ color: '#f59e0b', fontSize: '0.8rem', fontWeight: 600 }}>Stopwords</span>
              <span style={{ color: '#f59e0b', fontWeight: 700, fontSize: '0.8rem' }}>{stopwordsDistribution.stopwords} ({stopwordRatio}%)</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${stopwordRatio}%`, background: 'linear-gradient(90deg, #f59e0b, #fb7185)' }} />
            </div>
          </div>

          <div className="bar-row">
            <div className="bar-info">
              <span style={{ color: '#34d399', fontSize: '0.8rem', fontWeight: 600 }}>Content Words</span>
              <span style={{ color: '#34d399', fontWeight: 700, fontSize: '0.8rem' }}>{stopwordsDistribution.non_stopwords} ({(100 - stopwordRatio).toFixed(1)}%)</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${100 - stopwordRatio}%`, background: 'linear-gradient(90deg, #34d399, #38bdf8)' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Chart 3: Named Entities */}
      <div className="glass-card">
        <div className="card-header">
          <div className="card-title-wrap">
            <div className="card-title-icon" style={{ background: 'rgba(192, 132, 252, 0.15)', color: '#c084fc' }}>
              <Tag size={16} />
            </div>
            <h4 className="card-title" style={{ fontSize: '0.95rem' }}>Entity Types Frequency</h4>
          </div>
        </div>

        {entityCounts.length === 0 ? (
          <p style={{ color: '#64748b', fontSize: '0.8rem', textAlign: 'center', padding: '20px 0' }}>No entities detected</p>
        ) : (
          <div className="bar-chart-list">
            {entityCounts.map((item, idx) => (
              <div key={idx} className="bar-row">
                <div className="bar-info">
                  <span style={{ color: '#cbd5e1', fontSize: '0.78rem' }}>{item.Label} ({item.Meaning})</span>
                  <span style={{ color: '#c084fc', fontWeight: 600, fontSize: '0.78rem' }}>{item.Count}</span>
                </div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${(item.Count / maxEntityCount) * 100}%`, background: 'linear-gradient(90deg, #c084fc, #818cf8)' }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Chart 4: Lemma Frequency */}
      <div className="glass-card">
        <div className="card-header">
          <div className="card-title-wrap">
            <div className="card-title-icon" style={{ background: 'rgba(129, 140, 248, 0.15)', color: '#818cf8' }}>
              <Sparkles size={16} />
            </div>
            <h4 className="card-title" style={{ fontSize: '0.95rem' }}>Top Content Lemmas</h4>
          </div>
        </div>

        {lemmaFrequencies.length === 0 ? (
          <p style={{ color: '#64748b', fontSize: '0.8rem', textAlign: 'center', padding: '20px 0' }}>No lemma frequencies</p>
        ) : (
          <div className="bar-chart-list">
            {lemmaFrequencies.slice(0, 5).map((item, idx) => (
              <div key={idx} className="bar-row">
                <div className="bar-info">
                  <span style={{ color: '#cbd5e1', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}>{item.Lemma}</span>
                  <span style={{ color: '#818cf8', fontWeight: 600, fontSize: '0.78rem' }}>{item.Frequency}</span>
                </div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${(item.Frequency / maxLemmaFreq) * 100}%`, background: 'linear-gradient(90deg, #818cf8, #38bdf8)' }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
